/* The analysis board: explore any position with Stockfish's best moves alongside. */
(() => {
  'use strict';

  const SAVE_KEY = 'chess-board';
  const LIMIT = 'nodes 3000000'; // how hard to think about each position
  const BEST_MOVES = 3;
  const LINE_LENGTH = 8; // moves of best play to show
  const TURN = 'turn'; // how a change of side is saved among the moves
  const EMPTY = Array(64).fill(null);
  const { pieceElement, COLORS, NAMES } = ChessBoard;
  const { opposite } = ChessEngine;
  const $ = (id) => document.getElementById(id);
  const startPosition = () => ChessEngine.fromFEN(ChessEngine.START_FEN);

  /*
   * The positions reached form a tree. A node's move is null if it was set up, or if
   * the side to move was changed there. next is the move last looked at from a node,
   * so the way forward is remembered.
   */
  let root = makeNode(null, null, startPosition());
  let current = root;
  let setup = null; // while setting up: { board, turn, castling, tool }
  let engine = null; // started when first needed
  let progress = null; // an unfinished result for the current position

  function makeNode(parent, move, position) {
    const legal = ChessEngine.legalMoves(position);
    const node = { parent, move, position, legal, status: ChessEngine.status(position, 1, legal),
      san: null, children: [], next: null, result: null };
    if (move) node.san = ChessNotation.toSan(move, parent.legal, node.status);
    if (parent) parent.children.push(node);
    return node;
  }

  const board = ChessBoard.create($('board'), {
    getView: () => (setup
      ? { position: { board: setup.board, turn: setup.turn }, lastMove: null }
      : { position: current.position, lastMove: current.move }),
    movesFrom: (sq) => (setup ? [] : current.legal.filter((m) => m.from === sq)),
    onMove: (move) => goTo(play(current, move)),
    isEditing: () => setup !== null,
    onDrop(piece, from, to) {
      if (from !== null) setup.board[from] = null;
      if (to !== null) setup.board[to] = piece;
      setupChanged();
    },
    onSquare(sq) {
      const { tool } = setup;
      if (!tool) return;
      const there = setup.board[sq];
      const same = there && tool.color === there.color && tool.type === there.type;
      setup.board[sq] = tool === 'erase' || same ? null : tool;
      setupChanged();
    },
  });

  function play(node, move) {
    const uci = ChessNotation.toUci(move);
    return node.children.find((child) => child.move && ChessNotation.toUci(child.move) === uci) ||
      makeNode(node, move, ChessEngine.applyMove(node.position, move));
  }

  // ---- Changing whose move it is ----

  function withOtherSide({ position }) {
    return {
      ...position,
      turn: opposite(position.turn),
      epSquare: null,
      halfmove: 0,
      fullmove: position.fullmove + (position.turn === 'b' ? 1 : 0),
    };
  }

  // A side can't be given the move while it is already giving check.
  const canSwitch = (node) => !ChessEngine.inCheck(node.position);

  function switchSide(node) {
    if (node.parent && !node.move && node.children.length === 0) {
      // Changing it straight back undoes the change.
      node.parent.children = node.parent.children.filter((child) => child !== node);
      node.parent.next = null;
      return node.parent;
    }
    if (!node.parent && node.children.length === 0) {
      root = makeNode(null, null, { ...withOtherSide(node), fullmove: node.position.fullmove });
      return root;
    }
    return node.children.find((child) => !child.move) || makeNode(node, null, withOtherSide(node));
  }

  for (const input of $('turn').querySelectorAll('input')) {
    input.addEventListener('change', () => goTo(switchSide(current)));
  }

  // ---- Moving through the positions ----

  function goTo(node) {
    current = node;
    if (node.parent) node.parent.next = node;
    progress = null;
    $('copy-message').textContent = '';
    if (engine) engine.cancel();
    board.reset();
    render();
    save();
    think();
  }

  function openPosition({ moves, positions }) {
    root = makeNode(null, null, positions[0]);
    let node = root;
    for (const move of moves) {
      node.next = play(node, move);
      node = node.next;
    }
    goTo(node);
  }

  // From the root, through the current position, to the end of the line.
  function shownPath() {
    const path = [];
    for (let node = current; node; node = node.parent) path.unshift(node);
    for (let node = current.next; node; node = node.next) path.push(node);
    return path;
  }

  function step(where) {
    if (setup) return;
    const path = shownPath();
    const target = {
      first: root, back: current.parent, forward: current.next, last: path[path.length - 1],
    }[where];
    if (target && target !== current) goTo(target);
  }
  for (const id of ['first', 'back', 'forward', 'last']) $(id).addEventListener('click', () => step(id));

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.target.closest('input, textarea, select, dialog')) return;
    const where = { ArrowLeft: 'back', ArrowRight: 'forward', Home: 'first', End: 'last' }[event.key];
    if (!where || setup) return;
    event.preventDefault();
    step(where);
  });

  $('flip').addEventListener('click', () => {
    board.flipped = !board.flipped;
    renderBest();
  });

  // ---- Remembering the board between visits ----

  function save() {
    const path = shownPath();
    const data = {
      fen: ChessEngine.toFEN(root.position),
      steps: path.slice(1).map(({ move }) => (move ? ChessNotation.toUci(move) : TURN)),
      at: path.indexOf(current),
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      // Storage is full or blocked; the board just won't be remembered.
    }
  }

  // Goes through the rules again, so bad data can't be loaded.
  function load() {
    try {
      const { fen, steps, at } = JSON.parse(localStorage.getItem(SAVE_KEY));
      root = makeNode(null, null, ChessNotation.readPosition(fen).positions[0]);
      const path = [root];
      for (const text of steps) {
        const node = path[path.length - 1];
        const move = text === TURN ? null : ChessNotation.fromUci(text, node.legal);
        if (text === TURN ? !canSwitch(node) : !move) throw new Error('Impossible saved move: ' + text);
        node.next = move ? play(node, move) : makeNode(node, null, withOtherSide(node));
        path.push(node.next);
      }
      return path[at] || root;
    } catch {
      root = makeNode(null, null, startPosition()); // nothing usable was saved
      return root;
    }
  }

  // ---- Asking Stockfish ----

  // Starts from the last position that wasn't reached by a move, and gives the moves
  // since then, so that Stockfish knows about repeated positions.
  function uciPosition(node) {
    const moves = [];
    let start = node;
    for (; start.move; start = start.parent) moves.unshift(ChessNotation.toUci(start.move));
    return `fen ${ChessEngine.toFEN(start.position)}${moves.length > 0 ? ` moves ${moves.join(' ')}` : ''}`;
  }

  async function think() {
    const node = current;
    if (setup || !$('show-best').checked || node.result) return;
    node.result = ChessAnalysis.finalResult(node.position);
    if (node.result) {
      renderBest();
      return;
    }
    $('engine-error').hidden = true;
    try {
      engine = engine || Stockfish.createEngine();
      const result = await engine.search({
        position: uciPosition(node),
        turn: node.position.turn,
        limit: LIMIT,
        lines: Math.min(BEST_MOVES, node.legal.length),
        onProgress(partial) {
          if (node !== current) return;
          progress = partial;
          renderBest();
        },
      });
      if (!result) return; // replaced by a newer question
      node.result = result;
      if (node === current) renderBest();
    } catch (error) {
      engine = null; // try a fresh one next time
      $('engine-error').textContent = error.message;
      $('engine-error').hidden = false;
    }
  }

  $('show-best').addEventListener('change', () => {
    if (engine) engine.cancel();
    progress = null;
    renderBest();
    think();
  });

  // ---- Drawing ----

  function element(name, className, text) {
    const el = document.createElement(name);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function button(className, text, onClick) {
    const el = element('button', className, text);
    el.type = 'button';
    el.addEventListener('click', onClick);
    return el;
  }

  function statusText({ status, position }) {
    switch (status.reason) {
      case 'checkmate': return `Checkmate. ${COLORS[status.winner]} wins`;
      case 'stalemate': return 'Draw by stalemate';
      case 'insufficient': return 'Draw: not enough pieces left to checkmate';
      default: return `${COLORS[position.turn]} to move${status.check ? ', in check' : ''}`;
    }
  }

  function render() {
    $('explore-view').hidden = setup !== null;
    $('setup-view').hidden = setup === null;
    document.querySelector('.steps').classList.toggle('practising', setup !== null);
    renderBest();
    if (setup) return;

    $('status').textContent = statusText(current);
    const { turn } = current.position;
    const stuck = !canSwitch(current);
    for (const input of $('turn').querySelectorAll('input')) {
      input.checked = input.value === turn;
      input.disabled = stuck && input.value !== turn;
    }
    $('turn-note').textContent = stuck && !current.status.over ? `${COLORS[turn]} must answer the check` : '';
    $('first').disabled = $('back').disabled = !current.parent;
    $('forward').disabled = $('last').disabled = !current.next;
    renderMoves();
  }

  // The parts that change while Stockfish is thinking.
  function renderBest() {
    const showing = !setup && $('show-best').checked;
    $('eval-bar').classList.toggle('concealed', !showing);
    const result = showing ? current.result || progress : null;
    ChessEvalBar.show(result, board.flipped);

    const lines = result ? result.lines || [{ score: result.score, line: result.line }] : [];
    const good = lines.map(({ score, line }) => ({
      score, line, move: ChessNotation.fromUci(line[0] || '', current.legal),
    })).filter(({ move }) => move);
    board.setArrows(good.map(({ move }) => move));

    $('depth').textContent = !showing || current.status.over ? ''
      : !result ? 'Thinking\u2026' : result === current.result ? `Depth ${result.depth}` : `Depth ${result.depth}, thinking\u2026`;
    $('lines').hidden = !showing;
    // Keep the keyboard's place when the lines are redrawn.
    const focused = [...$('lines').children].findIndex((item) => item.contains(document.activeElement));
    $('lines').replaceChildren(...good.map(({ score, line, move }) => {
      const el = button('line', '', () => goTo(play(current, move)));
      const text = ChessAnalysis.writeLine(current.position, line.slice(0, LINE_LENGTH));
      el.append(element('span', `line-score ${isWhiteAhead(score) ? 'w' : 'b'}`, lineScore(score)),
        element('span', 'line-moves', text));
      el.title = 'Play the first move of this line';
      const item = document.createElement('li');
      item.append(el);
      return item;
    }));
    if (focused >= 0 && $('lines').children[focused]) $('lines').children[focused].firstChild.focus();
  }

  const isWhiteAhead = (score) => ChessAnalysis.winPercent(score) >= 50;
  const lineScore = (score) => (score.mate && score.winner === 'b' ? '\u2212' : '') + ChessAnalysis.scoreText(score);

  const moveLabel = (node) => (node.move
    ? `${ChessNotation.moveNumber(node.parent.position)} ${node.san}` : `${COLORS[node.position.turn]} to move`);

  function moveButton(node, text) {
    const el = button('move', text, () => goTo(node));
    if (node === current) el.setAttribute('aria-current', 'true');
    return el;
  }

  function renderMoves() {
    const rows = [];
    let open = false; // whether the last row still has room for Black's move
    for (const node of shownPath().slice(1)) {
      if (!node.move) {
        const row = document.createElement('li');
        row.className = 'switched';
        row.append(moveButton(node, `${moveLabel(node)} instead`));
        rows.push(row);
        open = false;
        continue;
      }
      const { turn, fullmove } = node.parent.position;
      if (turn === 'w' || !open) {
        const row = document.createElement('li');
        row.append(element('span', 'number', `${fullmove}.`));
        if (turn === 'b') row.append(element('span', 'gap', '\u2026'));
        rows.push(row);
      }
      rows[rows.length - 1].append(moveButton(node, node.san));
      open = turn === 'w';
    }
    if (rows.length === 0) {
      const row = element('li', 'empty', 'Move the pieces to try things out.');
      rows.push(row);
    }
    const list = $('moves');
    list.replaceChildren(...rows);
    const marked = list.querySelector('[aria-current]');
    if (marked) {
      list.scrollTop = marked.offsetTop - list.offsetTop - (list.clientHeight - marked.offsetHeight) / 2;
    }

    const others = current.parent ? current.parent.children.filter((node) => node !== current) : [];
    $('tried').hidden = others.length === 0;
    $('tried').replaceChildren('Also tried here: ',
      ...others.flatMap((node) => [moveButton(node, moveLabel(node)), ' ']));
  }

  // ---- Setting up a position ----

  function openSetup() {
    if (engine) engine.cancel();
    const { position } = current;
    setup = { board: position.board.slice(), turn: position.turn, castling: position.castling, tool: null };
    board.reset();
    render();
    setupChanged();
  }

  function closeSetup() {
    setup = null;
    goTo(current);
  }

  // What was set up, with only the castling that the pieces allow.
  function setupPosition() {
    const possible = ChessNotation.possibleCastling(setup.board);
    return {
      board: setup.board,
      turn: setup.turn,
      castling: [...possible].filter((right) => setup.castling.includes(right)).join(''),
      epSquare: null,
      halfmove: 0,
      fullmove: 1,
    };
  }

  function setupChanged() {
    setup.board = setup.board.slice(); // the board compares arrays to see what moved
    const position = setupPosition();
    const possible = ChessNotation.possibleCastling(setup.board);
    for (const input of document.querySelectorAll('[name=setup-turn]')) input.checked = input.value === setup.turn;
    for (const input of $('castling').querySelectorAll('input')) {
      input.disabled = !possible.includes(input.value);
      input.checked = position.castling.includes(input.value);
    }
    for (const el of $('palette').children) el.setAttribute('aria-pressed', String(tools.get(el) === setup.tool));
    const problem = ChessNotation.findProblem(position);
    $('setup-problem').textContent = problem || '';
    $('setup-done').disabled = problem !== null;
    board.render();
  }

  const tools = new Map(); // from each palette button to what it places
  function addTool(tool, name, content) {
    const el = button('tool', '', () => {
      setup.tool = setup.tool === tool ? null : tool;
      setupChanged();
    });
    el.append(content);
    el.title = name;
    el.setAttribute('aria-label', name);
    if (tool !== 'erase') el.addEventListener('pointerdown', (event) => board.dragNew(event, tool));
    tools.set(el, tool);
    $('palette').append(el);
  }
  for (const color of ['w', 'b']) {
    for (const type of 'kqrbnp') {
      const piece = { color, type };
      addTool(piece, `${COLORS[color]} ${NAMES[type]}`, pieceElement(piece));
    }
  }
  addTool('erase', 'Remove pieces', 'Remove');

  for (const input of document.querySelectorAll('[name=setup-turn]')) {
    input.addEventListener('change', () => {
      setup.turn = input.value;
      setupChanged();
    });
  }
  $('castling').addEventListener('change', ({ target }) => {
    setup.castling = setup.castling.replace(target.value, '') + (target.checked ? target.value : '');
    setupChanged();
  });
  $('open-setup').addEventListener('click', openSetup);
  $('setup-cancel').addEventListener('click', closeSetup);
  $('setup-start').addEventListener('click', () => {
    const { board: pieces, turn, castling } = startPosition();
    Object.assign(setup, { board: pieces, turn, castling });
    setupChanged();
  });
  $('setup-clear').addEventListener('click', () => {
    Object.assign(setup, { board: EMPTY, castling: 'KQkq' });
    setupChanged();
  });
  $('setup-done').addEventListener('click', () => {
    const position = setupPosition();
    setup = null;
    openPosition({ moves: [], positions: [position] });
  });

  // ---- Importing, copying and starting again ----

  ChessBoard.closeOnOutsideClick($('import-dialog'));
  $('open-import').addEventListener('click', () => {
    $('import-text').value = '';
    $('import-error').textContent = '';
    $('import-dialog').showModal();
    $('import-text').focus();
  });
  $('import-cancel').addEventListener('click', () => $('import-dialog').close());
  $('import-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const text = $('import-text').value;
    try {
      if (/chess\.com\/|lichess\.org\//i.test(text) && !text.includes('[')) {
        throw new Error('Links can\u2019t be opened here. Paste the position or game itself, or open a Chess.com game link on the Analyze page.');
      }
      const opened = ChessNotation.readPosition(text);
      $('import-dialog').close();
      openPosition(opened);
    } catch (error) {
      $('import-error').textContent = error.message;
    }
  });

  $('copy').addEventListener('click', async () => {
    const fen = ChessEngine.toFEN(current.position);
    try {
      await navigator.clipboard.writeText(fen);
      $('copy-message').textContent = 'Position copied.';
    } catch {
      $('copy-message').textContent = fen; // to copy by hand
    }
  });

  const startAgain = () => openPosition({ moves: [], positions: [startPosition()] });
  ChessBoard.closeOnOutsideClick($('confirm-fresh'));
  $('fresh').addEventListener('click', () => {
    const untouched = root.children.length === 0 && ChessEngine.toFEN(root.position) === ChessEngine.START_FEN;
    if (untouched) return;
    $('confirm-fresh').returnValue = '';
    $('confirm-fresh').showModal();
  });
  $('confirm-fresh').addEventListener('close', () => {
    if ($('confirm-fresh').returnValue === 'fresh') startAgain();
  });

  goTo(load());
})();
