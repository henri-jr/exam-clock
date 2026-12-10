import { useSyncExternalStore } from 'react'
import { ClockModel } from '../model/ClockModel.js'

/** Subscribe a component to the Model and return derived display data. */
export function useModel(model) {
  const state = useSyncExternalStore(model.subscribe, model.getSnapshot)
  return { state, display: ClockModel.derive(state) }
}
