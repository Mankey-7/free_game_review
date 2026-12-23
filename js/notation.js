/*
 * ChessNotation: reads and writes chess moves as text.
 * PGN is the standard text format that chess sites use to export games.
 */
const ChessNotation = (() => {
  'use strict';

  const RESULT = /^(1-0|0-1|1\/2-1\/2|\*)(?![^\s[{(;])/;
  const HEADER = /^\[\s*(\w+)\s+"((?:[^"\\]|\\.)*)"\s*\]/;
  const MOVE = /^([KQRBN])?([a-h])?([1-8])?[x-]?([a-h][1-8])(?:=?\(?([QRBNqrbn])\)?)?$/;

  // ---- Writing moves ----

  // Standard notation without the check or mate sign.
  function describe(move, legal) {
    if (move.flag === 'castle-k') return 'O-O';
    if (move.flag === 'castle-q') return 'O-O-O';

    const from = ChessEngine.squareName(move.from);
    const target = (move.captured ? 'x' : '') + ChessEngine.squareName(move.to);
    if (move.piece.type === 'p') {
      const promotion = move.promotion ? '=' + move.promotion.toUpperCase() : '';
      return (move.captured ? from[0] : '') + target + promotion;
    }

    // Say which piece moved if another of the same type could go there too.
    const rivals = legal
      .filter((m) => m.to === move.to && m.from !== move.from && m.piece.type === move.piece.type)
      .map((m) => ChessEngine.squareName(m.from));
    let origin = '';
    if (rivals.length > 0) {
      if (rivals.every((name) => name[0] !== from[0])) origin = from[0];
      else if (rivals.every((name) => name[1] !== from[1])) origin = from[1];
      else origin = from;
    }
    return move.piece.type.toUpperCase() + origin + target;
  }

  // legal is every legal move in the position the move was played from.
  function toSan(move, legal, statusAfter) {
    const sign = statusAfter.reason === 'checkmate' ? '#' : statusAfter.check ? '+' : '';
    return describe(move, legal) + sign;
  }

  // The style chess engines use, such as e2e4 or e7e8q.
  function toUci(move) {
    return ChessEngine.squareName(move.from) + ChessEngine.squareName(move.to) + (move.promotion || '');
  }

  function fromUci(text, legal) {
    return legal.find((move) => toUci(move) === text) || null;
  }

  // ---- Reading moves ----

  // Returns the legal move that the text describes, or null if none or several match.
  function fromSan(text, legal) {
    const clean = text.replace(/[+#!?]+$/, '');
    const castle = /^[O0]-[O0](-[O0])?$/i.exec(clean);
    if (castle) return legal.find((m) => m.flag === (castle[1] ? 'castle-q' : 'castle-k')) || null;

    const parts = MOVE.exec(clean);
    if (!parts) return null;
    const [, piece, file, rank, target, promotion] = parts;
    const type = piece ? piece.toLowerCase() : 'p';
    const matches = legal.filter((m) => {
      const from = ChessEngine.squareName(m.from);
      return m.piece.type === type && ChessEngine.squareName(m.to) === target &&
        (!file || from[0] === file) && (!rank || from[1] === rank) &&
        m.promotion === (promotion ? promotion.toLowerCase() : null);
    });
    return matches.length === 1 ? matches[0] : null;
  }

  // Splits text into games of { headers, sans, result }, without checking the moves.
  function readPGN(text) {
    const games = [];
    let game = null;
    let ended = true;
    const current = () => {
      if (ended) {
        game = { headers: {}, sans: [], result: '*' };
        games.push(game);
        ended = false;
      }
      return game;
    };

    let rest = text.replace(/^\uFEFF/, '').replace(/^%.*$/gm, '').replace(/\r/g, '');
    let depth = 0; // how many side variations we are inside
    while ((rest = rest.trimStart())) {
      let match;
      if (rest[0] === '{') {
        const end = rest.indexOf('}');
        rest = end === -1 ? '' : rest.slice(end + 1);
      } else if (rest[0] === ';') {
        rest = rest.replace(/^.*/, '');
      } else if (rest[0] === '(') {
        depth++;
        rest = rest.slice(1);
      } else if (rest[0] === ')') {
        depth = Math.max(0, depth - 1);
        rest = rest.slice(1);
      } else if ((match = HEADER.exec(rest))) {
        // A header after moves belongs to the next game.
        if (!ended && game.sans.length > 0) ended = true;
        depth = 0;
        current().headers[match[1]] = match[2].replace(/\\(.)/g, '$1');
        rest = rest.slice(match[0].length);
      } else if ((match = RESULT.exec(rest))) {
        if (depth === 0) {
          current().result = match[1];
          ended = true;
        }
        rest = rest.slice(match[0].length);
      } else if ((match = /^(\$\d+|\d+\.+|\d+(?=\s)|\.+|e\.p\.)/.exec(rest))) {
        rest = rest.slice(match[0].length);
      } else {
        // Promotions may be written e8(N), so allow brackets around one piece letter.
        match = /^[^\s{}();$]+(\([QRBN]\)[+#!?]*)?/i.exec(rest) || [rest[0]];
        if (depth === 0) current().sans.push(match[0]);
        rest = rest.slice(match[0].length);
      }
    }
    return games;
  }

  // Reads a starting position, dropping castling and en passant rights that
  // can't be real. Throws if the position is impossible.
  function readStart(fen) {
    const bad = () => new Error("This game's starting position isn't valid.");
    const [placement, turn, castling = '-', ep = '-', halfmove, fullmove] = fen.trim().split(/\s+/);
    if (!/^[wb]$/.test(turn) || !/^[pnbrqk1-8]+(\/[pnbrqk1-8]+){7}$/i.test(placement)) throw bad();

    let pos;
    try {
      pos = ChessEngine.fromFEN([placement, turn, castling, '-', parseInt(halfmove, 10) || 0,
        parseInt(fullmove, 10) || 1].join(' '));
    } catch {
      throw bad();
    }
    const { board } = pos;
    const holds = (sq, color, type) => board[sq] !== null && board[sq].color === color && board[sq].type === type;
    for (const color of ['w', 'b']) {
      const pieces = board.filter((p) => p && p.color === color);
      if (pieces.length > 16 || pieces.filter((p) => p.type === 'k').length !== 1) throw bad();
    }
    if (board.some((p, sq) => p && p.type === 'p' && (sq < 8 || sq > 55))) throw bad();
    if (ChessEngine.inCheck(pos, ChessEngine.opposite(turn))) throw bad();

    const corners = { K: [60, 63, 'w'], Q: [60, 56, 'w'], k: [4, 7, 'b'], q: [4, 0, 'b'] };
    pos.castling = Object.keys(corners).filter((right) => {
      const [king, rook, color] = corners[right];
      return castling.includes(right) && holds(king, color, 'k') && holds(rook, color, 'r');
    }).join('');

    if (/^[a-h][36]$/.test(ep)) {
      const sq = ChessEngine.squareIndex(ep);
      const step = turn === 'w' ? 8 : -8; // towards the pawn that just moved two squares
      const rightRank = ep[1] === (turn === 'w' ? '6' : '3');
      if (rightRank && holds(sq + step, ChessEngine.opposite(turn), 'p') && !board[sq] && !board[sq - step]) {
        pos.epSquare = sq;
      }
    }
    return pos;
  }

  // Such as "12." for White or "12..." for Black.
  function moveNumber(pos) {
    return pos.fullmove + (pos.turn === 'w' ? '.' : '...');
  }

  // Plays a game from readPGN, returning { moves, positions }. Unlike ChessGame it
  // carries on past drawn positions, because real games sometimes do.
  function playOut({ headers, sans }) {
    const variant = (headers.Variant || 'Standard').toLowerCase();
    if (!['standard', 'chess', 'from position'].includes(variant)) {
      throw new Error(`This is a ${headers.Variant} game. Only standard chess can be analysed.`);
    }
    const positions = [headers.FEN ? readStart(headers.FEN) : ChessEngine.fromFEN(ChessEngine.START_FEN)];
    const moves = [];
    for (const san of sans) {
      const pos = positions[positions.length - 1];
      const move = fromSan(san, ChessEngine.legalMoves(pos));
      if (!move) throw new Error(`Couldn't read the move ${moveNumber(pos)} ${san}`);
      moves.push(move);
      positions.push(ChessEngine.applyMove(pos, move));
    }
    return { moves, positions };
  }

  return { toSan, toUci, fromUci, fromSan, readPGN, playOut, moveNumber };
})();
