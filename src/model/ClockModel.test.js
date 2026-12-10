import { describe, it, expect } from 'vitest'
import { ClockModel } from './ClockModel.js'
import { formatDuration, timeStringToEpoch } from './timeUtils.js'

const memoryStorage = () => {
  const m = new Map()
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }
}

describe('timeUtils', () => {
  it('formats durations', () => {
    expect(formatDuration(3725)).toBe('1:02:05')
    expect(formatDuration(-4)).toBe('0:00:00')
  })
  it('parses time strings and rejects bad ones', () => {
    const now = new Date(2026, 0, 5, 9, 0, 0).getTime()
    expect(new Date(timeStringToEpoch('11:30', now)).getHours()).toBe(11)
    expect(timeStringToEpoch('25:00', now)).toBeNull()
    expect(timeStringToEpoch('', now)).toBeNull()
  })
})

describe('ClockModel', () => {
  const t0 = new Date(2026, 0, 5, 9, 0, 0).getTime()

  it('shows remaining time before the target', () => {
    const model = new ClockModel(memoryStorage(), t0)
    model.setTarget(t0 + 90 * 60 * 1000)
    const d = ClockModel.derive(model.getSnapshot())
    expect(d.status).toBe('remaining')
    expect(d.timerText).toBe('1:30:00')
    expect(d.urgent).toBe(false)
  })

  it('shows elapsed time after the target', () => {
    const model = new ClockModel(memoryStorage(), t0)
    model.setTarget(t0 - 65 * 1000)
    const d = ClockModel.derive(model.getSnapshot())
    expect(d.status).toBe('elapsed')
    expect(d.timerText).toBe('0:01:05')
  })

  it('notifies subscribers and persists the target', () => {
    const storage = memoryStorage()
    const model = new ClockModel(storage, t0)
    let calls = 0
    model.subscribe(() => calls++)
    model.setTarget(t0 + 1000)
    expect(calls).toBe(1)
    expect(new ClockModel(storage, t0).getSnapshot().target).toBe(t0 + 1000)
  })
})
