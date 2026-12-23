/*
 * ChessGame: one game in progress. Keeps the history, writes notation,
 * and saves the moves so the game can be resumed.
 */
const ChessGame = (() => {
  'use strict';

  const SAVE_KEY = 'chess-game';
  const VALUE_ORDER = 'qrbnp';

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

  // storage is optional and needs only getItem and setItem.
  function create({ fen = ChessEngine.START_FEN, storage = null } = {}) {
    // One entry per position reached; the first has no move.
    let history;

    const current = () => history[history.length - 1];

    function addEntry(position, move, legalBefore) {
      const legal = ChessEngine.legalMoves(position);
      const key = ChessEngine.positionKey(position, legal);
      const repetitions = 1 + history.filter((entry) => entry.key === key).length;
      const status = ChessEngine.status(position, repetitions, legal);
      let san = null;
      if (move) {
        const mate = status.reason === 'checkmate';
        san = describe(move, legalBefore) + (mate ? '#' : status.check ? '+' : '');
      }
      history.push({ position, move, san, legal, key, status });
    }

    function start() {
      history = [];
      addEntry(ChessEngine.fromFEN(fen), null, null);
    }

    function tryMove(from, to, promotion) {
      const { position, legal, status } = current();
      if (status.over) return false;
      const move = legal.find((m) => m.from === from && m.to === to && m.promotion === promotion);
      if (!move) return false;
      addEntry(ChessEngine.applyMove(position, move), move, legal);
      return true;
    }

    function save() {
      const moves = history.slice(1).map(({ move }) =>
        ChessEngine.squareName(move.from) + ChessEngine.squareName(move.to) + (move.promotion || ''));
      try {
        if (storage) storage.setItem(SAVE_KEY, JSON.stringify({ moves }));
      } catch {
        // Storage is full or blocked; the game carries on unsaved.
      }
    }

    // Replays the saved moves through the rules, so bad data can't be loaded.
    function load() {
      try {
        const saved = storage && storage.getItem(SAVE_KEY);
        if (!saved) return;
        for (const text of JSON.parse(saved).moves) {
          const from = ChessEngine.squareIndex(text.slice(0, 2));
          const to = ChessEngine.squareIndex(text.slice(2, 4));
          if (!tryMove(from, to, text[4] || null)) throw new Error('Illegal saved move: ' + text);
        }
      } catch {
        start();
      }
    }

    start();
    load();

    return {
      get position() { return current().position; },
      get status() { return current().status; },
      get lastMove() { return current().move; },
      get moves() { return history.slice(1).map((entry) => entry.move); },
      get sans() { return history.slice(1).map((entry) => entry.san); },

      movesFrom(sq) {
        return current().status.over ? [] : current().legal.filter((m) => m.from === sq);
      },
      // Returns false, changing nothing, if the move is illegal.
      play(from, to, promotion = null) {
        const played = tryMove(from, to, promotion);
        if (played) save();
        return played;
      },
      undo() {
        if (history.length === 1) return false;
        history.pop();
        save();
        return true;
      },
      reset() {
        start();
        save();
      },
      // Types of the pieces this colour has taken, most valuable first.
      captured(byColor) {
        return this.moves
          .filter((m) => m.captured && m.piece.color === byColor)
          .map((m) => m.captured.type)
          .sort((a, b) => VALUE_ORDER.indexOf(a) - VALUE_ORDER.indexOf(b));
      },
    };
  }

  return { create, SAVE_KEY };
})();
