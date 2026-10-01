import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Abdul Rehman for senior DevOps, DevSecOps, cloud, Kubernetes, and platform engineering roles.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
