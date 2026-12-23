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

  // Newest first. Months are fetched one at a time, because Chess.com can refuse
  // requests made side by side. request can be replaced for testing.
  async function recentGames(username, count = 30, request = (...args) => fetch(...args)) {
    const name = username.trim().toLowerCase();
    if (!/^[\w-]+$/.test(name)) throw new Error('Enter a Chess.com username.');
    const player = await getJson(`${API}${name}/games/archives`, request);
    if (!player) throw new Error(`There is no Chess.com player called "${username.trim()}".`);

    const games = [];
    const months = [...(player.archives || [])].reverse().slice(0, MAX_MONTHS);
    for (const url of months) {
      if (games.length >= count) break;
      if (!url.startsWith(API)) continue;
      const month = await getJson(url, request);
      for (const game of [...((month && month.games) || [])].reverse()) {
        if (game.rules !== 'chess' || !game.pgn) continue;
        games.push({
          white: game.white.username,
          black: game.black.username,
          color: game.black.username.toLowerCase() === name ? 'b' : 'w',
          result: game.white.result === 'win' ? '1-0' : game.black.result === 'win' ? '0-1' : '½-½',
          date: new Date(game.end_time * 1000),
          time: describeTime(game.time_control, game.time_class),
          pgn: game.pgn,
        });
      }
    }
    if (games.length === 0) throw new Error(`"${username.trim()}" has no recent standard chess games.`);
    return games.slice(0, count);
  }

  return { recentGames, describeTime };
})();
