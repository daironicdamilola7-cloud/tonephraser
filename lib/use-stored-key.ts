import { useSyncExternalStore } from 'react'
import { readStoredKey, subscribeToStoredKey } from './byok'

export function useStoredKey(): string | null {
  return useSyncExternalStore(subscribeToStoredKey, readStoredKey, () => null)
}
