export const resume = {
  href: '/Abdul_Rehman_Resume.pdf',
  downloadName: 'Abdul_Rehman_Resume.pdf',
} as const;

export const profile = {
  name: 'Abdul Rehman',
  role: 'Senior DevOps & DevSecOps Engineer',
  experienceYears: '4+ years',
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
    'Senior DevOps & DevSecOps Engineer with 4+ years of progressive experience, from Linux systems administration to building, securing, and running production Kubernetes platforms on AWS, Microsoft Azure, and Google Cloud (GCP) for AI/ML (GPU) workloads, SaaS products, and Web3/blockchain infrastructure. Combines Terraform, GitOps, and shift-left security to ship fast without compromising production: cut deployment time from 15 to under 4 minutes, reduced compute cost by ~50%, and leads incident response and root-cause analysis for production systems.',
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

/** Results stated on the resume. Keep these truthful: no invented numbers. */
export const metrics = [
  { value: '15→4', unit: 'min', label: 'Deploy time, from 15 minutes to under 4' },
  { value: '~50', unit: '%', label: 'Compute cost cut with KEDA, Karpenter and Spot' },
  { value: '3', unit: 'clouds', label: 'Production Kubernetes on EKS, AKS and GKE' },
  { value: '30+', unit: 'services', label: 'Microservices on one streaming platform' },
] as const;
