/*
 * ChessEvalBar: the bar beside the board that fills with White's chance of winning.
 * Expects #eval-bar, #eval-fill and #eval-text on the page.
 */
const ChessEvalBar = (() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // result: from Stockfish, or null if there isn't one yet.
  function show(result, flipped) {
    const chance = result ? ChessAnalysis.winPercent(result.score) : 50;
    $('eval-bar').classList.toggle('flipped', flipped);
    $('eval-fill').style.height = `${chance}%`;
    $('eval-text').textContent = result ? ChessAnalysis.scoreText(result.score) : '';
    $('eval-text').className = chance >= 50 ? 'on-white' : 'on-black';
    $('eval-bar').setAttribute('aria-label', result ? ChessAnalysis.describeScore(result.score) : 'Not evaluated yet');
  }

  return { show };
})();
