'use client';

import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import TerminalShell from './TerminalShell';
import { resume } from '@/lib/site';
import { useShell } from './ShellProvider';

const orbitSkills = [
  'AWS',
  'Azure',
  'GCP',
  'DigitalOcean',
  'Hetzner',
  'Vultr',
  'EKS',
  'AKS',
  'ECS',
  'EC2',
  'RDS',
  'S3',
  'IAM',
  'VPC',
  'ECR',
  'CloudWatch',
  'CloudTrail',
  'Kubernetes',
  'Docker',
  'Helm',
  'Nginx',
  'Traefik',
  'Terraform',
  'CloudFormation',
  'Ansible',
  'Jenkins',
  'GitHub Actions',
  'GitLab CI/CD',
  'Azure DevOps',
  'ArgoCD',
  'FluxCD',
  'Prometheus',
  'Grafana',
  'ELK Stack',
  'SonarQube',
  'Trivy',
  'Semgrep',
  'Checkov',
  'OWASP ZAP',
  'SAST',
  'DAST',
  'SSL/TLS',
  'SELinux',
  'Python',
  'Bash',
  'Go',
  'Groovy',
  'HCL',
  'YAML',
  'Karpenter',
  'KEDA',
  'Istio',
  'Kiali',
  'Defguard',
  'Blockchain RPC',
  'GPU workloads',
];

const visibleCount = 5;
const FADE_MS = 420;
const HOLD_MS = 2800;
const HEADLINE = "Hi, I'm Abdul Rehman";

function TypewriterHeadline() {
  const [text, setText] = useState('');
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setText(HEADLINE);
      setDone(true);
      return;
    }

    const begin = () => setStarted(true);

    if (document.documentElement.classList.contains('portfolio-ready')) {
      begin();
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.documentElement.classList.contains('portfolio-ready')) {
        begin();
        observer.disconnect();
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const fallback = window.setTimeout(begin, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!started) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setText(HEADLINE.slice(0, index));
      if (index >= HEADLINE.length) {
        window.clearInterval(timer);
        setDone(true);
      }
    }, 58);

    return () => window.clearInterval(timer);
  }, [started]);

  return (
    <h1
      className="font-display text-[clamp(2.7rem,7vw,5.8rem)] font-black leading-[0.98] tracking-tight text-white"
      aria-label={HEADLINE}
    >
      {text}
      <span className={`hero-type-cursor${done ? ' is-done' : ''}`} aria-hidden>
        |
      </span>
    </h1>
  );
}

const secondaryCtaClass =
  'inline-flex h-11 items-center justify-center rounded-full border border-red-500/40 bg-black/30 px-6 text-sm font-bold leading-none text-zinc-200 transition-colors hover:bg-red-600 hover:text-white';

export default function Hero() {
  const [startIndex, setStartIndex] = useState(0);
  const [labelsVisible, setLabelsVisible] = useState(true);
  const { isOpen, openShell } = useShell();

  useEffect(() => {
    let fadeTimeout: number | undefined;

    const interval = window.setInterval(() => {
      setLabelsVisible(false);
      fadeTimeout = window.setTimeout(() => {
        setStartIndex((current) => (current + visibleCount) % orbitSkills.length);
        setLabelsVisible(true);
      }, FADE_MS);
    }, HOLD_MS);

    return () => {
      window.clearInterval(interval);
      if (fadeTimeout !== undefined) window.clearTimeout(fadeTimeout);
    };
  }, []);

  const visibleSkills = useMemo(
    () =>
      Array.from({ length: visibleCount }, (_, index) => orbitSkills[(startIndex + index) % orbitSkills.length]),
    [startIndex]
  );

  return (
    <section
      id="home"
      className="relative mx-auto w-full max-w-7xl px-4 pt-28 sm:px-5 md:px-6"
      aria-label="Introduction"
    >
      <div className="grid min-h-[calc(100vh-7rem)] items-center gap-10 pb-16 md:grid-cols-[1fr_0.9fr] md:gap-12">
        <div className="relative z-10 max-w-2xl">
          <Reveal delay={0} once>
            <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-red-500">
              DevOps / DevSecOps / Cloud Engineer
            </p>
          </Reveal>

          <div className="min-h-[1.1em]">
            <TypewriterHeadline />
          </div>

          <Reveal delay={130} once>
            <h2 className="mt-3 font-display text-[clamp(1.55rem,3.4vw,2.55rem)] font-black leading-tight text-red-600 drop-shadow-[0_0_24px_rgba(220,38,38,0.35)]">
              Senior DevOps Engineer / DevSecOps / Cloud Engineer
            </h2>
          </Reveal>

          <Reveal delay={190} once>
            <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
              I engineer production-grade cloud platforms where releases are clean, security is built
              in, and operations feel controlled. From multi-cloud infrastructure and Kubernetes to
              CI/CD, GitOps, observability, AI workloads, and Web3 systems, I build platforms that
              look sharp and stay reliable.
            </p>
          </Reveal>

          <Reveal delay={250} once>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-red-600 px-6 text-sm font-bold leading-none text-white shadow-[0_0_34px_rgba(220,38,38,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-red-500"
              >
                Contact
              </Link>
              <a href={resume.href} download={resume.downloadName} className={secondaryCtaClass}>
                Download Resume
              </a>
              <button type="button" onClick={openShell} className={secondaryCtaClass} aria-expanded={isOpen}>
                Shell
              </button>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-500">
              Prefer a keyboard? Open the shell and explore the portfolio from the command line.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140} once className="relative z-10">
          <div className="hero-orbit mx-auto">
            <div className="hero-orbit-ring" aria-hidden />
            <div className="hero-orbit-ring hero-orbit-ring-inner" aria-hidden />

            <div className="hero-orbit-spin" aria-label="Rotating technical skills">
              {visibleSkills.map((skill, index) => {
                const angle = (index * 360) / visibleCount - 90;
                return (
                  <div
                    key={index}
                    className="hero-orbit-slot"
                    style={{ '--orbit-angle': `${angle}deg` } as CSSProperties & Record<string, string>}
                  >
                    <span className="hero-orbit-badge">
                      <span
                        className={`hero-orbit-label${labelsVisible ? ' is-visible' : ' is-hidden'}`}
                      >
                        {skill}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="hero-profile-frame">
              <Image
                src="/profile.png"
                alt="Abdul Rehman"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 220px, 280px"
              />
            </div>
          </div>
        </Reveal>
      </div>

      {/* Inline expandable shell: occupies document flow between Hero and About */}
      <div id="portfolio-shell" className="scroll-mt-28">
        <TerminalShell />
      </div>
    </section>
  );
}
