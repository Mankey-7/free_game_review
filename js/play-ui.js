/* The play page: two players, or one player against Stockfish. */
(() => {
  'use strict';

  const FLIP_KEY = 'chess-flipped';
  const COMPUTER_KEY = 'chess-computer';
  const LEVEL_KEY = 'chess-level';
  const COMPUTER_COLOR = 'b';
  const COMPUTER_DELAY = 500; // milliseconds, so its move is easy to follow
  // Weaker levels look less far ahead and sometimes choose a worse move on purpose.
  const LEVELS = [
    { name: 'Beginner', skill: 0, limit: 'depth 1' },
    { name: 'Easy', skill: 3, limit: 'depth 3' },
    { name: 'Medium', skill: 9, limit: 'depth 7' },
    { name: 'Hard', skill: 15, limit: 'nodes 50000' },
    { name: 'Maximum', skill: 20, limit: 'nodes 400000' },
  ];

  const { pieceElement, NAMES, COLORS } = ChessBoard;
  const $ = (id) => document.getElementById(id);
  const confirmDialog = $('confirm-new');

  // Browsers can refuse access to storage, for example in private windows.
  const storage = (() => {
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  })();

  function readSetting(key) {
    try {
      return storage && storage.getItem(key);
    } catch {
      return null;
    }
  }

  function saveSetting(key, value) {
    try {
      if (storage) storage.setItem(key, value);
    } catch {
      // The setting still applies; it just won't be remembered.
    }
  }

  const game = ChessGame.create({ storage });
  let vsComputer = readSetting(COMPUTER_KEY) === 'yes';
  let level = LEVELS.find((l) => l.name === readSetting(LEVEL_KEY)) || LEVELS[0];
  let engine = null; // started the first time it's needed
  let computerTimer = null;

  const board = ChessBoard.create($('board'), {
    getView: () => game,
    movesFrom: (sq) => (computerToMove() ? [] : game.movesFrom(sq)),
    onMove(move) {
      game.play(move.from, move.to, move.promotion);
      gameChanged();
    },
  });

  // ---- The computer's moves ----

  function computerToMove() {
    return vsComputer && !game.status.over && game.position.turn === COMPUTER_COLOR;
  }

  // Call after anything that changes the game or the opponent. Any move the computer
  // is waiting to make or working on is dropped, since it was for an earlier position.
  function gameChanged() {
    clearTimeout(computerTimer);
    if (engine) engine.cancel();
    $('engine-error').hidden = true;
    board.reset();
    renderPanel();
    if (computerToMove()) computerTimer = setTimeout(playComputerMove, COMPUTER_DELAY);
  }

  async function playComputerMove() {
    const { position } = game;
    try {
      engine = engine || Stockfish.createEngine();
      const result = await engine.search({
        position: uciPosition(), turn: position.turn, limit: level.limit, skill: level.skill,
      });
      // Null means the search was replaced or cancelled.
      if (!result || game.position !== position) return;
      const legal = ChessEngine.legalMoves(position);
      const move = ChessNotation.fromUci(result.best, legal);
      if (!move) throw new Error('Stockfish gave a move that is not allowed: ' + result.best);
      game.play(move.from, move.to, move.promotion);
      gameChanged();
    } catch (error) {
      engine = null; // try a fresh one next time
      $('engine-error').textContent = error.message;
      $('engine-error').hidden = false;
    }
  }

  function uciPosition() {
    const moves = game.moves.map(ChessNotation.toUci);
    return 'startpos' + (moves.length > 0 ? ' moves ' + moves.join(' ') : '');
  }

  // ---- The side panel ----

  function statusText() {
    const { status, position } = game;
    switch (status.reason) {
      case 'checkmate': return `Checkmate. ${COLORS[status.winner]} wins`;
      case 'stalemate': return 'Draw by stalemate';
      case 'insufficient': return 'Draw: not enough pieces left to checkmate';
      case 'repetition': return 'Draw: same position three times';
      case 'fifty': return 'Draw: 50 moves without a capture or pawn move';
      default:
        return (computerToMove() ? 'Computer is thinking' : `${COLORS[position.turn]} to move`) +
          (status.check ? ', in check' : '');
    }
  }

  function renderPanel() {
    $('status').textContent = statusText();
    $('undo').disabled = game.moves.length === 0;
    $('analyse').disabled = game.moves.length === 0;
    $('opponent').textContent = vsComputer ? 'Play with two players' : 'Play against computer';
    $('level-row').hidden = !vsComputer;

    for (const color of ['w', 'b']) {
      const el = $(`captured-${color}`);
      const taken = game.captured(color);
      el.replaceChildren(...taken.map((type) =>
        pieceElement({ color: ChessEngine.opposite(color), type })));
      el.setAttribute('aria-label', taken.map((type) => NAMES[type]).join(', ') || 'nothing');
    }

    const list = $('moves');
    const { sans } = game;
    const rows = [];
    for (let i = 0; i < sans.length; i += 2) {
      const row = document.createElement('li');
      row.append(moveCell(`${i / 2 + 1}.`, 'number'));
      for (const n of [i, i + 1]) {
        if (n < sans.length) row.append(moveCell(sans[n], n === sans.length - 1 ? 'current' : ''));
      }
      rows.push(row);
    }
    if (rows.length === 0) {
      const row = document.createElement('li');
      row.className = 'empty';
      row.textContent = 'Moves will appear here.';
      rows.push(row);
    }
    list.replaceChildren(...rows);
    list.scrollTop = list.scrollHeight;
  }

  function moveCell(text, className) {
    const el = document.createElement('span');
    el.className = className;
    el.textContent = text;
    return el;
  }

  // ---- Buttons ----

  $('undo').addEventListener('click', () => {
    game.undo();
    // Take back the player's move too, or the computer would just move again.
    if (computerToMove()) game.undo();
    gameChanged();
  });

  $('flip').addEventListener('click', () => {
    board.flipped = !board.flipped;
    saveSetting(FLIP_KEY, board.flipped ? 'yes' : 'no');
  });

  $('opponent').addEventListener('click', () => {
    vsComputer = !vsComputer;
    saveSetting(COMPUTER_KEY, vsComputer ? 'yes' : 'no');
    gameChanged();
  });

  $('level').replaceChildren(...LEVELS.map(({ name }) => new Option(name, name)));
  $('level').value = level.name;
  $('level').addEventListener('change', () => {
    level = LEVELS.find((l) => l.name === $('level').value);
    saveSetting(LEVEL_KEY, level.name);
    gameChanged();
  });

  // Hands the game to the analysis page as PGN.
  $('analyse').addEventListener('click', () => {
    const { over, winner } = game.status;
    const result = !over ? '*' : winner === 'w' ? '1-0' : winner === 'b' ? '0-1' : '1/2-1/2';
    const black = vsComputer ? `Stockfish (${level.name})` : 'Black';
    const moves = game.sans.map((san, i) => (i % 2 === 0 ? `${i / 2 + 1}. ` : '') + san).join(' ');
    const pgn = `[White "White"]\n[Black "${black}"]\n[Result "${result}"]\n\n${moves} ${result}`;
    try {
      sessionStorage.setItem('chess-analyse', pgn);
      location.href = 'index.html';
    } catch {
      $('engine-error').textContent = "Your browser is blocking storage, so the game can't be passed on.";
      $('engine-error').hidden = false;
    }
  });

  function startNewGame() {
    game.reset();
    gameChanged();
  }
  ChessBoard.closeOnOutsideClick(confirmDialog);
  $('new-game').addEventListener('click', () => {
    if (game.moves.length === 0 || game.status.over) {
      startNewGame();
    } else {
      confirmDialog.returnValue = '';
      confirmDialog.showModal();
    }
  });
  confirmDialog.addEventListener('close', () => {
    if (confirmDialog.returnValue === 'new') startNewGame();
  });

  board.flipped = readSetting(FLIP_KEY) === 'yes';
  gameChanged();
})();
