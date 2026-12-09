"use client";
import { useRef } from "react";

/**
 * Roving tabindex for a tablist: one Tab stop, arrow keys move between tabs (and select),
 * Home/End jump to the ends. `vertical` adds Up/Down for column layouts.
 */
export function useTabKeys(count: number, current: number, select: (i: number) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowDown: current + 1,
      ArrowLeft: current - 1,
      ArrowUp: current - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const n = (keys[e.key] + count) % count;
    select(n);
    refs.current[n]?.focus();
  };
  const tab = (i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[i] = el;
    },
    tabIndex: i === current ? 0 : -1,
  });
  return { onKeyDown, tab };
}
