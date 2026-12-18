import Link from 'next/link';
import { profile, resume } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__in mono">
        <span>© {new Date().getFullYear()} Abdul Rehman · Islamabad</span>
        <nav className="foot__links" aria-label="Elsewhere">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.medium} target="_blank" rel="noopener noreferrer">
            Medium
          </a>
          <a href={resume.href} download={resume.downloadName}>
            Resume
          </a>
          <Link href="/contact">Contact</Link>
        </nav>
        <span>
          Press <kbd>/</kbd> for the shell
        </span>
      </div>
    </footer>
  );
}
