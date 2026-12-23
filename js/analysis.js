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
    const node = { parent, move, position, inGame, san: null, children: [], result: null };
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

  // What Stockfish thought of the move leading to this node, or null if not known yet.
  function review(node) {
    if (!node.parent || !node.parent.result || !node.result) return null;
    const before = node.parent.result;
    const isBest = ChessNotation.toUci(node.move) === before.best;
    return {
      rating: isBest ? null : rate(before.score, node.result.score, node.parent.position.turn),
      isBest,
      bestSan: before.best ? lineToSan(node.parent.position, [before.best])[0] : null,
    };
  }

  // The game's mistakes and blunders by the given colours.
  function mistakes(tree, colors) {
    return tree.main.filter((node) => {
      const result = review(node);
      return result && (result.rating === 'mistake' || result.rating === 'blunder') &&
        colors.includes(node.parent.position.turn);
    });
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
  };
})();
