'use client';

import {
  FormEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { profile, resume } from '@/lib/site';
import { notifyShellReady, useShell } from './ShellProvider';

type Line = {
  id: number;
  kind: 'input' | 'output' | 'error' | 'system';
  text: string;
};

const PROMPT = 'abdul-rehman@portfolio:~$';
const MAX_HISTORY = 50;
const BOOT_HINT = 'Run "help" to see available commands.';

const HELP_TEXT = [
  'Available commands:',
  '',
  '  about       profile',
  '  clear       clear terminal',
  '  contact     contact details',
  '  date        current time',
  '  experience  work history',
  '  hack        security response',
  '  help        command list',
  '  neofetch    system profile',
  '  nmap        host simulation',
  '  projects    selected work',
  '  quit        close shell',
  '  resume      open resume',
  '  skills      technical stack',
  '  sudo        privilege simulation',
  '  whoami      identity',
].join('\n');

const TUX = [
  '       .--.      ',
  '      |o_o |     ',
  '      |:_/ |     ',
  '     //   \\ \\    ',
  '    (|     | )   ',
  "   /'\\_   _/`\\   ",
  '   \\___)=(___/   ',
];

function buildNeofetchOutput() {
  const info = [
    'Abdul Rehman',
    '─────────────────────',
    'Role      DevOps / DevSecOps',
    'Focus     Cloud | K8s | Security',
    'Stack     Terraform | GitOps | CI/CD',
    'Cloud     AWS | Azure | GCP',
    'Runtime   Linux | Docker | Kubernetes',
    'Exp       4+ years',
    'Status    Open to opportunities',
  ];

  const logoWidth = Math.max(...TUX.map((line) => line.length));
  const rows = Math.max(TUX.length, info.length);

  return Array.from({ length: rows }, (_, index) => {
    const left = (TUX[index] || '').padEnd(logoWidth + 2, ' ');
    const right = info[index] || '';
    return `${left}${right}`.trimEnd();
  }).join('\n');
}

function nextIdFactory() {
  let id = 0;
  return () => {
    id += 1;
    return id;
  };
}

const nextId = nextIdFactory();

function buildBootLines(): Line[] {
  return [{ id: nextId(), kind: 'system', text: BOOT_HINT }];
}

function formatDate() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    weekday: 'short',
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  })
    .format(new Date())
    .replace(/,/g, '');
}

