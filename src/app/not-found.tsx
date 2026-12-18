import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { Arrow } from '@/components/Icons';

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="wrap lost">
          <p className="label">HTTP 404 · route not found</p>
          <h1>This page is not deployed.</h1>
          <p style={{ color: 'var(--ink-2)', maxWidth: 520 }}>
            The link may be old, or the page never existed. Everything that does exist is one click away.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn--solid">
              Back to home <Arrow />
            </Link>
            <Link href="/contact" className="btn btn--ghost">
              Contact
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
