/*
 * ChessCom: fetches a player's recent games from Chess.com's public data API.
 * https://www.chess.com/news/view/published-data-api
 */
const ChessCom = (() => {
  'use strict';

  const API = 'https://api.chess.com/pub/player/';
  const TIME_LIMIT = 20000; // milliseconds for each request
  const MAX_MONTHS = 12;

  async function getJson(url, request) {
    let response;
    try {
      response = await request(url, { signal: AbortSignal.timeout(TIME_LIMIT) });
    } catch {
      throw new Error("Couldn't reach Chess.com. Check your connection and try again.");
    }
    if (response.status === 404) return null;
    if (response.status === 429) throw new Error('Chess.com is busy. Wait a minute and try again.');
    if (!response.ok) throw new Error(`Chess.com returned an error (${response.status}). Try again later.`);
    try {
      return await response.json();
    } catch {
      throw new Error('Chess.com sent a reply that could not be read. Try again.');
    }
  }

  // Time controls come as "600", "180+2" or, for daily games, "1/86400".
  function describeTime(control, timeClass) {
    const daily = /^\d+\/(\d+)$/.exec(control);
    if (daily) {
      const days = Math.round(daily[1] / 86400);
      return `${days} ${days === 1 ? 'day' : 'days'} per move`;
    }
    const timed = /^(\d+)(?:\+(\d+))?$/.exec(control);
    if (!timed) return timeClass || '';
    const base = timed[1] < 60 ? `${timed[1]} sec` : `${+(timed[1] / 60).toFixed(1)} min`;
    return `${base}${timed[2] ? ` + ${timed[2]} sec` : ''} ${timeClass || ''}`.trim();
  }

  // The months a player has games in, newest first.
  async function monthsOf(username, request) {
    const name = username.trim().toLowerCase();
    if (!/^[\w-]+$/.test(name)) throw new Error('Enter a Chess.com username.');
    const player = await getJson(`${API}${name}/games/archives`, request);
    if (!player) throw new Error(`There is no Chess.com player called "${username.trim()}".`);
    return [...(player.archives || [])].reverse();
  }

  const isPlayer = (player, username) => player.username.toLowerCase() === username.trim().toLowerCase();
  const describe = (game, username) => ({
    white: game.white.username,
    black: game.black.username,
    color: isPlayer(game.black, username) ? 'b' : 'w',
    opponent: (isPlayer(game.black, username) ? game.white : game.black).username,
    result: game.white.result === 'win' ? '1-0' : game.black.result === 'win' ? '0-1' : '½-½',
    date: new Date(game.end_time * 1000),
    time: describeTime(game.time_control, game.time_class),
    timeClass: game.time_class,
    timeControl: game.time_control,
    pgn: game.pgn,
  });

  // A player's games, newest first, starting with the last month or so. loadMonth adds
  // the month before those to games. Months are fetched one at a time, because Chess.com
  // can refuse requests made side by side. request can be replaced for testing.
  async function findGames(username, { count = 30, request = (...args) => fetch(...args) } = {}) {
    const months = (await monthsOf(username, request)).filter((url) => url.startsWith(API));
    let loading = null;
    const found = {
      games: [],
      since: '', // the oldest month looked at, as "2024/01"
      get hasMore() { return months.length > 0; },
      loadMonth() {
        loading = loading || loadNext().finally(() => { loading = null; });
        return loading;
      },
    };
    async function loadNext() {
      if (months.length === 0) return;
      const month = await getJson(months[0], request);
      found.since = months.shift().split('/').slice(-2).join('/');
      const games = ((month && month.games) || []).filter((game) => game.rules === 'chess' && game.pgn);
      found.games.push(...games.reverse().map((game) => describe(game, username)));
    }
    for (let i = 0; i < MAX_MONTHS && found.hasMore && found.games.length < count; i++) await found.loadMonth();
    if (found.games.length === 0) throw new Error(`"${username.trim()}" has no recent standard chess games.`);
    return found;
  }

  // opponent can be part of a name. time is a value from timeControls, or a time class
  // such as "blitz". Leaving either empty allows everything.
  function filterGames(games, { opponent = '', time = '' }) {
    const name = opponent.trim().toLowerCase();
    return games.filter((game) => game.opponent.toLowerCase().includes(name) &&
      ['', game.timeClass, `${game.timeClass} ${game.timeControl}`].includes(time));
  }

  // The time controls among these games, fastest first:
  // [{ timeClass, controls: [{ value, text }] }].
  function timeControls(games) {
    const seconds = (control) => {
      const [base, extra = 0] = control.split(/[+/]/).map(Number);
      return control.includes('/') ? extra : base + extra * 40; // a game takes about 40 moves
    };
    return ['bullet', 'blitz', 'rapid', 'daily'].map((timeClass) => {
      const controls = new Set(games.filter((game) => game.timeClass === timeClass).map((game) => game.timeControl));
      return {
        timeClass,
        controls: [...controls].sort((a, b) => seconds(a) - seconds(b))
          .map((control) => ({ value: `${timeClass} ${control}`, text: describeTime(control) })),
      };
    }).filter(({ controls }) => controls.length > 0);
  }

  // Reads a link such as https://www.chess.com/game/live/123, with or without extras
  // like /review. Returns { type, id, username }, or null if it isn't a game link.
  function readLink(text) {
    const match = /^\s*(?:https?:\/\/)?(?:www\.)?chess\.com\/([a-z/]*)\/(\d+)(?![\w-])/i.exec(text);
    if (!match || !match[1].split('/').includes('game')) return null;
    const username = /[?&]username=([\w-]+)/.exec(text);
    return {
      type: match[1].split('/').includes('daily') ? 'daily' : 'live',
      id: Number(match[2]),
      username: username ? username[1] : null,
    };
  }

  // Chess.com's open data can't be searched by link, only by player, so this goes
  // through a player's months, newest first. onMonth is told which one, as "2024/01".
  async function gameByLink({ type, id }, username, { onMonth = () => {}, request = (...args) => fetch(...args) } = {}) {
    for (const url of await monthsOf(username, request)) {
      if (!url.startsWith(API)) continue;
      onMonth(url.split('/').slice(-2).join('/'));
      const month = await getJson(url, request);
      const games = ((month && month.games) || [])
        .map((game) => ({ game, link: readLink(game.url || '') }))
        .filter(({ link }) => link && link.type === type);
      const found = games.find(({ link }) => link.id === id);
      if (found) {
        if (found.game.rules !== 'chess' || !found.game.pgn) throw new Error('Only standard chess games can be analyzed.');
        return describe(found.game, username);
      }
      // Live games are numbered in order, so there is no need to look further back.
      if (type === 'live' && games.length > 0 && games.every(({ link }) => link.id < id)) break;
    }
    throw new Error(`That game isn't among ${username.trim()}'s games. Enter the username of either player. ` +
      'A game that has just finished can take a while to appear.');
  }

  return { findGames, filterGames, timeControls, gameByLink, readLink, describeTime };
})();
