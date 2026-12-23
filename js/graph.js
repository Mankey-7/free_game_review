/* ChessGraph: draws White's chance of winning after every move of the game. */
const ChessGraph = (() => {
  'use strict';

  const HEIGHT = 120;
  const PAD = 6; // room for markers at the edges

  // Marker outlines, drawn from the middle. Each label has its own shape as well as colour.
  const SHAPES = {
    brilliant: 'm0 -8l2.4 4.8l5.2 .7l-3.8 3.7l.9 5.3l-4.7 -2.5l-4.7 2.5l.9 -5.3l-3.8 -3.7l5.2 -.7',
    great: 'm0 -7l6.5 11.5h-13',
    miss: 'm-5 -5h10v10h-10',
    mistake: 'm-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',
    blunder: 'm0 -6l6 6l-6 6l-6 -6',
  };

  const svg = (name, attributes, ...children) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const key of Object.keys(attributes)) el.setAttribute(key, attributes[key]);
    el.append(...children);
    return el;
  };

  /*
   * show(points, current) draws the graph. Each point is { chance, rating, label },
   * where chance is null until that position has been analysed.
   * onPick(index) is called when someone clicks a move.
   */
  function create(container, onPick) {
    let points = [];
    let current = 0;
    let hover = null;

    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.hidden = true;
    const holder = document.createElement('div');
    container.append(holder, tooltip);

    const width = () => container.clientWidth;
    const x = (i) => PAD + (points.length < 2 ? 0 : (i / (points.length - 1)) * (width() - 2 * PAD));
    const y = (chance) => PAD + (1 - chance / 100) * (HEIGHT - 2 * PAD);

    // Runs of neighbouring moves that have been analysed.
    function runs() {
      const found = [];
      points.forEach((point, i) => {
        if (point.chance === null) return;
        if (i > 0 && points[i - 1].chance !== null) found[found.length - 1].push(i);
        else found.push([i]);
      });
      return found;
    }

    function draw() {
      if (width() === 0) return; // hidden
      const at = (i) => `${x(i).toFixed(1)},${y(points[i].chance).toFixed(1)}`;
      const middle = y(50);
      const chart = svg('svg', {
        width: width(), height: HEIGHT, role: 'img',
        'aria-label': "Graph of White's chance of winning. The move list below holds the same details.",
      });
      chart.append(svg('line', { class: 'middle', x1: 0, x2: width(), y1: middle, y2: middle }));
      for (const run of runs()) {
        const line = run.map(at).join(' ');
        chart.append(
          svg('polygon', { class: 'area', points: `${x(run[0])},${HEIGHT} ${line} ${x(run[run.length - 1])},${HEIGHT}` }),
          svg('polyline', { class: 'line', points: line }),
        );
      }
      chart.append(svg('line', { class: 'current', x1: x(current), x2: x(current), y1: 0, y2: HEIGHT }));
      if (hover !== null) {
        chart.append(svg('line', { class: 'hover', x1: x(hover), x2: x(hover), y1: 0, y2: HEIGHT }));
      }
      points.forEach((point, i) => {
        if (point.chance === null) return;
        const shape = SHAPES[point.rating];
        if (shape) chart.append(svg('path', { class: point.rating, d: `M${x(i)} ${y(point.chance)}${shape}z` }));
      });
      holder.replaceChildren(chart);
      drawTooltip();
    }

    function drawTooltip() {
      tooltip.hidden = hover === null;
      if (hover === null) return;
      const { chance, label, rating } = points[hover];
      const value = document.createElement('strong');
      value.textContent = chance === null ? 'Not analysed yet' : `${Math.round(chance)}%`;
      tooltip.replaceChildren(value, ` ${label}${rating ? `, ${rating}` : ''}`);
      const half = tooltip.offsetWidth / 2;
      tooltip.style.left = `${Math.min(width() - half, Math.max(half, x(hover)))}px`;
    }

    // The nearest move to the pointer, so nobody has to aim precisely.
    function indexAt(event) {
      const place = (event.clientX - container.getBoundingClientRect().left - PAD) / (width() - 2 * PAD);
      return Math.min(points.length - 1, Math.max(0, Math.round(place * (points.length - 1))));
    }

    container.addEventListener('pointermove', (event) => {
      const index = indexAt(event);
      if (index === hover) return;
      hover = index;
      draw();
    });
    container.addEventListener('pointerleave', () => {
      hover = null;
      draw();
    });
    container.addEventListener('click', (event) => onPick(indexAt(event)));
    new ResizeObserver(draw).observe(container);

    return {
      show(newPoints, newCurrent) {
        points = newPoints;
        current = newCurrent;
        if (hover !== null && hover >= points.length) hover = null;
        draw();
      },
    };
  }

  return { create };
})();
