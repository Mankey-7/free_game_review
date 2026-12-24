/* The analysis page: loads a game, has Stockfish check it, and shows what it found. */
(() => {
  'use strict';

  const LIMIT = 'nodes 400000'; // how hard to think about each position
  const CLOSE_LIMIT = 'nodes 1000000'; // the same, for moves that are hard to judge
  const LINE_LENGTH = 8; // moves of best play to show
  const MAX_LISTED = 200;
  const MORE_GAMES = 20; // how many to find before a search for older games pauses
  const USERNAME_KEY = 'chess-username';
  const REPLY_DELAY = 600; // milliseconds before the opponent's reply in practice
  const WALK_STEP = 170; // milliseconds between moves while showing the analysis at work
  // Which of them are bad is up to ChessAnalysis.
  const SYMBOLS = { brilliant: '!!', great: '!', miss: '\u2715', inaccuracy: '?!', mistake: '?', blunder: '??' };
  const PHRASES = {
    brilliant: 'brilliant', great: 'a great move', miss: 'a missed chance',
    inaccuracy: 'an inaccuracy', mistake: 'a mistake', blunder: 'a blunder',
  };
  const { COLORS, NAMES } = ChessBoard;
  const { describeScore } = ChessAnalysis;
  const writeLine = (position, line) => ChessAnalysis.writeLine(position, line.slice(0, LINE_LENGTH));
  const $ = (id) => document.getElementById(id);

  const START = { moves: [], positions: [ChessEngine.fromFEN(ChessEngine.START_FEN)] };
  let tree = ChessAnalysis.createTree(START);
  let current = tree.main[0]; // the move being looked at
  let view = 'load'; // 'load', 'review' or 'practice'
  let job = null; // the whole-game analysis while it runs
  let extra = null; // progress of the questions after the first pass: { done, total, from, text }
  let engine = null; // for single positions, started when first needed
  let progress = null; // an unfinished result for the current position
  let practice = null;
  let why = null; // the steps being shown to explain a good move: { steps, index }
  let openedGame = null; // as read from the PGN, for exporting
  let players = null; // { w: { name, rating, score }, b: ... } once a game is open
  let walkTimer = null;
  let stale = true; // whether the move list, graph and summary need drawing again
  let playerColor = 'w'; // whose mistakes to practice first
  let loadNumber = 0; // goes up with each request, so late replies can be ignored

  let legal = { position: null, moves: [] }; // the board asks about every square
  const board = ChessBoard.create($('board'), {
    getView: () => (why && why.index > 0
      ? { position: why.steps[why.index].position, lastMove: why.steps[why.index].move }
      : { position: current.position, lastMove: current.move, label: boardLabel() }),
    movesFrom(sq) {
      const waiting = practice !== null && practice.state !== 'guess';
      if (view === 'load' || waiting || job || why) return [];
      if (legal.position !== current.position) {
        legal = { position: current.position, moves: ChessEngine.legalMoves(current.position) };
      }
      return legal.moves.filter((m) => m.from === sq);
    },
    onMove(move) {
      if (view === 'practice') guess(move);
      else goTo(tree.add(current, move));
    },
  });
  const graph = ChessGraph.create($('plot'), (index) => goTo(tree.main[index]));

  function element(name, className, text) {
    const el = document.createElement(name);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function setView(name) {
    view = name;
    if (name !== 'review') why = null;
    for (const other of ['load', 'review', 'practice']) $(`${other}-view`).hidden = other !== name;
    document.querySelector('.steps').classList.toggle('practising', name !== 'review');
    $('eval-bar').classList.toggle('concealed', name !== 'review' || job !== null);
  }

  // ---- Players ----

  function readPlayers({ headers, result }) {
    const ending = result === '*' ? headers.Result : result;
    const [white, black] = { '1-0': ['1', '0'], '0-1': ['0', '1'], '1/2-1/2': ['\u00BD', '\u00BD'] }[ending] || ['', ''];
    const rating = (text) => (/^\d+$/.test(text) && text !== '0' ? text : '');
    return {
      w: { name: headers.White || 'White', rating: rating(headers.WhiteElo), score: white },
      b: { name: headers.Black || 'Black', rating: rating(headers.BlackElo), score: black },
    };
  }

  function renderPlayers() {
    const colors = board.flipped ? { top: 'w', bottom: 'b' } : { top: 'b', bottom: 'w' };
    for (const [place, color] of Object.entries(colors)) {
      const { name, rating, score } = players ? players[color] : { name: COLORS[color] };
      const disc = element('span', `disc ${color}`, '');
      disc.title = COLORS[color];
      $(`player-${place}`).replaceChildren(disc, element('span', 'name', name),
        element('span', 'muted', rating ? `(${rating})` : ''), element('span', 'score', score || ''));
    }
  }

  function setFlipped(value) {
    board.flipped = value;
    renderPlayers();
  }

  // ---- Choosing a game ----

  function showMessage(text, isError = false) {
    $('load-message').textContent = text;
    $('load-message').classList.toggle('error', isError);
  }

  function listGames(items) {
    $('games').replaceChildren(...items.slice(0, MAX_LISTED).map(({ title, details, open }) => {
      const button = element('button', 'game', '');
      button.type = 'button';
      button.append(element('span', '', title), element('span', 'muted', details));
      button.addEventListener('click', open);
      const item = document.createElement('li');
      item.append(button);
      return item;
    }));
  }

  // The games of the player last looked up on Chess.com, or null if something else is listed.
  let found = null;
  let isSearching = false; // for older games

  function clearGames() {
    found = null;
    isSearching = false;
    $('filters').hidden = true;
    listGames([]);
  }

  const matchingGames = () =>
    ChessCom.filterGames(found.games, { opponent: $('opponent').value, time: $('time-control').value });

  function renderFound() {
    const { games, since, hasMore } = found;
    const matches = matchingGames();
    const [year, month] = since.split('/');
    const date = new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const isFiltered = $('opponent').value.trim() !== '' || $('time-control').value !== '';
    const count = isFiltered ? `${matches.length} of ${games.length} games match`
      : games.length === 1 ? '1 game' : `${games.length} games`;
    showMessage(`${isSearching ? 'Searching\u2026 ' : ''}${count}, going back to ${date}.` +
      (matches.length > MAX_LISTED ? ` The newest ${MAX_LISTED} are listed.` : ''));
    $('search-older').hidden = !hasMore && !isSearching;
    $('search-older').textContent = isSearching ? 'Stop searching' : 'Search older games';
    listGames(matches.map((game) => ({
      title: `${game.white} vs ${game.black}`,
      details: [game.result, game.date.toLocaleDateString(), game.time].join(', '),
      open: () => attempt(() => openGame(ChessNotation.readPGN(game.pgn)[0], game.color)),
    })));
  }

  // Offers the time controls this player has used, keeping the one that was chosen.
  function renderTimeControls() {
    const select = $('time-control');
    const chosen = select.value;
    select.replaceChildren(new Option('Any', ''), ...ChessCom.timeControls(found.games).map(({ timeClass, controls }) => {
      const group = document.createElement('optgroup');
      group.label = timeClass[0].toUpperCase() + timeClass.slice(1);
      group.append(new Option(`All ${timeClass}`, timeClass), ...controls.map(({ value, text }) => new Option(text, value)));
      return group;
    }));
    select.value = chosen;
    if (select.selectedIndex < 0) select.value = '';
  }

  // Goes back a month at a time until there are some more games that match.
  async function searchOlder() {
    const search = found;
    const enough = matchingGames().length + MORE_GAMES;
    isSearching = true;
    renderFound();
    try {
      while (search.hasMore && isSearching && matchingGames().length < enough) {
        await search.loadMonth();
        if (search !== found) return;
        renderTimeControls();
        renderFound();
      }
      isSearching = false;
      renderFound();
    } catch (error) {
      if (search !== found) return;
      isSearching = false;
      renderFound();
      showMessage(error.message, true);
    }
  }

  $('opponent').addEventListener('input', renderFound);
  $('time-control').addEventListener('change', renderFound);
  $('filters').addEventListener('submit', (event) => {
    event.preventDefault();
    if (isSearching) {
      isSearching = false;
      renderFound();
    } else if (found.hasMore) {
      searchOlder();
    }
  });

  // Runs something that may fail because of the game itself, and says why.
  function attempt(run) {
    try {
      run();
    } catch (error) {
      showMessage(error.message, true);
    }
  }

  function openPGN(text) {
    if (openPastedLink($('pgn'), text)) return;
    loadNumber++;
    clearGames();
    showMessage('');
    attempt(() => {
      const games = ChessNotation.readPGN(text);
      if (games.length === 0) throw new Error('Paste a game first, or open a PGN file.');
      if (games.length === 1) {
        openGame(games[0]);
        return;
      }
      showMessage(games.length > MAX_LISTED
        ? `Found ${games.length} games. The first ${MAX_LISTED} are listed.`
        : `Found ${games.length} games. Choose one.`);
      listGames(games.map((game) => ({
        title: `${game.headers.White || 'White'} vs ${game.headers.Black || 'Black'}`,
        details: [game.result, game.headers.Date, `${Math.ceil(game.sans.length / 2)} moves`].filter(Boolean).join(', '),
        open: () => attempt(() => openGame(game)),
      })));
    });
  }

  function openGame(game, color = 'w') {
    const played = ChessNotation.playOut(game);
    if (played.moves.length === 0) throw new Error('This game has no moves to analyze.');
    const { White = 'White', Black = 'Black', Date: date, Event: event } = game.headers;

    tree = ChessAnalysis.createTree(played, ChessOpenings);
    current = tree.main[0];
    progress = null;
    playerColor = color;
    players = readPlayers(game);
    openedGame = game;
    $('players').textContent = `${White} vs ${Black}`;
    $('opening').textContent = ChessAnalysis.openingOf(tree.main[tree.main.length - 1]);
    $('details').textContent = [game.result === '*' ? null : game.result, date, event]
      .filter((part) => part && !part.startsWith('?')).join(', ');
    if (found) renderFound(); // ready for choosing another
    else showMessage('');
    setView('review');
    setFlipped(color === 'b');
    analyzeGame();
    goTo(tree.main[0]);
  }

  $('pgn-form').addEventListener('submit', (event) => {
    event.preventDefault();
    openPGN($('pgn').value);
  });
  $('choose-file').addEventListener('click', () => $('file').click());
  $('file').addEventListener('change', async () => {
    const [file] = $('file').files;
    if (!file) return;
    const number = ++loadNumber;
    try {
      const text = await file.text();
      if (number === loadNumber) openPGN(text);
    } catch {
      showMessage("That file couldn't be read.", true);
    }
    $('file').value = ''; // so the same file can be chosen again
  });

  $('chesscom-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (openPastedLink($('username'), $('username').value)) return;
    const number = ++loadNumber;
    clearGames();
    showMessage('Fetching games from Chess.com…');
    try {
      const games = await ChessCom.findGames($('username').value);
      if (number !== loadNumber) return;
      rememberUsername($('username').value);
      found = games;
      $('opponent').value = '';
      $('time-control').value = '';
      $('filters').hidden = false;
      renderTimeControls();
      renderFound();
    } catch (error) {
      if (number === loadNumber) showMessage(error.message, true);
    }
  });

  // Handles a game link pasted into another box. Returns whether it was one.
  function openPastedLink(box, text) {
    if (!ChessCom.readLink(text)) return false;
    $('link').value = text.trim();
    box.value = '';
    openLink();
    return true;
  }

  async function openLink() {
    const number = ++loadNumber;
    clearGames();
    const link = ChessCom.readLink($('link').value);
    if (!link) {
      showMessage('That isn\u2019t a Chess.com game link. It should look like chess.com/game/live/123456.', true);
      return;
    }
    const username = link.username || $('username').value.trim();
    if (!username) {
      showMessage('Enter the username of either player, then press Analyze again.', true);
      $('username').focus();
      return;
    }
    showMessage('Looking for the game on Chess.com…');
    try {
      const game = await ChessCom.gameByLink(link, username, {
        onMonth(month) {
          if (number === loadNumber) showMessage(`Looking for the game on Chess.com, in ${month}…`);
        },
      });
      if (number !== loadNumber) return;
      rememberUsername(username);
      openGame(ChessNotation.readPGN(game.pgn)[0], game.color);
      $('link').value = '';
    } catch (error) {
      if (number === loadNumber) showMessage(error.message, true);
    }
  }
  $('link-form').addEventListener('submit', (event) => {
    event.preventDefault();
    openLink();
  });

  function rememberUsername(name) {
    $('username').value = name.trim();
    try {
      localStorage.setItem(USERNAME_KEY, name.trim());
    } catch {
      // It just won't be filled in next time.
    }
  }
  try {
    $('username').value = localStorage.getItem(USERNAME_KEY) || '';
  } catch {
    // Storage is blocked.
  }

  $('another').addEventListener('click', () => {
    stopAnalysis();
    if (engine) engine.cancel();
    tree = ChessAnalysis.createTree(START);
    current = tree.main[0];
    players = null;
    renderPlayers();
    setView('load');
    render();
    board.reset();
  });

  // ---- Asking Stockfish ----

  const question = (node) => ({
    position: ChessAnalysis.uciPosition(node), turn: node.position.turn, limit: LIMIT,
  });

  function showError(error) {
    $('analysis-error').textContent = error.message;
    $('analysis-error').hidden = false;
  }

  function stopAnalysis() {
    if (job) job.cancel();
    job = null;
    extra = null;
    clearTimeout(walkTimer);
    walkTimer = null;
    stale = true;
  }

  // While Stockfish works, the board steps through the moves it has finished with.
  // Nothing it found is shown until the end.
  function walk() {
    if (walkTimer || !job) return;
    const next = tree.main[tree.main.indexOf(current) + 1];
    if (!next || !current.result) return;
    walkTimer = setTimeout(() => {
      walkTimer = null;
      if (!job) return;
      current = next;
      board.reset();
      markCurrentMove();
      walk();
    }, WALK_STEP);
  }

  async function analyzeGame() {
    stopAnalysis();
    $('analysis-error').hidden = true;
    const { main } = tree;
    for (const node of main) node.result = ChessAnalysis.finalResult(node.position);
    const waiting = main.filter((node) => !node.result);
    let mine = null;
    // Resolves to false if it was cancelled or another game was opened meanwhile.
    const run = async (questions, onResult) => {
      const search = mine = job = Stockfish.searchAll(questions, onResult);
      return await search.finished && job === search;
    };
    try {
      const finished = await run(waiting.map(question), (index, result) => {
        waiting[index].result = waiting[index].result || result;
        renderProgress();
        walk();
      });
      if (finished) {
        ChessAnalysis.keepMates(main);
        if (await recheck(main, run)) await askExtras(main, run);
      }
    } catch (error) {
      if (job === mine) showError(error);
    }
    if (job !== mine) return;
    stopAnalysis();
    goTo(main[0]);
  }

  // Looks harder at moves that are nearly blunders, or only just are.
  async function recheck(main, run) {
    const nodes = ChessAnalysis.closeCalls(main);
    if (nodes.length === 0) return true;
    extra = { done: 0, total: nodes.length, from: 0.8, text: 'Checking close calls again\u2026' };
    renderProgress();
    const finished = await run(nodes.map((node) => ({ ...question(node), limit: CLOSE_LIMIT })), (index, result) => {
      nodes[index].result = result;
      extra.done++;
      renderProgress();
    });
    if (finished) ChessAnalysis.keepMates(main);
    return finished;
  }

  // Asks what is needed to tell great and brilliant moves apart from good ones.
  // Each round of answers can lead to a few more questions.
  async function askExtras(nodes, run) {
    for (;;) {
      const asked = nodes.flatMap((node) =>
        ChessAnalysis.extraQuestions(node).map((q) => ({ node, ...q })));
      if (asked.length === 0) return;
      extra = { done: 0, total: asked.length, from: 0.9, text: 'Looking for great and brilliant moves\u2026' };
      renderProgress();
      const finished = await run(asked, (index, result) => {
        asked[index].node.extra[asked[index].key] = result;
        extra.done++;
        renderProgress();
      });
      if (!finished) return;
    }
  }

  // Asks one question outside the whole-game analysis. Resolves to null if a newer
  // question replaced it or Stockfish failed.
  async function askOne(details) {
    try {
      engine = engine || Stockfish.createEngine();
      return await engine.search(details);
    } catch (error) {
      engine = null;
      showError(error);
      return null;
    }
  }

  // Looks at the current position, and the one before it so the move can be rated.
  async function analyzeCurrent() {
    if (job) return; // it will get to every position
    const node = current;
    for (const target of [node, node.parent]) {
      if (!target || target.result) continue;
      target.result = ChessAnalysis.finalResult(target.position);
      if (target.result) continue;
      const result = await askOne({
        ...question(target),
        onProgress(partial) {
          if (target !== current) return;
          progress = partial;
          renderPosition();
        },
      });
      if (!result) return;
      target.result = target.result || result;
      stale = true;
      if (node === current) render();
    }
    while (node === current && view === 'review') {
      const [next] = ChessAnalysis.extraQuestions(node);
      if (!next) return;
      const result = await askOne(next);
      if (!result) return;
      node.extra[next.key] = result;
      stale = true;
      if (node === current) render();
    }
  }

  // ---- Moving through the game ----

  function goTo(node) {
    current = node;
    why = null;
    progress = null;
    if (engine) engine.cancel();
    if (view === 'review') analyzeCurrent();
    board.reset();
    render();
  }

  function step(where) {
    if (view !== 'review' || job) return;
    if (why) {
      const last = why.steps.length - 1;
      showStep({ first: 0, back: why.index - 1, forward: why.index + 1, last }[where]);
      return;
    }
    const { main } = tree;
    if (where === 'first') goTo(main[0]);
    else if (where === 'last') goTo(main[main.length - 1]);
    else if (where === 'back' && current.parent) goTo(current.parent);
    else if (where === 'forward') {
      const next = current.inGame ? main[main.indexOf(current) + 1] : current.children[0];
      if (next) goTo(next);
    }
  }
  for (const id of ['first', 'back', 'forward', 'last']) $(id).addEventListener('click', () => step(id));

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.target.closest('input, textarea, select, dialog')) return;
    if (event.key === 'Escape' && why) closeWhy();
    const where = { ArrowLeft: 'back', ArrowRight: 'forward', Home: 'first', End: 'last' }[event.key];
    if (!where || view !== 'review') return;
    event.preventDefault();
    step(where);
  });

  $('flip').addEventListener('click', () => {
    setFlipped(!board.flipped);
    renderPosition();
  });
  $('cancel').addEventListener('click', () => {
    stopAnalysis();
    goTo(current);
  });
  $('back-to-game').addEventListener('click', () => {
    let node = current;
    while (!node.inGame) node = node.parent;
    goTo(node);
  });

  // ---- Showing why a move was good ----

  function showStep(index) {
    if (index < 0 || index >= why.steps.length) return;
    why.index = index;
    board.reset();
    renderPosition();
  }

  $('show-why').addEventListener('click', () => {
    why = { steps: ChessAnalysis.walkthrough(current), index: 0 };
    showStep(1);
    // On a phone the button can be a long way below the board.
    if ($('board').getBoundingClientRect().top < 0) $('board').scrollIntoView();
    $(why.steps.length > 2 ? 'why-next' : 'why-done').focus();
  });
  $('why-back').addEventListener('click', () => step('back'));
  $('why-next').addEventListener('click', () => {
    step('forward');
    if ($('why-next').disabled) $('why-done').focus();
  });
  $('why-done').addEventListener('click', closeWhy);

  function closeWhy() {
    goTo(current);
    $('show-why').focus({ preventScroll: true }); // the board stays in view
  }

  function renderWhy() {
    const { steps, index } = why;
    const { score, text } = steps[index];
    ChessEvalBar.show(score && { score }, board.flipped);
    board.setArrow(null);
    const isLast = index === steps.length - 1;
    $('why-text').textContent = text;
    $('why-count').textContent = `Step ${index + 1} of ${steps.length}`;
    $('why-back').disabled = $('first').disabled = $('back').disabled = index === 0;
    $('why-next').disabled = $('forward').disabled = $('last').disabled = isLast;
    $('why-done').classList.toggle('primary', isLast);
    $('why-next').classList.toggle('primary', !isLast);
  }

  // ---- Drawing the analysis ----

  function render() {
    renderPosition();
    $('review-view').classList.toggle('analyzing', job !== null);
    setView(view);
    if (view !== 'review') return;
    renderProgress();
    if (stale) {
      stale = false;
      renderMoves();
      renderSummary();
      points = tree.main.map((node) => {
        const review = ChessAnalysis.review(node);
        return {
          chance: node.result ? ChessAnalysis.winPercent(node.result.score) : null,
          rating: review && review.rating,
          label: node.parent ? moveLabel(node) : 'Start',
        };
      });
    }
    markCurrentMove();
    let onGame = current;
    while (!onGame.inGame) onGame = onGame.parent;
    graph.show(points, tree.main.indexOf(onGame));
  }

  let points = [];

  // The label of the current move, for the board to show on it.
  function boardLabel() {
    if (view !== 'review' || job) return null;
    const label = labelOf(current);
    return label && { name: label, symbol: symbolOf(label) };
  }

  const QUIET_SYMBOLS = {
    best: '\u2605', excellent: '\uD83D\uDC4D', good: '\u2713', forced: '\u2192', book: '\uD83D\uDCD6',
  };
  const symbolOf = (label) => QUIET_SYMBOLS[label] || SYMBOLS[label];
  function labelOf(node) {
    const review = ChessAnalysis.review(node);
    return review && review.label;
  }

  const moveLabel = (node) => `${ChessNotation.moveNumber(node.parent.position)} ${node.san}`;

  // The parts that change while Stockfish is thinking about the current position.
  function renderPosition() {
    $('comment').hidden = why !== null;
    $('why').hidden = why === null;
    if (why) {
      renderWhy();
      return;
    }
    const result = job ? null : current.result || progress;
    ChessEvalBar.show(result, board.flipped);
    if (view !== 'review') {
      if (view === 'load') board.setArrow(null);
      return;
    }

    const best = result && result.best
      ? ChessNotation.fromUci(result.best, ChessEngine.legalMoves(current.position)) : null;
    // For a brilliant or bad move, why it was one matters more than what comes next.
    const reasons = job ? [] : ChessAnalysis.whyArrows(current);
    if (reasons.length > 0) board.setArrows(reasons);
    else board.setArrow(best);
    renderVerdict(result);

    $('side-line').hidden = current.inGame;
    if (!current.inGame) {
      const line = [];
      for (let node = current; !node.inGame; node = node.parent) line.unshift(node);
      $('side-moves').replaceChildren('Your line: ', ...line.flatMap((node, i) => {
        const showNumber = i === 0 || node.parent.position.turn === 'w';
        return [moveButton(node, showNumber ? moveLabel(node) : node.san), ' '];
      }));
    }
    const atEnd = current === tree.main[tree.main.length - 1];
    $('first').disabled = $('back').disabled = job !== null || !current.parent;
    $('last').disabled = job !== null || atEnd;
    $('forward').disabled = job !== null || (current.inGame ? atEnd : current.children.length === 0);
  }

  function renderVerdict(result) {
    const review = ChessAnalysis.review(current);
    const parts = [];
    if (!current.parent) {
      parts.push('Starting position.');
    } else if (!review) {
      parts.push(`${moveLabel(current)}.`, job || engine ? 'Stockfish is thinking…' : '');
    } else if (review.rating) {
      parts.push(badge(review.rating), `${moveLabel(current)} is ${PHRASES[review.rating]}.`,
        review.isBad ? `${review.bestSan} was best.` : '');
    } else if (review.label === 'book') {
      parts.push(badge('book'), `${moveLabel(current)} is a book move.`);
    } else if (review.label === 'forced') {
      parts.push(badge('forced'), `${moveLabel(current)} was forced. It was the only legal move.`);
    } else if (review.label === 'best') {
      parts.push(badge('best'), `${moveLabel(current)} is ${review.isBest ? 'the best move' : 'as good as the best move'}.`);
    } else {
      parts.push(badge(review.label), `${moveLabel(current)} is ${review.label === 'good' ? 'a good' : 'an excellent'} move.`);
    }
    const verdict = parts.filter(Boolean).flatMap((part, i) => (i === 0 ? [part] : [' ', part]));
    if (result && result.score.mate !== undefined) verdict.push(` ${describeScore(result.score)}.`);
    $('verdict').replaceChildren(...verdict);
    const reason = ChessAnalysis.explain(current);
    $('reason').textContent = reason;
    $('reason').hidden = !reason;
    $('show-why').hidden = job !== null || ChessAnalysis.walkthrough(current).length === 0;

    // After a poor move, show how it is punished and what would have been better;
    // otherwise what comes next.
    const { parent } = current;
    const punished = Boolean(review && review.isBad && result && result.line.length > 0);
    $('punished').hidden = !punished;
    $('punished').textContent = punished ? `What goes wrong: ${writeLine(current.position, result.line)}` : '';
    if (review && review.isBad) {
      $('line').textContent = `Better: ${writeLine(parent.position, parent.result.line)}`;
    } else if (result && result.line.length > 0) {
      $('line').textContent = `Best play from here: ${writeLine(current.position, result.line)}`;
    } else {
      $('line').textContent = '';
    }
  }

  function badge(rating) {
    const el = element('span', `badge ${rating}`, symbolOf(rating));
    el.title = rating;
    return el;
  }

  function moveButton(node, text) {
    const button = element('button', 'move', text);
    button.type = 'button';
    if (node === current) button.setAttribute('aria-current', 'true');
    button.addEventListener('click', () => { if (!job) goTo(node); });
    return button;
  }

  function renderProgress() {
    const { done, total } = extra ||
      { done: tree.main.filter((node) => node.result).length, total: tree.main.length };
    $('progress-row').hidden = job === null;
    // The later questions are quicker, so they get the last fifth of the bar.
    $('progress').value = extra ? extra.from + 0.1 * (done / total) : 0.8 * (done / total);
    $('progress-text').textContent = extra
      ? extra.text : `Analyzing the game: ${done} of ${total} positions`;
  }

  let moveButtons = new Map();
  function renderMoves() {
    const rows = [];
    moveButtons = new Map();
    for (const node of tree.main.slice(1)) {
      const { turn, fullmove } = node.parent.position;
      if (turn === 'w' || rows.length === 0) {
        const row = document.createElement('li');
        row.append(element('span', 'number', `${fullmove}.`));
        if (turn === 'b') row.append(element('span', 'gap', '…'));
        rows.push(row);
      }
      const button = moveButton(node, node.san);
      const label = job ? null : labelOf(node);
      if (label) button.append(' ', badge(label));
      moveButtons.set(node, button);
      rows[rows.length - 1].append(button);
    }
    const list = $('moves');
    const { scrollTop } = list;
    list.replaceChildren(...rows);
    list.scrollTop = scrollTop;
  }

  // Follows the current move, but only when it changes.
  let shownMove = null;
  function markCurrentMove() {
    const list = $('moves');
    const marked = moveButtons.get(current);
    for (const button of list.querySelectorAll('[aria-current]')) {
      if (button !== marked) button.removeAttribute('aria-current');
    }
    if (marked) marked.setAttribute('aria-current', 'true');
    if (shownMove === current) return;
    shownMove = current;
    if (!marked) {
      if (!current.parent) list.scrollTop = 0;
      return;
    }
    const box = marked.getBoundingClientRect();
    const frame = list.getBoundingClientRect();
    if (box.top < frame.top || box.bottom > frame.bottom) {
      list.scrollTop += box.top - frame.top - (frame.height - box.height) / 2;
    }
  }

  // In the order of the columns.
  const COUNTED = ['brilliant', 'great', 'best', 'excellent', 'good', 'miss', 'inaccuracy', 'mistake', 'blunder'];

  function renderSummary() {
    const { main } = tree;
    const complete = main.every((node) => node.result);
    const accuracy = complete
      ? ChessAnalysis.gameAccuracy(main.map((node) => node.result.score), main[0].position.turn)
      : { w: null, b: null };
    const count = (label, color) => main.filter((node) => {
      const review = ChessAnalysis.review(node);
      return review && review.label === label && node.parent.position.turn === color;
    }).length;
    const percent = (value) => (value === null ? '–' : `${value.toFixed(1)}%`);
    $('summary').tBodies[0].replaceChildren(...['w', 'b'].map((color) => {
      const row = document.createElement('tr');
      const heading = element('th', '', COLORS[color]);
      heading.scope = 'row';
      row.append(heading, element('td', '', percent(accuracy[color])),
        ...COUNTED.map((label) => element('td', '', count(label, color))));
      return row;
    }));

    $('export').disabled = job !== null || !complete;
    const none = ChessAnalysis.mistakes(tree, ['w', 'b']).length === 0;
    $('practise').disabled = job !== null || none;
    $('practise').textContent = complete && none ? 'No mistakes to practice' : 'Practice mistakes';
  }

  // ---- Exporting ----

  $('export').addEventListener('click', () => {
    $('export-text').value = ChessExport.toPGN(tree, openedGame.headers, openedGame.result);
    $('export-message').textContent = '';
    $('export-dialog').showModal();
    $('export-text').setSelectionRange(0, 0);
    $('export-text').scrollTop = 0;
  });
  ChessBoard.closeOnOutsideClick($('export-dialog'));
  $('copy-export').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('export-text').value);
      $('export-message').textContent = 'Copied.';
    } catch {
      $('export-text').select();
      $('export-message').textContent = 'Press Ctrl+C to copy the selected text.';
    }
  });
  $('save-export').addEventListener('click', () => {
    const { w, b } = players;
    const link = element('a', '', '');
    link.href = URL.createObjectURL(new Blob([$('export-text').value], { type: 'application/x-chess-pgn' }));
    link.download = `${w.name} vs ${b.name} review`.replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 80) + '.pgn';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    $('export-message').textContent = `Saved as ${link.download}`;
  });

  // ---- Practicing mistakes ----

  $('practise').addEventListener('click', () => {
    const has = (color) => ChessAnalysis.mistakes(tree, [color]).length > 0;
    $('practice-color').value = has(playerColor) ? playerColor : ChessEngine.opposite(playerColor);
    startPractice();
  });
  $('practice-color').addEventListener('change', startPractice);

  function startPractice() {
    setView('practice');
    practice = {
      nodes: ChessAnalysis.mistakes(tree, [...$('practice-color').value]),
      index: 0, solved: 0, state: 'guess', helped: false,
      target: null, // the position to find a move in; later ones follow from the first
      found: 0, // moves found so far from the current mistake
    };
    showPractice();
  }

  // Shows the position before the current mistake, or the final score.
  function showPractice() {
    if (engine) engine.cancel();
    const { nodes, index } = practice;
    const node = nodes[index];
    practice.helped = false;
    if (!node) {
      practice.state = 'finished';
      $('practice-count').textContent = '';
      $('practice-prompt').textContent = nodes.length === 0
        ? 'There are no mistakes to practice for this choice.'
        : `Finished. You found ${practice.solved} of ${nodes.length} without help.`;
      renderPractice('');
      return;
    }
    practice.state = 'guess';
    current = practice.target = node.parent;
    practice.found = 0;
    board.setArrow(null);
    setFlipped(current.position.turn === 'b');
    $('practice-count').textContent = `Position ${index + 1} of ${nodes.length}`;
    $('practice-prompt').textContent =
      `${COLORS[current.position.turn]} played ${moveLabel(node)}, ${PHRASES[ChessAnalysis.review(node).rating]}. Find a better move.`;
    renderPractice('');
  }

  function renderPractice(feedback) {
    const { state, index, nodes } = practice;
    $('practice-feedback').textContent = feedback;
    $('hint').disabled = $('answer').disabled = state !== 'guess';
    $('next').hidden = state === 'finished';
    $('next').textContent = state !== 'solved' ? 'Skip' : index + 1 < nodes.length ? 'Next' : 'Finish';
    board.reset();
  }

  // Makes sure a position has a result. Resolves to false if a newer question to
  // Stockfish replaced this one.
  async function settle(node) {
    node.result = node.result || ChessAnalysis.finalResult(node.position);
    if (node.result) return true;
    engine = engine || Stockfish.createEngine();
    const result = await engine.search(question(node));
    if (result) node.result = result;
    return result !== null;
  }

  async function guess(move) {
    const session = practice;
    const { nodes, index, target: before } = session;
    // Whether the user is still on this move, rather than having skipped or left.
    const isCurrent = () => practice === session && session.index === index && session.target === before;
    const isFirst = before === nodes[index].parent;
    const uci = ChessNotation.toUci(move);
    if (isFirst && uci === ChessNotation.toUci(nodes[index].move)) {
      renderPractice(`${nodes[index].san} was the move played in the game. Try another.`);
      return;
    }
    const tried = tree.add(before, move);
    const isBest = uci === before.result.best;
    current = tried;
    session.state = 'checking';
    renderPractice(isBest ? `Correct. ${tried.san} is the best move.` : `Checking ${tried.san}…`);
    try {
      if (!isBest) {
        if (!await settle(tried) || !isCurrent()) return;
        const rating = ChessAnalysis.rate(before.result.score, tried.result.score, before.position.turn);
        if (rating) {
          session.state = 'guess';
          current = before;
          renderPractice(`${tried.san} is ${PHRASES[rating]}${isFirst ? ' too' : ''}. Try again.`);
          return;
        }
      }
      const best = ChessAnalysis.lineToSan(before.position, [before.result.best])[0];
      const praise = isBest ? `Correct. ${tried.san} is the best move.`
        : `Good move. ${tried.san} works, and Stockfish's choice was ${best}.`;
      // Finding the move that was missed is what counts; the rest is follow-up.
      if (isFirst && !session.helped) session.solved++;
      session.found++;
      await playOn(session, tried, praise, isCurrent);
    } catch (error) {
      engine = null;
      if (!isCurrent()) return;
      session.state = 'guess';
      current = before;
      renderPractice(error.message);
    }
  }

  // Plays the opponent's best reply and asks for the next move, or finishes the
  // position if enough moves have been found or the game is over.
  async function playOn(session, tried, praise, isCurrent) {
    const finish = (text) => {
      session.state = 'solved';
      renderPractice(text);
    };
    if (session.found >= Number($('practice-depth').value) || ChessEngine.status(tried.position).over) {
      finish(praise);
      return;
    }
    renderPractice(praise);
    const pause = new Promise((resolve) => { setTimeout(resolve, REPLY_DELAY); });
    if (!await settle(tried)) return;
    await pause;
    if (!isCurrent()) return;
    const reply = ChessNotation.fromUci(tried.result.best, ChessEngine.legalMoves(tried.position));
    const next = tree.add(tried, reply);
    current = next;
    renderPractice(praise);
    if (!await settle(next) || !isCurrent()) return;
    const replied = `${COLORS[tried.position.turn]} replied ${moveLabel(next)}.`;
    if (!next.result.best) { // the reply ended the game
      finish(`${praise} ${replied}`);
      return;
    }
    session.target = next;
    session.state = 'guess';
    $('practice-prompt').textContent =
      `${replied} Find ${COLORS[next.position.turn]}'s next move (${session.found + 1} of ${$('practice-depth').value}).`;
    renderPractice(praise);
  }

  $('hint').addEventListener('click', () => {
    const { target } = practice;
    const best = ChessNotation.fromUci(target.result.best, ChessEngine.legalMoves(target.position));
    practice.helped = true;
    renderPractice(`Try moving the ${NAMES[best.piece.type]} on ${ChessEngine.squareName(best.from)}.`);
  });
  $('answer').addEventListener('click', () => {
    const { target } = practice;
    practice.helped = true;
    practice.state = 'solved';
    renderPractice(`Best was ${writeLine(target.position, target.result.line)}`);
    board.setArrow(ChessNotation.fromUci(target.result.best, ChessEngine.legalMoves(target.position)));
  });
  $('next').addEventListener('click', () => {
    practice.index++;
    showPractice();
  });
  $('stop-practice').addEventListener('click', () => {
    const node = practice.nodes[Math.min(practice.index, practice.nodes.length - 1)] || tree.main[0];
    practice = null;
    setView('review');
    goTo(node);
  });

  // ---- Starting up ----

  setView('load');
  renderPlayers();
  render();
  board.render();
  // A game handed over from the play page.
  try {
    const handed = sessionStorage.getItem('chess-analyze');
    sessionStorage.removeItem('chess-analyze');
    if (handed) openPGN(handed);
  } catch {
    // Storage is blocked, so nothing could have been handed over.
  }
})();
