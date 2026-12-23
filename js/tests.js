/* Rule tests. Open tests.html to run them. */
(() => {
  'use strict';

  const results = document.getElementById('results');
  let passed = 0;
  let failed = 0;

  function test(name, run) {
    const item = document.createElement('li');
    try {
      run();
      passed++;
      item.className = 'pass';
      item.textContent = `PASS ${name}`;
    } catch (error) {
      failed++;
      item.className = 'fail';
      item.textContent = `FAIL ${name}: ${error.message}`;
    }
    results.append(item);
  }

  function equal(actual, expected, what = 'value') {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    if (a !== e) throw new Error(`${what}: expected ${e}, got ${a}`);
  }

  // ---- Helpers ----

  const sq = (name) => ChessEngine.squareIndex(name);

  function perft(pos, depth) {
    const moves = ChessEngine.legalMoves(pos);
    if (depth === 1) return moves.length;
    return moves.reduce((sum, m) => sum + perft(ChessEngine.applyMove(pos, m), depth - 1), 0);
  }

  function memoryStorage(initial = {}) {
    const data = { ...initial };
    return {
      data,
      getItem: (key) => (key in data ? data[key] : null),
      setItem: (key, value) => { data[key] = String(value); },
    };
  }

  // Plays moves written as "e2e4 e7e5"; throws if any is illegal.
  function play(game, text) {
    for (const m of text.split(' ')) {
      if (!game.play(sq(m.slice(0, 2)), sq(m.slice(2, 4)), m[4] || null)) {
        throw new Error('move refused: ' + m);
      }
    }
    return game;
  }
  const newGame = (fen) => ChessGame.create({ fen });
  const fenOf = (game) => ChessEngine.toFEN(game.position);
  const canPlay = (game, from, to) => game.movesFrom(sq(from)).some((m) => m.to === sq(to));
  const statusOf = (fen) => ChessEngine.status(ChessEngine.fromFEN(fen));

  // ---- Move counts, compared with published totals ----

  const PERFT = [
    ['start', ChessEngine.START_FEN, [20, 400, 8902, 197281]],
    ['castling and pins', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
    ['en passant pins', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
    ['promotions', 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467]],
  ];
  for (const [name, fen, counts] of PERFT) {
    test(`move counts: ${name}`, () => {
      const pos = ChessEngine.fromFEN(fen);
      counts.forEach((count, i) => equal(perft(pos, i + 1), count, `depth ${i + 1}`));
      equal(ChessEngine.toFEN(pos), fen, 'position left unchanged');
    });
  }

  // ---- En passant ----

  test('en passant removes the pawn beside the destination', () => {
    const game = play(newGame(), 'e2e4 a7a6 e4e5 d7d5 e5d6');
    equal(game.position.board[sq('d5')], null, 'd5');
    equal(game.position.board[sq('d6')], { color: 'w', type: 'p' }, 'd6');
    equal(game.sans.at(-1), 'exd6');
  });
  test('en passant expires after one turn', () => {
    const game = play(newGame(), 'e2e4 a7a6 e4e5 d7d5');
    equal(canPlay(game, 'e5', 'd6'), true, 'immediately');
    play(game, 'h2h3 h7h6');
    equal(canPlay(game, 'e5', 'd6'), false, 'a turn later');
  });

  // ---- Castling ----

  test('both sides can castle both ways', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    equal(fenOf(play(newGame(fen), 'e1g1 e8c8')), '2kr3r/8/8/8/8/8/8/R4RK1 w - - 2 2');
    equal(fenOf(play(newGame(fen), 'e1c1 e8g8')), 'r4rk1/8/8/8/8/8/8/2KR3R w - - 2 2');
  });
  test('no castling out of, through or into check', () => {
    // A black rook on rank 8 attacks the king's start, middle and landing squares in turn.
    for (const rank8 of ['k3r3', 'k4r2', 'k5r1']) {
      const game = newGame(`${rank8}/8/8/8/8/8/8/4K2R w K - 0 1`);
      equal(canPlay(game, 'e1', 'g1'), false, rank8);
    }
  });
  test('queenside castling is allowed when only b1 is attacked', () => {
    equal(canPlay(newGame('1r2k3/8/8/8/8/8/8/R3K3 w Q - 0 1'), 'e1', 'c1'), true);
  });
  test('castling rights end when the king or rook moves, or the rook is taken', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    equal(play(newGame(fen), 'e1e2').position.castling, 'kq', 'king moved');
    equal(play(newGame(fen), 'h1g1').position.castling, 'Qkq', 'rook moved');
    equal(play(newGame(fen), 'h1h8').position.castling, 'Qq', 'rook took rook');
  });

  // ---- Promotion ----

  test('all four promotions', () => {
    for (const type of ['q', 'r', 'b', 'n']) {
      const game = play(newGame('8/4P3/8/8/8/k7/8/K7 w - - 0 1'), 'e7e8' + type);
      equal(game.position.board[sq('e8')], { color: 'w', type }, type);
      equal(game.sans[0].slice(0, 4), 'e8=' + type.toUpperCase());
    }
  });
  test('promotion without a chosen piece is refused', () => {
    equal(newGame('8/4P3/8/8/8/k7/8/K7 w - - 0 1').play(sq('e7'), sq('e8')), false);
  });

  // ---- How games end ----

  test("checkmate: fool's mate", () => {
    const game = play(newGame(), 'f2f3 e7e5 g2g4 d8h4');
    equal(game.status, { over: true, check: true, reason: 'checkmate', winner: 'b' });
    equal(game.sans.at(-1), 'Qh4#');
    equal(game.play(sq('a2'), sq('a3')), false, 'move after the game ended');
  });
  test('stalemate', () => {
    equal(statusOf('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1').reason, 'stalemate');
  });
  test('insufficient material', () => {
    equal(statusOf('4k3/8/8/8/8/8/8/4K3 w - - 0 1').reason, 'insufficient', 'kings');
    equal(statusOf('4k3/8/8/8/8/8/8/4KB2 w - - 0 1').reason, 'insufficient', 'bishop');
    equal(statusOf('4k3/8/8/8/8/8/8/4KN2 w - - 0 1').reason, 'insufficient', 'knight');
    equal(statusOf('2b1k3/8/8/8/8/8/8/4KB2 w - - 0 1').reason, 'insufficient', 'same colour');
    equal(statusOf('4kb2/8/8/8/8/8/8/4KB2 w - - 0 1').over, false, 'opposite colours');
    equal(statusOf('4k3/8/8/8/8/8/8/3NKN2 w - - 0 1').over, false, 'two knights');
    equal(statusOf('4k3/8/8/8/8/8/4P3/4K3 w - - 0 1').over, false, 'pawn');
  });
  test('threefold repetition', () => {
    const game = play(newGame(), 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1');
    equal(game.status.over, false, 'second occurrence');
    equal(play(game, 'f6g8').status.reason, 'repetition');
    game.undo();
    equal(game.status.over, false, 'after undo');
  });
  test('repetition ignores an en passant square nobody can use', () => {
    // After 1.e4 no black pawn can capture on e3, so it is the same position later.
    const game = play(newGame(), 'e2e4 g8f6 g1f3 f6g8 f3g1 g8f6 g1f3 f6g8');
    equal(game.status.over, false, 'before');
    equal(play(game, 'f3g1').status.reason, 'repetition');
  });
  test('fifty-move rule, unless the last move is mate', () => {
    const game = newGame('4k3/8/8/8/8/8/8/R3K3 w - - 99 80');
    equal(game.status.over, false, 'at 99');
    equal(play(game, 'a1a2').status.reason, 'fifty');
    equal(play(newGame('6k1/5ppp/8/8/8/8/8/R3K3 w - - 99 80'), 'a1a8').status.reason, 'checkmate');
  });

  // ---- Notation ----

  test('notation: which piece moved', () => {
    const san = (fen, move) => play(newGame(fen), move).sans[0];
    equal(san('4k3/8/8/8/8/8/8/RN2KN2 w - - 0 1', 'b1d2'), 'Nbd2', 'by file');
    equal(san('4k3/8/8/R7/8/8/8/R3K3 w - - 0 1', 'a1a3'), 'R1a3', 'by rank');
    equal(san('1k6/8/8/8/Q6Q/8/8/K6Q w - - 0 1', 'h4e1'), 'Q4e1', 'only as much as needed');
    equal(san('1k6/8/8/8/4Q2Q/8/8/K6Q w - - 0 1', 'h4e1'), 'Qh4e1', 'file and rank');
    equal(san('4k3/4r3/8/8/8/4N3/8/1N2K3 w - - 0 1', 'b1d2'), 'Nd2', 'other knight elsewhere');
    equal(san('4r1k1/8/8/8/8/4N3/8/N3K3 w - - 0 1', 'a1c2'), 'Nc2', 'pinned knight ignored');
  });
  test('notation: captures, castling, checks and promotion', () => {
    equal(play(newGame(), 'e2e4 d7d5 e4d5 d8d5').sans, ['e4', 'd5', 'exd5', 'Qxd5']);
    equal(play(newGame('4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1'), 'e1c1').sans, ['O-O-O']);
    equal(play(newGame('5k2/8/8/8/8/8/8/4K2R w K - 0 1'), 'e1g1').sans, ['O-O+']);
    equal(play(newGame('3r3k/4P3/8/8/8/8/8/K7 w - - 0 1'), 'e7d8q').sans, ['exd8=Q+']);
  });

  // ---- Undo, captures and saving ----

  test('undo restores every special move', () => {
    const cases = [
      ['4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'e5d6'],
      ['r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1g1'],
      ['r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1c1'],
      ['3r3k/4P3/8/8/8/8/8/K7 w - - 0 1', 'e7d8n'],
    ];
    for (const [fen, move] of cases) {
      const game = play(newGame(fen), move);
      equal(game.undo(), true);
      equal(fenOf(game), fen, move);
      equal(game.captured('w'), [], 'captures');
      equal(game.undo(), false, 'nothing left to undo');
    }
  });
  test('captured pieces, most valuable first', () => {
    const game = play(newGame(), 'e2e4 d7d5 e4d5 d8d5 b1c3 a7a6 c3d5');
    equal(game.captured('w'), ['q', 'p'], 'by white');
    equal(game.captured('b'), ['p'], 'by black');
  });
  test('saving and resuming, including undo and promotion', () => {
    const storage = memoryStorage();
    const game = ChessGame.create({ storage });
    play(game, 'a2a4 b7b5 a4b5 a7a6 b5a6 c8b7 a6b7 h7h6 b7a8n g7g6');
    game.undo();
    const resumed = ChessGame.create({ storage });
    equal(fenOf(resumed), fenOf(game));
    equal(resumed.sans, game.sans);
    resumed.reset();
    equal(ChessGame.create({ storage }).moves.length, 0, 'after new game');
  });
  test('bad saved data starts a new game', () => {
    for (const bad of [
      'not json', 'null', '{}', '{"moves":5}', '{"moves":[7]}', '{"moves":["e2e5"]}',
      '{"moves":["e2e4","zz"]}',
    ]) {
      const game = ChessGame.create({ storage: memoryStorage({ [ChessGame.SAVE_KEY]: bad }) });
      equal(fenOf(game), ChessEngine.START_FEN, bad);
    }
  });
  test('the game still works when storage fails', () => {
    const fail = () => { throw new Error('blocked'); };
    play(ChessGame.create({ storage: { getItem: fail, setItem: fail } }), 'e2e4');
  });

  // ---- Computer opponent ----

  test('the computer always chooses a legal move', () => {
    const positions = [
      ChessEngine.START_FEN,
      'rnb1kbnr/pppp1ppp/8/4p3/5PPq/8/PPPPP2P/RNBQKBNR b KQkq - 1 3',
      '4k3/8/8/8/8/8/4r3/4K3 w - - 0 1', // in check
      '8/8/8/8/8/k7/4p3/K7 b - - 0 1', // can promote
    ];
    for (const fen of positions) {
      const pos = ChessEngine.fromFEN(fen);
      const legal = ChessEngine.legalMoves(pos).map((m) => JSON.stringify(m));
      for (let i = 0; i < 20; i++) {
        equal(legal.includes(JSON.stringify(ChessAI.chooseMove(pos))), true, fen);
      }
      equal(ChessEngine.toFEN(pos), fen, 'position left unchanged');
    }
  });

  const summary = `${passed} passed, ${failed} failed`;
  document.getElementById('summary').textContent = summary;
  document.title = summary;
})();
