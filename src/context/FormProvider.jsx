import { createContext, useContext, useReducer } from 'react'
const FormContext = createContext()
export const useForm = () => useContext(FormContext)
const initial = { fields: [], values: {}, errors: {} }
export function reducer(state, action) {
  const { fields, values } = state
  const { id, type, value } = action
  switch (type) {
    case 'ADD_FIELD':
      return {
        ...state,
        fields: [
          ...fields,
          { id, label: 'Поле ' + (fields.length + 1), type: 'text', required: false },
        ],
        values: { ...values, [id]: '' },
      }
    case 'REMOVE_FIELD': {
      const copy = { ...values }
      delete copy[id]
      return { ...state, fields: fields.filter((f) => f.id !== id), values: copy, errors: {} }
    }
    case 'UPDATE_FIELD':
      return {
        ...state,
        fields: fields.map((f) => (f.id === id ? { ...f, ...value } : f)),
        values: value.type ? { ...values, [id]: '' } : values,
        errors: {},
      }
    case 'UPDATE_VALUE':
      return { ...state, values: { ...values, [id]: value }, errors: { ...state.errors, [id]: '' } }
    case 'SET_ERRORS':
      return { ...state, errors: value }
    case 'RESET_FORM':
      return initial
    default:
      return state
  }
}
export function FormProvider({ children, reducer: customReducer = reducer }) {
  function historyReducer(history, action) {
    const { past, present, future } = history
    if (action.type === 'UNDO')
      return past.length
        ? { past: past.slice(0, -1), present: past.at(-1), future: [present, ...future] }
        : history
    if (action.type === 'REDO')
      return future.length
        ? { past: [...past, present], present: future[0], future: future.slice(1) }
        : history
    const next = customReducer(present, action)
    if (action.type === 'SET_ERRORS') return { ...history, present: next }
    return { past: [...past.slice(-49), present], present: next, future: [] }
  }
  const [history, dispatch] = useReducer(historyReducer, { past: [], present: initial, future: [] })
  const state = history.present
  const undo = () => dispatch({ type: 'UNDO' })
  const redo = () => dispatch({ type: 'REDO' })
  function add() {
    dispatch({ type: 'ADD_FIELD', id: crypto.randomUUID() })
  }
  function update(id, value) {
    dispatch({ type: 'UPDATE_FIELD', id, value })
  }
  function remove(id) {
    dispatch({ type: 'REMOVE_FIELD', id })
  }
  function change(id, value) {
    dispatch({ type: 'UPDATE_VALUE', id, value })
  }
  function reset() {
    dispatch({ type: 'RESET_FORM' })
  }
  function setErrors(value) {
    dispatch({ type: 'SET_ERRORS', value })
  }
  return (
    <FormContext.Provider
      value={{
        ...state,
        undo,
        redo,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
        add,
        update,
        remove,
        change,
        reset,
        setErrors,
      }}
    >
      {children}
    </FormContext.Provider>
  )
}
