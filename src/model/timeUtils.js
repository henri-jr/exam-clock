// Pure helper functions: no React, no DOM, no timers. Easy to unit test.

const pad = (n) => String(n).padStart(2, '0')

/** Format an epoch-ms value as a wall-clock string. */
export function formatClock(ms, use24h) {
  const d = new Date(ms)
  const h = d.getHours()
  const m = pad(d.getMinutes())
  const s = pad(d.getSeconds())
  if (use24h) return `${pad(h)}:${m}:${s}`
  const suffix = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 === 0 ? 12 : h % 12}:${m}:${s} ${suffix}`
}

/** Format a non-negative number of whole seconds as H:MM:SS. */
export function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${h}:${pad(m)}:${pad(s % 60)}`
}

/**
 * Turn an "HH:MM" or "HH:MM:SS" string (what <input type="time"> produces)
 * into an epoch-ms value for that time today. Returns null if invalid.
 */
export function timeStringToEpoch(str, nowMs) {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(str ?? '')
  if (!match) return null
  const [, hh, mm, ss = '0'] = match
  const h = Number(hh), m = Number(mm), s = Number(ss)
  if (h > 23 || m > 59 || s > 59) return null
  const d = new Date(nowMs)
  d.setHours(h, m, s, 0)
  return d.getTime()
}

/** Inverse of timeStringToEpoch, for pre-filling the input. */
export function epochToTimeString(ms) {
  const d = new Date(ms)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}
