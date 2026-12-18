'use client';

import { useEffect, useRef, useState } from 'react';

type Line = { text: string; kind?: 'prompt' | 'ok' | 'dim' };
export type TerminalData = {
  skills: { title: string; items: string[] }[];
  jobs: { period: string; title: string; company: string }[];
  work: { title: string; where: string }[];
  stages: { title: string; tools: string[] }[];
  years: number;
  companies: number;
};

const PROMPT = 'abdul@portfolio:~$';
const QUICK = ['whoami', 'skills', 'experience', 'work', 'process', 'contact', 'clear'];

/** A small shell over the portfolio data. It types `whoami` the first time it scrolls into view. */
export default function Terminal({ data }: { data: TerminalData }) {
  const [lines, setLines] = useState<Line[]>([{ text: 'Welcome. Type help to see what you can explore.', kind: 'dim' }]);
  const [value, setValue] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  const commands: Record<string, () => string[]> = {
    help: () => ['Available commands:', '  whoami       who I am', '  skills       every area and tool', '  experience   where I have worked', '  work         systems I have built', '  clouds       platforms I run on', '  process      how I deliver', '  contact      how to reach me', '  resume       where to get my resume', '  clear        clear the screen'],
    whoami: () => ['Abdul Rehman', 'Senior DevOps / DevSecOps / Cloud Engineer', `${data.years}+ years in production across ${data.companies} companies`],
    skills: () => data.skills.flatMap((g) => [`${g.title} (${g.items.length})`, '  ' + g.items.join(', ')]),
    experience: () => data.jobs.map((j) => `${j.period.padEnd(22)} ${j.title} @ ${j.company}`),
    work: () => data.work.map((w) => `- ${w.title}  [${w.where}]`),
    clouds: () => ['AWS, Microsoft Azure, Google Cloud, DigitalOcean, Hetzner, on-premises data centers'],
    process: () => data.stages.map((s, n) => `${n + 1}. ${s.title.padEnd(20)} ${s.tools.join(', ')}`),
    contact: () => ['Email     abdulrehman.devops@gmail.com', 'WhatsApp  +92 303 9692131', 'LinkedIn  linkedin.com/in/abdulrehman-devops', 'GitHub    github.com/Abdul-Rehman-DevOps'],
    resume: () => ['Resume: https://www.abdulrehman.cz/Abdul_Rehman_Resume.pdf', '(also under Download resume at the top of the page)'],
    ls: () => ['about.txt  skills/  experience/  work/  contact.txt'],
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') return setLines([]);
    const out: Line[] = [{ text: `${PROMPT} ${raw.trim()}`, kind: 'prompt' }];
    const f = commands[cmd];
    if (f) f().forEach((t, i) => out.push({ text: t, kind: i === 0 && cmd !== 'help' ? 'ok' : undefined }));
    else out.push({ text: `command not found: ${cmd}. Type help to see commands.`, kind: 'dim' });
    setLines((l) => [...l, ...out]);
  };

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  // type `whoami` once, the first time the terminal is on screen
  useEffect(() => {
    const el = wrap.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduce) return run('whoami');
        let k = 0;
        timer = window.setInterval(() => {
          k++;
          setValue('whoami'.slice(0, k));
          if (k >= 6) {
            window.clearInterval(timer);
            window.setTimeout(() => {
              run('whoami');
              setValue('');
            }, 350);
          }
        }, 110);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="termwrap" ref={wrap}>
      <div data-rv>
        <p className="kicker">Terminal</p>
        <h2 className="h2">Prefer the command line?</h2>
        <p className="sub">Explore my profile the way I work every day. Type a command, or tap one below.</p>
        <div className="cmds">
          {QUICK.map((c) => (
            <button key={c} type="button" onClick={() => run(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="term" data-rv style={{ ['--i' as string]: 1 }}>
        <div className="term__bar">
          <i />
          <i />
          <i />
          <span>abdul@portfolio: ~</span>
        </div>
        <div className="term__body" ref={body} aria-live="polite">
          {lines.map((l, i) => (
            <div key={i} className={`ln${l.kind ? ' ' + l.kind : ''}`}>
              {l.text}
            </div>
          ))}
        </div>
        <form
          className="term__in"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            setValue('');
          }}
        >
          <label htmlFor="tin">{PROMPT}</label>
          <input id="tin" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" spellCheck={false} placeholder="type help" />
        </form>
      </div>
    </div>
  );
}
