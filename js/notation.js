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

  const STARTING_COUNT = { q: 1, r: 2, b: 2, n: 2 };

  // Says why a position could never happen in a game, or returns null if it's fine.
  // Stockfish can crash on impossible positions, so they must never reach it.
  function findProblem(pos) {
    for (const [color, name] of [['w', 'White'], ['b', 'Black']]) {
      const count = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
      for (const piece of pos.board) if (piece && piece.color === color) count[piece.type]++;
      if (count.k !== 1) return `${name} needs exactly one king.`;
      if (count.p > 8) return `${name} has more than 8 pawns.`;
      const promoted = Object.keys(STARTING_COUNT)
        .reduce((sum, type) => sum + Math.max(0, count[type] - STARTING_COUNT[type]), 0);
      if (promoted + count.p > 8) return `${name} has more pieces than a game allows.`;
    }
    if (pos.board.some((p, sq) => p && p.type === 'p' && (sq < 8 || sq > 55))) {
      return "Pawns can't be on the first or last row.";
    }
    if (ChessEngine.inCheck(pos, ChessEngine.opposite(pos.turn))) {
      return pos.turn === 'w' ? "Black is in check, so it can't be White's move."
        : "White is in check, so it can't be Black's move.";
    }
    return null;
  }

  // The castling rights that the kings and rooks are in place for, such as "KQk".
  function possibleCastling(board) {
    const corners = { K: [60, 63, 'w'], Q: [60, 56, 'w'], k: [4, 7, 'b'], q: [4, 0, 'b'] };
    const holds = (sq, color, type) => board[sq] !== null && board[sq].color === color && board[sq].type === type;
    return Object.keys(corners).filter((right) => {
      const [king, rook, color] = corners[right];
      return holds(king, color, 'k') && holds(rook, color, 'r');
    }).join('');
  }

  // Reads a position in FEN, dropping castling and en passant rights that can't be
  // real. Only the pieces are required. Throws if the position is impossible.
  function readFEN(fen) {
    const [placement, turn = 'w', castling = '-', ep = '-', halfmove, fullmove] = fen.trim().split(/\s+/);
    const rows = placement.split('/');
    const width = (text) => [...text].reduce((sum, ch) => sum + (Number(ch) || 1), 0);
    if (!/^[wb]$/.test(turn) || rows.length !== 8 ||
        !rows.every((text) => /^[pnbrqk1-8]+$/i.test(text) && width(text) === 8)) {
      throw new Error("The position isn't written correctly.");
    }
    const pos = ChessEngine.fromFEN([placement, turn, '-', '-', parseInt(halfmove, 10) || 0,
      parseInt(fullmove, 10) || 1].join(' '));
    const problem = findProblem(pos);
    if (problem) throw new Error(problem);

    const { board } = pos;
    const holds = (sq, color, type) => board[sq] !== null && board[sq].color === color && board[sq].type === type;
    pos.castling = [...possibleCastling(board)].filter((right) => castling.includes(right)).join('');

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

  function readStart(fen) {
    try {
      return readFEN(fen);
    } catch (error) {
      throw new Error(`This game's starting position isn't valid. ${error.message}`);
    }
  }

  // Reads a pasted position (FEN) or game (PGN), returning { moves, positions }.
  function readPosition(text) {
    const clean = text.trim();
    if (!clean) throw new Error('Paste a position or a game first.');
    if (/^[^\s/[]+(\/[^\s/]+){7}(\s|$)/.test(clean)) return { moves: [], positions: [readFEN(clean)] };
    const games = readPGN(clean);
    const first = games[0];
    const known = first && (first.headers.FEN || (first.sans.length > 0 &&
      (Object.keys(first.headers).length > 0 || MOVE.test(first.sans[0].replace(/[+#!?]+$/, '')))));
    if (!known) throw new Error("That isn't a position (FEN) or a game (PGN).");
    if (games.length > 1) throw new Error(`That has ${games.length} games in it. Paste just one.`);
    return playOut(first);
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
      throw new Error(`This is a ${headers.Variant} game. Only standard chess can be analyzed.`);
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

  return { toSan, toUci, fromUci, fromSan, readPGN, playOut, moveNumber, findProblem, possibleCastling, readPosition };
})();
