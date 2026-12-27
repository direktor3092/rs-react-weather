import { useEffect } from 'react';
import type { RefObject } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface UseFocusTrapOptions {
  containerRef: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
  onEscape: () => void;
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
}

function handleTabKey(event: KeyboardEvent, container: HTMLElement): void {
  const focusables = getFocusable(container);
  if (focusables.length === 0) {
    event.preventDefault();
    return;
  }

  const first = focusables.at(0);
  const last = focusables.at(-1);
  const active = document.activeElement as HTMLElement | null;

  if (event.shiftKey) {
    if (active === first || !container.contains(active)) {
      event.preventDefault();
      last?.focus();
    }
  } else if (active === last) {
    event.preventDefault();
    first?.focus();
  }
}

export function useFocusTrap({
  containerRef,
  returnFocusRef,
  onEscape,
}: UseFocusTrapOptions): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    // Захватываем ref.current в переменную — иначе warning про cleanup
    const returnTarget = returnFocusRef?.current ?? null;

    const initial = getFocusable(container);
    (initial.at(0) ?? container).focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onEscape();
        return;
      }
      if (event.key === 'Tab') {
        handleTabKey(event, container);
      }
    };

    container.addEventListener('keydown', onKeyDown);

    return () => {
      container.removeEventListener('keydown', onKeyDown);
      (returnTarget ?? previouslyFocused)?.focus();
    };
  }, [containerRef, returnFocusRef, onEscape]);
}
