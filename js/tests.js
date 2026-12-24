/* Rule tests. Open tests.html to run them. */
(async () => {
  'use strict';

  const results = document.getElementById('results');
  let passed = 0;
  let failed = 0;

  // Tests that wait for something return a promise, which must be awaited.
  async function test(name, run) {
    const item = document.createElement('li');
    try {
      const pending = run();
      if (pending) await pending;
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

  // ---- Reading moves and PGN files ----

  // The layout of a real Chess.com export, with the names changed.
  const CHESSCOM_PGN = `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.01"]
[White "Ann"]
[Black "Bob"]
[Result "1-0"]
[TimeControl "60+1"]

1. e4 {[%clk 0:01:01]} 1... c5 {[%clk 0:01:01]} 2. Nc3 {[%clk 0:01:01.3]} 2... e6 {[%clk 0:01:01.3]} 3. g3 3... d5 4. exd5 4... exd5 5. Bg2 5... Nf6 6. Nf3 6... Nc6 7. d4 7... cxd4 8. Nxd4 8... Nxd4 9. Qxd4 9... Be6 10. Bg5 10... Be7 11. O-O-O {[%clk 0:01:00.1]} 11... O-O {[%clk 0:00:54.7]} 12. h4 12... h6 13. f4 13... hxg5 14. hxg5 14... Nh7 15. Bxd5 15... Bxd5 16. Nxd5 16... Bxg5 17. fxg5 17... Nxg5 18. Qh4 18... f6 19. Qh8+ 19... Kf7 20. Qh5+ {[%clk 0:00:23.7]} 1-0
`;
  const readOne = (pgn) => ChessNotation.playOut(ChessNotation.readPGN(pgn)[0]);
  const sansOf = (pgn) => ChessNotation.readPGN(pgn)[0].sans;
  const refuses = (run, expected) => {
    let message = null;
    try {
      run();
    } catch (error) {
      message = error.message;
    }
    if (message === null || !message.includes(expected)) {
      throw new Error(`expected an error with "${expected}", got ${message}`);
    }
  };

  test('PGN: a Chess.com game with clock times', () => {
    const [game] = ChessNotation.readPGN(CHESSCOM_PGN);
    equal(game.headers.White, 'Ann');
    equal(game.result, '1-0');
    equal(game.sans.length, 39);
    const { positions } = ChessNotation.playOut(game);
    equal(ChessEngine.toFEN(positions.at(-1)).split(' ')[0], 'r2q1r2/pp3kp1/5p2/3N2nQ/8/6P1/PPP5/2KR3R');
  });
  test('PGN: comments, variations and codes are skipped', () => {
    equal(sansOf('1.e4! {good (really) 1. d4} e5 $1 (1...c5 2.Nf3 (2.c3 d5) d6) 2. Nf3 ; rest 2. f4\n2... Nc6 *'),
      ['e4!', 'e5', 'Nf3', 'Nc6']);
    equal(sansOf('% ignored 1. d4\n1. e4 e.p. e5'), ['e4', 'e5']);
  });
  test('PGN: castling, promotion and notation styles', () => {
    const last = (fen, san) =>
      ChessEngine.toFEN(readOne(`[SetUp "1"]\n[FEN "${fen}"]\n\n1. ${san}`).positions.at(-1)).split(' ')[0];
    const castle = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    for (const san of ['O-O', '0-0', 'O-O+']) equal(last(castle, san), 'r3k2r/8/8/8/8/8/8/R4RK1', san);
    equal(last(castle, '0-0-0'), 'r3k2r/8/8/8/8/8/8/2KR3R');
    const promote = '8/4P3/8/8/8/k7/8/K7 w - - 0 1';
    for (const san of ['e8=N', 'e8N', 'e8(N)', 'e7e8n']) equal(last(promote, san), '4N3/8/8/8/8/k7/8/K7', san);
    equal(last(ChessEngine.START_FEN, 'Ng1-f3'), 'rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R');
  });
  test('PGN: a custom start with Black to move', () => {
    equal(readOne('[FEN "4k3/8/8/8/8/8/4P3/4K3 b - - 0 12"]\n\n12... Kd7 13. e4 *').moves.length, 2);
  });
  test('PGN: several games in one file', () => {
    const games = ChessNotation.readPGN(
      '[White "A"]\n\n1. e4 e5 1-0\n\n[White "B"]\n\n1. d4 *\n\n[White "C"]\n[Black "D"]\n\n0-1');
    equal(games.map((g) => [g.headers.White, g.sans.length, g.result]),
      [['A', 2, '1-0'], ['B', 1, '*'], ['C', 0, '0-1']]);
    equal(ChessNotation.readPGN('  \n').length, 0, 'empty text');
  });
  test('PGN: games may continue after a threefold repetition', () => {
    equal(readOne('Nf3 Nf6 Ng1 Ng8 '.repeat(3) + 'e4 e5').moves.length, 14);
  });
  test('PGN: errors say which move is wrong', () => {
    refuses(() => readOne('1. e4 e5 2. Ke3'), '2. Ke3');
    refuses(() => readOne('1. e4 Qxz9'), '1... Qxz9');
    refuses(() => readOne('[FEN "4k3/8/8/8/8/8/8/RN2KN2 w - - 0 1"]\n1. Nd2'), 'Nd2');
    refuses(() => readOne('hello there'), 'hello');
    refuses(() => readOne('[Variant "Atomic"]\n1. e4'), 'standard chess');
  });
  test('PGN: impossible starting positions are refused', () => {
    for (const fen of ['nonsense', '8/8/8/8/8/8/8/8 w - - 0 1', '4k3/8/8/8/8/8/8/4K2P w - - 0 1',
      '4k3/8/8/8/8/8/8/4RK2 w - - 0 1', '4k3/8/8/8/8/8/8/4K3 x - - 0 1']) {
      refuses(() => readOne(`[FEN "${fen}"]\n1. e4`), 'starting position');
    }
  });
  test('PGN: starting positions are tidied up', () => {
    const pos = readOne('[FEN "4k3/8/8/8/8/8/8/4K2R w KQkq e6"]\n*').positions[0];
    equal(ChessEngine.toFEN(pos), '4k3/8/8/8/8/8/8/4K2R w K - 0 1');
  });

  // ---- Pasted positions ----

  const opened = (text) => {
    const { moves, positions } = ChessNotation.readPosition(text);
    return [moves.length, ChessEngine.toFEN(positions.at(-1))];
  };
  test('Import: a position, with or without the later parts', () => {
    const fen = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
    equal(opened(`  ${fen}\n`), [0, fen]);
    equal(opened('4k3/8/8/8/8/8/4P3/4K3'), [0, '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1']);
    equal(opened('4k3/8/8/8/8/8/4P3/4K3 b'), [0, '4k3/8/8/8/8/8/4P3/4K3 b - - 0 1']);
  });
  test('Import: a game opens at its last move', () => {
    equal(opened('1. e4 e5'), [2, 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2']);
    equal(opened('[FEN "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"]\n\n*'), [0, '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1']);
  });
  test('Import: problems are explained', () => {
    refuses(() => opened(' '), 'Paste a position');
    refuses(() => opened('hello there'), "isn't a position");
    refuses(() => opened('1. e4 e5 2. Ke4'), '2. Ke4');
    refuses(() => opened('[White "A"]\n\n1. e4 *\n\n[White "B"]\n\n1. d4 *'), '2 games');
    refuses(() => opened('4k3/9/8/8/8/8/8/4K3 w - - 0 1'), "isn't written correctly");
    refuses(() => opened('4k3/7/8p/8/8/8/8/4K3 w - - 0 1'), "isn't written correctly");
  });
  test('Positions: each impossible one is refused for the right reason', () => {
    for (const [fen, reason] of [
      ['8/8/8/8/8/8/8/4K3 w', 'Black needs exactly one king'],
      ['4k3/8/8/8/8/8/8/3KK3 w', 'White needs exactly one king'],
      ['4k3/pppppppp/p7/8/8/8/8/4K3 w', 'more than 8 pawns'],
      ['4k3/8/8/8/8/QQQQQ3/QQQQQ3/4K3 b', 'more pieces than'],
      ['4k3/8/8/8/8/Q7/PPPPPPPP/QN2K3 w', 'more pieces than'],
      ['4k2P/8/8/8/8/8/8/4K3 w', 'first or last row'],
      ['4k3/8/8/8/8/8/4R3/4K3 w', "can't be White's move"],
      ['4k3/4r3/8/8/8/8/8/4K3 b', "can't be Black's move"],
    ]) refuses(() => opened(`${fen} - - 0 1`), reason);
    equal(opened('4k3/8/8/8/8/QQQQ4/QQQQ4/Q3K3 w - - 0 1')[0], 0, 'nine queens are possible');
  });

  // ---- Rating moves ----

  const near = (actual, expected, margin = 0.05) => {
    if (!(Math.abs(actual - expected) <= margin)) throw new Error(`expected about ${expected}, got ${actual}`);
  };
  // The score, for White, that gives this chance of winning.
  const cpFor = (percent) => Math.log(percent / (100 - percent)) / 0.00368208;
  const mate = (winner, moves) => ({ mate: moves, winner });

  test('win chances', () => {
    near(ChessAnalysis.winPercent({ cp: 0 }), 50);
    near(ChessAnalysis.winPercent({ cp: 100 }), 59.1);
    near(ChessAnalysis.winPercent({ cp: -100 }), 40.9);
    near(ChessAnalysis.winPercent({ cp: 5000 }), 97.5);
    equal(ChessAnalysis.winPercent(mate('w', 3)), ChessAnalysis.winPercent({ cp: 1000 }));
    equal(ChessAnalysis.winPercent(mate('b', 0)), ChessAnalysis.winPercent({ cp: -1000 }));
  });
  test("Stockfish scores are turned to White's point of view", () => {
    equal(ChessAnalysis.whiteScore({ cp: 30 }, 'w'), { cp: 30 });
    equal(ChessAnalysis.whiteScore({ cp: 30 }, 'b'), { cp: -30 });
    equal(ChessAnalysis.whiteScore({ mate: 2 }, 'b'), mate('b', 2));
    equal(ChessAnalysis.whiteScore({ mate: -2 }, 'b'), mate('w', 2));
    equal(ChessAnalysis.whiteScore({ mate: 0 }, 'w'), mate('b', 0));
  });
  test('rating cut-offs, for both colours', () => {
    const cases = [[4.9, null], [5.1, 'inaccuracy'], [7.4, 'inaccuracy'], [7.6, 'mistake'],
      [24.9, 'mistake'], [25.1, 'blunder']];
    for (const [lost, rating] of cases) {
      equal(ChessAnalysis.rate({ cp: 0 }, { cp: cpFor(50 - lost) }, 'w'), rating, `White loses ${lost}`);
      equal(ChessAnalysis.rate({ cp: 0 }, { cp: cpFor(50 + lost) }, 'b'), rating, `Black loses ${lost}`);
    }
    equal(ChessAnalysis.rate({ cp: 0 }, { cp: 500 }, 'w'), null, 'improving');
    equal(ChessAnalysis.rate({ cp: 2000 }, { cp: 1100 }, 'w'), null, 'still winning easily');
  });
  test('rating moves that allow or miss checkmate', () => {
    const rate = ChessAnalysis.rate;
    equal(rate({ cp: 0 }, mate('b', 3), 'w'), 'blunder', 'allowed');
    equal(rate({ cp: -800 }, mate('b', 3), 'w'), null, 'allowed when lost anyway');
    equal(rate({ cp: -500 }, mate('b', 3), 'w'), 'mistake', 'allowed when losing');
    equal(rate({ cp: -1100 }, mate('b', 3), 'w'), null, 'allowed when completely lost');
    equal(rate({ cp: 0 }, mate('w', 3), 'b'), 'blunder', 'allowed by Black');
    equal(rate(mate('w', 2), { cp: 100 }, 'w'), 'blunder', 'missed');
    equal(rate(mate('w', 2), { cp: 600 }, 'w'), 'inaccuracy', 'missed, still winning');
    equal(rate(mate('w', 2), { cp: 1100 }, 'w'), null, 'missed, but just as winning');
    equal(rate(mate('b', 2), mate('w', 2), 'b'), 'blunder', 'missed and allowed');
    equal(rate(mate('w', 2), mate('w', 5), 'w'), null, 'slower mate');
    equal(rate(mate('b', 2), mate('b', 1), 'w'), null, 'already lost');
    equal(rate({ cp: 50 }, mate('w', 0), 'w'), null, 'giving mate');
    equal(rate(mate('w', 1), mate('w', 3), 'w'), 'miss', 'mate in one put off');
    equal(rate(mate('b', 1), { cp: -900 }, 'b'), 'miss', 'mate in one missed, still winning');
    equal(rate(mate('w', 1), { cp: 0 }, 'w'), 'blunder', 'mate in one missed and the win gone');
    equal(rate(mate('w', 1), mate('w', 0), 'w'), null, 'mate in one played');
    equal(rate(mate('b', 1), { cp: 300 }, 'w'), null, 'let off by the opponent');
  });
  test('accuracy of a move', () => {
    near(ChessAnalysis.moveAccuracy(50, 60), 100);
    near(ChessAnalysis.moveAccuracy(60, 50), 19.8, 0.1);
    near(ChessAnalysis.moveAccuracy(70, 50), 3.3, 0.1);
    near(ChessAnalysis.moveAccuracy(51, 50), 100, 0);
    near(ChessAnalysis.moveAccuracy(52, 50), 83.5, 0.1);
    near(ChessAnalysis.moveAccuracy(100, 0), 0, 0.02);
  });
  test('accuracy of a game', () => {
    const accuracy = ChessAnalysis.gameAccuracy;
    const flat = Array(21).fill({ cp: 20 });
    near(accuracy(flat, 'w').w, 100);
    near(accuracy(flat, 'w').b, 100);
    // Black blunders on move 10 of 20.
    const blunder = [...Array(10).fill({ cp: 0 }), ...Array(11).fill({ cp: 600 })];
    near(accuracy(blunder, 'w').w, 100);
    equal(accuracy(blunder, 'w').b < 85, true, 'Black is marked down');
    near(accuracy(blunder.map((s) => ({ cp: -s.cp })), 'b').b, 100);
    // One disaster among good moves costs a part of the score, not most of it.
    const disaster = [...Array(10).fill({ cp: 900 }), ...Array(31).fill({ cp: -900 })];
    near(accuracy(disaster, 'b').b, 100);
    near(accuracy(disaster, 'w').b, 100);
    near(accuracy([...disaster.slice(1)], 'w').w, 89, 0.1);
    // Many small slips add up.
    const slips = Array.from({ length: 21 }, (_, i) => ({ cp: i % 2 ? 0 : 54 }));
    near(accuracy(slips, 'w').w, 70, 1);
    equal(accuracy([{ cp: 0 }], 'w'), { w: null, b: null }, 'no moves');
    near(accuracy([{ cp: 0 }, { cp: 0 }], 'w').w, 100);
    equal(accuracy([{ cp: 0 }, { cp: 0 }], 'w').b, null, 'no moves by Black');
  });

  // ---- The tree of moves ----

  const treeOf = (pgn, ratings) => ChessAnalysis.createTree(readOne(pgn), null, ratings);

  test('trying another move leaves the game unchanged', () => {
    const tree = treeOf('1. e4 e5 2. Nf3');
    const [start, e4] = tree.main;
    const find = (from, to) =>
      ChessEngine.legalMoves(start.position).find((m) => m.from === sq(from) && m.to === sq(to));
    equal(tree.add(start, find('e2', 'e4')) === e4, true, 'same move follows the game');
    const side = tree.add(start, find('d2', 'd4'));
    equal([side.san, side.inGame, side.parent === start], ['d4', false, true]);
    equal(tree.add(start, find('d2', 'd4')) === side, true, 'same side move is reused');
    equal(tree.main.map((n) => n.san), [null, 'e4', 'e5', 'Nf3']);
    equal(ChessAnalysis.uciPosition(tree.main[2]), `fen ${ChessEngine.START_FEN} moves e2e4 e7e5`);
    equal(ChessAnalysis.uciPosition(start), `fen ${ChessEngine.START_FEN}`);
  });
  test('finished positions need no engine', () => {
    const final = (fen) => ChessAnalysis.finalResult(ChessEngine.fromFEN(fen));
    equal(ChessAnalysis.finalResult(treeOf('1. f3 e5 2. g4 Qh4#').main.at(-1).position).score, mate('b', 0));
    equal(final(ChessEngine.START_FEN), null);
    equal(final('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1').score, { cp: 0 }, 'stalemate');
    equal(final('4k3/8/8/8/8/8/8/4K3 w - - 0 1').score, { cp: 0 }, 'bare kings');
  });
  test('reviewing a game', () => {
    const tree = treeOf('1. f3 e5 2. g4 Qh4#');
    const scores = [{ cp: 20 }, { cp: -60 }, { cp: -70 }, mate('b', 1), mate('b', 0)];
    const best = ['e2e4', 'e7e5', 'd2d4', 'd8h4', null];
    tree.main.forEach((node, i) => { node.result = { score: scores[i], best: best[i], line: [] }; });
    equal(tree.main.slice(1).map((n) => ChessAnalysis.review(n).rating), ['inaccuracy', null, 'blunder', null]);
    equal(ChessAnalysis.review(tree.main[2]).isBest, true, 'e5 was best');
    equal(ChessAnalysis.review(tree.main[1]).bestSan, 'e4');
    equal(ChessAnalysis.mistakes(tree, ['w', 'b']).map((n) => n.san), ['g4']);
    equal(ChessAnalysis.mistakes(tree, ['b']).length, 0);
    // Scores can wobble, but Stockfish's own choice is never marked down.
    tree.main[2].result.score = { cp: 300 };
    equal(ChessAnalysis.review(tree.main[2]).rating, null);
    tree.main[1].result = null;
    equal(ChessAnalysis.review(tree.main[2]), null, 'not analyzed yet');
  });
  test('lines of best play are written in notation', () => {
    const start = ChessEngine.fromFEN(ChessEngine.START_FEN);
    equal(ChessAnalysis.lineToSan(start, ['f2f3', 'e7e5', 'g2g4', 'd8h4']), ['f3', 'e5', 'g4', 'Qh4#']);
    equal(ChessAnalysis.lineToSan(start, ['e2e4', 'e2e4']), ['e4'], 'stops at an impossible move');
  });

  // ---- Good moves ----

  const MORPHY = '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8#';
  const FISCHER = '1. Nf3 Nf6 2. c4 g6 3. Nc3 Bg7 4. d4 O-O 5. Bf4 d5 6. Qb3 dxc4 7. Qxc4 c6 8. e4 Nbd7 9. Rd1 Nb6 10. Qc5 Bg4 11. Bg5 Na4 12. Qa3 Nxc3 13. bxc3 Nxe4 14. Bxe7 Qb6 15. Bc4 Nxc3 16. Bc5 Rfe8+ 17. Kf1 Be6 18. Bxb6 Bxc4+';
  const withFEN = (fen, line) => `[SetUp "1"]\n[FEN "${fen}"]\n\n${line}`;
  const STALEMATE_TRICK = withFEN('k7/6K1/1Q6/8/8/8/8/7r b - - 0 1', 'Rh8');
  const ONE_RETREAT = withFEN('6k1/6b1/8/8/p7/8/8/N6K w - - 0 1', 'Nc2');
  const QUEEN_RECAPTURE = withFEN('6k1/8/4pn2/3P4/8/8/8/3Q2K1 b - - 0 1', 'Nxd5 Qxd5');

  // The move at this ply (the last one by default), with chances for the player who
  // made it in place of Stockfish's scores. best: it was Stockfish's first choice.
  function judged(pgn, { ply, before, after, alternative, queen, best = true, earlier = before, ratings }) {
    const { main } = treeOf(pgn, ratings);
    const node = main[ply || main.length - 1];
    const color = node.parent.position.turn;
    const result = (score, choice = null) => ({
      score: typeof score === 'number' ? { cp: cpFor(color === 'w' ? score : 100 - score) } : score,
      best: choice, line: choice ? [choice] : [],
    });
    const uci = ChessNotation.toUci(node.move);
    const other = ChessEngine.legalMoves(node.parent.position).map(ChessNotation.toUci).find((m) => m !== uci);
    node.parent.result = result(before === undefined ? after : before, best ? uci : other);
    node.result = result(after);
    if (node.parent.parent) node.parent.parent.result = result(earlier === undefined ? after : earlier);
    if (alternative !== undefined) node.extra.alternative = result(alternative);
    if (queen !== undefined) node.extra.queen = queen.score ? queen : result(queen);
    return node;
  }
  const labelOf = (pgn, options) => ChessAnalysis.review(judged(pgn, options)).rating;

  test('a move as good as the first choice is best too', () => {
    const label = (before, after, pgn = '1. e4') => {
      const node = judged(pgn, { before: 50, after: 50, best: false });
      node.parent.result.score = before;
      node.result.score = after;
      const { label: name, isBest } = ChessAnalysis.review(node);
      return [name, isBest];
    };
    equal(label({ cp: 30 }, { cp: 30 }), ['best', false]);
    equal(label({ cp: 30 }, { cp: 20 }), ['excellent', false]);
    equal(label({ cp: -30 }, { cp: -40 }, '1. e4 e5'), ['best', false], 'for Black');
    equal(label({ cp: 3000 }, { cp: 1500 }), ['excellent', false], 'winning either way, but less');
    equal(label(mate('w', 4), mate('w', 3)), ['best', false], 'just as quick');
    equal(label(mate('w', 4), mate('w', 4)), ['excellent', false], 'a move slower');
    equal(label(mate('b', 3), mate('b', 3)), ['best', false], 'holds out as long');
    equal(label(mate('b', 3), mate('b', 1)), ['excellent', false], 'mated sooner');
  });
  test('material is counted after captures play out', () => {
    const count = (pgn, ply) => {
      const { main } = treeOf(pgn);
      const node = main[ply || main.length - 1];
      return ChessAnalysis.materialAfter(node.parent.position, node.move);
    };
    equal(count('1. e4 d5 2. exd5'), 0, 'an even trade');
    equal(count('1. e4 e5 2. Nf3 Nc6 3. Nxe5'), -2, 'knight for a pawn');
    equal(count(MORPHY, 31), -10, 'queen given up, already 1 behind');
    equal(count(withFEN('8/2P5/8/8/8/k7/8/2K5 w - - 0 1', 'c8=N')), 3, 'promotion');
    equal(count('1. e4 a6 2. e5 d5 3. exd6'), 0, 'en passant, taken back');
  });
  test('obvious moves', () => {
    const obvious = (pgn, ply) => {
      const { main } = treeOf(pgn);
      return ChessAnalysis.isObvious(main[ply || main.length - 1]);
    };
    equal(obvious(withFEN('k7/8/1R6/8/8/8/8/7K b - - 0 1', 'Ka7')), true, 'only legal move');
    equal(obvious('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6'), true, 'recapture');
    equal(obvious('1. e4 d5 2. exd5'), false, 'not a recapture');
    equal(obvious('1. e4 a6 2. e5 d5 3. exd6'), false, 'en passant');
    equal(obvious('1. e4 e5 2. Nf3 Nc6 3. a3 Qg5 4. h3 a6 5. Nxg5'), false, 'free piece: it still has to be seen');
    equal(obvious(ONE_RETREAT), false, 'the only safe square for an attacked piece');
    equal(obvious('1. e4 d5 2. Bb5+ c6'), false, 'one of several answers to a check');
    equal(obvious(MORPHY), true, 'giving checkmate');
    equal(obvious('1. e4'), false, 'a quiet move');
    equal(obvious('1. e4 e5'), false, 'a quiet move by Black');
    equal(obvious(MORPHY, 27), false, '14.Rd1');
    equal(obvious(FISCHER), false, '18...Bxc4+');
  });
  const GREEK_GIFT = withFEN('r1bq1rk1/pppn1ppp/4p3/3pP3/3P4/3B1N2/PPP2PPP/R2QK2R w KQ - 0 1', 'Bxh7+');
  // From a game where Chess.com called it brilliant.
  const TWO_PAWNS = withFEN('r1q1k2r/1ppn1ppb/p3p2p/2b1P2P/2BN1BP1/8/PPP1QP2/2KR3R w kq - 0 17', 'Nxe6');
  test('sacrifices', () => {
    const sacrifice = (pgn, ply) => {
      const { main } = treeOf(pgn);
      return ChessAnalysis.isSacrifice(main[ply || main.length - 1]);
    };
    equal(sacrifice(MORPHY, 31), true, '16.Qb8+');
    equal(sacrifice(FISCHER, 22), true, '11...Na4');
    equal(sacrifice(FISCHER, 34), true, '17...Be6');
    equal(sacrifice(QUEEN_RECAPTURE), true, 'a recapture that loses the queen');
    equal(sacrifice('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6'), false, 'an even trade');
    equal(sacrifice(withFEN('6k1/3q4/p7/8/P7/3B4/8/3RK3 w - - 0 1', 'Bb5')), true, 'even if a tactic wins it back');
    equal(sacrifice(GREEK_GIFT), true, 'a bishop for a pawn');
    equal(sacrifice(withFEN('4k3/8/8/8/8/2b5/1P6/R3K3 w - - 0 1', 'Ke2')), false, 'a rook the king could not save');
    equal(sacrifice(withFEN('4k3/7p/1b6/8/8/8/5PPP/B5K1 b - - 0 1', 'h6')), false, 'nothing can be taken');
    equal(sacrifice(withFEN('3rk3/2P5/8/8/8/8/8/2R3K1 w - - 0 1', 'cxd8=Q+')), false, 'a new queen that is taken cost only a pawn');
    equal(sacrifice(withFEN('6k1/8/2p1p3/3p4/2N1B3/8/8/6K1 w - - 0 1', 'Ne5')), false, 'one piece was lost anyway');
    equal(sacrifice(TWO_PAWNS), false, 'a knight for two pawns is too little by itself');
  });
  test('great moves: cut-offs for both colours', () => {
    for (const pgn of ['1. e4', '1. e4 e5']) {
      const label = (options) => labelOf(pgn, options);
      equal(label({ after: 60, alternative: 51.4 }), 'great', 'far better than the rest');
      equal(label({ after: 60, alternative: 51.6 }), null, 'not far enough');
      equal(label({ after: 45.1, alternative: 10 }), 'great', 'holding on');
      equal(label({ after: 44.9, alternative: 10 }), null, 'still losing');
      equal(label({ before: 61.9, after: 60, alternative: 30, best: false }), 'great', 'nearly best');
      equal(label({ before: 62.1, after: 60, alternative: 30, best: false }), null, 'not near enough');
      equal(label({ after: 60 }), null, 'other moves not checked yet');
    }
  });
  test('great moves: making the most of a mistake takes a smaller lead', () => {
    for (const pgn of ['1. e4 e5', '1. e4 e5 2. Nf3']) {
      const label = (options) => labelOf(pgn, options);
      equal(label({ earlier: 52.4, after: 60, alternative: 53.9 }), 'great');
      equal(label({ earlier: 52.4, after: 60, alternative: 54.1 }), null, 'not far enough');
      equal(label({ earlier: 52.6, after: 60, alternative: 53.9 }), null, 'only an inaccuracy');
      equal(label({ earlier: 30, after: 44.9, alternative: 30 }), null, 'still losing');
    }
    equal(labelOf('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6', { earlier: 20, after: 60, alternative: 53 }), null, 'a recapture');
  });
  test('forced moves: only when nothing else is legal', () => {
    const label = (pgn, options) => ChessAnalysis.review(judged(pgn, options)).label;
    const onlyMove = withFEN('k7/8/1R6/8/8/8/8/7K b - - 0 1', 'Ka7');
    equal(label(onlyMove, { after: 5 }), 'forced');
    equal(ChessAnalysis.review(judged(onlyMove, { after: 5 })).isBad, false);
    equal(label('1. e4 d5 2. Bb5+ c6', { after: 60 }), 'best', 'one of several answers to a check');
    equal(label('1. e4', { after: 60 }), 'best');
    equal(label('1. e4', { before: 60, after: 58.1, best: false }), 'excellent');
    equal(label('1. e4', { before: 60, after: 56.1, best: false }), 'excellent');
    equal(label('1. e4', { before: 60, after: 55.9, best: false }), 'good');
    equal(label('1. e4', { before: 60, after: 55.1, best: false }), 'good');
    equal(label('1. e4', { before: 60, after: 54.9, best: false }), 'inaccuracy');
  });
  test('book moves', () => {
    const { main } = ChessAnalysis.createTree(readOne('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. h4 a5'), ChessOpenings);
    equal(main.map((n) => n.isBook).slice(1), [true, true, true, true, true, true, false, false]);
    equal(ChessAnalysis.openingOf(main[6]), 'Nimzo-Indian Defense');
    equal(ChessAnalysis.openingOf(main[8]), 'Nimzo-Indian Defense', 'the last opening reached');
    const swapped = ChessAnalysis.createTree(readOne('1. c4 e6 2. Nc3 Nf6 3. d4 Bb4'), ChessOpenings);
    equal(ChessAnalysis.openingOf(swapped.main[6]), 'Nimzo-Indian Defense', 'another move order');
    equal(ChessOpenings.has(ChessEngine.fromFEN('4k3/8/8/8/8/8/4P3/4K3 w - - 0 1')), false);
  });
  test('book moves: only a blunder is still called one', () => {
    const review = (options) => {
      const node = judged('1. e4 e5', options);
      node.isBook = true;
      return { ...ChessAnalysis.review(node), asks: ChessAnalysis.extraQuestions(node).length };
    };
    const label = (options) => review(options).label;
    equal(label({ after: 60, alternative: 10 }), 'book', 'not great');
    equal(label({ after: 60 }), 'book', 'not best');
    equal(label({ before: 60, after: 54, best: false }), 'book', 'an inaccuracy');
    equal(review({ before: 60, after: 54, best: false }).isBad, false);
    equal(label({ before: 60, after: 40, best: false }), 'book', 'a gambit Stockfish dislikes');
    equal(label({ before: 60, after: 30, best: false }), 'blunder');
    equal(review({ after: 60 }).asks, 0, 'no more questions');
  });
  test('obvious moves are never great', () => {
    const only = { after: 60, alternative: 5 };
    for (const pgn of ['1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6', '1. e4 d5 2. exd5 Qxd5']) equal(labelOf(pgn, only), null, pgn);
    for (const pgn of ['1. e4 d5 2. exd5', '1. e4 d5 2. Bb5+ c6', ONE_RETREAT]) equal(labelOf(pgn, only), 'great', pgn);
    const { main } = treeOf('1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Nxc6 bxc6');
    equal(ChessAnalysis.isObvious(main[7]) && ChessAnalysis.isObvious(main[12]), true, 'both sides of a trade');
  });
  test('brilliant sacrifices: cut-offs for both colours', () => {
    for (const [pgn, ply] of [[MORPHY, 31], [FISCHER, 34]]) {
      const label = (options) => labelOf(pgn, { ply, ...options });
      equal(label({ after: 80, alternative: 80 }), 'brilliant', 'no need to be the only good move');
      equal(label({ after: 80, alternative: 82 }), 'brilliant', 'a quick look can overrate the other move');
      equal(label({ before: 81, after: 80, alternative: 77.9, best: false }), 'brilliant', 'nearly best');
      equal(label({ before: 81, after: 80, alternative: 78.1, best: false }), null, 'a safe move was as good');
      equal(label({ after: 50.1, alternative: 45 }), 'brilliant', 'not worse afterwards');
      equal(label({ after: 45.1, alternative: 43 }), 'brilliant', 'a little worse, but better than the rest');
      equal(label({ after: 49, alternative: 47.5 }), null, 'worse, and another move was as good');
      equal(label({ after: 44.9, alternative: 20 }), null, 'much worse afterwards');
      equal(label({ after: 97, alternative: 89.9 }), 'brilliant');
      equal(label({ after: 50, alternative: 47.9 }), 'brilliant', 'the only way to draw');
      equal(label({ after: 50, alternative: 50 }), null, 'another move draws too');
      equal(label({ after: 97, alternative: 90.1 }), null, 'already winning');
      equal(label({ before: 85, after: 80, alternative: 70, best: false }), 'inaccuracy', 'not good enough');
      equal(label({ after: 80 }), null, 'other moves not checked yet');
    }
    equal(labelOf(QUEEN_RECAPTURE, { after: 80, alternative: 50 }), 'brilliant', 'even when recapturing');
    equal(labelOf(MORPHY, { ply: 31, before: mate('w', 2), after: mate('w', 1), alternative: 75 }), 'brilliant', 'forcing mate');
  });
  test('brilliant sacrifices: in a won game, only for a quick checkmate', () => {
    const label = (after, alternative) => labelOf(MORPHY, { ply: 31, after, alternative });
    equal(label(mate('w', 1), 97), 'brilliant');
    equal(label(mate('w', 1), mate('w', 6)), 'brilliant', 'nothing else is as quick');
    equal(label(mate('w', 1), mate('w', 5)), null, 'another move forces it soon too');
    equal(label(mate('w', 6), 97), null, 'too far away');
  });
  test('brilliant sacrifices: newer players need less', () => {
    for (const [pgn, ply, color] of [[MORPHY, 31, 'w'], [FISCHER, 34, 'b']]) {
      const label = (rating, options) => labelOf(pgn, { ply, ratings: { [color]: rating }, ...options });
      const winning = { before: 94, after: 94, alternative: 94.5, best: false };
      equal(label(1199, winning), 'brilliant', 'already winning, and as good as another move');
      equal(label(1200, winning), null);
      equal(label(undefined, winning), null, 'no rating');
      equal(label(900, { after: 97, alternative: 95.5 }), null, 'winning too easily');
      equal(label(900, { after: 50, alternative: 50 }), null, 'another move draws too');
      equal(label(900, { after: 49, alternative: 48 }), null, 'worse afterwards');
      equal(label(900, { before: 85, after: 80, alternative: 70, best: false }), 'inaccuracy', 'not good enough');
    }
    const small = { after: 80, alternative: 79 };
    equal([900, 1500].map((w) => labelOf(TWO_PAWNS, { ...small, ratings: { w } })), ['brilliant', null], 'a small one');
    equal(labelOf(TWO_PAWNS, { ...small, ratings: { w: 1500, b: 900 } }), null, "the opponent's rating doesn't matter");
  });
  test('brilliant sacrifices: a small one must be the only good move', () => {
    equal(labelOf(TWO_PAWNS, { after: 80, alternative: 71 }), 'brilliant');
    equal(labelOf(TWO_PAWNS, { after: 80, alternative: 72 }), null, 'other moves are nearly as good');
    equal(labelOf(TWO_PAWNS, { after: 97, alternative: 90.1 }), null, 'already winning');
    equal(labelOf(TWO_PAWNS, { after: 48, alternative: 20 }), 'great', 'worse afterwards');
    const only = { after: 80, alternative: 50 };
    equal(labelOf(withFEN('6k1/3n4/3b4/8/3P4/5N2/8/6K1 w - - 0 1', 'Ne5'), only), 'great', 'a trade that loses a pawn');
    equal(labelOf(withFEN('6k1/8/2p1p3/3p4/2N1B3/8/8/6K1 w - - 0 1', 'Ne5'), only), 'great', 'one piece was lost anyway');
  });

  const PROMOTIONS = {
    mate: withFEN('6br/5Ppk/7p/8/8/8/8/K7 w - - 0 1', 'f8=N#'),
    blackMate: withFEN('k7/8/8/8/8/7P/5pPK/6BR b - - 0 1', 'f1=N#'),
    stalemate: withFEN('8/k1P5/2K5/8/8/8/8/8 w - - 0 1', 'c8=R'),
    saavedra: withFEN('8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1', 'c8=R'),
    escape: withFEN('8/1n2P2k/8/8/4K3/8/5PPP/8 w - - 0 1', 'e8=N'),
    fork: withFEN('8/2q1P1k1/8/8/PP6/8/8/4K3 w - - 0 1', 'e8=N+'),
  };
  const queenLine = (cp, line) => ({ score: { cp }, best: line[0], line });
  const escapeLine = queenLine(-100, ['e7e8q', 'b7d6', 'e4d5', 'd6e8']);
  test('brilliant underpromotions', () => {
    equal(labelOf(PROMOTIONS.mate, { before: mate('w', 1), after: mate('w', 0) }), 'brilliant', 'checkmate');
    equal(labelOf(PROMOTIONS.blackMate, { before: mate('b', 1), after: mate('b', 0) }), 'brilliant', 'checkmate by Black');
    equal(labelOf(PROMOTIONS.stalemate, { after: 95 }), 'brilliant', 'queen would be stalemate');
    equal(labelOf(PROMOTIONS.saavedra, { after: 95, queen: 50 }), 'brilliant', 'queen would only draw');
    equal(labelOf(PROMOTIONS.escape, { after: 80, queen: 69.9 }), 'brilliant', 'queen would be forked');
    equal(labelOf(PROMOTIONS.fork, { after: mate('w', 4), queen: 97 }), 'brilliant', 'only this forces mate');
  });
  test('underpromotions that are not brilliant', () => {
    equal(labelOf(PROMOTIONS.escape, { after: 80, queen: 70.1 }), null, 'a queen is as good');
    equal(labelOf(PROMOTIONS.escape, { after: 80 }), null, 'queen not checked yet');
    equal(labelOf(PROMOTIONS.escape, { after: 44.9, queen: 5 }), null, 'still losing');
    equal(labelOf(PROMOTIONS.escape, { before: 90, after: 60, queen: 40, best: false }), 'blunder', 'a poor move');
    equal(labelOf(PROMOTIONS.fork, { after: mate('w', 4), queen: { score: mate('w', 6), best: null, line: [] } }), null, 'both force mate');
    const rookMate = withFEN('6k1/3P1ppp/8/8/8/8/8/K7 w - - 0 1', 'd8=R#');
    equal(labelOf(rookMate, { before: mate('w', 1), after: mate('w', 0) }), null, 'a queen is checkmate too');
    equal(labelOf(withFEN('8/2P5/8/8/8/k7/8/2K5 w - - 0 1', 'c8=Q'), { after: 95, queen: 10 }), null, 'a queen promotion');
  });
  test('close calls are looked at again', () => {
    const again = (options, pgn = '1. e4 e5') => {
      const node = judged(pgn, { before: 75, best: false, ...options });
      return ChessAnalysis.closeCalls([node]).map((n) => (n === node ? 'after' : 'before'));
    };
    equal(again({ after: 50.4 }), ['before', 'after'], 'nearly a blunder');
    equal(again({ after: 45.1 }), ['before', 'after'], 'only just a blunder');
    equal(again({ after: 55.1 }), [], 'clearly not one');
    equal(again({ after: 44.9 }), [], 'clearly one');
    equal(again({ after: 50.4, best: true }), [], 'the best move is never one');
    equal(again({ after: 45.1 }, withFEN('7k/8/5K2/8/8/8/6Q1/8 w - - 0 1', 'Qg6')), ['before'], 'a stalemate is certain');
  });
  test('misses', () => {
    for (const pgn of ['1. e4 e5', '1. e4 e5 2. Nf3']) {
      const label = (options) => labelOf(pgn, { best: false, earlier: 50, ...options });
      equal(label({ before: 75, after: 50 }), 'miss');
      equal(label({ before: 65.1, after: 50 }), 'miss');
      equal(label({ before: 64.9, after: 50 }), 'mistake', 'not a big enough chance');
      equal(label({ before: 75, after: 59.9 }), 'miss', 'gave it back');
      equal(label({ before: 75, after: 60.1 }), 'mistake', 'kept some of it');
      equal(label({ before: 90, after: 64, earlier: 71 }), 'blunder', 'already winning before');
      equal(label({ before: 75, after: 35.1 }), 'miss', 'a little worse than before');
      equal(label({ before: 75, after: 34.9 }), 'blunder', 'much worse than before');
      equal(label({ before: 75, after: 59.9, earlier: 10 }), 'miss', 'no longer winning');
      equal(label({ before: 95, after: 60.1, earlier: 10 }), 'blunder', 'still better');
      equal(label({ before: 75, after: 50, earlier: 72 }), 'blunder', 'no mistake to punish');
    }
    const { main } = treeOf('1. e4 e5');
    [{ cp: 0 }, { cp: -400 }, { cp: 0 }].forEach((score, i) => { main[i].result = { score, best: 'a2a3', line: [] }; });
    equal(ChessAnalysis.mistakes({ main }, ['b']).map((n) => n.san), ['e5'], 'misses can be practiced');
    equal(ChessAnalysis.mistakes({ main }, ['w']).map((n) => n.san), ['e4']);
  });
  test('only poor moves count as bad', () => {
    const isBad = (options) => ChessAnalysis.review(judged('1. e4', options)).isBad;
    equal(isBad({ after: 60, alternative: 10 }), false, 'great');
    equal(isBad({ after: 60 }), false, 'best');
    equal(isBad({ before: 60, after: 54, best: false }), true, 'inaccuracy');
    equal(isBad({ before: 60, after: 40, best: false }), true, 'blunder');
  });
  test('extra questions for Stockfish', () => {
    const ask = (pgn, options) => ChessAnalysis.extraQuestions(judged(pgn, options));
    const [first, ...rest] = ask('1. e4', { after: 60 });
    equal([first.key, first.turn, rest.length], ['alternative', 'w', 0]);
    equal(first.position, `fen ${ChessEngine.START_FEN}`, 'the position before the move');
    const moves = first.limit.split('searchmoves ')[1].split(' ');
    equal([moves.length, moves.includes('e2e4')], [19, false], 'every other move');
    equal(ask('1. e4', { after: 60, alternative: 50 }), [], 'already answered');
    equal(ask('1. e4', { before: 60, after: 50, best: false }), [], 'poor move');
    equal(ask('1. e4 d5 2. exd5 Qxd5', { after: 60 }), [], 'obvious move');
    equal(ask(PROMOTIONS.mate, { after: mate('w', 0) }), [], 'settled by the rules');
    const [queen] = ask(PROMOTIONS.escape, { after: 80, alternative: 40 });
    equal([queen.key, queen.limit.split('searchmoves ')[1]], ['queen', 'e7e8q']);
    const [accepted] = ask(MORPHY, { ply: 31, after: 95, alternative: 75 });
    equal([accepted.key, accepted.turn, accepted.position.endsWith('b3b8 d7b8')], ['accepted', 'w', true]);
  });

  test('explanations: sacrifices', () => {
    const after = (pgn, ply, options, accepted) => {
      const node = judged(pgn, { ply, ...options });
      if (accepted) node.extra.accepted = accepted;
      return ChessAnalysis.explain(node);
    };
    const good = { after: 80, alternative: 50 };
    equal(after(MORPHY, 31, good, { score: mate('w', 1), best: 'd1d8', line: ['d1d8'] }),
      'Gives up the queen. If Black takes it, 17. Rd8 is checkmate.');
    equal(after(FISCHER, 34, good, { score: mate('b', 4), best: null, line: [] }),
      'Gives up the queen. If White takes it, Black can force checkmate in 4.');
    equal(after(FISCHER, 22, good, { score: { cp: -300 }, best: 'f6e4', line: ['f6e4', 'h2h3', 'e4c5'] }),
      'Gives up a knight. If White takes it, Black wins the material back, starting with 12... Nxe4.');
    equal(after(FISCHER, 22, good, { score: { cp: -300 }, best: 'a7a6', line: ['a7a6'] }),
      'Gives up a knight, and every other move is much worse.', 'nothing won back');
    equal(after(FISCHER, 22, good), 'Gives up a knight, and every other move is much worse.', 'not asked yet');
    equal(after(FISCHER, 22, { after: 80, alternative: 74 }),
      "Gives up a knight, and Stockfish finds nothing clearly better.", 'other good moves');
    equal(after(QUEEN_RECAPTURE, 2, good), 'Gives up the queen for a knight, and every other move is much worse.');
    equal(after(STALEMATE_TRICK, 1, { after: 50, alternative: 5 }), "Gives up a rook. If White takes it, it's stalemate, so the game is a draw.");
  });
  test('a sacrifice leads to one more question', () => {
    const asks = (options) => ChessAnalysis.extraQuestions(judged(FISCHER, { ply: 34, after: 60, ...options })).map(({ key }) => key);
    equal(asks({}), ['alternative'], 'how good the other moves were');
    equal(asks({ alternative: 60 }), ['accepted'], 'what happens if it is taken');
    equal(asks({ after: 95, alternative: 95 }), [], 'already winning');
    // A knight would do no better than a queen here, but the rook is left to be taken.
    const node = judged(withFEN('8/4P1bk/8/8/8/8/8/R5K1 w - - 0 1', 'e8=N'), { after: 80, alternative: 50, queen: 75 });
    equal(ChessAnalysis.review(node).rating, 'brilliant', 'a promotion that is also a sacrifice');
    equal(ChessAnalysis.walkthrough(node), [], 'nothing to show until it is answered');
    equal(ChessAnalysis.extraQuestions(node).map(({ key }) => key), ['accepted']);
  });
  test('arrows show why', () => {
    const name = ({ from, to, kind }) => ChessEngine.squareName(from) + ChessEngine.squareName(to) + ' ' + kind;
    const why = (pgn, options, line, accepted) => {
      const node = judged(pgn, options);
      if (line) node.result.line = line;
      if (accepted) node.extra.accepted = accepted;
      return ChessAnalysis.whyArrows(node).map(name);
    };
    const good = { ply: 31, after: 80, alternative: 50 };
    equal(why(MORPHY, good, null, { score: mate('w', 1), best: 'd1d8', line: ['d1d8'] }),
      ['d7b8 danger', 'd1d8 reward'], 'the sacrifice is taken and answered');
    equal(why(MORPHY, good), ['d7b8 danger'], 'answer not known yet');
    equal(why(PROMOTIONS.fork, { after: 80, queen: 50 }).sort(), ['e8c7 reward', 'e8g7 reward'], 'a fork');
    const poor = { before: 60, after: 30, best: false };
    equal(why('1. e4 e5 2. Nf3 Nc6 3. Ng5', poor, ['d8g5', 'a2a3', 'g5d2']), ['d8g5 danger', 'g5d2 danger']);
    equal(why('1. e4 e5 2. Nf3 Nc6 3. Ng5', poor, ['d8g5', 'a2a3', 'a7a6']), ['d8g5 danger'], 'a quiet follow-up');
    equal(why('1. e4 e5', { before: 60, after: 53, best: false }, ['g1f3']), [], 'an inaccuracy');
    equal(why('1. e4', { after: 60, alternative: 10 }), [], 'a great move');
  });
  test('showing why on the board', () => {
    const show = (pgn, options, { line, other, accepted } = {}) => {
      const node = judged(pgn, options);
      if (line) node.result.line = line;
      if (other) node.extra.alternative.line = other;
      if (accepted) node.extra.accepted = accepted;
      const steps = ChessAnalysis.walkthrough(node);
      // Each step's position must follow from its move.
      equal(steps.every(({ position, move }) => position.board[move.to] && !position.board[move.from]), true, 'moves match');
      return steps.map(({ text }) => text);
    };
    const good = { after: 80, alternative: 50 };
    equal(show(MORPHY, { ply: 31, ...good }, { accepted: { score: mate('w', 1), best: 'd1d8', line: ['d1d8'] } }),
      ['16. Qb8+ offers the queen. What if Black takes it?', 'Black takes the queen with 16... Nxb8.', 'White gives checkmate with 17. Rd8.']);
    equal(show(FISCHER, { ply: 22, ...good }, { accepted: { score: { cp: -300 }, best: 'f6e4', line: ['f6e4', 'h2h3', 'e4c5', 'd4c5', 'a7a6'] } }), [
      '11... Na4 offers the knight. What if White takes it?',
      'White takes the knight with 12. Nxa4.', 'Black takes a pawn with 12... Nxe4.', 'White plays 13. h3.',
      'Black takes the queen with 13... Nxc5.',
      'White takes a knight with 14. dxc5. Black has the material back. Black is winning (\u22123.0).',
    ], 'stops once no captures are left');
    equal(show(MORPHY, { ply: 31, ...good }), [], 'Stockfish has not looked at it yet');
    equal(show('1. e4', { after: 60, alternative: 55 }), [], 'not a move to praise');
    equal(show('1. e4', { before: 60, after: 30, best: false }), [], 'a bad move');

    // Great because everything else loses the knight, and because it wins a rook.
    equal(show(ONE_RETREAT, { after: 50, alternative: { cp: -500 } }, { other: ['h1g1', 'g7a1', 'g1f1'] }), [
      '1. Nc2 is the only move this good. What if White plays something else?', 'The next best move was 1. Kg1.',
      'Black takes a knight with 1... Bxa1. Black is winning (\u22125.0). After 1. Nc2, the game is about level (0.0).',
    ]);
    const free = withFEN('4k3/8/8/3r4/8/2N5/7P/4K3 w - - 0 1', '1. Nxd5');
    equal(show(free, { after: { cp: 500 }, alternative: { cp: 0 } }, { line: ['e8d7', 'e1d2'], other: ['h2h3'] }), [
      '1. Nxd5 is the only move this good. Here is what it leads to.',
      'Black plays 1... Kd7. White is winning (+5.0). After the next best move, 1. h3, the game is about level (0.0).',
    ]);
    equal(show('1. e4', { after: { cp: 80 }, alternative: { cp: -40 } }, { other: ['a2a3'] }).pop(),
      'The next best move was 1. a3. The game is about level (\u22120.4). After 1. e4, it\'s +0.8.');
    equal(show(STALEMATE_TRICK, { after: 50, alternative: 5 }), ['1... Rh8 offers the rook. What if White takes it?',
      "White takes the rook with 2. Kxh8. That's stalemate, so the game is a draw."]);
    equal(show(PROMOTIONS.stalemate, { after: 95 }),
      ['1. c8=R makes a rook. What if it were a queen?', "Here White makes a queen instead. That's stalemate, so the game is a draw."]);
    equal(show(PROMOTIONS.mate, { after: mate('w', 0) })[1], "Here White makes a queen instead. It isn't checkmate.");
    equal(show(PROMOTIONS.escape, { after: 80, queen: escapeLine }).slice(1), ['Here White makes a queen instead.',
      'Black plays 1... Nd6+.', 'White plays 2. Kd5.',
      'Black takes the queen with 2... Nxe8. The game is about level (\u22121.0). After 1. e8=N, White is winning (+3.8).']);
  });
  test('explanations: underpromotions', () => {
    const why = (pgn, options) => ChessAnalysis.explain(judged(pgn, options));
    equal(why(PROMOTIONS.mate, { after: mate('w', 0) }), "Promoting to a knight is checkmate. A queen wouldn't be.");
    equal(why(PROMOTIONS.stalemate, { after: 95 }), 'A queen would be stalemate. The rook keeps a winning position.');
    equal(why(PROMOTIONS.stalemate, { after: 55 }), 'A queen would be stalemate.');
    equal(why(PROMOTIONS.fork, { after: mate('w', 4), queen: 60 }),
      "Promoting to a knight forces checkmate in 4. Stockfish finds no forced checkmate with a queen.");
    equal(why(PROMOTIONS.escape, { after: 80, queen: escapeLine }), 'A queen would be lost to a fork by 1... Nd6+.');
    equal(why(PROMOTIONS.fork, { after: 80, queen: 50 }), 'The knight attacks the king and queen at once, which a queen could not do.');
    const saavedra = queenLine(0, ['c7c8q', 'd4c4', 'c8c4']);
    equal(why(PROMOTIONS.saavedra, { after: 95, queen: saavedra }), 'A queen would be much weaker here because of 1... Rc4+.');
    equal(why(PROMOTIONS.saavedra, { after: 95, queen: 50 }), 'A queen would be much weaker here.', 'no reply known');
  });
  test('explanations: great moves', () => {
    const why = (pgn, after, alternative) => ChessAnalysis.explain(judged(pgn, { after, alternative }));
    equal(why('1. e4', 80, 58), 'The only move that keeps a winning position. After anything else, the game is about level.');
    equal(why('1. e4 e5', 80, 30), 'The only move that keeps a winning position. After anything else, White is ahead.');
    equal(why('1. e4', 95, 65), 'The only move that keeps a winning position. Anything else gives away part of the advantage.');
    equal(why('1. e4', 52, 41), 'The only move that keeps the game level. After anything else, Black is better.');
    equal(why('1. e4 e5', 65, 42), 'The only move that keeps the advantage. After anything else, the game is about level.');
    equal(why('1. e4', 50, 20), 'The only move that keeps the game level. After anything else, Black is ahead.');
    equal(why('1. e4', 90, 75), 'The only move that keeps the whole advantage. Anything else gives away part of it.');
    equal(why('1. e4', 60, 55), '', 'other moves need no explanation');
    const answer = (after, alternative, earlier) => ChessAnalysis.explain(judged('1. e4 e5', { after, alternative, earlier }));
    equal(answer(85, 78, 70), "The best answer to White's mistake. Anything else lets White off more lightly.");
    equal(answer(58, 51, 30), "The best answer to White's blunder. Anything else lets White off more lightly.");
    equal(answer(75, 55, 50), 'The only move that keeps a winning position. After anything else, the game is about level.');
  });

  test('explanations: bad moves', () => {
    const why = (pgn, { better, reply, ...options }) => {
      const node = judged(pgn, { before: 60, after: 30, best: false, ...options });
      if (better) Object.assign(node.parent.result, { best: better[0], line: better });
      if (reply) Object.assign(node.result, { best: reply[0], line: reply });
      return ChessAnalysis.explain(node);
    };
    equal(why('1. f3 e5 2. g4', { after: mate('b', 1), reply: ['d8h4'] }), 'Allows 2... Qh4, which is checkmate.');
    equal(why('1. e4', { after: mate('b', 4), reply: ['e7e5'] }), 'Lets Black force checkmate in 4, starting with 1... e5.');
    equal(why('1. f3 e5 2. g4 a6', { before: mate('b', 1), after: 50, better: ['d8h4'] }), 'Misses 2... Qh4, which is checkmate.');
    equal(why('1. e4', { before: mate('w', 3), after: 50, better: ['d2d4'] }), 'Misses a forced checkmate in 3, starting with 1. d4.');
    equal(why('1. e4', { before: mate('w', 3), after: 95, better: ['d2d4'] }), '', 'still winning, so not a bad move');
    equal(why('1. e4 e5 2. Nf3 Nc6 3. Ng5', { better: ['f1c4'], reply: ['d8g5'] }), 'Loses a knight to 3... Qxg5.');
    equal(why('1. e4 e5 2. Nf3 Nc6 3. Nxe5', { better: ['f1c4'], reply: ['c6e5'] }),
      "Loses about 2 pawns' worth of material, starting with 3... Nxe5.");
    equal(why('1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. a3', { better: ['h5f7'], reply: ['f6h5'] }), 'Loses the queen to 4... Nxh5.');
    equal(why('1. e4 e5 2. Qh5 Nc6 3. a3 Nf6 4. Qg6', { better: ['h5f3'], reply: ['h7g6'] }), 'Loses the queen to 4... hxg6.');
    equal(why(withFEN('4k3/8/8/8/8/2q5/8/R3K3 w Q - 0 1', '1. Ke2'), { better: ['a1d1'], reply: ['c3a1'] }), 'Loses a rook to 1... Qxa1.');
    // Nc7+ forks king and rook, which a quiet move allowed.
    const fork = withFEN('r3k3/8/7p/1N6/8/8/8/4K3 b - - 0 1', '1... h5');
    equal(why(fork, { better: ['e8d7'], reply: ['b5c7', 'e8d7', 'c7a8'] }), 'Allows 2. Nc7+, which forks the king and rook.');
    const free = withFEN('4k3/8/8/3r4/8/2N5/7P/4K3 w - - 0 1', '1. h3');
    equal(why(free, { before: 90, after: 55, better: ['c3d5'], reply: ['d5a5'] }), 'Misses 1. Nxd5, which wins a rook.');
    equal(why('1. e4 e5 2. a3', { before: 58, better: ['g1f3'], reply: ['g8f6'] }), 'White was a little better. Now Black is ahead.', 'nothing to count');
    equal(why('1. e4', { before: 50, after: 42 }), 'It was about level, and still is, but Black now has it a little easier.');
    equal(why('1. e4', { before: 95, after: 75 }), 'White is still winning, but by less than before.');
    equal(why('1. e4', { before: 30, after: 10 }), 'White was already behind, and this makes it worse.');
  });
  test('exporting a review', () => {
    const tree = treeOf('1. f3 e5 2. g4 Qh4#');
    const scores = [{ cp: 20 }, { cp: -60 }, { cp: -70 }, mate('b', 1), mate('b', 0)];
    const best = ['e2e4', 'e7e5', 'd2d4', 'd8h4', null];
    tree.main.forEach((node, i) => { node.result = { score: scores[i], best: best[i], line: best[i] ? [best[i]] : [] }; });
    const headers = { White: 'Ann "A" \\ B', Black: 'Bob', Result: '0-1', Annotator: 'someone' };
    const text = ChessExport.toPGN(tree, headers, '*');
    const [game, ...others] = ChessNotation.readPGN(text);
    equal(others.length, 0, 'one game');
    equal(game.sans, ['f3', 'e5', 'g4', 'Qh4#'], 'moves can be read back');
    equal([game.headers.White, game.headers.Black, game.result], [headers.White, 'Bob', '0-1']);
    equal(game.headers.WhiteReview.split(', ').slice(1),
      ['brilliant 0', 'great 0', 'best 0', 'excellent 0', 'good 0', 'forced 0', 'book 0', 'inaccuracy 1', 'miss 0', 'mistake 0', 'blunder 1']);
    const has = (part) => equal(text.replace(/\n/g, ' ').includes(part), true, part);
    has('1. f3 $6 {[%eval -0.60] inaccuracy, 51.8 to 44.5. Better: e4. Then: e5}');
    has('1... e5 {[%eval -0.70] best, 55.5 to 56.4}');
    has('2. g4 $4 {[%eval #-1] blunder, 43.6 to 2.5. Better: d4. Then: Qh4#}');
    has('2... Qh4# {best, 97.5 to 97.5} 0-1');
    equal(text.split('\n\n')[1].split('\n').every((line) => line.length <= 80), true, 'short lines');
    const black = treeOf(withFEN('6k1/8/8/8/8/8/8/K6R b - - 0 5', 'Kf7'));
    black.main.forEach((node) => { node.result = { score: { cp: 900 }, best: 'g8g7', line: [] }; });
    equal(ChessExport.toPGN(black, {}, '*').includes('5... Kf7 {[%eval 9.00] best'), true, 'Black to start');
  });

  // ---- The user's own lines ----

  // Plays moves written like "d5 exd5" from a node, and returns the nodes they lead to.
  function addLine(tree, from, text) {
    const added = [];
    for (const san of text.split(' ')) {
      const parent = added.at(-1) || from;
      added.push(tree.add(parent, ChessNotation.fromSan(san, ChessEngine.legalMoves(parent.position))));
    }
    return added;
  }
  const names = (nodes) => nodes.map((node) => node.san);
  const outline = (lines) => lines.map(({ moves, branches }) => [names(moves).join(' '), ...outline(branches)]);

  test('own lines: each follows the first move tried, and others branch off', () => {
    const tree = treeOf('1. e4 e5 2. Nf3 Nc6');
    const [, e4, e5, , end] = tree.main;
    equal(ChessAnalysis.linesFrom(e4), [], 'the game itself is not one');
    const [c5, nf3] = addLine(tree, e4, 'c5 Nf3 d6');
    addLine(tree, e4, 'e6');
    addLine(tree, nf3, 'Nc6 Bb5');
    addLine(tree, c5, 'c3 Nf6');
    addLine(tree, e5, 'Bc4 Nc6');
    equal(outline(ChessAnalysis.linesFrom(e4)), [['c5 Nf3 d6', ['c3 Nf6'], ['Nc6 Bb5']], ['e6']]);
    equal(outline(ChessAnalysis.linesFrom(e5)), [['Bc4 Nc6']]);
    addLine(tree, end, 'Bb5 a6');
    equal(outline(ChessAnalysis.linesFrom(end)), [['Bb5 a6']], 'after the last move');
    equal(names(ChessAnalysis.ownMoves(tree)),
      ['c5', 'Nf3', 'd6', 'c3', 'Nf6', 'Nc6', 'Bb5', 'e6', 'Bc4', 'Nc6', 'Bb5', 'a6'], 'in the order they are listed');
    equal(names(tree.main), [null, 'e4', 'e5', 'Nf3', 'Nc6'], 'the game is unchanged');
  });
  test('own lines: removing one', () => {
    const tree = treeOf('1. e4 e5');
    const [start, e4] = tree.main;
    const [c5, nf3, d6] = addLine(tree, e4, 'c5 Nf3 d6');
    const [nc6, bb5] = addLine(tree, nf3, 'Nc6 Bb5');
    const [d4] = addLine(tree, start, 'd4');
    const { startOfLine } = ChessAnalysis;
    equal([c5, nf3, d6].map((node) => startOfLine(node).san), ['c5', 'c5', 'c5']);
    equal([nc6, bb5].map((node) => startOfLine(node).san), ['Nc6', 'Nc6'], 'a branch is a line of its own');
    equal(startOfLine(d4).san, 'd4');
    tree.remove(startOfLine(bb5));
    equal(outline(ChessAnalysis.linesFrom(e4)), [['c5 Nf3 d6']]);
    tree.remove(startOfLine(d6));
    equal([ChessAnalysis.linesFrom(e4), names(e4.children)], [[], ['e5']]);
    equal(names(ChessAnalysis.ownMoves(tree)), ['d4']);
    equal(addLine(tree, e4, 'c5')[0] === c5, false, 'trying it again starts afresh');
  });
  test('own lines: choosing which move one continues with', () => {
    const tree = treeOf('1. e4 e5');
    const [, e4, e5] = tree.main;
    const [c5, nf3] = addLine(tree, e4, 'c5 Nf3');
    const [e6] = addLine(tree, e4, 'e6');
    const [c3] = addLine(tree, c5, 'c3');
    tree.prefer(c3);
    tree.prefer(e6);
    equal(outline(ChessAnalysis.linesFrom(e4)), [['e6'], ['c5 c3', ['Nf3']]]);
    equal(e4.children[0] === e5, true, 'the game always comes first');
    tree.prefer(e5);
    equal([e4.children[0] === e5, nf3.parent === c5], [true, true], 'nothing to do for a move of the game');
  });
  test('own lines: practicing their mistakes', () => {
    const tree = treeOf('1. e4 e5 2. Nf3 Nc6');
    const [start, , e5, nf3] = tree.main;
    const [d4, d5] = addLine(tree, start, 'd4 d5');
    const [f3, a6, g4] = addLine(tree, e5, 'f3 a6 g4');
    const [h3] = addLine(tree, a6, 'h3');
    const [nf6] = addLine(tree, nf3, 'Nf6');
    // White's win chance is about 50 at 0, 59 at 100, 68 at 200, and so on.
    const scores = new Map([[start, 0], [d4, 0], [d5, 300], [f3, -200], [a6, 0], [g4, -400], [h3, -300], [nf6, 300]]);
    for (const node of [...tree.main, ...ChessAnalysis.ownMoves(tree)]) {
      node.result = { score: { cp: scores.get(node) || 0 }, best: 'a1a1', line: [] };
    }
    tree.main[4].result.score = { cp: 300 };
    const list = (...options) => names(ChessAnalysis.mistakes(tree, ...options));
    equal(list(['w', 'b']), ['Nc6'], 'only the game unless asked');
    // Nf6 would ask for a better move in the same position as Nc6, and h3 in the same as g4.
    equal(list(['w', 'b'], true), ['Nc6', 'd5', 'f3', 'a6', 'g4']);
    equal([list(['w'], true), list(['b'], true)], [['f3', 'g4'], ['Nc6', 'd5', 'a6']]);
    equal([ChessAnalysis.isMistake(h3), ChessAnalysis.isMistake(d4)], [true, false]);
  });
  test("own lines: Stockfish's first choice needn't wait for a grade", () => {
    const tree = treeOf('1. e4 e5');
    const [d4, d5] = addLine(tree, tree.main[0], 'd4 d5');
    const { firstReview, isGraded } = ChessAnalysis;
    equal([firstReview(tree.main[0]), firstReview(d4)], [null, null], 'nothing is known yet');
    tree.main[0].result = { score: { cp: 30 }, best: 'd2d4', line: [] };
    equal([firstReview(d4).label, firstReview(d4).isBad, isGraded(d4)], ['best', false, false]);
    equal(firstReview(tree.main[1]), null, 'another move has to wait');
    d4.result = { score: { cp: 30 }, best: 'e7e5', line: [] };
    equal([ChessAnalysis.review(d4).label, isGraded(d4)], ['best', false], 'could still turn out to be great');
    d4.extra.alternative = { score: { cp: 20 }, best: 'e2e4', line: [] };
    equal([isGraded(d4), isGraded(d5), isGraded(tree.main[0])], [true, false, false]);
    const forced = treeOf(withFEN('6k1/8/8/8/8/8/6q1/7K w - - 0 1', 'Kxg2'));
    forced.main[0].result = { score: { cp: 0 }, best: 'h1g2', line: [] };
    equal(firstReview(forced.main[1]).label, 'forced');
    const theory = ChessAnalysis.createTree(readOne('1. e4'), ChessOpenings);
    theory.main[0].result = { score: { cp: 30 }, best: 'e2e4', line: [] };
    equal(firstReview(theory.main[1]).label, 'book');
  });

  // ---- The move list ----

  // A move list outside the page. Labels are set with label(node, name).
  function moveListOf(tree) {
    const list = document.createElement('ol');
    const labels = new Map();
    const picked = [];
    const moves = ChessMoveList.create(list, {
      labelOf: (node) => labels.get(node) || '',
      badge(name) {
        const el = document.createElement('i');
        el.textContent = name;
        return el;
      },
      onPick: (node) => picked.push(node.san),
    });
    const buttons = (el) => [...el.querySelectorAll(':scope > .move')].map((button) => button.textContent);
    const lines = (el) => [...el.querySelectorAll(':scope > .own-lines > .own-line')].map((line) => [buttons(line).join(' '), ...lines(line)]);
    moves.show(tree);
    return {
      list, picked, ...moves,
      label(node, name) {
        labels.set(node, name);
        moves.show(tree);
      },
      rows: () => [...list.children].map((row) => (row.matches('.own') ? lines(row) : buttons(row).join(' '))),
      button: (text) => [...list.querySelectorAll('.move')].find((button) => button.textContent === text),
    };
  }

  test('move list: own lines go under the moves they would replace', () => {
    const tree = treeOf('1. e4 e5 2. Nf3 Nc6 3. Bb5');
    const [start, e4, e5, , nc6, end] = tree.main;
    const moves = moveListOf(tree);
    equal(moves.rows(), ['e4 e5', 'Nf3 Nc6', 'Bb5']);
    const [c5, nf3] = addLine(tree, e4, 'c5 Nf3 d6');
    addLine(tree, nf3, 'Nc6 Bb5');
    addLine(tree, start, 'd4');
    addLine(tree, nc6, 'Bc4');
    addLine(tree, end, 'a6 Ba4');
    moves.show(tree);
    equal(moves.rows(), [
      'e4 e5', [['1. d4'], ['1... c5 2. Nf3 d6', ['2... Nc6 3. Bb5']]],
      'Nf3 Nc6',
      'Bb5', [['3. Bc4'], ['3... a6 4. Ba4']],
    ]);
    tree.remove(c5);
    moves.show(tree);
    equal(moves.rows().slice(0, 3), ['e4 e5', [['1. d4']], 'Nf3 Nc6']);
    addLine(tree, e5, 'f4');
    moves.show(tree);
    equal(moves.rows()[3], [['2. f4']]);

    const black = treeOf(withFEN('6k1/8/8/8/8/8/8/K6R b - - 0 5', 'Kf7 Rh7+'));
    addLine(black, black.main[0], 'Kg7 Rh2');
    equal(moveListOf(black).rows(), ['Kf7', [['5... Kg7 6. Rh2']], 'Rh7+'], 'Black to start');
  });
  test('move list: labels change without drawing the moves again', () => {
    const tree = treeOf('1. e4 e5');
    const [, e4, e5] = tree.main;
    const [c5] = addLine(tree, e4, 'c5');
    const moves = moveListOf(tree);
    const [first, second] = [moves.button('e4'), moves.button('1... c5')];
    moves.label(e4, 'book');
    moves.label(c5, 'waiting');
    moves.label(c5, 'best');
    equal([first.textContent, second.textContent], ['e4 book', '1... c5 best']);
    equal([moves.list.contains(first), moves.list.contains(second)], [true, true], 'the same buttons');
    moves.label(c5, '');
    equal(second.textContent.trim(), '1... c5', 'and can be taken off');
    second.click();
    moves.button('e5').click();
    equal(moves.picked, ['c5', 'e5']);
    const marked = () => [...moves.list.querySelectorAll('[aria-current]')].map((button) => button.textContent.trim());
    moves.mark(c5);
    equal(marked(), ['1... c5']);
    moves.mark(e5);
    equal(marked(), ['e5'], 'one at a time');
    addLine(tree, e5, 'Nf3');
    moves.show(tree);
    equal(marked(), ['e5'], 'still marked after new moves');
    moves.mark(tree.main[0]);
    equal(marked(), [], 'the starting position has no move');
  });

  // ---- Reading Stockfish's answers ----

  test('a late warning that a score has changed is used', () => {
    const settle = (exact, last, bound) => Stockfish.settleScore({ score: exact }, { score: last, bound });
    equal(settle({ cp: -300 }, { cp: -350 }, 'upper'), { cp: -350 }, 'at most, and lower');
    equal(settle({ cp: -300 }, { cp: -250 }, 'upper'), { cp: -300 }, 'at most, but higher');
    equal(settle({ cp: 20 }, { cp: 90 }, 'lower'), { cp: 90 }, 'at least, and higher');
    equal(settle({ cp: 20 }, { mate: 5 }, 'lower'), { mate: 5 }, 'at least a mate');
    equal(settle({ mate: 3 }, { cp: 900 }, 'lower'), { mate: 3 }, 'mate beats any lead');
    equal(settle({ cp: -900 }, { mate: -4 }, 'upper'), { mate: -4 }, 'being mated is worst');
    equal(Stockfish.settleScore(null, { score: { cp: 5 }, bound: 'lower' }), { cp: 5 }, 'nothing exact');
  });
  test('a forced checkmate is not forgotten on the next move', () => {
    const tree = treeOf('1. e4 e5 2. Nf3 Nc6');
    const set = (scores, best) => tree.main.forEach((node, i) => {
      node.result = { score: scores[i], best: best[i], line: [] };
    });
    const scores = () => tree.main.map((node) => node.result.score);
    set([mate('w', 3), { cp: 300 }, { cp: 200 }, { cp: 100 }, { cp: 0 }], ['e2e4', 'a7a6', 'd2d4', 'a7a6', 'a2a3']);
    ChessAnalysis.keepMates(tree.main);
    // White plays the best move, Black can't escape, then White misses it.
    equal(scores(), [mate('w', 3), mate('w', 2), mate('w', 2), { cp: 100 }, { cp: 0 }]);
    set([{ cp: 0 }, mate('b', 4), mate('b', 2), { cp: 0 }, { cp: 0 }], ['e2e4', 'e7e5', 'd2d4', 'a7a6', 'a2a3']);
    ChessAnalysis.keepMates(tree.main);
    equal(scores(), [{ cp: 0 }, mate('b', 4), mate('b', 2), mate('b', 2), { cp: 0 }]);
  });

  // ---- Chess.com ----

  // Stands in for the network: replies maps the end of an address to a reply.
  const fakeSite = (replies) => {
    const asked = [];
    let busy = false;
    const request = async (url) => {
      if (busy) throw new Error('requests were made side by side');
      busy = true;
      await null;
      busy = false;
      asked.push(url);
      const key = Object.keys(replies).find((end) => url.endsWith(end));
      const reply = key ? replies[key] : 404;
      if (reply instanceof Error) throw reply;
      return typeof reply === 'number'
        ? { status: reply, ok: false } : { status: 200, ok: true, json: async () => reply };
    };
    return { request, asked };
  };
  const site = 'https://api.chess.com/pub/player/ann/games/';
  const archives = { archives: [`${site}2024/01`, `${site}2024/02`] };
  const online = (white, black, extra = {}) => ({
    rules: 'chess', pgn: '1. e4 *', time_control: '600', time_class: 'rapid', end_time: 1704139243,
    white: { username: white, result: 'win' }, black: { username: black, result: 'resigned' }, ...extra,
  });

  await test('Chess.com: newest games first, without variants', async () => {
    const { request, asked } = fakeSite({
      '/archives': archives,
      '/2024/01': { games: [online('Ann', 'Old')] },
      '/2024/02': { games: [online('Ann', 'First'), online('Ann', 'X', { rules: 'chess960' }), online('Last', 'Ann')] },
    });
    const { games, hasMore } = await ChessCom.findGames(' Ann ', { count: 10, request });
    equal(hasMore, false);
    equal(games.map((g) => [g.white, g.black, g.color, g.result]),
      [['Last', 'Ann', 'b', '1-0'], ['Ann', 'First', 'w', '1-0'], ['Ann', 'Old', 'w', '1-0']]);
    equal((await ChessCom.findGames('ann', { count: 2, request })).hasMore, true);
    equal(asked.length, 5, 'stops once there are enough games');
  });
  await test('Chess.com: older games a month at a time', async () => {
    const replies = {
      '/archives': archives,
      '/2024/01': 500,
      '/2024/02': { games: [online('Ann', 'New')] },
    };
    const found = await ChessCom.findGames('ann', { count: 1, request: fakeSite(replies).request });
    const names = () => found.games.map((game) => game.black);
    equal([names(), found.since, found.hasMore], [['New'], '2024/02', true]);
    let message = '';
    await found.loadMonth().catch((error) => { message = error.message; });
    equal([message.includes('500'), found.hasMore, found.since], [true, true, '2024/02'], 'can be tried again');
    replies['/2024/01'] = { games: [online('Ann', 'Old')] };
    await Promise.all([found.loadMonth(), found.loadMonth()]); // the second waits for the first
    equal([names(), found.since, found.hasMore], [['New', 'Old'], '2024/01', false]);
    await found.loadMonth();
    equal(names().length, 2, 'nothing left');
  });
  await test('Chess.com: games by opponent and time control', async () => {
    const { request } = fakeSite({
      '/archives': { archives: [`${site}2024/02`] },
      '/2024/02': { games: [
        online('Ann', 'Bobby', { time_control: '1/86400', time_class: 'daily' }),
        online('Ann', 'Bob_2', { time_control: '180+2', time_class: 'blitz' }),
        online('Carl', 'Ann', { time_control: '180', time_class: 'blitz' }),
        online('Ann', 'Annabel'),
      ] },
    });
    const { games } = await ChessCom.findGames('ann', { request });
    const names = (opponent, time) => ChessCom.filterGames(games, { opponent, time }).map((game) => game.opponent);
    equal(names('', ''), ['Annabel', 'Carl', 'Bob_2', 'Bobby']);
    equal(names(' BOB ', ''), ['Bob_2', 'Bobby'], 'part of a name');
    equal(names('ann', ''), ['Annabel'], "not the player's own name");
    equal(names('', 'blitz'), ['Carl', 'Bob_2']);
    equal(names('', 'blitz 180+2'), ['Bob_2']);
    equal(names('bob', 'daily'), ['Bobby']);
    equal(ChessCom.timeControls(games), [
      { timeClass: 'blitz', controls: [{ value: 'blitz 180', text: '3 min' }, { value: 'blitz 180+2', text: '3 min + 2 sec' }] },
      { timeClass: 'rapid', controls: [{ value: 'rapid 600', text: '10 min' }] },
      { timeClass: 'daily', controls: [{ value: 'daily 1/86400', text: '1 day per move' }] },
    ]);
  });
  await test('Chess.com: problems are explained', async () => {
    const problem = async (replies, name = 'ann') => {
      try {
        await ChessCom.findGames(name, { request: fakeSite(replies).request });
      } catch (error) {
        return error.message;
      }
      return 'no error';
    };
    const includes = async (promise, text) => {
      const message = await promise;
      if (!message.includes(text)) throw new Error(`expected "${text}", got "${message}"`);
    };
    await includes(problem({}), 'no Chess.com player called "ann"');
    await includes(problem({ '/archives': { archives: [] } }), 'no recent standard chess games');
    await includes(problem({ '/archives': 429 }), 'busy');
    await includes(problem({ '/archives': 500 }), '500');
    await includes(problem({ '/archives': new TypeError('Failed to fetch') }), 'connection');
    await includes(problem({}, '../x'), 'Enter a Chess.com username');
  });
  await test('Chess.com: game links', () => {
    const live = { type: 'live', id: 190561396560, username: null };
    for (const link of ['https://www.chess.com/game/live/190561396560', 'chess.com/game/190561396560',
      ' https://www.chess.com/analysis/game/live/190561396560/review?move=3 ', 'https://www.chess.com/live/game/190561396560',
      'https://www.chess.com/analysis/game/live/190561396560?tab=review']) equal(ChessCom.readLink(link), live, link);
    equal(ChessCom.readLink('https://www.chess.com/game/live/12?username=Ann_b'), { type: 'live', id: 12, username: 'Ann_b' });
    equal(ChessCom.readLink('https://www.chess.com/game/daily/77'), { type: 'daily', id: 77, username: null });
    equal(ChessCom.readLink('https://www.chess.com/daily/game/77').type, 'daily');
    for (const text of ['ann', '', '1. e4 e5', 'https://lichess.org/abcdefgh', 'https://www.chess.com/member/ann',
      'https://notchess.com/game/live/12', 'https://www.chess.com/game/live/x']) equal(ChessCom.readLink(text), null, text);
  });
  await test('Chess.com: finding the game behind a link', async () => {
    const at = (id, extra = {}) => online('Ann', 'Bob', { url: `https://www.chess.com/game/${extra.type || 'live'}/${id}`, ...extra });
    const months = { archives: ['01', '02', '03', '04'].map((m) => `${site}2024/${m}`) };
    const replies = {
      '/archives': months,
      '/2024/01': { games: [at(10), at(5, { type: 'daily' })] },
      '/2024/02': { games: [at(20), at(21, { rules: 'chess960' })] },
      '/2024/03': { games: [] },
      '/2024/04': { games: [at(40), at(41)] },
    };
    const find = async (id, type = 'live') => {
      const { request, asked } = fakeSite(replies);
      try {
        const game = await ChessCom.gameByLink({ type, id }, 'Bob', { request });
        return [game.color, asked.length];
      } catch (error) {
        return [error.message, asked.length];
      }
    };
    // The site only knows Ann, so ask for her games under Bob's name.
    replies['/bob/games/archives'] = months;
    equal(await find(41), ['b', 2], 'newest month');
    equal(await find(20), ['b', 4], 'past an empty month');
    equal(await find(5, 'daily'), ['b', 5], 'daily games have their own numbers');
    const [missing, requests] = await find(30);
    equal([missing.includes("isn't among"), requests], [true, 4], 'stops at older games');
    equal((await find(21))[0].includes('standard chess'), true, 'variant');
    equal((await find(10, 'daily'))[0].includes("isn't among"), true, 'same number, other type');
  });
  await test('Chess.com: time controls', () => {
    equal(['600', '180+2', '30', '1/86400', '1/259200', '-'].map((t) => ChessCom.describeTime(t, 'x')),
      ['10 min x', '3 min + 2 sec x', '30 sec x', '1 day per move', '3 days per move', 'x']);
  });

  const summary = `${passed} passed, ${failed} failed`;
  document.getElementById('summary').textContent = summary;
  document.title = summary;
})();
