import type { Metadata } from 'next';
import Split from '@/components/Split';
import StackExplorer from '@/components/StackExplorer';
import { career } from '@/lib/career';

export const metadata: Metadata = {
  title: 'Stack',
  description: `${career.tools}+ tools used in production across cloud, Kubernetes, CI/CD, infrastructure as code, security and observability.`,
  alternates: { canonical: '/stack' },
};

export default function StackPage() {
  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow">Stack · {career.tools}+ tools</p>
        <Split as="h1" parts={['The ', { text: 'toolbox.', className: 'serif grad' }]} />
        <p className="phead__lede" data-rv style={{ ['--d' as string]: 3 }}>
          Everything here has been used on real systems, grouped the way a platform is built: security, the clouds, the clusters,
          delivery and visibility. Search for a tool or filter by area.
        </p>
      </header>
      <section className="wrap" data-rv>
        <StackExplorer />
      </section>
    </>
  );
}
