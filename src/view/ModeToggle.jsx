export default function ModeToggle({ mode, hasTarget, onShowClock, onShowTimer }) {
  return (
    <div className="segmented" role="group" aria-label="What to display">
      <button type="button" aria-pressed={mode === 'clock'} onClick={onShowClock}>
        Clock
      </button>
      <button
        type="button"
        aria-pressed={mode === 'timer'}
        onClick={onShowTimer}
        disabled={!hasTarget}
        title={hasTarget ? '' : 'Set an end time first'}
      >
        Countdown
      </button>
    </div>
  )
}
