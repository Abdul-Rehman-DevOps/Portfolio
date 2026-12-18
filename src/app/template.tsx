'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

let firstMount = true;

const LABELS: Record<string, string> = {
  '/': 'Home',
  '/work': 'Work',
  '/experience': 'Experience',
  '/stack': 'Stack',
  '/about': 'About',
  '/contact': 'Contact',
};

/** Page transition: a panel wipes up over the incoming page. Skipped on the very first load so content paints at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [wipe] = useState(() => !firstMount);
  useEffect(() => {
    firstMount = false;
  }, []);
  const label = LABELS[path] ?? (path.startsWith('/work/') ? 'Case study' : '');
  return (
    <>
      {wipe ? (
        <div className="pt" aria-hidden="true">
          <span>{label}</span>
        </div>
      ) : null}
      <div className={wipe ? 'page-in' : undefined}>{children}</div>
    </>
  );
}
