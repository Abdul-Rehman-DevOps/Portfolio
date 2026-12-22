export const resume = {
  href: '/Abdul_Rehman_Resume.pdf',
  downloadName: 'Abdul_Rehman_Resume.pdf',
} as const;

export const profile = {
  name: 'Abdul Rehman',
  role: 'Senior DevOps & DevSecOps Engineer',
  experienceYears: '5.5+ years',
  location: 'Islamabad, Pakistan',
  email: 'abdulrehman.devops@gmail.com',
  phone: '+923039692131',
  phoneDisplay: '+92 303 9692131',
  website: 'https://www.abdulrehman.cz',
  whatsapp: 'https://wa.me/923039692131',
  medium: 'https://medium.com/@abdulrehman.devops',
  linkedin: 'https://www.linkedin.com/in/abdulrehman-devops/',
  github: 'https://github.com/Abdul-Rehman-DevOps',
  summary:
    'Senior DevOps & DevSecOps Engineer with 5.5+ years of progressive experience, from Linux systems administration to building, securing, and running production Kubernetes platforms on AWS, Microsoft Azure, and Google Cloud (GCP) for AI/ML (GPU) workloads, SaaS products, and Web3/blockchain infrastructure. Combines Terraform, GitOps, and shift-left security to ship fast without compromising production: cut deployment time from 15 to under 4 minutes, reduced compute cost by ~50%, and leads incident response and root-cause analysis for production systems.',
  coreTech: [
    'Kubernetes',
    'Terraform',
    'AWS',
    'Azure',
    'GCP',
    'ArgoCD',
    'FluxCD',
    'Jenkins',
    'GitHub Actions',
    'Docker',
    'Istio',
    'Prometheus',
    'Grafana',
  ],
  cloudPlatforms: ['AWS', 'Microsoft Azure', 'Google Cloud (GCP)', 'DigitalOcean', 'Hetzner'],
  kubernetesFocus: ['EKS', 'AKS', 'GKE', 'Helm', 'Karpenter', 'KEDA', 'Istio', 'Kiali', 'RBAC', 'Network Policies'],
  securityFocus: [
    'SAST / DAST',
    'SCA & image scanning',
    'Secrets detection',
    'IAM / RBAC',
    'IaC security (Checkov)',
    'Shift-left CI/CD gates',
  ],
} as const;

/**
 * Results from the resume, always shown WITH the company they happened at.
 * Never present one job's number as a career-wide claim.
 */
export const results = [
  { value: '~50%', label: 'lower compute cost', detail: 'KEDA and Karpenter autoscaling on Spot and right-sized nodes', where: 'Funavry Technologies' },
  { value: '15 → <4 min', label: 'deployment time', detail: 'faster, safer releases through CI/CD and GitOps delivery', where: 'Career highlight' },
  { value: 'Root cause', label: 'not workarounds', detail: 'PostgreSQL connection exhaustion, failed scale-outs, Cloudflare challenge misconfiguration: each fixed permanently with a runbook', where: 'Funavry Technologies' },
] as const;
