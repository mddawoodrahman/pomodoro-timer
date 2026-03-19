import { useCallback, useEffect, useState } from 'react'

type SetValue<T> = T | ((prev: T) => T)

const isBrowser = typeof window !== 'undefined'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (!isBrowser) {
      return initialValue
    }

    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value: SetValue<T>) => {
    setStoredValue((prev) => {
      const valueToStore = value instanceof Function ? value(prev) : value
      if (isBrowser) {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
      return valueToStore
    })
  }, [key])

  useEffect(() => {
    if (!isBrowser) {
      return
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== key || event.newValue === null) {
        return
      }

      try {
        setStoredValue(JSON.parse(event.newValue) as T)
      } catch {
        setStoredValue(initialValue)
      }
    }

    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('storage', onStorage)
    }
  }, [initialValue, key])

  return [storedValue, setValue] as const
}
