export type DiagramKind = 'multicloud' | 'pipeline' | 'gpu' | 'nodes' | 'onprem';

export type PortfolioProject = {
  diagram: DiagramKind;
  title: string;
  context: string;
  summary: string;
  stack: string[];
};

/** Platform workstreams derived from resume experience — not fictional side projects. */
export const portfolioProjects: PortfolioProject[] = [
  {
    diagram: 'multicloud',
    title: 'Multi-cloud Kubernetes platforms',
    context: 'Funavry Technologies',
    summary:
      '3–5 production clusters on EKS, AKS, and GKE with GitOps (ArgoCD, FluxCD), Terraform provisioning, and KEDA/Karpenter autoscaling on Spot that cut compute cost by ~50%.',
    stack: ['AWS EKS', 'Azure AKS', 'Google GKE', 'ArgoCD', 'FluxCD', 'Terraform', 'Karpenter', 'KEDA', 'Istio'],
  },
  {
    diagram: 'pipeline',
    title: 'Shift-left DevSecOps pipelines',
    context: 'Funavry / Forbmax',
    summary:
      'CI/CD that fails builds on critical findings before deployment: SAST, DAST, SCA and image scanning, and secrets detection across GitHub Actions, GitLab CI/CD, and Jenkins.',
    stack: ['GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'Semgrep', 'SonarQube', 'OWASP ZAP', 'Trivy', 'Gitleaks'],
  },
  {
    diagram: 'gpu',
    title: 'AI / GPU workload infrastructure',
    context: 'IKONIC',
    summary:
      'Containerized Python/React AI applications and GPU-enabled inference workloads on AWS EKS, Google GKE, and DigitalOcean, with GitHub Actions promotion from dev to production.',
    stack: ['AWS EKS', 'Google GKE', 'DigitalOcean', 'Docker', 'GitHub Actions', 'ECR', 'Artifact Registry'],
  },
  {
    diagram: 'nodes',
    title: 'Blockchain node & RPC infrastructure',
    context: 'Funavry Technologies',
    summary:
      'Multi-node blockchain infrastructure with load-balanced RPC endpoints across cloud and hybrid nodes for high availability.',
    stack: ['Multi-cloud', 'Kubernetes', 'Load balancing', 'IAM/RBAC', 'RPC'],
  },
  {
    diagram: 'onprem',
    title: 'On-premises Kubernetes platform',
    context: 'Forbmax',
    summary:
      '3–4 clusters across cloud and an on-premises data center running a 30+ microservice media-streaming platform, with ArgoCD GitOps, Helm, NGINX/Traefik ingress, and Prometheus/Grafana.',
    stack: ['Kubernetes', 'Helm', 'ArgoCD', 'Jenkins', 'NGINX', 'Traefik', 'Prometheus', 'Grafana', 'Ansible'],
  },
];
