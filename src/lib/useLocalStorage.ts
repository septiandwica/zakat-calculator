"use client";

import React from "react";

const listeners = new Map<string, Set<() => void>>();

function subscribe(key: string, callback: () => void) {
  if (!listeners.has(key)) {
    listeners.set(key, new Set());
  }
  listeners.get(key)!.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.get(key)?.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function notify(key: string) {
  listeners.get(key)?.forEach((cb) => cb());
}

export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  migrate?: (value: any) => T
): [T, (updater: T | ((prev: T) => T)) => void] {
  const defaultSerialized = React.useMemo(
    () => JSON.stringify(defaultValue),
    [defaultValue]
  );

  const rawValue = React.useSyncExternalStore(
    React.useCallback((cb) => subscribe(key, cb), [key]),
    () => {
      try {
        return window.localStorage.getItem(key) ?? defaultSerialized;
      } catch {
        return defaultSerialized;
      }
    },
    () => defaultSerialized
  );

  const value = React.useMemo<T>(() => {
    try {
      const parsed = JSON.parse(rawValue) as T;
      if (
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed) &&
        defaultValue &&
        typeof defaultValue === "object" &&
        !Array.isArray(defaultValue)
      ) {
        const merged = { ...defaultValue, ...parsed };
        return migrate ? migrate(merged) : merged;
      }
      return migrate ? migrate(parsed) : parsed;
    } catch {
      return defaultValue;
    }
  }, [rawValue, defaultValue, migrate]);

  const setValue = React.useCallback(
    (updater: T | ((prev: T) => T)) => {
      try {
        const currentRaw = window.localStorage.getItem(key) ?? defaultSerialized;
        let currentParsed: T = defaultValue;
        try {
          currentParsed = JSON.parse(currentRaw) as T;
        } catch {
          currentParsed = defaultValue;
        }
        const next =
          typeof updater === "function"
            ? (updater as (prev: T) => T)(currentParsed)
            : updater;
        window.localStorage.setItem(key, JSON.stringify(next));
        notify(key);
      } catch {
        // ignore storage write errors
      }
    },
    [key, defaultSerialized, defaultValue]
  );

  return [value, setValue];
}
