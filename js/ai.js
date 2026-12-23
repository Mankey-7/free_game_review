/*
 * ChessAI: chooses the computer's moves.
 *
 * To make it smarter, rewrite chooseMove. It is given a position and must
 * return one of the moves in ChessEngine.legalMoves(position). Next steps:
 *   1. Score a position by adding up the pieces, and pick the best-scoring move.
 *   2. Look ahead at the opponent's replies before deciding.
 */
const ChessAI = (() => {
  'use strict';

  function chooseMove(position) {
    const moves = ChessEngine.legalMoves(position);
    return moves[Math.floor(Math.random() * moves.length)];
  }

  return { chooseMove };
})();
