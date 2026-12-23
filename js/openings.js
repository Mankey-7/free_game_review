/*
 * ChessOpenings: which positions belong to known openings, and what they are called.
 * The list is in vendor/openings/data.js: one line per position, with its code and,
 * if the position has a name of its own, that name.
 */
const ChessOpenings = (() => {
  'use strict';

  // Turns a position into a short code, so the list is quick to download. Going by
  // position rather than moves means that a different move order still counts.
  function codeOf(position) {
    const key = ChessEngine.positionKey(position);
    let a = 0xdeadbeef;
    let b = 0x41c6ce57;
    for (let i = 0; i < key.length; i++) {
      const code = key.charCodeAt(i);
      a = Math.imul(a ^ code, 2654435761);
      b = Math.imul(b ^ code, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  let known = null; // read when first needed
  function find(position) {
    if (!known) {
      known = new Map(OPENING_DATA.trim().split('\n').map((line) => {
        const [code, name = ''] = line.split('\t');
        return [code, name];
      }));
    }
    return known.get(codeOf(position));
  }

  return {
    codeOf,
    has: (position) => find(position) !== undefined,
    // The name of this exact position, or '' if it has none.
    nameOf: (position) => find(position) || '',
  };
})();
