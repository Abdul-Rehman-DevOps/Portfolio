'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { experienceRoles } from '@/data/experience';
import { portfolioProjects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { metrics, profile, resume } from '@/lib/site';
import { toggleTheme } from '@/components/Nav';

type Line = { kind: 'in' | 'out' | 'html'; text: string };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const link = (href: string, label: string, ext = true) =>
  `<a href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;

const HINTS = ['help', 'whoami', 'experience', 'systems', 'stack', 'contact', 'resume'];

const WELCOME =
  `<span class="ok">abdul@prod</span> <span class="dim">· type</span> help <span class="dim">or pick a command below · Esc to close</span>`;

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([{ kind: 'html', text: WELCOME }]);
  const [value, setValue] = useState('');
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const out = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const router = useRouter();

  const show = useCallback(() => {
    opener.current = document.activeElement;
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    (opener.current as HTMLElement | null)?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('shell:open', show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('shell:open', show);
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const id = window.setTimeout(() => input.current?.focus(), 30);
    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(id);
    };
  }, [open]);

  useEffect(() => {
    out.current?.scrollTo({ top: out.current.scrollHeight });
  }, [lines]);

  const go = (hash: string) => {
    hide();
    router.push(`/${hash}`);
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const add: Line[] = [{ kind: 'in', text: raw }];
    const say = (html: string) => add.push({ kind: 'html', text: html });
    if (!cmd) return;
    setHist((h) => [raw, ...h].slice(0, 30));
    setHi(-1);

    switch (cmd.split(/\s+/)[0]) {
      case 'help':
        say(
          [
            ['whoami', 'who I am, in one paragraph'],
            ['experience', 'release history'],
            ['systems', 'platforms I have run'],
            ['stack', 'tools by category'],
            ['metrics', 'results from the resume'],
            ['contact', 'every way to reach me'],
            ['resume', 'download the PDF'],
            ['theme', 'switch light or dark'],
            ['goto <section>', 'jump to about, releases, systems, stack'],
            ['clear', 'clear the screen'],
            ['exit', 'close the shell'],
          ]
            .map(([c, d]) => `<span class="p">${esc(c.padEnd(16))}</span><span class="dim">${esc(d)}</span>`)
            .join('\n'),
        );
        break;
      case 'whoami':
        say(`<span class="ok">${esc(profile.name)}</span> · ${esc(profile.role)} · ${esc(profile.location)}\n\n${esc(profile.summary)}`);
        break;
      case 'experience':
      case 'releases':
        say(
          experienceRoles
            .map((r) => `<span class="p">${esc(r.version.padEnd(6))}</span>${esc(r.company)} <span class="dim">· ${esc(r.title)} · ${esc(r.period)}</span>`)
            .join('\n'),
        );
        break;
      case 'systems':
      case 'projects':
        say(portfolioProjects.map((p) => `<span class="ok">●</span> ${esc(p.title)} <span class="dim">· ${esc(p.context)}</span>`).join('\n'));
        break;
      case 'stack':
      case 'skills':
        say(skillGroups.map((g) => `<span class="p">${esc(g.title.padEnd(26))}</span><span class="dim">${esc(g.items.slice(0, 6).join(', '))}${g.items.length > 6 ? ', …' : ''}</span>`).join('\n'));
        break;
      case 'metrics':
        say(metrics.map((m) => `<span class="ok">${esc(`${m.value} ${m.unit}`.padEnd(16))}</span>${esc(m.label)}`).join('\n'));
        break;
      case 'contact':
        say(
          [
            `email     ${link(`mailto:${profile.email}`, profile.email, false)}`,
            `linkedin  ${link(profile.linkedin, 'in/abdulrehman-devops')}`,
            `github    ${link(profile.github, 'Abdul-Rehman-DevOps')}`,
            `whatsapp  ${link(profile.whatsapp, profile.phoneDisplay)}`,
            `form      ${link('/contact', 'abdulrehman.cz/contact', false)}`,
          ].join('\n'),
        );
        break;
      case 'resume':
      case 'cv': {
        const a = document.createElement('a');
        a.href = resume.href;
        a.download = resume.downloadName;
        a.click();
        say(`<span class="ok">✓</span> downloading ${esc(resume.downloadName)}`);
        break;
      }
      case 'theme':
        toggleTheme();
        say(`<span class="ok">✓</span> theme switched`);
        break;
      case 'goto':
      case 'cd': {
        const target = cmd.split(/\s+/)[1] || '';
        const map: Record<string, string> = { about: '#about', releases: '#releases', experience: '#releases', systems: '#systems', stack: '#stack', contact: 'contact' };
        if (map[target]) {
          setLines((l) => [...l, ...add]);
          setValue('');
          return go(map[target]);
        }
        say(`<span class="dim">usage: goto about | releases | systems | stack | contact</span>`);
        break;
      }
      case 'sudo':
        say(`<span class="dim">nice try. least privilege applies here too.</span>`);
        break;
      case 'kubectl':
        say(`NAME             READY   STATUS    AGE\nabdul-rehman     1/1     <span class="ok">Running</span>   ${new Date().getFullYear() - 2022}y`);
        break;
      case 'clear':
        setLines([]);
        setValue('');
        return;
      case 'exit':
      case 'quit':
        setValue('');
        hide();
        return;
      default:
        say(`<span class="dim">command not found: ${esc(cmd)}. Type</span> help`);
    }
    setLines((l) => [...l, ...add]);
    setValue('');
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') hide();
    else if (e.key === 'Enter') run(value);
    else if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault();
      const n = Math.min(hi + 1, hist.length - 1);
      setHi(n);
      setValue(hist[n]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const n = Math.max(hi - 1, -1);
      setHi(n);
      setValue(n === -1 ? '' : hist[n]);
    }
  };

  if (!open) return null;

  return (
    <div className="cmd" onMouseDown={(e) => e.target === e.currentTarget && hide()}>
      <div className="cmd__box" role="dialog" aria-modal="true" aria-label="Portfolio shell">
        <div className="cmd__top mono">
          <i />
          <i />
          <i />
          <span>abdul@prod: ~</span>
          <button type="button" onClick={hide}>
            esc
          </button>
        </div>
        <div className="cmd__out" ref={out} aria-live="polite">
          {lines.map((l, i) =>
            l.kind === 'in' ? (
              <div key={i}>
                <span className="ok">❯</span> {l.text}
              </div>
            ) : (
              <div key={i} dangerouslySetInnerHTML={{ __html: l.text }} style={{ margin: '2px 0 12px' }} />
            ),
          )}
        </div>
        <div className="cmd__in">
          <label htmlFor="cmd-input">❯</label>
          <input
            id="cmd-input"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="type a command, e.g. whoami"
          />
        </div>
        <div className="cmd__hints">
          {HINTS.map((h) => (
            <button key={h} type="button" onClick={() => run(h)}>
              {h}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
