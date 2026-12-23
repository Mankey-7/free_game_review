/*
 * ChessAnalysis: turns Stockfish's scores into win chances, ratings and accuracy,
 * and keeps the tree of moves being looked at. It knows nothing about the page.
 *
 * Scores are always from White's side: { cp } in hundredths of a pawn, or
 * { mate, winner } for a forced checkmate in that many moves (0 = already mated).
 *
 * The formulas are Lichess's: https://lichess.org/page/accuracy
 */
const ChessAnalysis = (() => {
  'use strict';

  const CP_LIMIT = 1000;
  // Points of win chance lost, worst first.
  const CUTOFFS = [[15, 'blunder'], [10, 'mistake'], [5, 'inaccuracy']];
  const BAD = ['miss', 'inaccuracy', 'mistake', 'blunder'];

  // What it takes to earn a good label, in points of win chance unless noted.
  const NEARLY_BEST = 2;
  const GREAT_LEAD = 20; // over every other move
  const HOLDING = 45; // a good move may not leave you worse off than this
  const SACRIFICE = 2; // in pawns
  const ALREADY_WON = 90;
  const QUEEN_WORSE = 10;
  const WINNING = 70;
  const LEVEL = [40, 60];
  const SHORT_MATE = 5; // moves; longer ones are too easily overlooked with a queen
  const EXTRA_NODES = 100000;

  const VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const COUNT_DEPTH = 6; // captures to follow when counting material

  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const isMate = (score) => score.winner !== undefined;
  const mean = (list) => list.reduce((sum, n) => sum + n, 0) / list.length;

  // ---- Scores and ratings ----

  // Stockfish scores a position for whoever is about to move.
  function whiteScore(score, turn) {
    if (score.mate !== undefined) {
      return { mate: Math.abs(score.mate), winner: score.mate > 0 ? turn : ChessEngine.opposite(turn) };
    }
    return { cp: turn === 'w' || score.cp === 0 ? score.cp : -score.cp };
  }

  // White's chance of winning, from 0 to 100.
  function winPercent(score) {
    const cp = isMate(score) ? (score.winner === 'w' ? CP_LIMIT : -CP_LIMIT) : clamp(score.cp, -CP_LIMIT, CP_LIMIT);
    return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
  }

  const winPercentFor = (score, color) => (color === 'w' ? winPercent(score) : 100 - winPercent(score));
  const cpForPlayer = (score, color) => (color === 'w' ? score.cp : -score.cp);

  // Returns 'inaccuracy', 'mistake', 'blunder', or null for a sound move by color.
  function rate(before, after, color) {
    const byLead = (cp) => (cp > 999 ? 'inaccuracy' : cp > 700 ? 'mistake' : 'blunder');
    if (isMate(before)) {
      if (before.winner !== color) return null; // already lost
      if (!isMate(after)) return byLead(cpForPlayer(after, color)); // missed a checkmate
      return after.winner === color ? null : 'blunder';
    }
    if (isMate(after)) {
      // Allowed a checkmate: less serious if the position was already hopeless.
      return after.winner === color ? null : byLead(-cpForPlayer(before, color));
    }
    const lost = winPercentFor(before, color) - winPercentFor(after, color);
    const cutoff = CUTOFFS.find(([points]) => lost >= points);
    return cutoff ? cutoff[1] : null;
  }

  // ---- Accuracy ----

  // Both chances are for the player who moved.
  function moveAccuracy(before, after) {
    if (after >= before) return 100;
    return clamp(103.1668100711649 * Math.exp(-0.04354415386753951 * (before - after)) - 2.166924740191411, 0, 100);
  }

  // Takes the score of every position in order. Moves in tense parts of the game
  // count for more, and the harmonic mean makes single bad moves hurt.
  function gameAccuracy(scores, startColor) {
    const chances = scores.map(winPercent);
    const size = clamp(Math.floor((scores.length - 1) / 10), 2, 8);
    const spread = (list) => Math.sqrt(mean(list.map((n) => (n - mean(list)) ** 2)));

    const moves = { w: [], b: [] };
    for (let i = 1; i < chances.length; i++) {
      const color = (i % 2 === 1) === (startColor === 'w') ? 'w' : 'b';
      const side = (chance) => (color === 'w' ? chance : 100 - chance);
      const start = Math.max(0, i + 1 - size);
      moves[color].push({
        accuracy: moveAccuracy(side(chances[i - 1]), side(chances[i])),
        weight: clamp(spread(chances.slice(start, start + size)), 0.5, 12),
      });
    }

    const overall = (list) => {
      if (list.length === 0) return null;
      const total = list.reduce((sum, m) => sum + m.weight, 0);
      const weighted = list.reduce((sum, m) => sum + m.accuracy * m.weight, 0) / total;
      const harmonic = list.length / list.reduce((sum, m) => sum + 1 / Math.max(1, m.accuracy), 0);
      return (weighted + harmonic) / 2;
    };
    return { w: overall(moves.w), b: overall(moves.b) };
  }

  // ---- The tree of moves ----

  function makeNode(parent, move, position, inGame) {
    const node = { parent, move, position, inGame, san: null, children: [], result: null, extra: {} };
    if (parent) {
      const legal = ChessEngine.legalMoves(parent.position);
      node.san = ChessNotation.toSan(move, legal, ChessEngine.status(position));
      parent.children.push(node);
    }
    return node;
  }

  // Takes the output of ChessNotation.playOut. main holds the game's own positions
  // in order; moves tried by the user branch off from them.
  function createTree({ moves, positions }) {
    const main = [makeNode(null, null, positions[0], true)];
    moves.forEach((move, i) => main.push(makeNode(main[i], move, positions[i + 1], true)));
    return {
      main,
      add(parent, move) {
        const uci = ChessNotation.toUci(move);
        return parent.children.find((child) => ChessNotation.toUci(child.move) === uci) ||
          makeNode(parent, move, ChessEngine.applyMove(parent.position, move), false);
      },
    };
  }

  // The whole line of moves, so that Stockfish knows about repeated positions.
  function uciPosition(node) {
    const moves = [];
    let start = node;
    for (; start.parent; start = start.parent) moves.unshift(ChessNotation.toUci(start.move));
    const fen = `fen ${ChessEngine.toFEN(start.position)}`;
    return moves.length > 0 ? `${fen} moves ${moves.join(' ')}` : fen;
  }

  // The result for a position where the game must stop, or null if play can go on.
  function finalResult(position) {
    const { reason, winner } = ChessEngine.status(position);
    if (reason === 'checkmate') return { score: { mate: 0, winner }, best: null, line: [] };
    if (reason === 'stalemate' || reason === 'insufficient') return { score: { cp: 0 }, best: null, line: [] };
    return null;
  }

  // Stockfish sometimes finds a forced checkmate and then misses it one move later.
  // If the winner played the best move, or the loser moved at all, it is still there.
  function keepMates(nodes) {
    for (const node of nodes) {
      if (!node.parent || !node.result || !node.parent.result) continue;
      const { score, best } = node.parent.result;
      if (!isMate(score) || score.mate === 0 || node.result.score.winner === score.winner) continue;
      const winnerMoved = node.parent.position.turn === score.winner;
      if (winnerMoved && ChessNotation.toUci(node.move) !== best) continue;
      node.result = {
        ...node.result,
        score: { mate: winnerMoved ? score.mate - 1 : score.mate, winner: score.winner },
      };
    }
  }

  // ---- Counting material ----

  const valueOf = (piece) => (piece ? VALUES[piece.type] : 0);
  const balance = (position, color) => position.board.reduce(
    (sum, piece) => sum + (piece && piece.color === color ? valueOf(piece) : -valueOf(piece)), 0);
  const biggestPrize = (a, b) =>
    valueOf(b.captured) - valueOf(a.captured) || valueOf(a.piece) - valueOf(b.piece);

  // How far ahead the player to move ends up if both sides only capture or promote,
  // and stop when that no longer pays. low and high are what each side already has,
  // so lines that can't change the answer are skipped.
  function settle(position, depth = COUNT_DEPTH, low = -Infinity, high = Infinity) {
    let best = balance(position, position.turn);
    if (depth === 0 || best >= high) return best;
    const moves = ChessEngine.legalMoves(position)
      .filter((move) => move.captured || move.promotion === 'q').sort(biggestPrize);
    for (const move of moves) {
      const next = ChessEngine.applyMove(position, move);
      best = Math.max(best, -settle(next, depth - 1, -high, -Math.max(low, best)));
      if (best >= high) break;
    }
    return best;
  }

  // The mover's lead in pawns once the captures following a move have played out.
  const materialAfter = (position, move) => -settle(ChessEngine.applyMove(position, move));

  // ---- What kind of move it was ----

  // Works something out about a move once, since the page asks again and again.
  const facts = new WeakMap();
  function remember(node, name, work) {
    if (!facts.has(node)) facts.set(node, {});
    const known = facts.get(node);
    if (!(name in known)) known[name] = work();
    return known[name];
  }

  const otherMoves = (node) => {
    const uci = ChessNotation.toUci(node.move);
    return ChessEngine.legalMoves(node.parent.position).filter((move) => ChessNotation.toUci(move) !== uci);
  };
  const material = (node) => remember(node, 'material', () => {
    const { position } = node.parent;
    return {
      before: balance(position, position.turn),
      after: materialAfter(position, node.move),
      otherwise: Math.max(...otherMoves(node).map((move) => materialAfter(position, move))),
    };
  });

  // Gives up material that another move would have kept.
  function isSacrifice(node) {
    const { before, after, otherwise } = material(node);
    return after <= before - SACRIFICE && otherwise >= after + SACRIFICE;
  }

  // Moves nobody needs praising for, even when everything else loses.
  const isObvious = (node) => remember(node, 'obvious', () => {
    const { move, parent, position } = node;
    if (otherMoves(node).length === 0 || ChessEngine.inCheck(parent.position)) return true;
    if (ChessEngine.status(position).reason === 'checkmate') return true;
    const takesLastMoved = move.flag === 'enpassant' || (move.captured && parent.move && parent.move.to === move.to);
    if (takesLastMoved) return true;
    const { after, otherwise } = material(node);
    return after >= otherwise + 1; // simple counting finds it
  });

  const isUnderpromotion = ({ move }) => Boolean(move.promotion) && move.promotion !== 'q';
  const queenInstead = (node) => ChessEngine.applyMove(node.parent.position, { ...node.move, promotion: 'q' });

  // Why promoting to a smaller piece beat promoting to a queen, or null if it didn't
  // or Stockfish hasn't been asked about the queen yet.
  function underpromotionReason(node) {
    const color = node.parent.position.turn;
    const withQueen = remember(node, 'withQueen', () => ChessEngine.status(queenInstead(node)).reason);
    if (withQueen === 'stalemate') return 'stalemate';
    const { score } = node.result;
    if (score.mate === 0) return withQueen === 'checkmate' ? null : 'checkmate';
    const { queen } = node.extra;
    if (withQueen === 'checkmate' || !queen) return null;
    if (score.winner === color && score.mate <= SHORT_MATE && queen.score.winner !== color) return 'forced';
    const gained = winPercentFor(score, color) - winPercentFor(queen.score, color);
    return gained >= QUEEN_WORSE ? 'tactic' : null;
  }

  // ---- Labels ----

  const isBest = (node) => ChessNotation.toUci(node.move) === node.parent.result.best;
  const isAnalysed = (node) => Boolean(node.parent && node.parent.result && node.result);

  // The win chances around a move, for the player who made it.
  function chances(node) {
    const color = node.parent.position.turn;
    const { alternative } = node.extra;
    return {
      before: winPercentFor(node.parent.result.score, color),
      after: winPercentFor(node.result.score, color),
      otherwise: alternative ? winPercentFor(alternative.score, color) : null,
    };
  }

  const badRating = (node) =>
    (isBest(node) ? null : rate(node.parent.result.score, node.result.score, node.parent.position.turn));

  // Stockfish's first choice, or as good as makes no difference.
  function isSound(node) {
    if (isBest(node)) return true;
    const { before, after } = chances(node);
    return badRating(node) === null && before - after <= NEARLY_BEST;
  }

  function goodRating(node) {
    const { after, otherwise } = chances(node);
    if (after < HOLDING || !isSound(node)) return null;
    if (isUnderpromotion(node) && underpromotionReason(node)) return 'brilliant';
    if (otherwise === null) return null;
    if (after >= 50 && otherwise < ALREADY_WON && isSacrifice(node)) return 'brilliant';
    return after - otherwise >= GREAT_LEAD && !isObvious(node) ? 'great' : null;
  }

  // The opponent slipped, and this move let the winning chance go.
  function isMiss(node) {
    if (!isAnalysed(node.parent)) return false;
    const { before, after } = chances(node);
    return ['mistake', 'blunder'].includes(badRating(node.parent)) &&
      before >= WINNING && after >= LEVEL[0] && after <= LEVEL[1];
  }

  // What Stockfish thought of the move leading to this node, or null if not known yet.
  // Good labels only appear once the extra questions below have been answered.
  function review(node) {
    if (!isAnalysed(node)) return null;
    const { best } = node.parent.result;
    let rating = badRating(node);
    if (!rating) rating = goodRating(node);
    else if (rating !== 'inaccuracy' && isMiss(node)) rating = 'miss';
    return {
      rating,
      isBad: BAD.includes(rating),
      isBest: isBest(node),
      bestSan: best ? lineToSan(node.parent.position, [best])[0] : null,
    };
  }

  // The moves worth practising by the given colours.
  function mistakes(tree, colors) {
    return tree.main.filter((node) => {
      const result = review(node);
      return result && result.isBad && result.rating !== 'inaccuracy' &&
        colors.includes(node.parent.position.turn);
    });
  }

  // ---- Extra questions ----

  // How the opponent would take what a sacrifice offers: { move, node }.
  const acceptance = (node) => remember(node, 'acceptance', () => {
    const { position } = node;
    const best = node.result.best;
    const worth = (move) => materialAfter(position, move);
    const [move] = ChessEngine.legalMoves(position).filter((m) => m.captured)
      .sort((a, b) => worth(b) - worth(a) ||
        (ChessNotation.toUci(b) === best) - (ChessNotation.toUci(a) === best) || biggestPrize(a, b));
    return { move, node: { parent: node, move, position: ChessEngine.applyMove(position, move) } };
  });

  // What Stockfish must still be asked before a move can be labelled and explained.
  // Answers belong in node.extra[key]. They can lead to more, so ask until it's empty.
  function extraQuestions(node) {
    if (!isAnalysed(node) || !isSound(node) || chances(node).after < HOLDING) return [];
    const ask = (key, from, moves) => ({
      key, position: uciPosition(from), turn: from.position.turn,
      limit: `nodes ${EXTRA_NODES}${moves ? ` searchmoves ${moves.map(ChessNotation.toUci).join(' ')}` : ''}`,
    });
    if (isUnderpromotion(node) && !node.extra.queen && !underpromotionReason(node)) {
      return [ask('queen', node.parent, [{ ...node.move, promotion: 'q' }])];
    }
    const rating = goodRating(node);
    if (rating === null && !node.extra.alternative) {
      const others = otherMoves(node);
      const hopeful = others.length > 0 && (isSacrifice(node) || !isObvious(node));
      return hopeful ? [ask('alternative', node.parent, others)] : [];
    }
    if (rating === 'brilliant' && !isUnderpromotion(node) && !node.extra.accepted) {
      const taken = acceptance(node).node;
      if (!ChessEngine.status(taken.position).over) return [ask('accepted', taken)];
    }
    return [];
  }

  function lineToSan(position, uciMoves) {
    const sans = [];
    let pos = position;
    for (const uci of uciMoves) {
      const legal = ChessEngine.legalMoves(pos);
      const move = ChessNotation.fromUci(uci, legal);
      if (!move) break;
      pos = ChessEngine.applyMove(pos, move);
      sans.push(ChessNotation.toSan(move, legal, ChessEngine.status(pos)));
    }
    return sans;
  }

  return {
    whiteScore, winPercent, rate, moveAccuracy, gameAccuracy,
    createTree, uciPosition, finalResult, keepMates, review, mistakes, lineToSan,
    materialAfter, isSacrifice, isObvious, extraQuestions,
  };
})();
