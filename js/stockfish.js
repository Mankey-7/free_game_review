/*
 * Stockfish: runs the engine in background workers and asks it about positions.
 *
 * Results look like { score, best, line }: the score from White's side (see
 * ChessAnalysis), the best move, and the best play that follows, as in e2e4.
 */
const Stockfish = (() => {
  'use strict';

  const ENGINE = 'vendor/stockfish/stockfish-19-lite-single.js';
  const START_LIMIT = 60000; // milliseconds, allowing for a slow download
  const MAX_WORKERS = 3;

  function readInfo(line) {
    const score = / score (cp|mate) (-?\d+)( lowerbound| upperbound)?/.exec(line);
    const moves = / pv (.+)$/.exec(line);
    if (!score || !moves) return null;
    return {
      score: { [score[1]]: Number(score[2]) },
      exact: !score[3],
      line: moves[1].trim().split(' '),
    };
  }

  // One engine, answering one question at a time. A new question replaces the last.
  function createEngine() {
    if (location.protocol === 'file:') {
      throw new Error("Stockfish can't run when the page is opened as a file. Double-click start.bat instead.");
    }
    const worker = new Worker(ENGINE);
    let running = null; // the search Stockfish is working on
    let latest = null; // the search most recently asked for
    let queue; // settles when Stockfish is free
    let fail;

    const failed = new Promise((_, reject) => {
      fail = () => {
        worker.terminate();
        reject(new Error("Stockfish couldn't start. Check your connection and reload the page."));
      };
    });
    failed.catch(() => {}); // reported by whichever search is waiting

    queue = Promise.race([failed, new Promise((resolve) => {
      const timer = setTimeout(() => fail(), START_LIMIT);
      worker.onerror = () => {
        clearTimeout(timer);
        fail();
      };
      worker.onmessage = ({ data }) => {
        if (data !== 'uciok') return;
        clearTimeout(timer);
        worker.onmessage = onMessage;
        resolve();
      };
    })]);
    queue.catch(() => {});
    worker.postMessage('uci');

    function onMessage({ data }) {
      if (!running || typeof data !== 'string') return;
      if (data.startsWith('info ')) {
        const info = readInfo(data);
        if (!info) return;
        running.last = info;
        if (info.exact) running.exact = info;
        if (info.exact && !running.cancelled && running.onProgress) {
          running.onProgress(toResult(running, info.line[0]));
        }
      } else if (data.startsWith('bestmove')) {
        const search = running;
        running = null;
        search.done = true;
        search.resolve(search.cancelled ? null : toResult(search, data.split(' ')[1]));
      }
    }

    function toResult({ turn, exact, last }, best) {
      // The final score is sometimes only a limit, so prefer the last exact one.
      const info = exact || last;
      const source = [exact, last].find((i) => i && i.line[0] === best);
      return {
        score: ChessAnalysis.whiteScore(info ? info.score : { cp: 0 }, turn),
        best,
        line: source ? source.line : [best],
      };
    }

    function cancel() {
      if (!latest || latest.done) return;
      latest.cancelled = true;
      if (running === latest) worker.postMessage('stop');
    }

    return {
      // position: from ChessAnalysis.uciPosition. turn: who moves next there.
      // limit: such as "nodes 100000". Resolves to a result, or to null if a later
      // search or cancel() replaced this one, so old answers can never be used.
      search({ position, turn, limit, skill = 20, onProgress = null }) {
        cancel();
        const search = { turn, onProgress, cancelled: false, done: false, exact: null, last: null };
        latest = search;
        const answer = queue.then(() => Promise.race([failed, new Promise((resolve) => {
          if (search.cancelled) {
            search.done = true;
            resolve(null);
            return;
          }
          search.resolve = resolve;
          running = search;
          // Starting afresh each time makes results repeatable.
          worker.postMessage('ucinewgame');
          worker.postMessage(`setoption name Skill Level value ${skill}`);
          worker.postMessage(`position ${position}`);
          worker.postMessage(`go ${limit}`);
        })]));
        queue = answer.then(() => {});
        queue.catch(() => {});
        return answer;
      },
      cancel,
      close() {
        worker.terminate();
      },
    };
  }

  // Works through many questions using several engines at once.
  // onResult(index, result) is called as each one finishes.
  function searchAll(questions, onResult) {
    const spare = (navigator.hardwareConcurrency || 2) - 1;
    const count = Math.min(MAX_WORKERS, Math.max(1, spare), questions.length);
    const engines = Array.from({ length: count }, createEngine);
    let next = 0;
    let stopped = false;
    let stop;
    const cancelled = new Promise((resolve) => { stop = resolve; });

    const work = async (engine) => {
      while (!stopped && next < questions.length) {
        const index = next++;
        const result = await engine.search(questions[index]);
        if (!stopped && result) onResult(index, result);
      }
    };
    const closeAll = () => {
      stopped = true;
      engines.forEach((engine) => engine.close());
    };
    return {
      // Resolves to true when everything is finished, or false if cancelled.
      finished: Promise.race([Promise.all(engines.map(work)).then(() => !stopped), cancelled])
        .finally(closeAll),
      cancel() {
        closeAll();
        stop(false);
      },
    };
  }

  return { createEngine, searchAll };
})();
