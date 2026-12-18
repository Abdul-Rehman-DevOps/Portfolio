'use client';

import { useEffect, useState } from 'react';

/** Local time in Islamabad, so visitors in other time zones know when a reply is likely. */
export default function Clock() {
  const [now, setNow] = useState<string>('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{now ? `${now} PKT` : 'PKT, UTC+5'}</span>;
}
