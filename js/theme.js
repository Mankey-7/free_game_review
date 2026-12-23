/*
 * ChessTheme: the look of the board and pieces, and whether things move.
 * Loaded in the page's head, so the chosen look is there from the start.
 */
const ChessTheme = (() => {
  'use strict';

  const KEY = 'chess-look';
  // Colours and pictures for each board are in style.css under [data-board].
  const BOARDS = {
    slate: 'Slate', green: 'Green', brown: 'Brown', purple: 'Purple',
    walnut: 'Walnut', oak: 'Oak', marble: 'Marble', granite: 'Granite',
  };
  // Folders in vendor/pieces, except "simple", which uses the symbols in the font.
  const PIECES = {
    simple: 'Simple', cburnett: 'Classic', merida: 'Merida', chessnut: 'Chessnut',
    fantasy: 'Fantasy', rhosgfx: 'Bold', mpchess: 'Rounded',
  };
  const look = { board: 'slate', pieces: 'simple', animate: true };
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  const picture = (set, color, type) => `vendor/pieces/${set}/${color}${type.toUpperCase()}.svg`;

  function apply() {
    root.dataset.board = look.board;
    root.dataset.pieces = look.pieces;
    root.classList.toggle('animated', animated());
    for (const color of 'wb') {
      for (const type of 'kqrbnp') {
        const value = look.pieces === 'simple' ? '' : `url("${picture(look.pieces, color, type)}")`;
        root.style.setProperty(`--piece-${color}${type}`, value);
      }
    }
  }

  const animated = () => look.animate && !calm.matches;

  function change(name, value) {
    look[name] = value;
    apply();
    try {
      localStorage.setItem(KEY, JSON.stringify(look));
    } catch {
      // The choice still applies; it just won't be remembered.
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    if (Object.hasOwn(BOARDS, saved.board)) look.board = saved.board;
    if (Object.hasOwn(PIECES, saved.pieces)) look.pieces = saved.pieces;
    if (saved.animate === false) look.animate = false;
  } catch {
    // Nothing usable was saved.
  }
  apply();
  calm.addEventListener('change', apply);

  // ---- The settings dialog ----

  function element(name, className, ...children) {
    const el = document.createElement(name);
    el.className = className;
    el.append(...children);
    return el;
  }

  function choices(title, name, options, sample) {
    const set = element('fieldset', 'looks', element('legend', '', title));
    for (const [value, label] of Object.entries(options)) {
      const input = element('input', '');
      Object.assign(input, { type: 'radio', name, value, checked: look[name] === value });
      input.addEventListener('change', () => change(name, value));
      set.append(element('label', 'look', input, sample(value), label));
    }
    return set;
  }

  function boardSample(name) {
    const el = element('span', 'sample board-sample');
    el.dataset.board = name;
    for (const shade of ['light', 'dark', 'dark', 'light']) el.append(element('span', shade));
    return el;
  }

  function pieceSample(set) {
    const el = element('span', 'sample');
    for (const color of 'wb') {
      if (set === 'simple') {
        el.append(element('span', `glyph ${color}`, '\u265E\uFE0E'));
      } else {
        const img = element('img', '');
        Object.assign(img, { src: picture(set, color, 'n'), alt: '', loading: 'lazy' });
        el.append(img);
      }
    }
    return el;
  }

  function build() {
    const dialog = element('dialog', '');
    dialog.id = 'look';
    dialog.setAttribute('aria-labelledby', 'look-title');
    const title = element('h2', '', 'Board and pieces');
    title.id = 'look-title';
    const animate = element('input', '');
    Object.assign(animate, { type: 'checkbox', checked: look.animate });
    animate.addEventListener('change', () => change('animate', animate.checked));
    const close = element('button', 'primary', 'Done');
    const form = element('form', '', title,
      choices('Board', 'board', BOARDS, boardSample),
      choices('Pieces', 'pieces', PIECES, pieceSample),
      element('label', 'toggle', animate, 'Animate moves'),
      element('div', 'actions', close));
    form.method = 'dialog';
    dialog.append(form);
    document.body.append(dialog);
    ChessBoard.closeOnOutsideClick(dialog);

    const open = element('button', '', 'Board and pieces');
    open.type = 'button';
    open.id = 'open-look';
    open.addEventListener('click', () => {
      dialog.showModal();
      dialog.querySelector('[name=board]:checked').focus();
    });
    document.querySelector('.site').append(open);
  }
  document.addEventListener('DOMContentLoaded', build);

  return { animated };
})();
