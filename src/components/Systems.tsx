import Diagram from '@/components/Diagram';
import SectionHead from '@/components/SectionHead';
import { portfolioProjects } from '@/data/projects';

export default function Systems() {
  return (
    <section className="sec" id="systems" aria-labelledby="systems-t">
      <div className="wrap">
        <SectionHead
          no="03"
          label="Systems"
          title={
            <span id="systems-t">
              Systems I have <em>run in production.</em>
            </span>
          }
          intro="Real platforms from real jobs, not side projects. Each one was built, operated and debugged under production traffic."
        />
        <div className="sys">
          {portfolioProjects.map((p, i) => (
            <article className="sys__card" key={p.title} data-rv style={{ ['--d' as string]: i % 3 }}>
              <div className="sys__fig">
                <Diagram kind={p.diagram} />
              </div>
              <div className="sys__body">
                <p className="label">{p.context}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="sys__stack">
                  {p.stack.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
