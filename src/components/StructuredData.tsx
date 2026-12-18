import { experienceRoles } from '@/data/experience';
import { profile } from '@/lib/site';

const current = experienceRoles.find((r) => r.end === null);

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: profile.website,
  image: `${profile.website}/profile.png`,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
  sameAs: [
    profile.linkedin,
    profile.github,
    profile.medium,
    'https://x.com/AbdulRehma2995',
    'https://stackoverflow.com/users/27440591',
    'https://bsky.app/profile/abdulrehman0.bsky.social',
  ],
  knowsAbout: [
    'DevSecOps',
    'DevOps',
    'Platform Engineering',
    'Kubernetes',
    'Amazon EKS',
    'Azure AKS',
    'Google GKE',
    'AWS',
    'Microsoft Azure',
    'Google Cloud',
    'Terraform',
    'GitOps',
    'ArgoCD',
    'FluxCD',
    'CI/CD',
    'GitHub Actions',
    'Jenkins',
    'Istio',
    'Karpenter',
    'KEDA',
    'Prometheus',
    'Grafana',
    'SAST',
    'DAST',
    'Infrastructure as Code',
    'Linux Administration',
  ],
  ...(current ? { worksFor: { '@type': 'Organization', name: current.company } } : {}),
};

const page = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: `${profile.name} | ${profile.role}`,
  url: profile.website,
  mainEntity: person,
};

export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page) }} />;
}
