export const resume = {
  href: '/Abdul_Rehman_Resume.pdf',
  downloadName: 'Abdul_Rehman_Resume.pdf',
} as const;

export const profile = {
  name: 'Abdul Rehman',
  role: 'Senior DevOps / DevSecOps / Cloud Engineer',
  experienceYears: '~5 years',
  location: 'Islamabad, Pakistan',
  email: 'abdulrehman.devops@gmail.com',
  phone: '+923039692131',
  phoneDisplay: '+92 303 9692131',
  website: 'https://www.abdulrehman.cz',
  linkedin: 'https://www.linkedin.com/in/abdul-rehman-a197a32b5/',
  github: 'https://github.com/Abdul-Rehman-DevOps',
  summary:
    'Senior DevOps / DevSecOps / Cloud Engineer with nearly 5 years across Linux administration, DevOps, cloud engineering, and cloud security. Hands-on with AWS, Microsoft Azure, and Google Cloud (GCP), Kubernetes (EKS, AKS), Terraform, GitOps (ArgoCD, FluxCD), and CI/CD (Jenkins, GitHub Actions, GitLab CI/CD). Embeds shift-left security into delivery pipelines with SAST, DAST, dependency and container image scanning, secrets management, and least-privilege IAM. Builds secure, scalable, highly available cloud-native platforms for distributed systems, AI/ML applications, and Web3/blockchain infrastructure.',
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
  cloudPlatforms: ['AWS', 'Microsoft Azure', 'Google Cloud (GCP)', 'DigitalOcean', 'Hetzner', 'Vultr'],
  kubernetesFocus: ['EKS', 'AKS', 'Helm', 'Karpenter', 'KEDA', 'Istio', 'Kiali', 'RBAC', 'Network Policies'],
  securityFocus: [
    'SAST / DAST',
    'SCA & image scanning',
    'Secrets detection',
    'IAM / RBAC',
    'IaC security (Checkov)',
    'Shift-left CI/CD gates',
  ],
} as const;
