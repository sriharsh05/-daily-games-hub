export default function Header({ total, playedCount, onReset }) {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  const progress = total ? Math.round((playedCount / total) * 100) : 0;

  return (
    <header className="header">
      <div className="container header__inner">
        <div>
          <p className="header__date">{today}</p>
          <h1 className="header__title">
            <span aria-hidden="true">🧩</span> Daily Games Hub
          </h1>
          <p className="header__subtitle">
            Your daily puzzles, all in one place. Pick a game and it opens in a new tab.
          </p>
        </div>

        <div className="progress" aria-live="polite">
          <div className="progress__label">
            <span>
              Played today: <strong>{playedCount}</strong> / {total}
            </span>
            {playedCount > 0 && (
              <button type="button" className="link-button" onClick={onReset}>
                Reset
              </button>
            )}
          </div>
          <div
            className="progress__bar"
            role="progressbar"
            aria-label="Games played today"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={playedCount}
          >
            <div className="progress__fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </header>
  );
}
