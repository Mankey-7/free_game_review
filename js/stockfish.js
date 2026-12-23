/*
 * Stockfish: runs the engine in background workers and asks it about positions.
 *
 * Results look like { score, best, line }: the score from White's side (see
 * ChessAnalysis), the best move, the best play that follows, as in e2e4, and
 * how deep it looked. If several lines were asked for, there is also lines: [{ score, line }], best first.
 */
const Stockfish = (() => {
  'use strict';

  const ENGINE = 'vendor/stockfish/stockfish-19-lite-single.js';
  const START_LIMIT = 60000; // milliseconds, allowing for a slow download
  const MAX_WORKERS = 6;
  const REST_TIME = 30000; // milliseconds to keep unused engines ready

  function readInfo(line) {
    const score = / score (cp|mate) (-?\d+)( lowerbound| upperbound)?/.exec(line);
    const moves = / pv (.+)$/.exec(line);
    if (!score || !moves) return null;
    return {
      score: { [score[1]]: Number(score[2]) },
      bound: score[3] ? score[3].trim().replace('bound', '') : null, // 'lower', 'upper' or null
      line: moves[1].trim().split(' '),
      rank: Number((/ multipv (\d+)/.exec(line) || [0, 1])[1]),
      depth: Number((/ depth (\d+)/.exec(line) || [0, 0])[1]),
    };
  }

  // Stockfish can run out of time just after learning that a score is at least or at
  // most some value. That beats its last exact score if the two disagree.
  function settleScore(exact, last) {
    if (!exact) return last.score;
    const value = ({ cp, mate }) => {
      if (mate === undefined) return cp;
      return mate > 0 ? 1e6 - mate : -1e6 - mate;
    };
    const change = value(last.score) - value(exact.score);
    const changed = (last.bound === 'lower' && change > 0) || (last.bound === 'upper' && change < 0);
    return changed ? last.score : exact.score;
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
        if (running.count > 1) {
          // Stockfish reports a full set of lines each time, in order.
          running.partial[info.rank - 1] = info;
          if (info.rank !== running.count) return;
          running.lines = running.partial.filter(Boolean);
          running.partial = [];
          if (!running.cancelled && running.onProgress) {
            running.onProgress(toResult(running, running.lines[0].line[0]));
          }
          return;
        }
        running.last = info;
        if (!info.bound) running.exact = info;
        if (!info.bound && !running.cancelled && running.onProgress) {
          running.onProgress(toResult(running, info.line[0]));
        }
      } else if (data.startsWith('bestmove')) {
        const search = running;
        running = null;
        search.done = true;
        search.resolve(search.cancelled ? null : toResult(search, data.split(' ')[1]));
      }
    }

    function toResult({ turn, exact, last, lines }, best) {
      if (lines.length > 0) {
        const all = lines.map(({ score, line }) => ({ score: ChessAnalysis.whiteScore(score, turn), line }));
        return { score: all[0].score, best, line: all[0].line, lines: all, depth: lines[0].depth };
      }
      const source = [exact, last].find((i) => i && i.line[0] === best);
      return {
        score: ChessAnalysis.whiteScore(last ? settleScore(exact, last) : { cp: 0 }, turn),
        best,
        line: source ? source.line : [best],
        depth: last ? last.depth : 0,
      };
    }

    function cancel() {
      if (!latest || latest.done) return;
      latest.cancelled = true;
      if (running === latest) worker.postMessage('stop');
    }

    return {
      // position: from ChessAnalysis.uciPosition. turn: who moves next there.
      // limit: such as "nodes 100000". lines: how many good moves to report, which
      // must not be more than there are legal moves. Resolves to a result, or to null if a later
      // search or cancel() replaced this one, so old answers can never be used.
      search({ position, turn, limit, skill = 20, lines = 1, onProgress = null }) {
        cancel();
        const search = { turn, onProgress, cancelled: false, done: false, exact: null, last: null,
          count: lines, partial: [], lines: [] };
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
          worker.postMessage(`setoption name MultiPV value ${lines}`);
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

  // Starting engines takes most of a second, so finished ones are kept for a while.
  const resting = [];
  let restTimer = null;
  function rest(engines) {
    resting.push(...engines);
    clearTimeout(restTimer);
    restTimer = setTimeout(() => resting.splice(0).forEach((engine) => engine.close()), REST_TIME);
  }

  // Works through many questions using several engines at once.
  // onResult(index, result) is called as each one finishes.
  function searchAll(questions, onResult) {
    // Half the processor's cores, or up to 3 on small devices, always leaving one free.
    const cores = navigator.hardwareConcurrency || 2;
    const wanted = Math.min(MAX_WORKERS, Math.max(3, Math.floor(cores / 2)));
    const count = Math.min(wanted, Math.max(1, cores - 1), questions.length);
    const engines = Array.from({ length: count }, () => resting.pop() || createEngine());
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
    let released = false;
    const release = (dismiss) => {
      stopped = true;
      if (released) return;
      released = true;
      dismiss(engines);
    };
    return {
      // Resolves to true when everything is finished, or false if cancelled.
      finished: Promise.race([Promise.all(engines.map(work)).then(() => !stopped), cancelled]).then(
        (complete) => {
          release(rest);
          return complete;
        },
        (error) => {
          release((all) => all.forEach((engine) => engine.close()));
          throw error;
        },
      ),
      cancel() {
        engines.forEach((engine) => engine.cancel());
        release(rest);
        stop(false);
      },
    };
  }

  return { createEngine, searchAll, settleScore };
})();
