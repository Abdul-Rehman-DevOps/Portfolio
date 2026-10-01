'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type ShellContextValue = {
  isOpen: boolean;
  openShell: () => void;
  closeShell: () => void;
};

const ShellContext = createContext<ShellContextValue | null>(null);

const OPEN_FLAG = 'portfolio-open-shell';
const SHELL_READY_EVENT = 'portfolio:shell-ready';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getScrollY() {
  return window.scrollY || window.pageYOffset || 0;
}

/** Single scroll to the Shell section while opening. */
function scrollToShellSection() {
  const el = document.getElementById('portfolio-shell');
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function ShellProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  /** Exact viewport scrollY captured when Shell was opened. */
  const savedScrollYRef = useRef<number | null>(null);
  /** ScrollY to restore on the next close layout pass. */
  const restoreScrollYRef = useRef<number | null>(null);
  /** When true, scroll to Shell once it has height (one shot). */
  const pendingScrollToShellRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  // Open: one scroll to Shell after it has layout height.
  useEffect(() => {
    const onReady = () => {
      if (!pendingScrollToShellRef.current) return;
      pendingScrollToShellRef.current = false;
      scrollToShellSection();
    };
    window.addEventListener(SHELL_READY_EVENT, onReady);
    return () => window.removeEventListener(SHELL_READY_EVENT, onReady);
  }, []);

  // Close: restore the exact pre-open scroll position before paint (no Shell landing).
  useLayoutEffect(() => {
    if (isOpen) return;
    const y = restoreScrollYRef.current;
    if (y == null) return;
    restoreScrollYRef.current = null;
    // Instant restore before paint so Close never lands on the Shell section.
    window.scrollTo({ top: y, left: 0, behavior: 'auto' });
  }, [isOpen]);

  const openShell = useCallback(() => {
    // Already open: scroll to Shell only; keep the original capture.
    if (isOpenRef.current) {
      pendingScrollToShellRef.current = false;
      scrollToShellSection();
      return;
    }

    // Fresh capture every open cycle.
    savedScrollYRef.current = getScrollY();
    restoreScrollYRef.current = null;
    pendingScrollToShellRef.current = true;
    setIsOpen(true);
  }, []);

  const closeShell = useCallback(() => {
    if (!isOpenRef.current) return;

    pendingScrollToShellRef.current = false;
    restoreScrollYRef.current =
      savedScrollYRef.current != null ? savedScrollYRef.current : getScrollY();
    savedScrollYRef.current = null;
    setIsOpen(false);
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(OPEN_FLAG) === '1') {
        window.sessionStorage.removeItem(OPEN_FLAG);
        openShell();
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = () => openShell();
    window.addEventListener('portfolio:open-shell', onOpen);
    return () => window.removeEventListener('portfolio:open-shell', onOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  const value = useMemo(
    () => ({ isOpen, openShell, closeShell }),
    [isOpen, openShell, closeShell]
  );

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>;
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error('useShell must be used within ShellProvider');
  }
  return ctx;
}

/** Notify that the Shell panel is in the document with real height (for one scroll). */
export function notifyShellReady() {
  window.dispatchEvent(new Event(SHELL_READY_EVENT));
}

/** Request shell open from any page (works across route navigations). */
export function requestShellOpen(options?: { navigateHome?: boolean }) {
  try {
    window.sessionStorage.setItem(OPEN_FLAG, '1');
  } catch {
    // ignore
  }

  if (options?.navigateHome && window.location.pathname !== '/') {
    window.location.assign('/');
    return;
  }

  window.dispatchEvent(new CustomEvent('portfolio:open-shell'));
}
