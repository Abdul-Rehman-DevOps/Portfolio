export type ExperienceRole = {
  company: string;
  title: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
};

export const experienceRoles: ExperienceRole[] = [
  {
    company: 'ChainGPT',
    title: 'DevSecOps Engineer',
    period: '2026 - Present',
    location: 'Remote',
    description:
      'AI and Web3 infrastructure for security-sensitive product environments, APIs, automation, inference paths, and platform delivery.',
    highlights: [
      'Build secure CI/CD workflows with automated tests, container builds, dependency checks, image scanning, and rollback-ready release paths.',
      'Harden Kubernetes and container environments with RBAC, network policies, secrets management, public/private traffic boundaries, and least-privilege access.',
      'Improve observability for AI routes, APIs, and long-running jobs using metrics, logs, alerts, and clear ownership signals.',
      'Support CPU and GPU-backed workloads with scaling controls, cost-aware capacity planning, and production-focused operational discipline.',
      'Strengthen platform security with IAM, secret rotation practices, edge controls, rate limiting, and practical DevSecOps standards.',
    ],
  },
  {
    company: 'Funavry Technologies',
    title: 'Senior DevOps Engineer',
    period: 'Jan 2026 - Present',
    location: 'Islamabad, Pakistan',
    description:
      'Client-facing cloud, Kubernetes, GitOps, blockchain-style workloads, and security-focused production operations.',
    highlights: [
      'Own AWS production infrastructure across EKS, ECS, RDS, EC2, ECR, IAM, networking, autoscaling, and cost-aware right-sizing.',
      'Run GitOps with Argo CD and Flux to keep environments declarative, reduce drift, and make promotions safer across staging and production.',
      'Deliver CI/CD with GitHub Actions, CodePipeline, CodeBuild, security checks, artifact promotion, and controlled deployment strategies.',
      'Operate service mesh and access layers with Istio, Kiali, Defguard, IAM/RBAC, network segmentation, and secure client boundaries.',
      'Support blockchain/RPC-style workloads with reliable nodes, strict network boundaries, backups, runbooks, and high-availability patterns.',
      'Automate recurring operations with scripts, Lambda-style hooks, APIs, and reusable workflows that reduce manual console work.',
    ],
  },
  {
    company: 'IKONIC',
    title: 'DevOps Engineer',
    period: 'Mar 2025 - Jan 2026',
    location: 'Islamabad, Pakistan',
    description: 'Cloud, container, AI workload, and application infrastructure for scalable web and mobile products.',
    highlights: [
      'Designed, deployed, and maintained Laravel/PHP production applications on Docker Swarm with high availability, health checks, and rolling updates.',
      'Built and supported React/Python AI applications and GPU-based AI bots on AWS EKS and Azure AKS with node pools and resource isolation.',
      'Implemented CI/CD with GitHub Actions for automated builds, security checks, multi-environment deployments, and production-ready releases.',
      'Managed and secured AWS and Azure services including ECS, EKS, RDS, Amplify, AKS, access controls, firewalls, and network security.',
      'Optimized containerized workloads for performance, cost control, reliability, and fewer production surprises.',
    ],
  },
  {
    company: 'Forbmax',
    title: 'DevOps Engineer',
    period: 'Aug 2023 - Mar 2025',
    location: 'Islamabad, Pakistan',
    description: 'Cloud infrastructure, Kubernetes, DevSecOps pipelines, GitOps delivery, and observability for production systems.',
    highlights: [
      'Architected Jenkins pipelines from checkout to build, unit tests, SonarQube, Trivy, OWASP checks, artifacts, images, integration tests, and deployment.',
      'Implemented DevSecOps gates at every pipeline stage so quality and security checks happened before production release.',
      'Deployed containerized applications on Kubernetes using Docker, Helm, Argo CD, GitOps, and declarative deployment patterns.',
      'Configured Nginx and Traefik ingress, autoscaling, resource tuning, EC2, ECR, IAM, and AWS security best practices.',
      'Built observability with Prometheus, Grafana, alerts, dashboards, and actionable monitoring for faster incident response.',
    ],
  },
  {
    company: 'Onyx Tech',
    title: 'Linux System Administrator',
    period: '2022 - 2023',
    location: 'Lahore, Pakistan',
    description: 'Enterprise Linux administration, networking, storage, backup, monitoring, and infrastructure operations.',
    highlights: [
      'Administered RHEL 7/8 systems including configuration, patching, YUM/RPM package management, and disciplined maintenance windows.',
      'Managed storage and filesystem operations with LVM, partitioning, RAID, and tested recovery practices.',
      'Configured and maintained Apache, DNS, NFS, FTP, IP addressing, routing, iptables, and production network services.',
      'Handled backup and recovery operations using rsync and tape backup workflows with documented restore steps.',
      'Performed monitoring and troubleshooting using top, htop, iostat, netstat, pidstat, custom scripts, SUID, SGID, and sticky-bit permissions.',
    ],
  },
];
