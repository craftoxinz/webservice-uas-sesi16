import { useSyncExternalStore } from 'react';

export type Appearance = 'light' | 'dark' | 'system';
export type ResolvedAppearance = 'light' | 'dark';

const STORAGE_KEY = 'appearance';
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

const listeners = new Set<() => void>();

let currentAppearance: Appearance = 'system';
let currentResolvedAppearance: ResolvedAppearance = 'light';
let initialized = false;

function parseAppearance(value: string | null): Appearance {
  if (value === 'light' || value === 'dark' || value === 'system') {
    return value;
  }
  return 'system';
}

function readStoredAppearance(): Appearance {
  try {
    return parseAppearance(localStorage.getItem(STORAGE_KEY));
  } catch {
    return 'system';
  }
}

function writeStoredAppearance(appearance: Appearance): void {
  try {
    localStorage.setItem(STORAGE_KEY, appearance);
  } catch {
    // Ignore storage errors (e.g. private mode or blocked storage)
  }
}

function resolveAppearance(appearance: Appearance): ResolvedAppearance {
  if (appearance === 'dark') {
    return 'dark';
  }
  if (appearance === 'light') {
    return 'light';
  }
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light';
}

function applyTheme(appearance: Appearance): ResolvedAppearance {
  const resolved = resolveAppearance(appearance);
  const isDark = resolved === 'dark';

  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = resolved;

  return resolved;
}

function notify(): void {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getAppearanceSnapshot(): Appearance {
  return currentAppearance;
}

function getResolvedAppearanceSnapshot(): ResolvedAppearance {
  return currentResolvedAppearance;
}

function handleSystemThemeChange(): void {
  if (currentAppearance !== 'system') {
    return;
  }
  currentResolvedAppearance = applyTheme('system');
  notify();
}

function handleStorageChange(event: StorageEvent): void {
  if (event.key !== STORAGE_KEY && event.key !== null) {
    return;
  }
  currentAppearance = event.key === null ? readStoredAppearance() : parseAppearance(event.newValue);
  currentResolvedAppearance = applyTheme(currentAppearance);
  notify();
}

export function initializeTheme(): void {
  if (initialized) {
    return;
  }
  initialized = true;

  currentAppearance = readStoredAppearance();
  currentResolvedAppearance = applyTheme(currentAppearance);

  window.matchMedia(DARK_MEDIA_QUERY).addEventListener('change', handleSystemThemeChange);
  window.addEventListener('storage', handleStorageChange);
}

export function updateAppearance(appearance: Appearance): void {
  currentAppearance = appearance;
  writeStoredAppearance(appearance);
  currentResolvedAppearance = applyTheme(appearance);
  notify();
}

export function useAppearance() {
  const appearance = useSyncExternalStore(subscribe, getAppearanceSnapshot);
  const resolvedAppearance = useSyncExternalStore(subscribe, getResolvedAppearanceSnapshot);

  return {
    appearance,
    resolvedAppearance,
    updateAppearance,
  } as const;
}
