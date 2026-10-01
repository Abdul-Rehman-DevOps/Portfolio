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
    company: 'Funavry Technologies',
    title: 'Sr. DevOps / DevSecOps Engineer',
    period: 'Jan 2026 - Present',
    location: 'Islamabad, Pakistan',
    description:
      'Architect and operate production multi-cloud infrastructure across AWS, Azure, and GCP with secure networking, IAM, automation, and high-availability practices for cloud-native and Web3 workloads.',
    highlights: [
      'Engineer scalable Kubernetes platforms on AWS EKS and Azure AKS, covering cluster architecture, workload management, and resource optimization.',
      'Drive GitOps delivery with ArgoCD and FluxCD for declarative, version-controlled deployments across multiple environments.',
      'Optimize cluster scalability with Karpenter and KEDA for dynamic node provisioning and event-driven autoscaling.',
      'Roll out Istio and Kiali service mesh for traffic visibility, troubleshooting, and service-to-service control.',
      'Automate infrastructure provisioning with Terraform (IaC) to improve deployment consistency and reduce manual operations.',
      'Integrate DevSecOps into GitHub Actions and GitLab CI/CD with SAST, DAST, dependency and container image scanning, and secrets detection.',
      'Secure cloud-native and Web3 workloads with IAM/RBAC, least-privilege access, secrets management, private networking, and encrypted service-to-service traffic.',
      'Harden Kubernetes with RBAC, network policies, and admission/policy enforcement; scan Terraform for misconfigurations before apply.',
      'Host blockchain nodes (distributed and hybrid) and RPC infrastructure for high availability.',
    ],
  },
  {
    company: 'IKONIC',
    title: 'DevOps Engineer',
    period: 'Mar 2025 - Jan 2026',
    location: 'Islamabad, Pakistan',
    description:
      'Provisioned application infrastructure across AWS, DigitalOcean, and GCP covering compute, networking, storage, and supporting services for production web and AI workloads.',
    highlights: [
      'Deployed Python/React AI applications, including GPU-enabled workloads, in containerized environments sized for performance and compute needs.',
      'Operated AWS EKS and container workloads across DigitalOcean and GCP, handling deployments, resource allocation, and service exposure.',
      'Developed CI/CD automation with GitHub Actions: builds, testing, security validation, container workflows, and multi-environment deployments.',
      'Containerized applications with Docker (multi-stage builds) and published images to AWS ECR and Docker Hub, with image vulnerability scanning in the pipeline.',
      'Strengthened cloud security, networking, monitoring, and performance optimization to improve reliability and resource efficiency.',
    ],
  },
  {
    company: 'Forbmax',
    title: 'DevOps / DevSecOps Engineer',
    period: 'Aug 2023 - Mar 2025',
    location: 'Islamabad, Pakistan',
    description:
      'Designed and maintained Kubernetes infrastructure across cloud and on-premises data-center environments: cluster lifecycle, networking, workloads, and access controls.',
    highlights: [
      'Built and operated an on-premises Kubernetes cluster covering scheduling, ingress, storage, and day-to-day platform operations.',
      'Implemented GitOps delivery with ArgoCD for declarative deployments, release synchronization, and safe rollbacks.',
      'Engineered end-to-end Jenkins CI/CD pipelines integrating testing, SonarQube (SAST), Trivy, OWASP validation, image builds, and deployment with quality and security gates.',
      'Embedded DevSecOps controls across the delivery lifecycle: code quality, static analysis, dependency checks, vulnerability scanning, and container security.',
      'Deployed applications with Docker and Helm behind Nginx and Traefik ingress for scalable traffic routing, secured with SSL/TLS.',
      'Established Prometheus and Grafana observability while tuning Kubernetes resource allocation, autoscaling, and workload performance.',
      'Automated server configuration and repeatable deployments with Ansible and shell scripting.',
    ],
  },
  {
    company: 'Onyx Tech',
    title: 'Linux System Administrator',
    period: '2022 - 2023',
    location: 'Lahore, Pakistan',
    description:
      'Administered enterprise Linux (RHEL 7/8) systems, handling configurations, security patches, and updates with YUM/RPM.',
    highlights: [
      'Configured storage with LVM, partitioning, and RAID to meet performance, capacity, and availability requirements.',
      'Supported Apache, DNS, NFS, and FTP services, plus IP addressing, routing, and firewall policies with iptables.',
      'Set up monitoring, backup, and recovery procedures using rsync, tape backups, and tools such as top, htop, iostat, netstat, and pidstat.',
      'Hardened systems with SELinux and firewall policies to improve security posture.',
    ],
  },
];
