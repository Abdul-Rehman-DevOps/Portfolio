'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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

function scrollShellIntoView() {
  window.requestAnimationFrame(() => {
    const el = document.getElementById('portfolio-shell');
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

export function ShellProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openShell = useCallback(() => {
    setIsOpen(true);
    scrollShellIntoView();
  }, []);

  const closeShell = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(OPEN_FLAG) === '1') {
        window.sessionStorage.removeItem(OPEN_FLAG);
        setIsOpen(true);
        window.setTimeout(scrollShellIntoView, 80);
      }
    } catch {
      // ignore storage errors
    }

    if (window.location.hash === '#shell') {
      setIsOpen(true);
      window.setTimeout(scrollShellIntoView, 80);
    }

    const onOpen = () => {
      setIsOpen(true);
      scrollShellIntoView();
    };
    window.addEventListener('portfolio:open-shell', onOpen);
    return () => window.removeEventListener('portfolio:open-shell', onOpen);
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

/** Request shell open from any page (works across route navigations). */
export function requestShellOpen(options?: { navigateHome?: boolean }) {
  try {
    window.sessionStorage.setItem(OPEN_FLAG, '1');
  } catch {
    // ignore
  }

  if (options?.navigateHome && window.location.pathname !== '/') {
    window.location.assign('/#shell');
    return;
  }

  window.dispatchEvent(new CustomEvent('portfolio:open-shell'));
  const el = document.getElementById('portfolio-shell');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else if (window.location.pathname !== '/') {
    window.location.assign('/#shell');
  } else {
    window.location.hash = 'shell';
  }
}
