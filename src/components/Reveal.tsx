'use client';

import { useInView } from '@/hooks/useInView';

type RevealVariant = 'up' | 'fade' | 'scale' | 'left' | 'right';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  /** Keep visible after first reveal (default: re-animate on scroll up/down). */
  once?: boolean;
}

const hiddenByVariant: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-7',
  fade: 'opacity-0',
  scale: 'opacity-0 scale-[0.97]',
  left: 'opacity-0 -translate-x-5',
  right: 'opacity-0 translate-x-5',
};

const visibleClass = 'opacity-100 translate-y-0 translate-x-0 scale-100';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  once = false,
}: RevealProps) {
  const { ref, isInView } = useInView({ triggerOnce: once });

  return (
    <div
      ref={ref}
      className={`will-change-transform transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        isInView ? visibleClass : hiddenByVariant[variant]
      } ${className}`}
      style={{ transitionDelay: isInView ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}
