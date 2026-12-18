import Link from 'next/link';
import { Arrow } from '@/components/Icons';

export default function NotFound() {
  return (
    <div className="wrap lost">
      <p className="eyebrow">HTTP 404 · route not found</p>
      <h1>
        This page was <span className="serif grad">never deployed.</span>
      </h1>
      <p className="muted" style={{ maxWidth: 520 }}>
        The link may be old, or the page never existed. Everything that does exist is one click away.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link href="/" className="btn btn--primary">
          Back to home <Arrow />
        </Link>
        <Link href="/work" className="btn btn--ghost">
          View work
        </Link>
      </div>
    </div>
  );
}
