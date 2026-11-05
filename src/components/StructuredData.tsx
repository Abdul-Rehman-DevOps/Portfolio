const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abdul Rehman',
  jobTitle: 'Senior DevOps / DevSecOps / Cloud Engineer',
  url: 'https://www.abdulrehman.cz',
  image: 'https://www.abdulrehman.cz/profile.png',
  email: 'mailto:abdulrehman.devops@gmail.com',
  telephone: '+923039692131',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Islamabad',
    addressCountry: 'PK',
  },
  sameAs: [
    'https://www.linkedin.com/in/abdulrehman-devops/',
    'https://github.com/Abdul-Rehman-DevOps',
    'https://medium.com/@abdulrehman.devops',
    'https://x.com/AbdulRehma2995',
    'https://stackoverflow.com/users/27440591',
    'https://bsky.app/profile/abdulrehman0.bsky.social',
    'https://facebook.com/profile.php?id=100053354838266',
    'https://instagram.com/abdul_rehman502',
    'https://pinterest.com/abdulrehmandevops',
    'https://reddit.com/user/user/Glittering_Sir2710',
  ],
  knowsAbout: [
    'DevSecOps',
    'DevOps',
    'Cloud Engineering',
    'Platform Engineering',
    'AWS',
    'Microsoft Azure',
    'Google Cloud',
    'DigitalOcean',
    'Kubernetes',
    'Amazon EKS',
    'Azure AKS',
    'Google GKE',
    'Terraform',
    'GitOps',
    'ArgoCD',
    'FluxCD',
    'CI/CD',
    'Jenkins',
    'GitHub Actions',
    'GitLab CI/CD',
    'Docker',
    'Helm',
    'Istio',
    'Karpenter',
    'KEDA',
    'Prometheus',
    'Grafana',
    'SAST',
    'DAST',
    'Trivy',
    'SonarQube',
    'Checkov',
    'IAM',
    'RBAC',
    'Infrastructure as Code',
    'AI Infrastructure',
    'Web3 Infrastructure',
    'Linux Administration',
    'RHEL',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Funavry Technologies',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Abdul Rehman Portfolio',
  url: 'https://www.abdulrehman.cz',
  description:
    'Senior DevOps / DevSecOps / Cloud Engineer portfolio focused on AWS, Azure, GCP, Kubernetes, GitOps, secure CI/CD, Terraform, observability, and production platform engineering.',
};

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: 'Abdul Rehman - Senior DevOps / DevSecOps / Cloud Engineer',
  url: 'https://www.abdulrehman.cz',
  mainEntity: personSchema,
};

export default function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
    </>
  );
}
