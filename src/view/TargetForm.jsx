import { useState } from 'react'
import { epochToTimeString } from '../model/timeUtils.js'

export default function TargetForm({ target, onSubmit, onClear }) {
  const [value, setValue] = useState(target != null ? epochToTimeString(target) : '')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!onSubmit(value)) setError('Enter a time, for example 11:30.')
    else setError('')
  }

  const handleClear = () => {
    setValue('')
    setError('')
    onClear()
  }

  return (
    <form className="target-form" onSubmit={handleSubmit}>
      <label htmlFor="end-time">Exam ends at</label>
      <div className="target-row">
        <input
          id="end-time"
          type="time"
          step="1"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-describedby={error ? 'end-time-error' : undefined}
        />
        <button type="submit" className="primary">Set end time</button>
        {target != null && (
          <button type="button" onClick={handleClear}>Clear</button>
        )}
      </div>
      {error && <p id="end-time-error" className="error" role="alert">{error}</p>}
    </form>
  )
}
