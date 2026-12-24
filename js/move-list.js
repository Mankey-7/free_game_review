/*
 * ChessMoveList: lists a game's moves in two columns, with the user's own lines under
 * the moves they would replace.
 */
const ChessMoveList = (() => {
  'use strict';

  function element(name, className, ...children) {
    const el = document.createElement(name);
    el.className = className;
    el.append(...children);
    return el;
  }

  // What to call the moves of a line, such as "4... d5", "5. exd5" and "Na5".
  const namesOf = (moves) => moves.map(({ parent, san }, i) =>
    (i === 0 || parent.position.turn === 'w' ? `${ChessNotation.moveNumber(parent.position)} ${san}` : san));

  /*
   * labelOf(node) returns the name of the label to show after a move, or ''.
   * badge(name) returns an element for a label.
   * onPick(node) is called when a move is clicked.
   */
  function create(list, { labelOf, badge, onPick }) {
    let shown = []; // every node of the tree as last drawn
    let buttons = new Map(); // each move's button
    let current = null;

    function moveButton(node, name) {
      const button = element('button', 'move', name);
      button.type = 'button';
      button.dataset.label = '';
      if (node === current) button.setAttribute('aria-current', 'true');
      button.addEventListener('click', () => onPick(node));
      buttons.set(node, button);
      return button;
    }

    function ownLines(lines) {
      return element('ul', 'own-lines', ...lines.map(({ moves, branches }) => {
        const names = namesOf(moves);
        const item = element('li', 'own-line', ...moves.flatMap((node, i) => [moveButton(node, names[i]), ' ']));
        if (branches.length > 0) item.append(ownLines(branches));
        return item;
      }));
    }

    function draw({ main }) {
      const rows = [];
      let lines = []; // to go under the row that is being filled
      const finishRow = () => {
        if (lines.length > 0) rows.push(element('li', 'own', ownLines(lines)));
        lines = [];
      };
      for (const node of main.slice(1)) {
        const { turn, fullmove } = node.parent.position;
        if (turn === 'w' || rows.length === 0) {
          finishRow();
          rows.push(element('li', '', element('span', 'number', `${fullmove}.`)));
          if (turn === 'b') rows[rows.length - 1].append(element('span', 'gap', '…'));
        }
        rows[rows.length - 1].append(moveButton(node, node.san));
        lines.push(...ChessAnalysis.linesFrom(node.parent));
      }
      lines.push(...ChessAnalysis.linesFrom(main[main.length - 1]));
      finishRow();

      const { scrollTop } = list;
      list.replaceChildren(...rows);
      list.scrollTop = scrollTop;
    }

    // Brings the list up to date. Buttons are only replaced if there are other moves,
    // so that one in use keeps the keyboard's focus.
    function show(tree) {
      const nodes = [...tree.main, ...ChessAnalysis.ownMoves(tree)];
      if (nodes.length !== shown.length || nodes.some((node, i) => node !== shown[i])) {
        shown = nodes;
        buttons = new Map();
        draw(tree);
      }
      for (const [node, button] of buttons) {
        const label = labelOf(node);
        if (button.dataset.label === label) continue;
        button.dataset.label = label;
        button.replaceChildren(button.firstChild, ...(label ? [' ', badge(label)] : []));
      }
    }

    // Marks the current move, and brings it into view when it changes.
    function mark(node) {
      const button = buttons.get(node);
      for (const other of list.querySelectorAll('[aria-current]')) {
        if (other !== button) other.removeAttribute('aria-current');
      }
      if (button) button.setAttribute('aria-current', 'true');
      if (node === current) return;
      current = node;
      if (!button) {
        list.scrollTop = 0;
        return;
      }
      const box = button.getBoundingClientRect();
      const frame = list.getBoundingClientRect();
      if (box.top < frame.top || box.bottom > frame.bottom) {
        list.scrollTop += box.top - frame.top - (frame.height - box.height) / 2;
      }
    }

    return { show, mark };
  }

  return { create, namesOf };
})();
