import ClockDisplay from './ClockDisplay.jsx'
import ModeToggle from './ModeToggle.jsx'
import TargetForm from './TargetForm.jsx'
import { useModel } from '../hooks/useModel.js'

/** Top-level view: reads the Model, forwards user actions to the Controller. */
export default function ClockView({ model, controller }) {
  const { state, display } = useModel(model)

  return (
    <main>
      <ModeToggle
        mode={state.mode}
        hasTarget={display.hasTarget}
        onShowClock={() => controller.showClock()}
        onShowTimer={() => controller.showTimer()}
      />

      <ClockDisplay mode={state.mode} display={display} />

      <div className="controls">
        <TargetForm
          key={state.target ?? 'none'}
          target={state.target}
          onSubmit={(v) => controller.submitTarget(v)}
          onClear={() => controller.clearTarget()}
        />
        <label className="check">
          <input
            type="checkbox"
            checked={state.use24h}
            onChange={() => controller.toggle24h()}
          />
          24-hour clock
        </label>
      </div>
    </main>
  )
}
