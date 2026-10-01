export type PortfolioProject = {
  title: string;
  context: string;
  summary: string;
  stack: string[];
};

/** Platform workstreams derived from resume experience — not fictional side projects. */
export const portfolioProjects: PortfolioProject[] = [
  {
    title: 'Multi-cloud Kubernetes platforms',
    context: 'Funavry Technologies',
    summary:
      'Production EKS and AKS platforms with GitOps (ArgoCD, FluxCD), Karpenter/KEDA autoscaling, Istio/Kiali service mesh, Terraform provisioning, and hardened RBAC/network policies.',
    stack: ['AWS EKS', 'Azure AKS', 'ArgoCD', 'FluxCD', 'Terraform', 'Istio', 'Karpenter', 'KEDA'],
  },
  {
    title: 'Shift-left DevSecOps pipelines',
    context: 'Funavry / Forbmax',
    summary:
      'CI/CD with automated SAST, DAST, dependency and container image scanning, secrets detection, and quality gates that block vulnerable builds before deployment across GitHub Actions, GitLab CI/CD, and Jenkins.',
    stack: ['GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'SonarQube', 'Trivy', 'OWASP', 'Semgrep'],
  },
  {
    title: 'AI / GPU workload infrastructure',
    context: 'IKONIC',
    summary:
      'Containerized Python/React AI applications and GPU-enabled workloads on AWS EKS and multi-cloud container platforms, with CI/CD, image scanning, and capacity sized for compute demand.',
    stack: ['AWS EKS', 'Docker', 'GitHub Actions', 'ECR', 'GCP', 'DigitalOcean'],
  },
  {
    title: 'Blockchain node & RPC infrastructure',
    context: 'Funavry Technologies',
    summary:
      'Distributed and hybrid blockchain node hosting with high-availability RPC infrastructure, private networking, IAM/RBAC, secrets management, and encrypted service-to-service traffic.',
    stack: ['Multi-cloud', 'Kubernetes', 'IAM/RBAC', 'Private networking', 'RPC'],
  },
  {
    title: 'On-premises Kubernetes platform',
    context: 'Forbmax',
    summary:
      'On-premises Kubernetes cluster lifecycle covering scheduling, ingress (Nginx/Traefik), storage, Helm deployments, ArgoCD GitOps, and Prometheus/Grafana observability.',
    stack: ['Kubernetes', 'Helm', 'ArgoCD', 'Nginx', 'Traefik', 'Prometheus', 'Grafana', 'Ansible'],
  },
];
