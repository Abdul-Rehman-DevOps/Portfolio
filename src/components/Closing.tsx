import Link from 'next/link';
import CopyEmail from '@/components/CopyEmail';
import { Arrow } from '@/components/Icons';
import { profile } from '@/lib/site';

export default function Closing() {
  return (
    <section className="wrap" aria-labelledby="close-t">
      <div className="close">
        <p className="label" data-rv>
          06 / Next step
        </p>
        <h2 className="close__title" id="close-t" data-rv style={{ ['--d' as string]: 1 }}>
          Need a platform that <em>stays up?</em>
        </h2>
        <div className="close__row" data-rv style={{ ['--d' as string]: 2 }}>
          <Link href="/contact" className="btn btn--solid">
            Start a conversation <Arrow />
          </Link>
          <CopyEmail email={profile.email} />
        </div>
      </div>
    </section>
  );
}
