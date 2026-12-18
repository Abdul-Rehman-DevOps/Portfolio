'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { experienceRoles } from '@/data/experience';
import { caseStudies } from '@/data/caseStudies';
import { skillGroups } from '@/data/skills';
import { profile, resume, results } from '@/lib/site';
import { career } from '@/lib/career';

type Line = { kind: 'in' | 'html'; text: string };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const link = (href: string, label: string, ext = true) =>
  `<a href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;

const HINTS = ['help', 'whoami', 'experience', 'work', 'metrics', 'contact', 'resume'];
const PAGES: Record<string, string> = {
  home: '/',
  work: '/work',
  systems: '/work',
  experience: '/experience',
  releases: '/experience',
  stack: '/stack',
  skills: '/stack',
  about: '/about',
  contact: '/contact',
};
const WELCOME = `<span class="ok">abdul@prod</span> <span class="dim">· type</span> help <span class="dim">or pick a command below · Esc to close</span>`;

export function openShell() {
  window.dispatchEvent(new CustomEvent('shell:open'));
}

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
    document.documentElement.classList.add('lenis-stopped');
    window.dispatchEvent(new CustomEvent('scroll:lock', { detail: true }));
    const id = window.setTimeout(() => input.current?.focus(), 30);
    return () => {
      document.documentElement.classList.remove('lenis-stopped');
      window.dispatchEvent(new CustomEvent('scroll:lock', { detail: false }));
      window.clearTimeout(id);
    };
  }, [open]);

  useEffect(() => {
    out.current?.scrollTo({ top: out.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const add: Line[] = [{ kind: 'in', text: raw }];
    const say = (html: string) => add.push({ kind: 'html', text: html });
    setHist((h) => [raw, ...h].slice(0, 30));
    setHi(-1);
    const [head, arg = ''] = cmd.split(/\s+/);

    switch (head) {
      case 'help':
        say(
          [
            ['whoami', 'who I am, in one paragraph'],
            ['experience', 'every role, newest first'],
            ['work', 'selected case studies'],
            ['stack', 'tools by category'],
            ['metrics', 'career scope and selected results'],
            ['contact', 'every way to reach me'],
            ['resume', 'download the PDF'],
            ['goto <page>', 'work, experience, stack, about, contact'],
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
      case 'work':
      case 'systems':
      case 'projects':
        say(caseStudies.map((c) => `<span class="ok">●</span> ${link(`/work/${c.slug}`, c.title, false)} <span class="dim">· ${esc(c.company)}</span>`).join('\n'));
        break;
      case 'stack':
      case 'skills':
        say(
          skillGroups
            .map((g) => `<span class="p">${esc(g.title.padEnd(26))}</span><span class="dim">${esc(g.items.slice(0, 6).join(', '))}${g.items.length > 6 ? ', …' : ''}</span>`)
            .join('\n'),
        );
        break;
      case 'metrics':
        say(
          [
            `<span class="ok">${career.years}+ years</span>       in production since Oct 2022`,
            `<span class="ok">${career.companies} companies</span>     ${esc(career.current ? 'now at ' + career.current.company : '')}`,
            `<span class="ok">${career.clouds} clouds</span>        ${esc(career.cloudNames)}, plus on-prem`,
            '',
            ...results.map((r) => `<span class="p">${esc(r.value.padEnd(14))}</span>${esc(r.label)} <span class="dim">· ${esc(r.where)}</span>`),
          ].join('\n'),
        );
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
      case 'goto':
      case 'cd':
      case 'open':
        if (arg in PAGES) {
          setLines((l) => [...l, ...add]);
          setValue('');
          hide();
          router.push(PAGES[arg]);
          return;
        }
        say(`<span class="dim">usage: goto work | experience | stack | about | contact</span>`);
        break;
      case 'sudo':
        say(`<span class="dim">nice try. least privilege applies here too.</span>`);
        break;
      case 'kubectl':
        say(`NAME             READY   STATUS    AGE\nabdul-rehman     1/1     <span class="ok">Running</span>   ${career.years}y`);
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
    <div className="cmd" onMouseDown={(e) => e.target === e.currentTarget && hide()} data-lenis-prevent>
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
