/* Draws the game and handles input. All rules live in ChessEngine and ChessGame. */
(() => {
  'use strict';

  const FLIP_KEY = 'chess-flipped';
  const COMPUTER_KEY = 'chess-computer';
  const COMPUTER_COLOR = 'b';
  const COMPUTER_DELAY = 500; // milliseconds, so its move is easy to follow
  const DRAG_DISTANCE = 5; // pixels the pointer must travel before a press becomes a drag
  const NAMES = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
  const COLORS = { w: 'White', b: 'Black' };
  // U+FE0E asks for a text symbol, so pawns aren't shown as emoji.
  const GLYPHS = {
    k: '\u265A\uFE0E', q: '\u265B\uFE0E', r: '\u265C\uFE0E',
    b: '\u265D\uFE0E', n: '\u265E\uFE0E', p: '\u265F\uFE0E',
  };

  const $ = (id) => document.getElementById(id);
  const boardEl = $('board');
  const promotionDialog = $('promotion');
  const confirmDialog = $('confirm-new');

  // Browsers can refuse access to storage, for example in private windows.
  const storage = (() => {
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  })();

  const game = ChessGame.create({ storage });
  let flipped = readSetting(FLIP_KEY);
  let vsComputer = readSetting(COMPUTER_KEY);
  let computerTimer = null;
  let selected = null; // square number, or null
  let focusIndex = 60; // place on screen, 0-63, that the Tab key lands on
  let drag = null;
  let ignoreClick = false;
  let pendingPromotion = null;

  function readSetting(key) {
    try {
      return storage !== null && storage.getItem(key) === 'yes';
    } catch {
      return false;
    }
  }

  function saveSetting(key, on) {
    try {
      if (storage) storage.setItem(key, on ? 'yes' : 'no');
    } catch {
      // The setting still applies; it just won't be remembered.
    }
  }

  // Converts between a place on screen and a square; it works in both directions.
  const orient = (n) => (flipped ? 63 - n : n);

  function pieceElement({ color, type }) {
    const el = document.createElement('span');
    el.className = `piece ${color}`;
    el.textContent = GLYPHS[type];
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  // ---- Drawing ----

  const squareEls = Array.from({ length: 64 }, () => {
    const el = document.createElement('button');
    el.type = 'button';
    boardEl.append(el);
    return el;
  });

  function render() {
    renderBoard();
    renderPanel();
  }

  function renderBoard() {
    const { position, status, lastMove } = game;
    const targets = new Set(selected === null ? [] : game.movesFrom(selected).map((m) => m.to));
    const checked = status.check ? ChessEngine.kingSquare(position.board, position.turn) : null;

    squareEls.forEach((el, index) => {
      const sq = orient(index);
      const piece = position.board[sq];
      const name = ChessEngine.squareName(sq);
      const isTarget = targets.has(sq);

      const classes = {
        light: (sq + Math.floor(sq / 8)) % 2 === 0,
        dark: (sq + Math.floor(sq / 8)) % 2 === 1,
        occupied: piece !== null,
        movable: playerMovesFrom(sq).length > 0,
        selected: sq === selected,
        target: isTarget,
        last: lastMove !== null && (sq === lastMove.from || sq === lastMove.to),
        check: sq === checked,
      };
      el.className = ['square', ...Object.keys(classes).filter((c) => classes[c])].join(' ');
      el.tabIndex = index === focusIndex ? 0 : -1;
      el.setAttribute('aria-label', [
        name,
        piece && `${COLORS[piece.color].toLowerCase()} ${NAMES[piece.type]}`,
        sq === selected && 'selected',
        isTarget && (piece ? 'can capture' : 'can move here'),
        sq === checked && 'in check',
      ].filter(Boolean).join(', '));

      el.replaceChildren();
      if (index % 8 === 0) el.append(coordinate('rank', name[1]));
      if (index >= 56) el.append(coordinate('file', name[0]));
      if (piece) el.append(pieceElement(piece));
    });
  }

  function coordinate(kind, text) {
    const el = document.createElement('span');
    el.className = `coord ${kind}`;
    el.textContent = text;
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  function statusText() {
    const { status, position } = game;
    switch (status.reason) {
      case 'checkmate': return `Checkmate. ${COLORS[status.winner]} wins`;
      case 'stalemate': return 'Draw by stalemate';
      case 'insufficient': return 'Draw: not enough pieces left to checkmate';
      case 'repetition': return 'Draw: same position three times';
      case 'fifty': return 'Draw: 50 moves without a capture or pawn move';
      default:
        if (computerToMove()) return `Computer is thinking${status.check ? ', in check' : ''}`;
        return `${COLORS[position.turn]} to move${status.check ? ', in check' : ''}`;
    }
  }

  function renderPanel() {
    $('status').textContent = statusText();
    $('undo').disabled = game.moves.length === 0;
    $('opponent').textContent = vsComputer ? 'Play with two players' : 'Play against computer';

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

  // ---- Making moves ----

  function computerToMove() {
    return vsComputer && !game.status.over && game.position.turn === COMPUTER_COLOR;
  }

  // The moves the person at the board may make now: none on the computer's turn.
  function playerMovesFrom(sq) {
    return computerToMove() ? [] : game.movesFrom(sq);
  }

  // Call after anything that changes the game or the opponent. Any waiting computer
  // move is cancelled first, since it would be played on whatever board is there now.
  function gameChanged() {
    clearTimeout(computerTimer);
    select(null);
    if (computerToMove()) computerTimer = setTimeout(playComputerMove, COMPUTER_DELAY);
  }

  function playComputerMove() {
    const move = ChessAI.chooseMove(game.position);
    if (!move || !game.play(move.from, move.to, move.promotion)) {
      console.error('ChessAI.chooseMove did not return a legal move:', move);
      return;
    }
    gameChanged();
  }

  function select(sq) {
    selected = sq !== null && playerMovesFrom(sq).length > 0 ? sq : null;
    render();
  }

  // Returns true if the move is legal, even if it still needs a promotion choice.
  function attemptMove(from, to) {
    const options = playerMovesFrom(from).filter((m) => m.to === to);
    if (options.length === 0) return false;
    if (options[0].promotion) {
      askPromotion(from, to);
    } else {
      game.play(from, to);
      gameChanged();
    }
    return true;
  }

  function askPromotion(from, to) {
    pendingPromotion = { from, to };
    const color = game.position.turn;
    $('promotion-choices').replaceChildren(...ChessEngine.PROMOTIONS.map((type) => {
      const button = document.createElement('button');
      button.value = type;
      button.setAttribute('aria-label', NAMES[type]);
      button.title = NAMES[type];
      button.append(pieceElement({ color, type }));
      return button;
    }));
    promotionDialog.returnValue = '';
    promotionDialog.showModal();
  }

  // Escape or a click outside closes the dialog with no value, cancelling the move.
  promotionDialog.addEventListener('close', () => {
    const { from, to } = pendingPromotion;
    if (promotionDialog.returnValue) game.play(from, to, promotionDialog.returnValue);
    gameChanged();
  });
  for (const dialog of [promotionDialog, confirmDialog]) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) dialog.close('');
    });
  }

  // ---- Clicking and keyboard ----

  boardEl.addEventListener('click', (event) => {
    if (ignoreClick) return;
    const index = squareEls.indexOf(event.target.closest('.square'));
    if (index === -1) return;
    focusIndex = index;
    const sq = orient(index);
    if (sq === selected) select(null);
    else if (selected === null || !attemptMove(selected, sq)) select(sq);
  });

  boardEl.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      select(null);
      return;
    }
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!step) return;
    event.preventDefault();
    const col = (focusIndex % 8) + step[0];
    const row = Math.floor(focusIndex / 8) + step[1];
    if (col < 0 || col > 7 || row < 0 || row > 7) return;
    squareEls[focusIndex].tabIndex = -1;
    focusIndex = row * 8 + col;
    squareEls[focusIndex].tabIndex = 0;
    squareEls[focusIndex].focus();
  });

  // ---- Dragging ----

  function squareAt(event) {
    const el = document.elementFromPoint(event.clientX, event.clientY);
    const index = squareEls.indexOf(el && el.closest('.square'));
    return index === -1 ? null : orient(index);
  }

  boardEl.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || drag) return;
    const sq = squareAt(event);
    if (sq === null || playerMovesFrom(sq).length === 0) return;
    drag = { id: event.pointerId, from: sq, x: event.clientX, y: event.clientY, ghost: null };
  });

  window.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.ghost) {
      const distance = Math.hypot(event.clientX - drag.x, event.clientY - drag.y);
      if (distance < DRAG_DISTANCE) return;
      startDrag();
    }
    drag.ghost.style.left = `${event.clientX}px`;
    drag.ghost.style.top = `${event.clientY}px`;
    const over = squareAt(event);
    squareEls.forEach((el, index) => el.classList.toggle('hover', orient(index) === over));
  });

  function startDrag() {
    select(drag.from);
    const origin = squareEls[orient(drag.from)];
    origin.classList.add('dragging');
    drag.ghost = pieceElement(game.position.board[drag.from]);
    drag.ghost.classList.add('ghost');
    drag.ghost.style.fontSize = getComputedStyle(origin.querySelector('.piece')).fontSize;
    document.body.append(drag.ghost);
  }

  function endDrag(event, drop) {
    if (!drag || event.pointerId !== drag.id) return;
    const { from, ghost } = drag;
    drag = null;
    if (!ghost) return; // A plain click; the click handler deals with it.
    ghost.remove();
    // The browser may send a click straight after the drop.
    ignoreClick = true;
    setTimeout(() => { ignoreClick = false; }, 0);

    const to = drop ? squareAt(event) : null;
    if (to === null || !attemptMove(from, to)) select(null);
  }
  window.addEventListener('pointerup', (event) => endDrag(event, true));
  window.addEventListener('pointercancel', (event) => endDrag(event, false));

  // ---- Buttons ----

  $('undo').addEventListener('click', () => {
    game.undo();
    // Take back the player's move too, or the computer would just move again.
    if (computerToMove()) game.undo();
    gameChanged();
  });

  $('flip').addEventListener('click', () => {
    flipped = !flipped;
    saveSetting(FLIP_KEY, flipped);
    render();
  });

  $('opponent').addEventListener('click', () => {
    vsComputer = !vsComputer;
    saveSetting(COMPUTER_KEY, vsComputer);
    gameChanged();
  });

  function startNewGame() {
    game.reset();
    gameChanged();
  }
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

  gameChanged();
})();
