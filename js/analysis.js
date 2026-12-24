/*
 * ChessAnalysis: turns Stockfish's scores into win chances, ratings and accuracy,
 * and keeps the tree of moves being looked at. It knows nothing about the page.
 *
 * Scores are always from White's side: { cp } in hundredths of a pawn, or
 * { mate, winner } for a forced checkmate in that many moves (0 = already mated).
 *
 * Win chances and accuracy use Lichess's formulas: https://lichess.org/page/accuracy
 * The rating cut-offs started as Chess.com's published 5, 10 and 20 points
 * (https://support.chess.com/en/articles/8572705). Its own reviews call fewer moves
 * blunders and more of them mistakes, so ours are adjusted to match one of those.
 */
const ChessAnalysis = (() => {
  'use strict';

  const CP_LIMIT = 1000;
  // Points of win chance lost, worst first.
  const CUTOFFS = [[25, 'blunder'], [7.5, 'mistake'], [5, 'inaccuracy']];
  const CLOSE_CALL = 5; // points either side of a blunder that deserve a second look
  // Accuracy, tuned on 812 scores that Chess.com gave to games of 15 players and their
  // opponents. Leaving out any one player gave the same numbers.
  const ACCURACY = {
    flatter: 0.6, // win chances react less to a lead, as they do between people
    free: 1, // points a move may lose at no cost
    decay: 0.18, // how fast a move's accuracy falls with each further point
    power: 0.35, // below 1, so that bad moves hurt more than in a plain average
  };
  const BAD = ['miss', 'inaccuracy', 'mistake', 'blunder'];

  // What it takes to earn a good label, in points of win chance unless noted.
  const NEARLY_BEST = 2;
  const EXCELLENT = 4; // still a fine move, but not good enough for praise
  const GREAT_LEAD = 8.5; // over every other move, so each of those would be a mistake
  const PUNISH_LEAD = 6; // the same, for the best answer to an opponent's mistake
  const BRILLIANT_LEAD = 2; // over every other move, unless it was Stockfish's first choice and more than a draw
  const HOLDING = 45; // a good move may not leave you worse off than this
  const SACRIFICE = 2; // in pawns
  const ALREADY_WON = 90;
  // Chess.com is more generous to newer players, without saying how. These two are
  // our own guess, which fits the reviews we have seen.
  const NEWER = 1200; // rated below this
  const EASILY_WON = 95; // takes the place of ALREADY_WON for them
  const QUEEN_WORSE = 10;
  const WINNING = 70;
  const LEVEL = [40, 60];
  const CHANCE = 65; // what the opponent must offer for a miss
  const GIVEN_BACK = 10; // how much of it may be kept for a miss
  const MUCH_WORSE = 15; // than before the opponent's mistake; not just a miss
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
  function winPercent(score, steepness = 1) {
    const cp = isMate(score) ? (score.winner === 'w' ? CP_LIMIT : -CP_LIMIT) : clamp(score.cp, -CP_LIMIT, CP_LIMIT);
    return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * steepness * cp)) - 1);
  }

  const winPercentFor = (score, color, steepness) =>
    (color === 'w' ? winPercent(score, steepness) : 100 - winPercent(score, steepness));

  // Returns 'inaccuracy', 'mistake', 'blunder', 'miss', or null for a sound move by color.
  // A forced checkmate counts like a very big lead, so missing one hardly matters if
  // the position stays just as winning. Only checkmate on the spot is always a 'miss'.
  function rate(before, after, color) {
    const lost = winPercentFor(before, color) - winPercentFor(after, color);
    const [, rating] = CUTOFFS.find(([points]) => lost >= points) || [0, null];
    const missedMate = before.winner === color && before.mate === 1 && after.mate !== 0;
    return missedMate && !['mistake', 'blunder'].includes(rating) ? 'miss' : rating;
  }

  // ---- Accuracy ----

  // Both chances are for the player who moved.
  const moveAccuracy = (before, after) => 100 * Math.exp(-ACCURACY.decay * Math.max(0, before - after - ACCURACY.free));

  // Takes the score of every position in order. Averaging powers below 1 makes bad moves
  // hurt more than a plain average would, without one disaster ruining a good game.
  function gameAccuracy(scores, startColor) {
    const { flatter, power } = ACCURACY;
    const moves = { w: [], b: [] };
    for (let i = 1; i < scores.length; i++) {
      const color = (i % 2 === 1) === (startColor === 'w') ? 'w' : 'b';
      const [before, after] = [scores[i - 1], scores[i]].map((score) => winPercentFor(score, color, flatter));
      moves[color].push(Math.max(1, moveAccuracy(before, after)) ** power);
    }
    const overall = (list) => (list.length > 0 ? Math.min(100, mean(list) ** (1 / power)) : null);
    return { w: overall(moves.w), b: overall(moves.b) };
  }

  // ---- The tree of moves ----

  function makeNode(parent, move, position, inGame, openings, ratings) {
    const isBook = openings !== null && openings.has(position);
    const node = { parent, move, position, inGame, isBook, opening: isBook ? openings.nameOf(position) : '', rating: null, san: null, children: [], result: null, extra: {} };
    if (parent) {
      node.rating = ratings[parent.position.turn] || null; // of the player who moved
      const legal = ChessEngine.legalMoves(parent.position);
      node.san = ChessNotation.toSan(move, legal, ChessEngine.status(position));
      parent.children.push(node);
    }
    return node;
  }

  // Takes the output of ChessNotation.playOut. main holds the game's own positions
  // in order; moves tried by the user branch off from them. The first child of a node
  // is the move its line continues with. openings is ChessOpenings, or null to do
  // without book moves. ratings are the players' own, as { w, b }, if known.
  function createTree({ moves, positions }, openings = null, ratings = {}) {
    const main = [makeNode(null, null, positions[0], true, openings, ratings)];
    moves.forEach((move, i) => main.push(makeNode(main[i], move, positions[i + 1], true, openings, ratings)));
    return {
      main,
      add(parent, move) {
        const uci = ChessNotation.toUci(move);
        return parent.children.find((child) => ChessNotation.toUci(child.move) === uci) ||
          makeNode(parent, move, ChessEngine.applyMove(parent.position, move), false, openings, ratings);
      },
      // Takes out a move the user tried, and everything after it.
      remove(node) {
        const { parent } = node;
        parent.children = parent.children.filter((child) => child !== node);
      },
      // Puts a move ahead of the others the user tried in the same position.
      prefer(node) {
        const { parent } = node;
        const place = (child) => (child.inGame ? 0 : child === node ? 1 : 2);
        parent.children.sort((a, b) => place(a) - place(b));
      },
    };
  }

  // Every node from the start of the game to this one.
  function pathTo(node) {
    const path = [];
    for (let step = node; step; step = step.parent) path.unshift(step);
    return path;
  }

  // The user's own lines that leave the game after this move, as [{ moves, branches }].
  const linesFrom = (parent) => parent.children.filter((child) => !child.inGame).map(readLine);

  function readLine(first) {
    const moves = [];
    for (let node = first; node; [node] = node.children) moves.push(node);
    return { moves, branches: moves.flatMap((node) => node.children.slice(1).map(readLine)) };
  }

  // Every move in the user's own lines, in the order they are listed.
  function ownMoves({ main }) {
    const flatten = ({ moves, branches }) => [...moves, ...branches.flatMap(flatten)];
    return main.flatMap(linesFrom).flatMap(flatten);
  }

  // The first move of the user's line that this move of theirs belongs to.
  function startOfLine(node) {
    const { parent } = node;
    return parent.inGame || parent.children[0] !== node ? node : startOfLine(parent);
  }

  // The whole line of moves, so that Stockfish knows about repeated positions.
  function uciPosition(node) {
    const [start, ...played] = pathTo(node);
    const fen = `fen ${ChessEngine.toFEN(start.position)}`;
    return played.length > 0 ? `${fen} moves ${played.map(({ move }) => ChessNotation.toUci(move)).join(' ')}` : fen;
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
  const leadBefore = (node) => balance(node.parent.position, node.parent.position.turn);

  // The capture on this square by the cheapest piece, if there is one.
  function cheapestTake(position, square) {
    const price = ({ piece }) => (piece.type === 'k' ? Infinity : valueOf(piece));
    return ChessEngine.legalMoves(position)
      .filter((move) => move.captured && move.to === square).sort((a, b) => price(a) - price(b))[0];
  }

  // What the player to move wins by trading on one square, cheapest pieces first.
  function tradeOn(position, square) {
    const take = cheapestTake(position, square);
    return take ? Math.max(0, valueOf(take.captured) - tradeOn(ChessEngine.applyMove(position, take), square)) : 0;
  }

  // Whether the player to move loses nothing but pawns in that trade.
  function costsOnlyPawns(position, square) {
    const take = cheapestTake(position, square);
    const taken = ChessEngine.applyMove(position, take);
    if (tradeOn(taken, square) === 0) return true;
    if (take.piece.type !== 'p') return false;
    const retaken = ChessEngine.applyMove(taken, cheapestTake(taken, square));
    return tradeOn(retaken, square) === 0 || costsOnlyPawns(retaken, square);
  }

  // The most a move lets the opponent take by trading on one square, not counting pawns
  // left to be taken: { square, net }, where net is what that and the move itself gain.
  function offer(position, move) {
    const next = ChessEngine.applyMove(position, move);
    const gained = valueOf(move.captured) + (move.promotion ? VALUES[move.promotion] - VALUES.p : 0);
    const targets = new Set(ChessEngine.legalMoves(next)
      .filter(({ captured }) => captured && captured.type !== 'p').map(({ to }) => to));
    let worst = { square: null, net: gained };
    for (const square of targets) {
      const net = gained - tradeOn(next, square);
      if (net < worst.net) worst = { square, net };
    }
    return worst;
  }
  const offerOf = (node) => remember(node, 'offer', () => offer(node.parent.position, node.move));

  // Leaves a piece to be taken that another move would have kept. A tactic may win it
  // back, but a piece that was lost anyway, or needed to stop a pawn, doesn't count.
  const isSacrifice = (node) => remember(node, 'sacrifice', () => {
    const { position } = node.parent;
    const { net } = offerOf(node);
    return net <= -SACRIFICE && otherMoves(node).some((move) =>
      offer(position, move).net >= net + SACRIFICE &&
      materialAfter(position, move) - leadBefore(node) >= net + SACRIFICE);
  });

  // Gives up a piece for pawns, even two of them, when another move would have left
  // nothing to take. Only worth praising if every other move is much worse.
  const isSmallSacrifice = (node) => remember(node, 'small sacrifice', () => {
    const { position } = node.parent;
    const { square, net } = offerOf(node);
    return net < 0 && costsOnlyPawns(node.position, square) && otherMoves(node).some((move) =>
      offer(position, move).net >= 0 && materialAfter(position, move) - leadBefore(node) > net);
  });

  // Moves nobody needs praising for, even when everything else loses: the only legal
  // move, checkmate, and taking back what was just taken.
  const isObvious = (node) => remember(node, 'obvious', () => {
    const { move, parent, position } = node;
    if (otherMoves(node).length === 0) return true;
    if (ChessEngine.status(position).reason === 'checkmate') return true;
    return Boolean(move.captured && parent.move && parent.move.captured && parent.move.to === move.to);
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
  const isAnalyzed = (node) => Boolean(node.parent && node.parent.result && node.result);

  // Not Stockfish's first choice, but no worse by its own count.
  function isTie(node) {
    const color = node.parent.position.turn;
    const [before, after] = [node.parent.result.score, node.result.score];
    if (isMate(before) !== isMate(after)) return false;
    if (!isMate(before)) return (color === 'w' ? after.cp - before.cp : before.cp - after.cp) >= 0;
    if (before.winner !== after.winner) return false;
    return before.winner === color ? after.mate < before.mate : after.mate >= before.mate;
  }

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
    // In a won game, only a quick checkmate that no other move brings is worth praising.
    const matesSoon = ({ winner, mate }) => winner === node.parent.position.turn && mate <= SHORT_MATE;
    const matters = otherwise < ALREADY_WON ||
      (matesSoon(node.result.score) && !matesSoon(node.extra.alternative.score));
    // Giving something up only to draw, or to be a little worse, means nothing if
    // another move does as well.
    const isAhead = after > 50 && node.result.score.cp !== 0;
    const isClear = (isBest(node) && isAhead) || after - otherwise >= BRILLIANT_LEAD;
    if (matters && isClear && isSacrifice(node)) return 'brilliant';
    if (node.rating && node.rating < NEWER && after >= 50 && (isAhead || isClear) && otherwise < EASILY_WON &&
      (isSacrifice(node) || (isSmallSacrifice(node) && !isObvious(node)))) return 'brilliant';
    const lead = slipBefore(node) ? PUNISH_LEAD : GREAT_LEAD;
    if (after - otherwise < lead || isObvious(node)) return null;
    return after >= 50 && matters && isSmallSacrifice(node) ? 'brilliant' : 'great';
  }

  // Whether the opponent's last move was a 'mistake' or 'blunder', or null if neither.
  function slipBefore(node) {
    const rating = isAnalyzed(node.parent) ? badRating(node.parent) : null;
    return ['mistake', 'blunder'].includes(rating) ? rating : null;
  }

  // The opponent's mistake offered a winning chance, and this move gave it back.
  function isMiss(node) {
    if (!slipBefore(node)) return false;
    const { before, after } = chances(node);
    const earlier = 100 - chances(node.parent).before;
    return earlier < WINNING && before >= CHANCE &&
      after <= Math.max(LEVEL[1], earlier + GIVEN_BACK) && after >= earlier - MUCH_WORSE;
  }

  const reviews = new WeakMap();

  // What Stockfish thought of the move leading to this node, or null if not known yet.
  // Good labels only appear once the extra questions below have been answered.
  function review(node) {
    if (!isAnalyzed(node)) return null;
    // Everything the answer depends on; the page asks far more often than it changes.
    const { parent, extra } = node;
    const basis = [parent.result.score, parent.result.best, node.result.score, extra.alternative, extra.queen, extra.accepted,
      parent.parent && parent.parent.result && parent.parent.result.score,
      parent.parent && parent.parent.result && parent.parent.result.best];
    const last = reviews.get(node);
    if (last && last.basis.every((value, i) => value === basis[i])) return last.answer;
    const answer = workOutReview(node);
    reviews.set(node, { basis, answer });
    return answer;
  }

  function workOutReview(node) {
    const { best } = node.parent.result;
    let rating = badRating(node);
    if (!rating) rating = goodRating(node);
    else if (rating !== 'inaccuracy' && isMiss(node)) rating = 'miss';
    // Theory is neither found nor a mistake, even in a gambit that Stockfish dislikes.
    // Only a blunder, such as 2. g4 in the fool's mate, is worth pointing out.
    const inBook = node.isBook && rating !== 'blunder';
    if (inBook) rating = null;
    // The only legal move deserves neither praise nor blame.
    const { before, after } = chances(node);
    const quiet = otherMoves(node).length === 0 ? 'forced' : isBest(node) || isTie(node) ? 'best'
      : before - after <= EXCELLENT ? 'excellent' : 'good';
    return {
      rating,
      label: inBook ? 'book' : rating || quiet,
      isBad: BAD.includes(rating),
      isBest: isBest(node),
      bestSan: best ? lineToSan(node.parent.position, [best])[0] : null,
    };
  }

  // Like a review, for a move whose own position Stockfish hasn't looked at yet. Its
  // first choice is sure to be a good move, though it may turn out to be a great one.
  function firstReview(node) {
    if (!node.parent || !node.parent.result || !isBest(node)) return null;
    const label = node.isBook ? 'book' : otherMoves(node).length === 0 ? 'forced' : 'best';
    return { rating: null, label, isBad: false, isBest: true, bestSan: node.san };
  }

  // The positions to look at again, harder, because a move between them only just
  // counts as a blunder or only just doesn't.
  function closeCalls(nodes) {
    const [[blunder]] = CUTOFFS;
    const close = nodes.filter((node) => {
      if (!isAnalyzed(node) || isBest(node)) return false;
      const { before, after } = chances(node);
      return Math.abs(before - after - blunder) <= CLOSE_CALL;
    });
    return [...new Set(close.flatMap((node) => [node.parent, node]))].filter((node) => !finalResult(node.position));
  }

  // Whether a move is bad enough to be worth practicing.
  function isMistake(node) {
    const { isBad, rating } = review(node) || {};
    return Boolean(isBad) && rating !== 'inaccuracy';
  }

  // The mistakes by the given colours: those of the game, then any in the user's lines
  // if asked for. No position comes up twice, as each asks for a better move there.
  function mistakes(tree, colors, withOwnLines = false) {
    const seen = new Set();
    return [...tree.main, ...(withOwnLines ? ownMoves(tree) : [])].filter((node) => {
      if (!isMistake(node) || !colors.includes(node.parent.position.turn) || seen.has(node.parent)) return false;
      seen.add(node.parent);
      return true;
    });
  }

  // ---- Extra questions ----

  // How the opponent would take what a sacrifice offers: { move, node }.
  const acceptance = (node) => remember(node, 'acceptance', () => {
    const { position, result } = node;
    const { square } = offerOf(node);
    const isBestReply = (move) => ChessNotation.toUci(move) === result.best;
    const [move] = ChessEngine.legalMoves(position).filter((m) => m.captured && m.to === square)
      .sort((a, b) => isBestReply(b) - isBestReply(a) || biggestPrize(a, b));
    return { move, node: { parent: node, move, position: ChessEngine.applyMove(position, move) } };
  });

  // What Stockfish must still be asked before a move can be labelled and explained.
  // Answers belong in node.extra[key]. They can lead to more, so ask until it's empty.
  function extraQuestions(node) {
    if (!isAnalyzed(node) || node.isBook || !isSound(node) || chances(node).after < HOLDING) return [];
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
    if (rating === 'brilliant' && !(isUnderpromotion(node) && underpromotionReason(node)) && !node.extra.accepted) {
      const taken = acceptance(node).node;
      if (!ChessEngine.status(taken.position).over) return [ask('accepted', taken)];
    }
    return [];
  }

  // Whether nothing is left to ask, so that the label is final.
  const isGraded = (node) => isAnalyzed(node) && extraQuestions(node).length === 0;

  // ---- Explanations ----
  // Each says only what the rules or Stockfish have confirmed.

  const NAMES = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
  const COLORS = { w: 'White', b: 'Black' };
  const a = (type) => (type === 'q' ? 'the queen' : `a ${NAMES[type]}`);
  const numbered = (position, san) => `${ChessNotation.moveNumber(position)} ${san}`;

  function explain(node) {
    const { rating, label, isBad } = review(node) || {};
    if (label === 'book') return openingOf(node);
    if (isBad) return explainBad(node);
    if (rating === 'great') return explainGreat(node);
    if (rating !== 'brilliant') return '';
    return isUnderpromotion(node) && underpromotionReason(node)
      ? explainUnderpromotion(node) : explainSacrifice(node);
  }

  // What a bad move gave away: a checkmate, some material, or just the better position.
  function explainBad(node) {
    const { parent, position, result } = node;
    const color = parent.position.turn;
    const opponent = COLORS[position.turn];
    const san = (from, uci) => numbered(from, (lineToSan(from, [uci])[0] || '').replace(/#$/, ''));
    const reply = result.best && san(position, result.best);
    const better = parent.result.best && san(parent.position, parent.result.best);

    if (reply && result.score.winner === position.turn) {
      return result.score.mate === 1 ? `Allows ${reply}, which is checkmate.`
        : `Lets ${opponent} force checkmate in ${result.score.mate}, starting with ${reply}.`;
    }
    if (better && parent.result.score.winner === color) {
      return parent.result.score.mate === 1 ? `Misses ${better}, which is checkmate.`
        : `Misses a forced checkmate in ${parent.result.score.mate}, starting with ${better}.`;
    }

    // Compare the material at the end of Stockfish's two lines with what there was before.
    const before = leadBefore(node);
    const kept = leadAfter(position, result.line, color);
    const possible = leadAfter(parent.position, parent.result.line, color);
    const [punished] = playLine(position, result.line.slice(0, 1));
    const [missed] = playLine(parent.position, parent.result.line.slice(0, 1));
    const amount = (pawns) => (pawns >= 8 ? 'a lot of material' : `about ${pawns} pawns' worth of material`);
    const isWhole = ({ captured }, pawns) => captured && captured.type !== 'p' && valueOf(captured) === pawns;
    const lost = Math.min(before, possible) - kept;
    if (punished && lost >= 2) {
      const forked = forkedBy(punished);
      if (forked) return `Allows ${reply}, which forks ${forked}.`;
      return isWhole(punished.move, lost) ? `Loses ${a(punished.move.captured.type)} to ${reply}.`
        : `Loses ${amount(lost)}, starting with ${reply}.`;
    }
    const gain = possible - before;
    if (missed && gain >= 2 && possible - kept >= 2) {
      const forked = forkedBy(missed);
      if (forked) return `Misses ${better}, which forks ${forked}.`;
      return isWhole(missed.move, gain) ? `Misses ${better}, which wins ${a(missed.move.captured.type)}.`
        : `Misses a chance to win ${amount(gain)}, starting with ${better}.`;
    }

    const mover = COLORS[color];
    const { before: was, after: is } = chances(node);
    if (is >= WINNING) return `${mover} is still winning, but by less than before.`;
    if (was < LEVEL[0]) return `${mover} was already behind, and this makes it worse.`;
    if (was < 55 && is >= LEVEL[0]) return `It was about level, and still is, but ${opponent} now has it a little easier.`;
    const then = was >= WINNING ? `${mover} was winning.` : was > LEVEL[1] ? `${mover} was ahead.`
      : was >= 55 ? `${mover} was a little better.` : 'It was about level.';
    const now = is > LEVEL[1] ? `${mover} is only a little ahead` : is >= LEVEL[0] ? 'it is about level' : `${opponent} is ahead`;
    return `${then} Now ${now}.`;
  }

  // This player's lead in pawns after a line of play, once any captures left over are done.
  function leadAfter(position, line, color) {
    const played = playLine(position, line.slice(0, COUNT_DEPTH));
    const end = played.length > 0 ? played[played.length - 1].after : position;
    return end.turn === color ? settle(end) : -settle(end);
  }

  // The two most valuable pieces attacked at once by a move that captures nothing, such
  // as "the king and rook", or null. They must be worth more than the attacker.
  function forkedBy({ move, after }) {
    const piece = after.board[move.to];
    if (move.captured || !['n', 'p'].includes(piece.type)) return null;
    const targets = attackedBy(after, move.to).map((sq) => after.board[sq])
      .filter((target) => target.type === 'k' || valueOf(target) > valueOf(piece))
      .sort((p, q) => (q.type === 'k') - (p.type === 'k') || valueOf(q) - valueOf(p));
    if (targets.length < 2) return null;
    const [first, second] = targets.map((target) => NAMES[target.type]);
    return first === second ? `two ${first}s` : `the ${first} and ${second}`;
  }

  // The name of the opening that led to this node, or '' if there wasn't one.
  function openingOf(node) {
    let named = node;
    while (named && !named.opening) named = named.parent;
    return named ? named.opening : '';
  }

  function explainGreat(node) {
    const { after, otherwise } = chances(node);
    const opponent = COLORS[node.position.turn];
    const stage = (chance) => [WINNING, LEVEL[1] + 0.01, LEVEL[0]].filter((n) => chance >= n).length;
    if (stage(after) === stage(otherwise)) { // others keep it too, only less well
      const slip = slipBefore(node);
      if (slip) return `The best answer to ${opponent}'s ${slip}. Anything else lets ${opponent} off more lightly.`;
      if (after > LEVEL[1]) return 'The only move that keeps the whole advantage. Anything else gives away part of it.';
    }
    const kept = after >= WINNING ? 'a winning position' : after > LEVEL[1] ? 'the advantage' : 'the game level';
    const rest = otherwise < LEVEL[0] ? `After anything else, ${opponent} is ahead.`
      : after <= LEVEL[1] ? `After anything else, ${opponent} is better.`
      : otherwise <= LEVEL[1] ? 'After anything else, the game is about level.'
        : 'Anything else gives away part of the advantage.';
    return `The only move that keeps ${kept}. ${rest}`;
  }

  function explainSacrifice(node) {
    const color = node.parent.position.turn;
    const { move, node: taken } = acceptance(node);
    const { captured } = node.move;
    const isPiece = valueOf(move.captured) - valueOf(captured) >= SACRIFICE;
    const gift = isPiece
      ? `Gives up ${a(move.captured.type)}${captured ? ` for ${a(captured.type)}` : ''}` : 'Gives up material';
    const ifTaken = `${gift}. If ${COLORS[node.position.turn]} ${isPiece ? 'takes it' : 'accepts'}`;

    if (ChessEngine.status(taken.position).reason === 'stalemate') return `${ifTaken}, it's stalemate, so the game is a draw.`;
    const { accepted } = node.extra;
    if (accepted) {
      const { score, best, line } = accepted;
      const [reply] = best ? lineToSan(taken.position, [best]) : [];
      if (score.winner === color) {
        return score.mate === 1 && reply && reply.endsWith('#')
          ? `${ifTaken}, ${numbered(taken.position, reply.slice(0, -1))} is checkmate.`
          : `${ifTaken}, ${COLORS[color]} can force checkmate in ${score.mate}.`;
      }
      if (reply && winsBack(taken.position, line, leadBefore(node))) {
        return `${ifTaken}, ${COLORS[color]} wins the material back, starting with ${numbered(taken.position, reply)}.`;
      }
    }
    const { after, otherwise } = chances(node);
    return after - otherwise >= GREAT_LEAD
      ? `${gift}, and every other move is much worse.`
      : `${gift}, and Stockfish finds nothing clearly better.`;
  }

  // Whether the player to move regains this lead in pawns within a few moves of best play.
  function winsBack(position, line, lead) {
    return leadAfter(position, line, position.turn) >= lead;
  }

  function explainUnderpromotion(node) {
    const { move, position, parent, result } = node;
    const name = NAMES[move.promotion];
    const reason = underpromotionReason(node);
    if (reason === 'checkmate') return `Promoting to a ${name} is checkmate. A queen wouldn't be.`;
    if (reason === 'stalemate') {
      const wins = chances(node).after >= WINNING;
      return `A queen would be stalemate.${wins ? ` The ${name} keeps a winning position.` : ''}`;
    }
    if (reason === 'forced') {
      return `Promoting to a ${name} forces checkmate in ${result.score.mate}. Stockfish finds no forced checkmate with a queen.`;
    }

    // Did the queen's extra power not matter because of a fork, by either side?
    const queened = queenInstead(node);
    const { line } = node.extra.queen;
    const [reply] = lineToSan(queened, line.slice(1, 2));
    if (reply) {
      const answer = ChessNotation.fromUci(line[1], ChessEngine.legalMoves(queened));
      const next = ChessEngine.applyMove(queened, answer);
      const isFork = attackedBy(next, answer.to).some((sq) => sq === move.to) &&
        attackedBy(next, answer.to).some((sq) => next.board[sq].type === 'k');
      if (isFork && line[3] && line[3].slice(2, 4) === ChessEngine.squareName(move.to)) {
        return `A queen would be lost to a fork by ${numbered(queened, reply)}.`;
      }
    }
    if (move.promotion === 'n') {
      const targets = attackedBy(position, move.to).map((sq) => position.board[sq])
        .filter((piece) => piece.type === 'k' || valueOf(piece) >= VALUES.r)
        .sort((p, q) => (q.type === 'k') - (p.type === 'k') || valueOf(q) - valueOf(p));
      if (targets.length > 1) {
        const [first, second] = targets.map((piece) => NAMES[piece.type]);
        const both = first === second ? `two ${first}s` : `the ${first} and ${second}`;
        return `The knight attacks ${both} at once, which a queen could not do.`;
      }
    }
    return `A queen would be much weaker here${reply ? ` because of ${numbered(queened, reply)}` : ''}.`;
  }

  // ---- Showing why on the board ----

  const MAX_SHOWN = 9; // moves of one line
  const UNCLEAR = 5; // the same, when nothing is won or lost along the way

  // Shows step by step why a move was brilliant or great, as [{ position, move, score,
  // text }], where move led to position. The first step is the move itself. Empty for
  // other moves, and while Stockfish still has questions to answer.
  function walkthrough(node) {
    const { rating } = review(node) || {};
    if (!['brilliant', 'great'].includes(rating) || extraQuestions(node).length > 0) return [];
    const [text, steps] = rating === 'great' ? walkGreat(node)
      : isUnderpromotion(node) && underpromotionReason(node) ? walkUnderpromotion(node) : walkSacrifice(node);
    if (steps.length === 0) return [];
    const { position, move, result } = node;
    return [{ position, move, score: result.score, text }, ...steps];
  }

  const playedAs = (node) => numbered(node.parent.position, node.san);

  // What happens if the piece is taken.
  function walkSacrifice(node) {
    const { position, parent, move, extra } = node;
    const color = parent.position.turn;
    const before = leadBefore(node);
    const { move: take, node: taken } = acceptance(node);
    const { score, line } = finalResult(taken.position) || extra.accepted;
    const gift = NAMES[take.captured.type];
    const [san] = lineToSan(position, [ChessNotation.toUci(take)]);
    const steps = [
      { position: taken.position, move: take, score, text: `${COLORS[position.turn]} takes the ${gift} with ${numbered(position, san)}.` },
      ...follow(taken.position, line, score, color, (lead) => lead >= before),
    ];
    const { position: end } = steps[steps.length - 1];
    conclude(steps, balance(end, color) >= before ? `${COLORS[color]} has the material back.`
      : leadAfter(end, [], color) >= before ? `${COLORS[color]} can now win the material back.` : '');
    const trade = move.captured ? ` for ${a(move.captured.type)}` : '';
    return [`${playedAs(node)} offers the ${gift}${trade}. What if ${COLORS[position.turn]} takes it?`, steps];
  }

  // What the move wins, or else what goes wrong after the next best one.
  function walkGreat(node) {
    const { position, parent, result, extra } = node;
    const color = parent.position.turn;
    const before = leadBefore(node);
    const { score, line } = extra.alternative;
    const [san] = lineToSan(parent.position, line.slice(0, 1));
    if (!san) return ['', []];
    const other = numbered(parent.position, san);

    const lost = leadAfter(parent.position, line, color);
    const won = leadAfter(position, result.line, color);
    const isWorse = score.winner ? score.winner !== color : lost < before;
    if (!isWorse && (result.score.winner === color || won >= before + SACRIFICE)) {
      const steps = follow(position, result.line, result.score, color, (lead) => lead >= won);
      if (steps.length > 0) conclude(steps, '', { after: `the next best move, ${other}`, score });
      return [`${playedAs(node)} is the only move this good. Here is what it leads to.`, steps];
    }
    const steps = follow(parent.position, line, score, color, (lead) => lost < before && lead <= lost);
    steps[0].text = `The next best move was ${other}.`;
    conclude(steps, '', { after: playedAs(node), score: result.score });
    return [`${playedAs(node)} is the only move this good. What if ${COLORS[color]} plays something else?`, steps];
  }

  // What would have happened with a queen.
  function walkUnderpromotion(node) {
    const { parent, move, result, extra } = node;
    const color = parent.position.turn;
    const position = queenInstead(node);
    const reason = underpromotionReason(node);
    const { score, line } = finalResult(position) || extra.queen || { score: null, line: [] };
    const queen = { position, move: { ...move, promotion: 'q' }, score, text: `Here ${COLORS[color]} makes a queen instead.` };
    const steps = [queen];
    if (reason === 'stalemate') conclude(steps);
    else if (reason === 'checkmate') queen.text += " It isn't checkmate.";
    else {
      const before = leadBefore(node);
      steps.push(...follow(position, line.slice(1), score, color, (lead) => lead <= before));
      conclude(steps, '', { after: playedAs(node), score: result.score });
    }
    return [`${playedAs(node)} makes a ${NAMES[move.promotion]}. What if it were a queen?`, steps];
  }

  // Steps through a line of play until it has made its point: checkmate, or a lead in
  // pawns for this player that isEnough. That is best once no captures are left that
  // would change it, or else as soon as those captures would bring it about.
  function follow(position, line, score, color, isEnough) {
    const played = playLine(position, line.slice(0, MAX_SHOWN));
    const settled = played.map(({ after }) => leadAfter(after, [], color));
    const quiet = settled.findIndex((lead, i) => isEnough(lead) && balance(played[i].after, color) === lead);
    const point = quiet >= 0 ? quiet : settled.findIndex(isEnough);
    const count = isMate(score) ? played.length : point >= 0 ? point + 1 : UNCLEAR;
    let from = position;
    let left = score; // counts down to checkmate
    return played.slice(0, count).map(({ move, after }) => {
      const [san] = lineToSan(from, [ChessNotation.toUci(move)]);
      const ended = finalResult(after);
      if (ended) left = ended.score;
      else if (from.turn === left.winner) left = { ...left, mate: Math.max(1, left.mate - 1) };
      const did = left.mate === 0 ? 'gives checkmate with' : move.captured ? `takes ${a(move.captured.type)} with` : 'plays';
      const text = `${COLORS[from.turn]} ${did} ${numbered(from, san.replace('#', ''))}.`;
      from = after;
      return { position: after, move, score: left, text };
    });
  }

  // Finishes the last step by saying who is better, unless it was checkmate. other is
  // another way it could have gone, to compare with: { after, score }.
  function conclude(steps, first = '', other = null) {
    const last = steps[steps.length - 1];
    if (last.score.mate === 0) return;
    const add = (text) => { last.text += ` ${text}`; };
    if (first) add(first);
    if (ChessEngine.status(last.position).reason === 'stalemate') add("That's stalemate, so the game is a draw.");
    else {
      const words = inWords(last.score);
      add(`${words[0].toUpperCase()}${words.slice(1)}${numberFor(last.score)}.`);
    }
    if (!other) return;
    const isSame = !isMate(other.score) && inWords(other.score) === inWords(last.score);
    add(`After ${other.after}, ${isSame ? `it's ${scoreText(other.score)}` : inWords(other.score) + numberFor(other.score)}.`);
  }

  function inWords(score) {
    if (isMate(score)) return describeScore(score);
    const chance = winPercent(score);
    const best = Math.max(chance, 100 - chance);
    const leader = COLORS[chance >= 50 ? 'w' : 'b'];
    return best >= WINNING ? `${leader} is winning` : best > LEVEL[1] ? `${leader} is ahead` : 'the game is about level';
  }
  const numberFor = (score) => (isMate(score) ? '' : ` (${scoreText(score)})`);

  // Arrows that show why a move was brilliant or bad, as [{ from, to, kind }]. kind is
  // 'danger' for the opponent's moves and 'reward' for the player's own. Empty if
  // there is nothing to show.
  function whyArrows(node) {
    const { rating } = review(node) || {};
    const arrow = ({ from, to }, kind) => ({ from, to, kind });
    if (rating === 'mistake' || rating === 'blunder') {
      // The reply that punishes it, and what that wins if it isn't clear at once.
      const [first, , second] = playLine(node.position, node.result.line.slice(0, 3));
      if (!first) return [];
      const wins = second && (second.move.captured || ChessEngine.status(second.after).reason === 'checkmate');
      return [first, wins ? second : null].filter(Boolean).map(({ move }) => arrow(move, 'danger'));
    }
    if (rating !== 'brilliant') return [];
    if (isUnderpromotion(node) && underpromotionReason(node)) {
      const { to } = node.move;
      return attackedBy(node.position, to)
        .filter((sq) => node.position.board[sq].type === 'k' || valueOf(node.position.board[sq]) >= VALUES.r)
        .map((sq) => arrow({ from: to, to: sq }, 'reward'));
    }
    const { move, node: taken } = acceptance(node);
    const [reply] = node.extra.accepted ? playLine(taken.position, node.extra.accepted.line.slice(0, 1)) : [];
    return [arrow(move, 'danger'), ...(reply ? [arrow(reply.move, 'reward')] : [])];
  }

  // Plays out moves such as e2e4, as [{ move, after }], up to the first impossible one.
  function playLine(position, uciMoves) {
    const played = [];
    let before = position;
    for (const uci of uciMoves) {
      const move = ChessNotation.fromUci(uci, ChessEngine.legalMoves(before));
      if (!move) break;
      before = ChessEngine.applyMove(before, move);
      played.push({ move, after: before });
    }
    return played;
  }

  // The squares of enemy pieces that the piece on this square attacks.
  function attackedBy(position, from) {
    const attacker = position.board[from];
    // Turn its own side's other pieces into obstacles that don't attack.
    const board = position.board.map((piece, sq) =>
      (piece && piece.color === attacker.color && sq !== from ? { color: ChessEngine.opposite(attacker.color), type: 'p' } : piece));
    return position.board.flatMap((piece, sq) =>
      (piece && piece.color !== attacker.color && ChessEngine.isAttacked(board, sq, attacker.color) ? [sq] : []));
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

  // ---- Text for scores and lines ----

  function scoreText(score) {
    if (score.mate === 0) return score.winner === 'w' ? '1-0' : '0-1';
    if (score.mate) return `M${score.mate}`;
    const pawns = (Math.abs(score.cp) / 100).toFixed(1);
    if (pawns === '0.0') return pawns;
    return (score.cp > 0 ? '+' : '\u2212') + pawns;
  }

  function describeScore(score) {
    if (score.mate === 0) return `${COLORS[score.winner]} has won`;
    if (score.mate) return `${COLORS[score.winner]} can force checkmate in ${score.mate}`;
    return `Evaluation ${scoreText(score)}`;
  }

  // Writes a line of play with move numbers, such as "12. Nf3 Nc6 13. d4".
  function writeLine(position, uciMoves) {
    const sans = lineToSan(position, uciMoves);
    let { fullmove, turn } = position;
    return sans.map((san, i) => {
      const number = turn === 'w' ? `${fullmove}. ` : i === 0 ? `${fullmove}... ` : '';
      if (turn === 'b') fullmove++;
      turn = ChessEngine.opposite(turn);
      return number + san;
    }).join(' ');
  }

  return {
    whiteScore, winPercent, rate, moveAccuracy, gameAccuracy,
    createTree, pathTo, linesFrom, ownMoves, startOfLine, uciPosition, finalResult, keepMates,
    review, firstReview, isGraded, closeCalls, isMistake, mistakes, lineToSan,
    scoreText, describeScore, writeLine, materialAfter, isSacrifice, isObvious, extraQuestions, explain, openingOf, whyArrows, walkthrough,
  };
})();