function openResume() {
  if (typeof window === 'undefined') return;
  const link = document.createElement('a');
  link.href = resume.href;
  link.download = resume.downloadName;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

type CommandResult = { kind: 'output' | 'error' | 'system'; text: string };

function runCommand(raw: string): CommandResult[] {
  const input = raw.trim();
  if (!input) return [];

  const lower = input.toLowerCase();
  const [cmd] = input.split(/\s+/);
  const command = cmd.toLowerCase();

  if (command === 'sudo' || lower.startsWith('sudo ')) {
    if (command === 'sudo' && input.split(/\s+/).length === 1) {
      return [
        {
          kind: 'output',
          text: ['[sudo] authentication required', '', 'Read-only portfolio shell.'].join('\n'),
        },
      ];
    }
    return [{ kind: 'output', text: 'Permission denied: portfolio shell is read-only.' }];
  }

  switch (command) {
    case 'help':
      return [{ kind: 'output', text: HELP_TEXT }];

    case 'about':
      return [
        {
          kind: 'output',
          text: [
            'Abdul Rehman',
            'Senior DevOps / DevSecOps / Cloud Engineer',
            '4+ years in production infrastructure',
            'Focus: Cloud | Kubernetes | IaC | CI/CD | Security',
            'Domains: AI workloads | Web3 infrastructure',
          ].join('\n'),
        },
      ];

    case 'clear':
      return [{ kind: 'system', text: '__CLEAR__' }];

    case 'contact':
      return [
        {
          kind: 'output',
          text: [
            'Contact',
            '───────',
            `Email      ${profile.email}`,
            `LinkedIn   ${profile.linkedin}`,
            `GitHub     ${profile.github}`,
            `Website    ${profile.website}`,
          ].join('\n'),
        },
      ];

    case 'date':
      return [{ kind: 'output', text: formatDate() }];

    case 'experience':
      return [
        {
          kind: 'output',
          text: [
            'Experience',
            '──────────',
            '4+ years production engineering',
            '',
            'Cloud        Multi-cloud infrastructure',
            'Platform     Kubernetes / EKS / AKS / GKE',
            'Automation   Terraform / Ansible',
            'Delivery     CI/CD / GitOps',
            'Security     IAM / DevSecOps controls',
            'Operations   Observability / reliability',
          ].join('\n'),
        },
      ];

    case 'hack':
      return [
        {
          kind: 'output',
          text: ['ACCESS DENIED', '', 'Nice try.', '', 'Portfolio security intact.'].join('\n'),
        },
      ];

    case 'neofetch':
      return [{ kind: 'output', text: buildNeofetchOutput() }];

    case 'nmap':
      return [
        {
          kind: 'output',
          text: [
            'Starting portfolio scan...',
            '',
            '443/tcp   OPEN   HTTPS',
            '80/tcp    OPEN   HTTP',
            '22/tcp    OPEN   SSH',
            '',
            'Services:',
            'Cloud | Kubernetes | CI/CD | DevSecOps',
            '',
            'Scan complete.',
          ].join('\n'),
        },
      ];

    case 'projects':
      return [
        {
          kind: 'output',
          text: [
            'Selected Projects',
            '─────────────────',
            'Kubernetes Platform     Multi-cloud EKS / AKS / GKE / GitOps',
            'DevSecOps Pipelines     SAST / DAST / image scanning',
            'AI / GPU Platform       Containerized AI workloads',
            'Web3 Infrastructure     Nodes / RPC / HA hosting',
            'On-prem Kubernetes      Ingress / Helm / observability',
          ].join('\n'),
        },
      ];

    case 'quit':
    case 'exit':
      return [{ kind: 'system', text: '__QUIT__' }];

    case 'resume':
      openResume();
      return [{ kind: 'output', text: 'Opening resume...' }];

    case 'skills':
      return [
        {
          kind: 'output',
          text: [
            'Cloud      AWS | Azure | GCP | Hetzner | DigitalOcean',
            'Platform   Kubernetes | Docker | EKS | AKS | GKE',
            'IaC        Terraform | Ansible',
            'GitOps     ArgoCD | FluxCD',
            'CI/CD      Jenkins | GitHub Actions | GitLab CI/CD',
            'Network    NGINX | Ingress | Istio | DNS | TLS',
            'Observe    Prometheus | Grafana | CloudWatch',
            'Security   IAM | Secrets | Security Gates',
            'Code       Bash | Python',
          ].join('\n'),
        },
      ];

    case 'whoami':
      return [
        {
          kind: 'output',
          text: [
            'Abdul Rehman',
            'DevOps | DevSecOps | Cloud Engineer',
            'Focus: Kubernetes | Cloud | Security | Automation',
          ].join('\n'),
        },
      ];

    default:
      return [
        {
          kind: 'error',
          text: [`command not found: ${command}`, '', 'Type `help` for available commands.'].join(
            '\n'
          ),
        },
      ];
  }
}

export default function TerminalShell() {
  const { isOpen, closeShell } = useShell();
  const [rendered, setRendered] = useState(false);
  const [value, setValue] = useState('');
  const [lines, setLines] = useState<Line[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToLatest = useCallback(() => {
    const container = scrollRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, []);

  // Mount panel content as soon as open; height follows `isOpen` on the same render.
  useLayoutEffect(() => {
    if (isOpen) setRendered(true);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setLines(buildBootLines());
      setValue('');
      setHistoryIndex(-1);
      const focusTimer = window.setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
        scrollToLatest();
      }, 120);
      return () => window.clearTimeout(focusTimer);
    }

    const timer = window.setTimeout(() => {
      setRendered(false);
      setLines([]);
      setValue('');
    }, 200);
    return () => window.clearTimeout(timer);
  }, [isOpen, scrollToLatest]);

  // After the Shell has real height in the document, signal ONE scroll (no retries).
  useLayoutEffect(() => {
    if (!isOpen || !rendered) return;
    notifyShellReady();
  }, [isOpen, rendered]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    scrollToLatest();
  }, [lines, isOpen, scrollToLatest]);

  const submit = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      setLines((prev) => [...prev, { id: nextId(), kind: 'input', text: raw }]);

      if (trimmed) {
        setHistory((prev) => {
          const next = [...prev.filter((item) => item !== trimmed), trimmed];
          return next.slice(-MAX_HISTORY);
        });
      }
      setHistoryIndex(-1);
      setValue('');

      const results = runCommand(trimmed);
      for (const result of results) {
        if (result.text === '__CLEAR__') {
          setLines([]);
          return;
        }
        if (result.text === '__QUIT__') {
          closeShell();
          return;
        }
        setLines((prev) => [
          ...prev,
          {
            id: nextId(),
            kind: result.kind === 'error' ? 'error' : result.kind === 'system' ? 'system' : 'output',
            text: result.text,
          },
        ]);
      }
    },
    [closeShell]
  );

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    submit(value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] || '');
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex < 0) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setValue('');
        return;
      }
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] || '');
    }
  }

  return (
    <div
      className={`grid w-full transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
      aria-hidden={!isOpen}
      role="region"
      aria-label="Portfolio shell"
    >
      <div className="min-h-0 overflow-hidden">
        <div className="mx-auto w-full max-w-4xl pb-10 pt-2">
          {rendered && (
            <div
              data-shell-panel
              className="overflow-hidden rounded-xl border border-red-500/25 bg-[#0a0707] shadow-[0_0_36px_rgba(127,29,29,0.16)]"
              onClick={() => inputRef.current?.focus({ preventScroll: true })}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/55 px-3 py-2.5 sm:px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-red-600/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <p className="truncate font-mono text-[11px] text-zinc-400 sm:text-xs">
                    abdul-rehman@portfolio: ~
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    closeShell();
                  }}
                  className="inline-flex h-8 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-black/30 px-3.5 text-[11px] font-semibold leading-none text-zinc-200 transition-colors hover:bg-red-600 hover:text-white"
                >
                  Close Shell
                </button>
              </div>

              <div
                ref={scrollRef}
                className="h-[min(42vh,340px)] overflow-x-auto overflow-y-auto px-3 py-3 font-mono text-[12px] leading-5 text-zinc-300 sm:h-[360px] sm:px-4 sm:py-4 sm:text-[13px] sm:leading-6"
                aria-live="polite"
              >
                {lines.map((line) => {
                  if (line.kind === 'input') {
                    return (
                      <pre key={line.id} className="mb-2 font-mono whitespace-pre-wrap">
                        <span className="text-red-500">{PROMPT}</span>
                        <span className="text-red-400"> {line.text}</span>
                      </pre>
                    );
                  }

                  if (line.kind === 'system') {
                    return (
                      <pre key={line.id} className="mb-2 font-mono whitespace-pre-wrap">
                        <span className="text-red-500">{PROMPT}</span>
                        <span className="text-zinc-400"> {line.text}</span>
                      </pre>
                    );
                  }

                  return (
                    <pre
                      key={line.id}
                      className={`mb-2 font-mono whitespace-pre-wrap ${
                        line.kind === 'error' ? 'text-red-400' : 'text-zinc-300'
                      }`}
                    >
                      {line.text}
                    </pre>
                  );
                })}

                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <label htmlFor="portfolio-terminal-input" className="sr-only">
                    Terminal command
                  </label>
                  <span className="shrink-0 font-mono text-[12px] text-red-500 sm:text-[13px]">
                    {PROMPT}
                  </span>
                  <input
                    id="portfolio-terminal-input"
                    ref={inputRef}
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    spellCheck={false}
                    className="min-w-0 flex-1 bg-transparent font-mono text-[12px] text-red-400 caret-red-500 outline-none placeholder:text-zinc-600 sm:text-[13px]"
                    placeholder='Type "help"…'
                    aria-label="Terminal command input"
                  />
                </form>
                <div ref={endRef} aria-hidden className="h-px w-full" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
