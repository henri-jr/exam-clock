import { timeStringToEpoch } from '../model/timeUtils.js'

/**
 * CONTROLLER: translates user intent (button clicks, form input) and the
 * passage of time into Model updates. Views call these methods and never
 * touch the Model's mutators directly.
 */
export class ClockController {
  #timerId = null

  constructor(model) {
    this.model = model
  }

  start() {
    if (this.#timerId != null) return
    this.model.tick(Date.now())
    this.#timerId = setInterval(() => this.model.tick(Date.now()), 250)
  }

  stop() {
    clearInterval(this.#timerId)
    this.#timerId = null
  }

  /** @returns {boolean} true if the text was a valid time and was applied */
  submitTarget(timeString) {
    const epoch = timeStringToEpoch(timeString, Date.now())
    if (epoch == null) return false
    this.model.setTarget(epoch)
    return true
  }

  clearTarget() {
    this.model.setTarget(null)
  }

  showClock() {
    this.model.setMode('clock')
  }

  showTimer() {
    if (this.model.getSnapshot().target != null) this.model.setMode('timer')
  }

  toggle24h() {
    this.model.setUse24h(!this.model.getSnapshot().use24h)
  }
}
