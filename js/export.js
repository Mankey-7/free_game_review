/*
 * ChessExport: writes a reviewed game as PGN, with the labels in comments. Chess
 * programs can open it, and it holds what is needed to compare reviews.
 */
const ChessExport = (() => {
  'use strict';

  const LABELS = ['brilliant', 'great', 'best', 'good', 'inaccuracy', 'miss', 'mistake', 'blunder'];
  // PGN's own codes for !!, !, ?!, ? and ??.
  const CODES = { brilliant: '$3', great: '$1', inaccuracy: '$6', miss: '$2', mistake: '$2', blunder: '$4' };
  const WIDTH = 80;
  const LINE_LENGTH = 6; // moves showing how a bad move is punished

  function labelOf(node) {
    const { rating, isBest } = ChessAnalysis.review(node);
    return rating || (isBest ? 'best' : 'good');
  }

  function evalOf({ cp, mate, winner }) {
    if (mate === 0) return '';
    const text = mate ? `#${winner === 'w' ? '' : '-'}${mate}` : (cp / 100).toFixed(2);
    return `[%eval ${text}] `;
  }

  function describe(node) {
    const { parent, result, extra } = node;
    const chance = ({ score }) => {
      const white = ChessAnalysis.winPercent(score);
      return (parent.position.turn === 'w' ? white : 100 - white).toFixed(1);
    };
    const review = ChessAnalysis.review(node);
    const parts = [`${evalOf(result.score)}${labelOf(node)}, ${chance(parent.result)} to ${chance(result)}`];
    if (!review.isBest && review.bestSan) parts.push(`Better: ${review.bestSan}`);
    if (review.isBad) {
      const line = ChessAnalysis.lineToSan(node.position, result.line.slice(0, LINE_LENGTH));
      if (line.length > 0) parts.push(`Then: ${line.join(' ')}`);
    }
    if (extra.alternative) parts.push(`Next best: ${chance(extra.alternative)}`);
    return `{${parts.join('. ')}}`;
  }

  function summary(main, color, accuracy) {
    const labels = main.slice(1).filter((node) => node.parent.position.turn === color).map(labelOf);
    return [`accuracy ${accuracy === null ? '-' : accuracy.toFixed(1)}`,
      ...LABELS.map((label) => `${label} ${labels.filter((l) => l === label).length}`)].join(', ');
  }

  // Needs a fully analysed game. The numbers in each comment are the win chance of the
  // player who moved, before and after the move.
  function toPGN({ main }, headers, result) {
    const accuracy = ChessAnalysis.gameAccuracy(main.map((node) => node.result.score), main[0].position.turn);
    const ending = result === '*' && headers.Result ? headers.Result : result;
    const all = {
      ...headers,
      Result: ending,
      Annotator: 'Chess analysis with Stockfish 19 lite',
      WhiteReview: summary(main, 'w', accuracy.w),
      BlackReview: summary(main, 'b', accuracy.b),
    };
    const top = Object.entries(all).map(([name, value]) => `[${name} "${value.replace(/[\\"]/g, '\\$&')}"]`);

    const words = main.slice(1).flatMap((node) => [
      ChessNotation.moveNumber(node.parent.position), node.san, CODES[labelOf(node)], ...describe(node).split(' '),
    ]).filter(Boolean);
    const lines = [''];
    for (const word of [...words, ending]) {
      const last = lines[lines.length - 1];
      if (last && last.length + word.length + 1 > WIDTH) lines.push(word);
      else lines[lines.length - 1] = last ? `${last} ${word}` : word;
    }
    return `${top.join('\n')}\n\n${lines.join('\n')}\n`;
  }

  return { toPGN };
})();
