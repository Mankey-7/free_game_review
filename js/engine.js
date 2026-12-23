/*
 * ChessEngine: the rules of chess, with no knowledge of the page.
 *
 * Squares are numbered 0-63 from White's top-left: 0 = a8, 7 = h8, 56 = a1, 63 = h1.
 * Positions are never modified; applyMove returns a new one.
 */
const ChessEngine = (() => {
  'use strict';

  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  // Directions are [column step, row step]; row 0 is rank 8.
  const DIAGONALS = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  const STRAIGHTS = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  const ALL_DIRECTIONS = [...DIAGONALS, ...STRAIGHTS];
  const KNIGHT_JUMPS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const SLIDES = { b: DIAGONALS, r: STRAIGHTS, q: ALL_DIRECTIONS };
  const PROMOTIONS = ['q', 'r', 'b', 'n'];

  // A move from or to one of these squares ends the matching castling rights.
  const RIGHTS_LOST = { 0: 'q', 4: 'kq', 7: 'k', 56: 'Q', 60: 'KQ', 63: 'K' };

  const col = (sq) => sq % 8;
  const row = (sq) => Math.floor(sq / 8);
  const onBoard = (c, r) => c >= 0 && c < 8 && r >= 0 && r < 8;
  const opposite = (color) => (color === 'w' ? 'b' : 'w');
  const squareName = (sq) => 'abcdefgh'[col(sq)] + (8 - row(sq));
  const squareIndex = (name) => 'abcdefgh'.indexOf(name[0]) + (8 - Number(name[1])) * 8;

  function fromFEN(fen) {
    const [placement, turn, castling, ep, halfmove, fullmove] = fen.trim().split(/\s+/);
    const board = [];
    for (const ch of placement.replace(/\//g, '')) {
      if (/\d/.test(ch)) {
        for (let i = 0; i < Number(ch); i++) board.push(null);
      } else {
        const type = ch.toLowerCase();
        board.push({ color: ch === type ? 'b' : 'w', type });
      }
    }
    if (board.length !== 64) throw new Error('Invalid FEN: ' + fen);
    return {
      board,
      turn,
      castling: castling === '-' ? '' : castling,
      epSquare: ep === '-' ? null : squareIndex(ep),
      halfmove: Number(halfmove),
      fullmove: Number(fullmove),
    };
  }

  function placementOf(board) {
    const rows = [];
    for (let r = 0; r < 8; r++) {
      const cells = board.slice(r * 8, r * 8 + 8).map((p) => {
        if (!p) return '1';
        return p.color === 'w' ? p.type.toUpperCase() : p.type;
      });
      rows.push(cells.join('').replace(/1+/g, (run) => run.length));
    }
    return rows.join('/');
  }

  function toFEN(pos) {
    return [
      placementOf(pos.board),
      pos.turn,
      pos.castling || '-',
      pos.epSquare === null ? '-' : squareName(pos.epSquare),
      pos.halfmove,
      pos.fullmove,
    ].join(' ');
  }

  function isAttacked(board, sq, byColor) {
    const c = col(sq);
    const r = row(sq);
    const holds = (cc, rr, type) => {
      if (!onBoard(cc, rr)) return false;
      const p = board[rr * 8 + cc];
      return p !== null && p.color === byColor && p.type === type;
    };

    // White pawns attack up the board, so they sit one row below their target.
    const pawnRow = r + (byColor === 'w' ? 1 : -1);
    if (holds(c - 1, pawnRow, 'p') || holds(c + 1, pawnRow, 'p')) return true;
    if (KNIGHT_JUMPS.some(([dc, dr]) => holds(c + dc, r + dr, 'n'))) return true;
    if (ALL_DIRECTIONS.some(([dc, dr]) => holds(c + dc, r + dr, 'k'))) return true;

    for (const [dc, dr] of ALL_DIRECTIONS) {
      const slider = dc !== 0 && dr !== 0 ? 'b' : 'r';
      for (let cc = c + dc, rr = r + dr; onBoard(cc, rr); cc += dc, rr += dr) {
        const p = board[rr * 8 + cc];
        if (!p) continue;
        if (p.color === byColor && (p.type === slider || p.type === 'q')) return true;
        break;
      }
    }
    return false;
  }

  function kingSquare(board, color) {
    return board.findIndex((p) => p !== null && p.type === 'k' && p.color === color);
  }

  function inCheck(pos, color = pos.turn) {
    return isAttacked(pos.board, kingSquare(pos.board, color), opposite(color));
  }

  // Moves that follow each piece's pattern but may leave the king in check.
  function basicMoves(pos) {
    const { board, turn } = pos;
    const moves = [];
    const add = (from, to, flag = null, captured = board[to], promotion = null) =>
      moves.push({ from, to, piece: board[from], captured, promotion, flag });

    for (let from = 0; from < 64; from++) {
      const piece = board[from];
      if (!piece || piece.color !== turn) continue;
      const c = col(from);
      const r = row(from);

      if (piece.type === 'p') {
        addPawnMoves(pos, from, add);
      } else if (SLIDES[piece.type]) {
        for (const [dc, dr] of SLIDES[piece.type]) {
          for (let cc = c + dc, rr = r + dr; onBoard(cc, rr); cc += dc, rr += dr) {
            const target = board[rr * 8 + cc];
            if (!target || target.color !== turn) add(from, rr * 8 + cc);
            if (target) break;
          }
        }
      } else {
        for (const [dc, dr] of piece.type === 'n' ? KNIGHT_JUMPS : ALL_DIRECTIONS) {
          if (!onBoard(c + dc, r + dr)) continue;
          const to = (r + dr) * 8 + c + dc;
          if (!board[to] || board[to].color !== turn) add(from, to);
        }
        if (piece.type === 'k') addCastling(pos, from, add);
      }
    }
    return moves;
  }

  function addPawnMoves(pos, from, add) {
    const { board, turn, epSquare } = pos;
    const step = turn === 'w' ? -8 : 8;
    const startRow = turn === 'w' ? 6 : 1;
    const lastRow = turn === 'w' ? 0 : 7;

    const addPawn = (to) => {
      if (row(to) === lastRow) {
        for (const type of PROMOTIONS) add(from, to, null, board[to], type);
      } else {
        add(from, to);
      }
    };

    const ahead = from + step;
    if (!board[ahead]) {
      addPawn(ahead);
      if (row(from) === startRow && !board[ahead + step]) add(from, ahead + step, 'double');
    }
    for (const dc of [-1, 1]) {
      if (!onBoard(col(from) + dc, row(ahead))) continue;
      const to = ahead + dc;
      if (board[to] && board[to].color !== turn) addPawn(to);
      // The captured pawn is beside us, not on the square we land on.
      else if (to === epSquare) add(from, to, 'enpassant', board[to - step]);
    }
  }

  function addCastling(pos, from, add) {
    const { board, turn, castling } = pos;
    const right = (side) => castling.includes(turn === 'w' ? side.toUpperCase() : side);
    if (!right('k') && !right('q')) return;

    const enemy = opposite(turn);
    if (isAttacked(board, from, enemy)) return;
    // The landing square is checked with every other move in legalMoves.
    if (right('k') && !board[from + 1] && !board[from + 2] && !isAttacked(board, from + 1, enemy)) {
      add(from, from + 2, 'castle-k');
    }
    if (
      right('q') && !board[from - 1] && !board[from - 2] && !board[from - 3] &&
      !isAttacked(board, from - 1, enemy)
    ) {
      add(from, from - 2, 'castle-q');
    }
  }

  function applyMove(pos, move) {
    const board = pos.board.slice();
    const { from, to, piece, flag } = move;

    board[from] = null;
    board[to] = move.promotion ? { color: piece.color, type: move.promotion } : piece;
    if (flag === 'enpassant') {
      board[row(from) * 8 + col(to)] = null;
    } else if (flag === 'castle-k') {
      board[from + 1] = board[from + 3];
      board[from + 3] = null;
    } else if (flag === 'castle-q') {
      board[from - 1] = board[from - 4];
      board[from - 4] = null;
    }

    const lost = (RIGHTS_LOST[from] || '') + (RIGHTS_LOST[to] || '');
    return {
      board,
      turn: opposite(pos.turn),
      castling: [...pos.castling].filter((ch) => !lost.includes(ch)).join(''),
      epSquare: flag === 'double' ? (from + to) / 2 : null,
      halfmove: piece.type === 'p' || move.captured ? 0 : pos.halfmove + 1,
      fullmove: pos.fullmove + (pos.turn === 'b' ? 1 : 0),
    };
  }

  function legalMoves(pos) {
    return basicMoves(pos).filter((move) => !inCheck(applyMove(pos, move), pos.turn));
  }

  // Identifies a position for the repetition rule. The en passant square only
  // matters when a capture on it is really possible.
  function positionKey(pos, moves = legalMoves(pos)) {
    const ep = moves.some((m) => m.flag === 'enpassant') ? squareName(pos.epSquare) : '-';
    return [placementOf(pos.board), pos.turn, pos.castling || '-', ep].join(' ');
  }

  function insufficientMaterial(board) {
    const others = [];
    board.forEach((p, sq) => {
      if (p && p.type !== 'k') others.push({ type: p.type, shade: (col(sq) + row(sq)) % 2 });
    });
    if (others.length === 1 && others[0].type === 'n') return true;
    // True for bare kings too, since there is nothing left to fail the test.
    return others.every((p) => p.type === 'b' && p.shade === others[0].shade);
  }

  // repetitions: how many times this position has occurred, including now.
  function status(pos, repetitions = 1, moves = legalMoves(pos)) {
    const check = inCheck(pos);
    const ended = (reason, winner = null) => ({ over: true, check, reason, winner });
    if (moves.length === 0) {
      return check ? ended('checkmate', opposite(pos.turn)) : ended('stalemate');
    }
    if (insufficientMaterial(pos.board)) return ended('insufficient');
    if (repetitions >= 3) return ended('repetition');
    if (pos.halfmove >= 100) return ended('fifty');
    return { over: false, check, reason: null, winner: null };
  }

  return {
    START_FEN, PROMOTIONS, fromFEN, toFEN, isAttacked, inCheck, legalMoves, applyMove, status,
    positionKey, kingSquare, squareName, squareIndex, opposite,
  };
})();
