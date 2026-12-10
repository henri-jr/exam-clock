// VIEW: purely presentational. Receives data via props, reports nothing.
export default function ClockDisplay({ mode, display }) {
  const showTimer = mode === 'timer' && display.hasTarget
  const text = showTimer ? display.timerText : display.clockText
  const label = showTimer ? display.label : 'Current time'
  const cls = ['readout', showTimer && display.urgent ? 'urgent' : ''].join(' ')

  return (
    <section className={cls} aria-live="off">
      <p className="readout-label">{label}</p>
      <p className="readout-time" role="timer">{text}</p>
      {showTimer && display.status === 'elapsed' && (
        <p className="readout-note">The end time has passed.</p>
      )}
    </section>
  )
}
