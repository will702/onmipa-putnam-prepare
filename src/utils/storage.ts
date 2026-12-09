import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [key, storedValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => (value instanceof Function ? value(prev) : value));
  }, []);

  return [storedValue, setValue] as const;
}

export const STORAGE_PREFIX = 'onmipa_prep_v1_';

export function exportAllProgress(): string {
  const payload: Record<string, unknown> = {};
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(STORAGE_PREFIX)) {
      try {
        payload[key] = JSON.parse(window.localStorage.getItem(key) ?? 'null');
      } catch {
        payload[key] = window.localStorage.getItem(key);
      }
    }
  }
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'onmipa-putnam-prepare',
      data: payload,
    },
    null,
    2
  );
}

export function importAllProgress(rawJson: string): boolean {
  try {
    const parsed = JSON.parse(rawJson) as { data?: Record<string, unknown> };
    if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
      return false;
    }
    for (const [key, value] of Object.entries(parsed.data)) {
      if (key.startsWith(STORAGE_PREFIX)) {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    }
    return true;
  } catch {
    return false;
  }
}

export function clearAllProgress(): void {
  const keysToRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(STORAGE_PREFIX)) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((k) => window.localStorage.removeItem(k));
}
