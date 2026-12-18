import type { Metadata } from 'next';
import Split from '@/components/Split';
import WorkList from '@/components/WorkList';
import { career } from '@/lib/career';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected case studies: multi-cloud Kubernetes, DevSecOps pipelines, AI and GPU infrastructure, blockchain RPC and hybrid streaming platforms.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow">Work · {'05'} case studies</p>
        <Split as="h1" parts={['Selected ', { text: 'work.', className: 'serif grad' }]} />
        <p className="phead__lede" data-rv style={{ ['--d' as string]: 3 }}>
          Over {career.years} years and {career.companies} companies I have built and run many applications and platforms. These five show the
          range: what the system was, what made it hard, what I did and what changed.
        </p>
      </header>
      <section className="wrap">
        <WorkList />
        <p className="wnote mono" data-rv>
          Client and employer systems are described at a level that respects confidentiality. Happy to go deeper in a conversation.
        </p>
      </section>
    </>
  );
}
