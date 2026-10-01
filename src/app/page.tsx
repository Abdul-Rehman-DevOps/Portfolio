import Link from 'next/link';
import Nav from '@/components/Nav';
import { resume } from '@/lib/site';
import Hero from '@/components/Hero';
import About from '@/components/About';
import OperatingModel from '@/components/OperatingModel';
import Skills from '@/components/Skills';
import Rating from '@/components/Rating';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import FinalCTA from '@/components/FinalCTA';

export default function Home() {
  return (
    <>
      <Nav />
      <main role="main" className="min-h-screen">
        <Hero />
        <About />
        <OperatingModel />
        <Skills />
        <Rating />
        <Experience />
        <Projects />
        <FinalCTA />
        <footer className="section-rule py-10 sm:py-12 text-center text-sm" role="contentinfo">
          <p className="font-mono text-[13px] text-subtle">
            Abdul Rehman — DevOps / DevSecOps / Cloud Engineering
          </p>
          <p className="mt-1 text-xs text-zinc-600">Funavry Technologies · Islamabad</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm font-mono">
            <a
              href={resume.href}
              download={resume.downloadName}
              className="text-subtle hover:text-brand dark:hover:text-accent transition-colors duration-200"
            >
              Download resume
            </a>
            <span className="text-zinc-700" aria-hidden>
              /
            </span>
            <Link
              href="/contact"
              className="text-subtle hover:text-brand dark:hover:text-accent transition-colors duration-200"
            >
              Contact
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
}
