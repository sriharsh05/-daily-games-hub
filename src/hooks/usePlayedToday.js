import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'daily-games-hub:played';

/** Local calendar date as YYYY-MM-DD, so "today" resets at the user's midnight. */
const todayKey = () => new Date().toLocaleDateString('en-CA');

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.date === todayKey() && Array.isArray(saved.ids)) return saved.ids;
  } catch {
    // Ignore corrupt or unavailable storage.
  }
  return [];
}

/**
 * Remembers which games were opened today (stored only in this browser).
 * The list clears itself when the date changes.
 */
export function usePlayedToday() {
  const [playedIds, setPlayedIds] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayKey(), ids: playedIds }));
    } catch {
      // Storage may be disabled (e.g. private mode); the feature just won't persist.
    }
  }, [playedIds]);

  const markPlayed = useCallback((id) => {
    setPlayedIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }, []);

  const resetPlayed = useCallback(() => setPlayedIds([]), []);

  return { playedIds, markPlayed, resetPlayed };
}
