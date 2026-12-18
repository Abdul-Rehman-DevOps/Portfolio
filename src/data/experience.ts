export type ExperienceRole = {
  title: string;
  company: string;
  /** first month, YYYY-MM */
  start: string;
  /** last month, YYYY-MM, or null while current */
  end: string | null;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tech: string[];
};

export const experienceRoles: ExperienceRole[] = [
  {
    title: 'Senior DevOps Engineer',
    company: 'Digital Tribe Systems',
    start: '2026-11',
    end: null,
    period: 'Nov 2026 – Present',
    location: 'Islamabad',
    summary: 'Platform, reliability and security engineering for production systems: cloud operations, production alerting and audit readiness.',
    points: [],
    tech: [],
  },
  {
    title: 'Senior DevOps / DevSecOps Engineer',
    company: 'Funavry Technologies',
    start: '2026-01',
    end: '2026-11',
    period: 'Jan 2026 – Nov 2026',
    location: 'Islamabad',
    summary: 'Architected and operated production multi-cloud Kubernetes platforms on AWS, Azure and GCP for cloud-native, AI and Web3 workloads.',
    points: [
      'Ran production Kubernetes clusters across EKS, AKS and GKE with standard VPC/VNet design, IAM boundaries and node pools, provisioned by Terraform with remote state and Checkov scanning.',
      'Delivered every environment through GitOps with ArgoCD and FluxCD, with automated sync and drift detection.',
      'Built request-driven autoscaling with KEDA on Istio and Prometheus metrics, and Karpenter on Spot and right-sized nodes.',
      'Enforced security gates in GitHub Actions and GitLab CI/CD with Semgrep, SonarQube, OWASP ZAP, Trivy and Gitleaks.',
      'Operated multi-node blockchain infrastructure with load-balanced RPC endpoints across cloud and hybrid nodes.',
      'Hardened clusters and edge with RBAC, network policies, Istio mTLS, secrets management and Cloudflare WAF; led incident response and root-cause analysis.',
    ],
    tech: ['AWS EKS', 'Azure AKS', 'Google GKE', 'Terraform', 'Checkov', 'ArgoCD', 'FluxCD', 'KEDA', 'Karpenter', 'Istio', 'Prometheus', 'GitHub Actions', 'GitLab CI/CD', 'Semgrep', 'SonarQube', 'Trivy', 'Gitleaks', 'Cloudflare'],
  },
  {
    title: 'DevOps Engineer',
    company: 'IKONIC',
    start: '2025-03',
    end: '2026-01',
    period: 'Mar 2025 – Jan 2026',
    location: 'Islamabad',
    summary: 'Ran production infrastructure across AWS, GCP and DigitalOcean for web and AI/GPU workloads.',
    points: [
      'Operated AWS EKS and Google GKE clusters plus DigitalOcean container workloads: compute, networking, load balancing and ingress.',
      'Deployed Python/React AI applications, including GPU-enabled inference workloads, sized for performance and cost.',
      'Built GitHub Actions CI/CD with dev, staging and production promotion, Docker multi-stage builds published to ECR, Artifact Registry and Docker Hub, with vulnerability scanning.',
    ],
    tech: ['AWS EKS', 'Google GKE', 'DigitalOcean', 'Docker', 'GitHub Actions', 'ECR', 'Artifact Registry', 'Docker Hub', 'Python'],
  },
  {
    title: 'DevOps / DevSecOps Engineer',
    company: 'Forbmax',
    start: '2023-08',
    end: '2025-03',
    period: 'Aug 2023 – Mar 2025',
    location: 'Islamabad',
    summary: 'Ran Kubernetes across cloud and an on-premises data center for a microservice media-streaming platform.',
    points: [
      'Built and operated Kubernetes clusters across cloud and an on-prem data center: lifecycle, scheduling, networking, storage and access control.',
      'Implemented GitOps with ArgoCD for version-controlled releases and safe rollbacks.',
      'Engineered Jenkins pipelines gated by SonarQube, OWASP Dependency-Check and Trivy before every deployment.',
      'Deployed with Docker and Helm behind NGINX and Traefik ingress with automated SSL/TLS.',
      'Set up Prometheus and Grafana monitoring and alerting, and tuned resource requests and limits.',
      'Automated server configuration and deployments with Ansible and Bash.',
    ],
    tech: ['Kubernetes', 'ArgoCD', 'Jenkins', 'SonarQube', 'OWASP Dependency-Check', 'Trivy', 'Docker', 'Helm', 'NGINX', 'Traefik', 'Prometheus', 'Grafana', 'Ansible', 'Bash / Shell'],
  },
  {
    title: 'Linux System Administrator',
    company: 'Onyx Tech',
    start: '2022-10',
    end: '2023-08',
    period: 'Oct 2022 – Aug 2023',
    location: 'Lahore',
    summary: 'Administered enterprise Linux (RHEL 7/8) servers, storage and core network services.',
    points: [
      'Configured, patched and managed RHEL 7/8 servers with YUM/RPM.',
      'Managed storage with LVM and RAID; supported Apache, DNS, NFS and FTP, routing and iptables policies.',
      'Hardened systems with SELinux and set up monitoring, backup and recovery with rsync.',
    ],
    tech: ['RHEL 7/8', 'YUM/RPM', 'LVM', 'RAID', 'DNS', 'NFS', 'SELinux', 'iptables', 'rsync'],
  },
];

/** Whole years since the first role started (4 in Dec 2026). */
export const yearsInProduction = (() => {
  const [y, m] = experienceRoles[experienceRoles.length - 1].start.split('-').map(Number);
  const now = new Date();
  return Math.floor(((now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m)) / 12);
})();
