export type ExperienceRole = {
  /** release tag shown on the timeline */
  version: string;
  /** first month, YYYY-MM; drives the career strip */
  start: string;
  /** last month, YYYY-MM, or null while current */
  end: string | null;
  company: string;
  title: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
};

export const experienceRoles: ExperienceRole[] = [
  {
    version: 'v5.0',
    start: '2026-11',
    end: null,
    company: 'Digital Tribe Systems',
    title: 'Senior DevOps Engineer',
    period: 'Nov 2026 - Present',
    location: 'Islamabad, Pakistan',
    description:
      'Platform, reliability and security engineering for production systems: cloud operations, production alerting and audit readiness.',
    highlights: [],
  },
  {
    version: 'v4.0',
    start: '2026-01',
    end: '2026-11',
    company: 'Funavry Technologies',
    title: 'Senior DevOps / DevSecOps Engineer',
    period: 'Jan 2026 - Nov 2026',
    location: 'Islamabad, Pakistan',
    description:
      'Architect and operate production multi-cloud Kubernetes platforms on AWS, Azure, and GCP for cloud-native, AI, and Web3 workloads.',
    highlights: [
      'Architect and run 3–5 production Kubernetes clusters across Amazon EKS, Azure AKS, and Google GKE, standardizing VPC/VNet design, IAM boundaries, node pools, and workload isolation, with Terraform modules (remote state, Checkov-scanned) provisioning every environment.',
      'Deliver every environment across all three clouds through GitOps with ArgoCD and FluxCD, with automated sync and drift detection keeping clusters identical to Git.',
      'Engineer request-driven autoscaling with KEDA on Istio/Prometheus metrics and Karpenter node provisioning on Spot and right-sized instances, cutting compute cost by ~50%; root-caused failed scale-outs to a conflicting HPA and an Istio sidecar metric bypass, restoring reliable scaling for production frontends.',
      'Operate multi-node blockchain infrastructure with load-balanced RPC endpoints across cloud and hybrid nodes for high availability.',
      'Enforce DevSecOps security gates in GitHub Actions and GitLab CI/CD: SAST (Semgrep, SonarQube), DAST (OWASP ZAP), SCA and image scanning (Trivy), and secrets detection (Gitleaks), failing builds on critical findings before deployment.',
      'Harden clusters and edge with Kubernetes RBAC, network policies, Istio mTLS, centralized secrets management, and Cloudflare WAF, rate limiting, and Turnstile; lead incident response and root-cause analysis, including PostgreSQL connection exhaustion and a Cloudflare JS Challenge misconfiguration, delivering permanent fixes and runbooks.',
    ],
  },
  {
    version: 'v3.0',
    start: '2025-03',
    end: '2026-01',
    company: 'IKONIC',
    title: 'DevOps Engineer',
    period: 'Mar 2025 - Jan 2026',
    location: 'Islamabad, Pakistan',
    description:
      'Ran production infrastructure across AWS, GCP, and DigitalOcean for web and AI/GPU workloads.',
    highlights: [
      'Provisioned and operated production infrastructure across AWS, Google Cloud (GCP), and DigitalOcean, running AWS EKS and Google GKE clusters plus DigitalOcean container workloads: compute, networking, load balancing, ingress, and service exposure.',
      'Deployed Python/React AI applications, including GPU-enabled inference workloads, in containerized environments sized for performance and cost.',
      'Built GitHub Actions CI/CD with dev, staging, and production promotion, packaging services as Docker multi-stage builds published to AWS ECR, Google Artifact Registry, and Docker Hub, with vulnerability scanning built into the pipeline.',
    ],
  },
  {
    version: 'v2.0',
    start: '2023-08',
    end: '2025-03',
    company: 'Forbmax',
    title: 'DevOps / DevSecOps Engineer',
    period: 'Aug 2023 - Mar 2025',
    location: 'Islamabad, Pakistan',
    description:
      'Ran Kubernetes across cloud and an on-premises data center for a 30+ microservice media-streaming platform.',
    highlights: [
      'Built and operated 3–4 Kubernetes clusters across cloud and an on-premises data center, running a 30+ microservice media-streaming platform: cluster lifecycle, scheduling, networking, persistent storage, and access control.',
      'Implemented GitOps with ArgoCD for declarative, version-controlled releases and safe rollbacks across all 30+ services.',
      'Engineered end-to-end Jenkins pipelines (Pipeline as Code) gated by SonarQube, OWASP Dependency-Check, and Trivy before every deployment.',
      'Packaged and deployed workloads with Docker and Helm behind NGINX and Traefik ingress with automated SSL/TLS certificate management.',
      'Established Prometheus and Grafana monitoring and alerting, and tuned resource requests and limits for stable workloads.',
      'Automated server configuration and repeatable deployments with Ansible and Bash scripting.',
    ],
  },
  {
    version: 'v1.0',
    start: '2022-10',
    end: '2023-08',
    company: 'Onyx Tech',
    title: 'Linux System Administrator',
    period: 'Oct 2022 - Aug 2023',
    location: 'Lahore, Pakistan',
    description:
      'Administered enterprise Linux (RHEL 7/8) servers, storage, and core network services.',
    highlights: [
      'Administered enterprise RHEL 7/8 servers: configuration, security patching, and package management with YUM/RPM.',
      'Managed storage with LVM and RAID, and supported Apache, DNS, NFS, and FTP services, routing, and iptables firewall policies.',
      'Hardened systems with SELinux, and set up monitoring, backup, and recovery procedures using rsync and standard Linux performance tooling.',
    ],
  },
];
