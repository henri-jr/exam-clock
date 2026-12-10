import { formatClock, formatDuration } from './timeUtils.js'

const STORAGE_KEY = 'exam-clock-v1'

/**
 * MODEL: owns all application state and the rules for deriving what to show.
 * It knows nothing about React or the DOM. Views subscribe to it and read
 * immutable snapshots; only the Controller should call its mutators.
 */
export class ClockModel {
  #listeners = new Set()
  #state

  constructor(storage = globalThis.localStorage, nowMs = Date.now()) {
    this.storage = storage
    const saved = this.#load()
    this.#state = {
      now: nowMs,
      target: saved.target ?? null, // epoch ms of the exam end, or null
      mode: saved.mode ?? 'clock', // 'clock' | 'timer'
      use24h: saved.use24h ?? false,
    }
    this.subscribe = this.subscribe.bind(this)
    this.getSnapshot = this.getSnapshot.bind(this)
  }

  // --- observable plumbing (shape matches React's useSyncExternalStore) ---
  subscribe(listener) {
    this.#listeners.add(listener)
    return () => this.#listeners.delete(listener)
  }

  getSnapshot() {
    return this.#state
  }

  #update(patch, persist = true) {
    this.#state = { ...this.#state, ...patch }
    if (persist) this.#save()
    this.#listeners.forEach((l) => l())
  }

  // --- mutators (called by the Controller) ---
  tick(nowMs) {
    this.#update({ now: nowMs }, false)
  }
  setTarget(epochMs) {
    // With a target set, show the timer; without one, fall back to the clock.
    this.#update({ target: epochMs, mode: epochMs == null ? 'clock' : 'timer' })
  }
  setMode(mode) {
    this.#update({ mode })
  }
  setUse24h(use24h) {
    this.#update({ use24h })
  }

  // --- business rules: what should the screen say? ---
  static derive(state) {
    const { now, target, mode, use24h } = state
    const clockText = formatClock(now, use24h)

    if (target == null) {
      return { clockText, hasTarget: false, status: 'idle', label: '', timerText: '', urgent: false }
    }

    const diffSec = (target - now) / 1000
    if (diffSec > 0) {
      return {
        clockText,
        hasTarget: true,
        status: 'remaining',
        label: 'Time remaining',
        timerText: formatDuration(Math.ceil(diffSec)),
        urgent: diffSec <= 300, // last five minutes
      }
    }
    return {
      clockText,
      hasTarget: true,
      status: 'elapsed',
      label: 'Time elapsed since end',
      timerText: formatDuration(Math.floor(-diffSec)),
      urgent: true,
    }
  }

  // --- persistence ---
  #load() {
    try {
      return JSON.parse(this.storage?.getItem(STORAGE_KEY) ?? '{}') || {}
    } catch {
      return {}
    }
  }
  #save() {
    try {
      const { target, mode, use24h } = this.#state
      this.storage?.setItem(STORAGE_KEY, JSON.stringify({ target, mode, use24h }))
    } catch {
      /* storage unavailable: app still works, it just won't remember */
    }
  }
}
