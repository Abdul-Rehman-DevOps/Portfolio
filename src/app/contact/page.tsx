'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';

const EMAIL = 'abdulrehman.devops@gmail.com';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject || 'Portfolio contact')}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;
    window.location.href = mailto;
  }

  return (
    <>
      <Nav />
      <main className="min-h-screen pb-32 pt-24" role="main">
        <div className="section-container">
          <div className="mx-auto max-w-2xl animate-fade-in-up">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-red-500">Contact</p>
            <h1 className="mb-3 font-display text-4xl font-black tracking-tight text-heading">
              Let&apos;s build reliable infrastructure.
            </h1>
            <p className="mb-10 max-w-prose text-subtle leading-relaxed">
              Open to DevSecOps, cloud, platform engineering, AI infrastructure, and Web3 infrastructure roles.
            </p>

            <div className="mb-12 card-surface p-6 sm:p-8">
              <h2 className="mb-6 text-lg font-semibold text-heading">Send a message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-subtle">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-subtle">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-subtle">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="DevOps opportunity"
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-subtle">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what you are building..."
                    className="form-input min-h-[120px] resize-y"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-red-600 px-4 py-3 font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.35)] transition-colors duration-200 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40"
                >
                  Open in email
                </button>
              </form>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <a
                href={`mailto:${EMAIL}`}
                className="text-red-500 transition-colors hover:text-red-400"
              >
                {EMAIL}
              </a>
              <a
                href="tel:+923039692131"
                className="text-red-500 transition-colors hover:text-red-400"
              >
                0303-9692131
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-rehman-a197a32b5/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 transition-colors hover:text-red-400"
              >
                LinkedIn
              </a>
              <Link href="/" className="text-subtle transition-colors hover:text-white">
                Back home
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
