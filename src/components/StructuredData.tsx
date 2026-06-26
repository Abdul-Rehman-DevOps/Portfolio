const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abdul Rehman',
  jobTitle: 'Senior DevSecOps, Cloud and Platform Engineer',
  url: 'https://abdulrehman-devops.duckdns.org',
  image: 'https://abdulrehman-devops.duckdns.org/profile.png',
  email: 'mailto:abdulrehman.devops@gmail.com',
  telephone: '+923039692131',
  sameAs: [
    'https://www.linkedin.com/in/abdul-rehman-a197a32b5/',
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
    'Azure',
    'Google Cloud',
    'DigitalOcean',
    'Hetzner',
    'Vultr',
    'cPanel',
    'EKS',
    'AKS',
    'ECS',
    'EC2',
    'RDS',
    'S3',
    'VPC',
    'IAM',
    'ECR',
    'CloudWatch',
    'CloudTrail',
    'Kubernetes',
    'GitOps',
    'CI/CD',
    'Infrastructure as Code',
    'AI Infrastructure',
    'Web3 Infrastructure',
    'Observability',
    'Production Reliability',
    'Docker Swarm',
    'Terraform',
    'CloudFormation',
    'Ansible',
    'Prometheus',
    'Grafana',
    'Zabbix',
    'ELK Stack',
    'Trivy',
    'SonarQube',
    'OWASP',
    'Vault',
    'KMS',
    'Falco',
    'OPA',
    'SELinux',
    'Linux Administration',
    'RHEL',
    'LVM',
    'RAID',
    'Apache',
    'DNS',
    'NFS',
    'iptables',
  ],
  worksFor: [
    { '@type': 'Organization', name: 'ChainGPT' },
    { '@type': 'Organization', name: 'Funavry Technologies' },
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Abdul Rehman Portfolio',
  url: 'https://abdulrehman-devops.duckdns.org',
  description:
    'Senior DevSecOps, cloud, and platform engineering portfolio focused on AWS, Azure, Google Cloud, DigitalOcean, Hetzner, Vultr, Kubernetes, GitOps, secure CI/CD, AI infrastructure, Web3 systems, and production reliability.',
};

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: 'Abdul Rehman - Senior DevSecOps Engineer',
  url: 'https://abdulrehman-devops.duckdns.org',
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
