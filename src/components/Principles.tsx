import SectionHead from '@/components/SectionHead';

const ITEMS = [
  { k: 'git', t: 'Everything in Git', b: 'Infrastructure, config and releases are code. If it is not in a repository, it does not exist in production.' },
  { k: 'gate', t: 'Security as a gate', b: 'Scanners run on every pull request and a critical finding stops the build. Fixing early is cheaper than fixing live.' },
  { k: 'data', t: 'Measure, then change', b: 'Autoscaling, cost and capacity decisions start from metrics, not guesses, and get checked again after the change.' },
  { k: 'rca', t: 'Fix the cause', b: 'Every incident ends with a root cause, a permanent fix and a runbook, so the same alert does not fire twice.' },
];

export default function Principles() {
  return (
    <section className="sec" id="principles" aria-labelledby="prin-t">
      <div className="wrap">
        <SectionHead
          no="05"
          label="Principles"
          title={
            <span id="prin-t">
              How I <em>work.</em>
            </span>
          }
        />
        <ul className="prin">
          {ITEMS.map((x, i) => (
            <li key={x.k} data-rv style={{ ['--d' as string]: i }}>
              <span className="label">
                {String(i + 1).padStart(2, '0')} · {x.k}
              </span>
              <h3>{x.t}</h3>
              <p>{x.b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
