import { useState, useEffect } from 'react'
export function useStored(key, initial) {
  const [value, setValue] = useState(
    () => JSON.parse(localStorage.getItem('sora:' + key)) ?? initial,
  )
  useEffect(() => {
    localStorage.setItem('sora:' + key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}
