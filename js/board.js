/*
 * ChessBoard: draws a position and lets someone move the pieces by clicking,
 * dragging or using the keyboard. It is shared by the analysis and play pages.
 */
const ChessBoard = (() => {
  'use strict';

  const SLIDE_TIME = 160; // milliseconds for a piece to reach its square
  const PIECE_SIZE = 0.096; // of the board's width, as in style.css
  const SPARKS = { brilliant: 16, great: 9 }; // for moves worth celebrating
  const DRAG_DISTANCE = 5; // pixels the pointer must travel before a press becomes a drag
  const NAMES = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
  const COLORS = { w: 'White', b: 'Black' };
  // U+FE0E asks for a text symbol, so pawns aren't shown as emoji.
  const GLYPHS = {
    k: '\u265A\uFE0E', q: '\u265B\uFE0E', r: '\u265C\uFE0E',
    b: '\u265D\uFE0E', n: '\u265E\uFE0E', p: '\u265F\uFE0E',
  };

  function pieceElement({ color, type }) {
    const el = document.createElement('span');
    el.className = `piece ${color} type-${type}`;
    el.textContent = GLYPHS[type];
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  // Closes a dialog, with no value, when someone clicks outside it.
  function closeOnOutsideClick(dialog) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) dialog.close('');
    });
  }

  /*
   * getView() returns what to show: { position, lastMove, label }. The label of the
   * last move, if any, is { name, symbol }, and is drawn on the square it landed on.
   * movesFrom(square) returns the moves that may be made from a square now.
   * onMove(move) is called with the chosen move.
   *
   * For setting up a position, isEditing() returns true. Then any piece can be
   * dragged, onDrop(piece, from, to) is called with to as null if it left the board,
   * and onSquare(square) is called for clicks.
   */
  function create(boardEl, { getView, movesFrom, onMove, isEditing = () => false, onDrop, onSquare }) {
    let flipped = false;
    let selected = null; // square number, or null
    let focusIndex = 60; // place on screen, 0-63, that the Tab key lands on
    let usingKeyboard = true;
    let drag = null;
    let ignoreClick = false;
    let pendingPromotion = null;
    let arrows = [];
    let shown = null; // the board as last drawn, to tell what has moved
    let dropped = false; // a dragged piece is already where it should be

    // Converts between a place on screen and a square; it works in both directions.
    const orient = (n) => (flipped ? 63 - n : n);

    boardEl.classList.add('board');
    boardEl.setAttribute('role', 'group');
    boardEl.setAttribute('aria-label',
      'Chess board. Use the arrow keys to move between squares and Enter to choose one.');

    // ---- Drawing ----

    const squareEls = Array.from({ length: 64 }, () => {
      const el = document.createElement('button');
      el.type = 'button';
      boardEl.append(el);
      return el;
    });

    const svg = (name, attributes) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', name);
      for (const key of Object.keys(attributes)) el.setAttribute(key, attributes[key]);
      return el;
    };
    const arrowLayer = svg('svg', { class: 'arrows', viewBox: '0 0 8 8', 'aria-hidden': 'true' });
    const markLayer = document.createElement('div');
    markLayer.setAttribute('aria-hidden', 'true');
    boardEl.append(arrowLayer, markLayer);

    const canDrag = (sq) => (isEditing() ? getView().position.board[sq] !== null : movesFrom(sq).length > 0);

    function render() {
      const { position, lastMove, label = null } = getView();
      const targets = new Set(selected === null ? [] : movesFrom(selected).map((m) => m.to));
      const checked = ChessEngine.inCheck(position)
        ? ChessEngine.kingSquare(position.board, position.turn) : null;

      squareEls.forEach((el, index) => {
        const sq = orient(index);
        const piece = position.board[sq];
        const name = ChessEngine.squareName(sq);
        const isTarget = targets.has(sq);

        const classes = {
          light: (sq + Math.floor(sq / 8)) % 2 === 0,
          dark: (sq + Math.floor(sq / 8)) % 2 === 1,
          occupied: piece !== null,
          movable: canDrag(sq),
          selected: sq === selected,
          target: isTarget,
          last: lastMove !== null && (sq === lastMove.from || sq === lastMove.to),
          check: sq === checked,
          dragging: drag !== null && drag.ghost !== null && sq === drag.from,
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
      renderArrow();
      renderMark(lastMove, label);

      const before = shown;
      shown = { board: position.board, flipped };
      if (before && before.board !== shown.board && before.flipped === flipped && !dropped && ChessTheme.animated()) {
        for (const [from, to] of findSlides(before.board, shown.board)) slide(from, to);
      }
    }

    // Which pieces went where between two boards, as [from, to] pairs. Works forwards
    // and backwards, and finds nothing if the boards are more than a move apart.
    function findSlides(before, after) {
      const differs = (a, b) => (a && a.color + a.type) !== (b && b.color + b.type);
      const changed = after.map((_, sq) => sq).filter((sq) => differs(before[sq], after[sq]));
      if (changed.length > 4) return [];
      const left = changed.filter((sq) => before[sq]);
      return changed.filter((sq) => after[sq]).flatMap((to) => {
        const { color, type } = after[to];
        const from = left.find((sq) => sq !== to && before[sq].color === color && before[sq].type === type) ??
          left.find((sq) => sq !== to && before[sq].color === color && (before[sq].type === 'p' || type === 'p'));
        return from === undefined ? [] : [[from, to]];
      });
    }

    function slide(from, to) {
      const el = squareEls[orient(to)];
      const x = (orient(from) % 8) - (orient(to) % 8);
      const y = Math.floor(orient(from) / 8) - Math.floor(orient(to) / 8);
      const size = el.offsetWidth;
      el.classList.add('sliding');
      el.querySelector('.piece').animate(
        [{ transform: `translate(${x * size}px, ${y * size}px)` }, { transform: 'none' }],
        { duration: SLIDE_TIME, easing: 'ease-out' },
      ).onfinish = () => el.classList.remove('sliding');
    }

    // The symbol for a brilliant move, a blunder and so on, at the corner of the square.
    let marked = '';
    function renderMark(lastMove, label) {
      if (label) boardEl.dataset.label = label.name;
      else delete boardEl.dataset.label;
      const place = label ? orient(lastMove.to) : null;
      const key = label ? `${label.name} ${place}` : '';
      if (key === marked) return; // don't replay its animation
      marked = key;
      markLayer.replaceChildren();
      if (!label) return;
      const el = document.createElement('span');
      el.className = `mark-on-board badge ${label.name}`;
      el.textContent = label.symbol;
      el.style.left = `${Math.min(94.6, ((place % 8) + 1) * 12.5 - 3.2)}%`;
      el.style.top = `${Math.max(0.4, Math.floor(place / 8) * 12.5 - 1.8)}%`;
      markLayer.append(el);
      if (SPARKS[label.name] && ChessTheme.animated()) celebrate(place, label.name);
    }

    // Rings and sparks from the square, once the piece has arrived.
    function celebrate(place, name) {
      const burst = document.createElement('div');
      burst.className = `burst ${name}`;
      burst.style.left = `${(place % 8) * 12.5 + 6.25}%`;
      burst.style.top = `${Math.floor(place / 8) * 12.5 + 6.25}%`;
      markLayer.append(burst);
      const add = (className, frames, options) => {
        const el = document.createElement('span');
        el.className = className;
        burst.append(el);
        return el.animate(frames, { delay: SLIDE_TIME, fill: 'both', ...options });
      };

      const rings = name === 'brilliant' ? 2 : 1;
      for (let i = 0; i < rings; i++) {
        add('ring', [
          { transform: 'translate(-50%, -50%) scale(0.3)', opacity: 1 },
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
        ], { duration: 750, delay: SLIDE_TIME + i * 150, easing: 'ease-out' });
      }
      let last;
      for (let i = 0; i < SPARKS[name]; i++) {
        const angle = (i / SPARKS[name]) * 2 * Math.PI;
        const reach = i % 2 === 0 ? 13 : 9; // in hundredths of the board's width
        const x = Math.cos(angle) * reach;
        const y = Math.sin(angle) * reach;
        last = add('spark', [
          { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
          { transform: `translate(-50%, -50%) translate(${x * 0.8}cqw, ${y * 0.8}cqw) scale(1)`, opacity: 1, offset: 0.7 },
          { transform: `translate(-50%, -50%) translate(${x}cqw, ${y}cqw) scale(0)`, opacity: 1 },
        ], { duration: 900, easing: 'cubic-bezier(0.2, 0.6, 0.5, 1)' });
      }
      last.onfinish = () => burst.remove();
      const piece = squareEls[place].querySelector('.piece');
      if (piece) {
        // On top of the sliding animation, which moves the same piece.
        piece.animate([{ scale: 1 }, { scale: 1.28 }, { scale: 0.94 }, { scale: 1 }],
          { duration: 420, delay: SLIDE_TIME, easing: 'ease-out' });
      }
    }

    function coordinate(kind, text) {
      const el = document.createElement('span');
      el.className = `coord ${kind}`;
      el.textContent = text;
      el.setAttribute('aria-hidden', 'true');
      return el;
    }

    function renderArrow() {
      arrowLayer.replaceChildren(...arrows.map(drawArrow));
    }

    function drawArrow(arrow, rank) {
      const center = (sq) => ({ x: (orient(sq) % 8) + 0.5, y: Math.floor(orient(sq) / 8) + 0.5 });
      const from = center(arrow.from);
      const to = center(arrow.to);
      const length = Math.hypot(to.x - from.x, to.y - from.y);
      const x = (to.x - from.x) / length;
      const y = (to.y - from.y) / length;
      const neck = { x: to.x - x * 0.38, y: to.y - y * 0.38 };
      const group = svg('g', { class: `arrow-${rank + 1} ${arrow.kind || ''}` });
      group.append(
        svg('line', { x1: from.x + x * 0.3, y1: from.y + y * 0.3, x2: neck.x, y2: neck.y }),
        svg('polygon', {
          points: [
            [to.x, to.y],
            [neck.x - y * 0.22, neck.y + x * 0.22],
            [neck.x + y * 0.22, neck.y - x * 0.22],
          ].map((point) => point.join(',')).join(' '),
        }),
      );
      return group;
    }

    // ---- Making moves ----

    function select(sq) {
      selected = sq !== null && movesFrom(sq).length > 0 ? sq : null;
      render();
    }

    // Returns true if the move is allowed, even if it still needs a promotion choice.
    function attemptMove(from, to) {
      const options = movesFrom(from).filter((m) => m.to === to);
      if (options.length === 0) return false;
      if (options[0].promotion) {
        askPromotion(options);
      } else {
        selected = null;
        onMove(options[0]);
      }
      return true;
    }

    const promotionDialog = document.createElement('dialog');
    promotionDialog.id = 'promotion';
    promotionDialog.setAttribute('aria-labelledby', 'promotion-title');
    const promotionForm = document.createElement('form');
    promotionForm.method = 'dialog';
    const promotionTitle = document.createElement('h2');
    promotionTitle.id = 'promotion-title';
    promotionTitle.textContent = 'Promote pawn to';
    const promotionChoices = document.createElement('div');
    promotionChoices.id = 'promotion-choices';
    promotionForm.append(promotionTitle, promotionChoices);
    promotionDialog.append(promotionForm);
    document.body.append(promotionDialog);
    closeOnOutsideClick(promotionDialog);

    function askPromotion(options) {
      pendingPromotion = options;
      promotionChoices.replaceChildren(...options.map(({ piece, promotion }) => {
        const button = document.createElement('button');
        button.value = promotion;
        button.setAttribute('aria-label', NAMES[promotion]);
        button.title = NAMES[promotion];
        button.append(pieceElement({ color: piece.color, type: promotion }));
        return button;
      }));
      promotionDialog.returnValue = '';
      promotionDialog.showModal();
    }

    // Escape or a click outside closes the dialog with no value, cancelling the move.
    promotionDialog.addEventListener('close', () => {
      const move = pendingPromotion.find((m) => m.promotion === promotionDialog.returnValue);
      selected = null;
      if (move) onMove(move);
      else render();
    });

    // ---- Clicking and keyboard ----

    boardEl.addEventListener('click', (event) => {
      if (ignoreClick) return;
      const index = squareEls.indexOf(event.target.closest('.square'));
      if (index === -1) return;
      focusIndex = index;
      const sq = orient(index);
      if (isEditing()) onSquare(sq);
      else if (sq === selected) select(null);
      else if (selected === null || !attemptMove(selected, sq)) select(sq);
    });

    // After a mouse click, the arrow keys are left free for the page to use.
    boardEl.addEventListener('pointerdown', () => { usingKeyboard = false; });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') usingKeyboard = true;
    });

    boardEl.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        select(null);
        return;
      }
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (!step || !usingKeyboard) return;
      event.preventDefault();
      event.stopPropagation();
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
      if (sq !== null && canDrag(sq)) pickUp(event, getView().position.board[sq], sq);
    });

    // from is null for a piece that comes from outside the board.
    function pickUp(event, piece, from) {
      drag = { id: event.pointerId, piece, from, x: event.clientX, y: event.clientY, ghost: null };
    }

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
      drag.ghost = pieceElement(drag.piece);
      drag.ghost.classList.add('ghost');
      drag.ghost.style.fontSize = `${boardEl.clientWidth * PIECE_SIZE}px`;
      document.body.append(drag.ghost);
      select(drag.from);
    }

    function endDrag(event, drop) {
      if (!drag || event.pointerId !== drag.id) return;
      const { from, ghost, piece } = drag;
      drag = null;
      if (!ghost) return; // A plain click; the click handler deals with it.
      ghost.remove();
      // The browser may send a click straight after the drop.
      ignoreClick = true;
      setTimeout(() => { ignoreClick = false; }, 0);

      const to = drop ? squareAt(event) : null;
      dropped = true;
      if (isEditing()) {
        if (drop && (to !== null || from !== null)) onDrop(piece, from, to);
        render();
      } else if (to === null || !attemptMove(from, to)) {
        select(null);
      }
      dropped = false;
    }
    window.addEventListener('pointerup', (event) => endDrag(event, true));
    window.addEventListener('pointercancel', (event) => endDrag(event, false));

    // Forgets any half-made move, because the position has changed.
    function reset() {
      if (drag && drag.ghost) drag.ghost.remove();
      drag = null;
      selected = null;
      render();
    }

    return {
      render,
      reset,
      get flipped() { return flipped; },
      set flipped(value) {
        flipped = value;
        reset();
      },
      // Points from one square to another; null removes the arrow.
      setArrow(move) {
        arrows = move ? [move] : [];
        renderArrow();
      },
      // Several arrows, with the most important first. Each may have a kind: 'danger'
      // or 'reward'.
      setArrows(moves) {
        arrows = moves;
        renderArrow();
      },
      // Starts dragging a new piece onto the board, from a pointerdown elsewhere.
      dragNew(event, piece) {
        if (event.button === 0 && !drag) pickUp(event, piece, null);
      },
    };
  }

  return { create, pieceElement, closeOnOutsideClick, NAMES, COLORS };
})();
