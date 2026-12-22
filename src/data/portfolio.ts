import { ICONS } from '@/data/icons';
import { skillGroups } from '@/data/skills';

/** Line glyphs (24px, stroke) for tools without a brand logo and for UI icons. */
export const GLYPH: Record<string, string> = {
  shield: '<path d="M12 3l7.5 3v6c0 4.5-3.2 7.8-7.5 9-4.3-1.2-7.5-4.5-7.5-9V6L12 3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.5A3.8 3.8 0 0 1 17.5 18H7z"/>',
  chart: '<path d="M4 19V5M4 19h16"/><path d="M8 15l3-4 3 2 5-6"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01"/>',
  nodes: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v4M12 11.5l-5.5 4.6M12 11.5l5.5 4.6"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  pulse: '<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  stream: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M10 8l4 2-4 2V8zM8 20h8"/>',
  alert: '<path d="M12 3l9 16H3l9-16z"/><path d="M12 10v4M12 17h.01"/>',
  git: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 8.5v7M18 11.5c0 3-4 3-9.5 5"/>',
  linux: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9l3 3-3 3M13 15h3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  whatsapp: '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M9 9.5c.3 1.8 2.6 4.2 4.5 4.6l1-1.1 1.8.8-.4 1.4c-3.4.4-7.4-3.5-7.1-6.9l1.4-.4.8 1.8z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
};

/** Glyph for each stack area (or a logo slug where the area has a brand). */
export const AREA_ICON: Record<string, string> = {
  'DevSecOps & AppSec': 'shield',
  'Cloud & Access Security': 'lock',
  AWS: 'amazonwebservices',
  'Microsoft Azure': 'cloud',
  'Google Cloud (GCP)': 'googlecloud',
  'Kubernetes & Containers': 'kubernetes',
  'CI/CD & GitOps': 'git',
  'Infrastructure as Code': 'terraform',
  'Monitoring & Logging': 'chart',
  'Linux, Data & Web3': 'linux',
  'Programming & Scripting': 'code',
};

/** Tool name -> Simple Icons slug. Tools not listed use their area's glyph. */
export const LOGO: Record<string, string> = {
  SonarQube: 'sonarqube', Trivy: 'trivy', 'OWASP ZAP': 'owasp', 'OWASP Dependency-Check': 'owasp', Dependabot: 'dependabot',
  EC2: 'amazonec2', EKS: 'amazoneks', 'AWS EKS': 'amazoneks', ECS: 'amazonecs', Lambda: 'awslambda', S3: 'amazons3', RDS: 'amazonrds',
  'Route 53': 'amazonroute53', IAM: 'amazoniam', 'API Gateway': 'amazonapigateway', SQS: 'amazonsqs', Amplify: 'awsamplify',
  CloudWatch: 'amazoncloudwatch', AWS: 'amazonwebservices', ECR: 'amazonwebservices', 'AWS CloudFormation': 'amazonwebservices',
  GKE: 'googlecloud', 'Google GKE': 'googlecloud', 'Cloud Storage': 'googlecloudstorage', 'Google Cloud': 'googlecloud', 'Artifact Registry': 'googlecloud',
  kubectl: 'kubernetes', 'On-Premises Clusters': 'kubernetes', Kubernetes: 'kubernetes', 'Kubernetes Network Policies': 'kubernetes', 'Azure AKS': 'kubernetes',
  Helm: 'helm', Istio: 'istio', Docker: 'docker', 'Docker Compose': 'docker', 'Docker Hub': 'docker', 'Multi-stage Builds': 'docker', Portainer: 'portainer',
  Jenkins: 'jenkins', 'GitHub Actions': 'githubactions', 'GitLab CI/CD': 'gitlab', ArgoCD: 'argo', FluxCD: 'flux', GitOps: 'git',
  Terraform: 'terraform', HCL: 'terraform', Ansible: 'ansible',
  Prometheus: 'prometheus', Grafana: 'grafana', 'ELK Stack': 'elasticstack', Elasticsearch: 'elasticsearch', 'Uptime Kuma': 'uptimekuma', Netdata: 'netdata',
  'RHEL 7/8': 'redhat', 'YUM/RPM': 'redhat', LVM: 'linux', RAID: 'linux', DNS: 'linux', NFS: 'linux', rsync: 'linux',
  Redis: 'redis', Kafka: 'apachekafka', Celery: 'celery',
  Python: 'python', 'Bash / Shell': 'gnubash', Go: 'go', YAML: 'yaml', JSON: 'json',
  NGINX: 'nginx', Traefik: 'traefikproxy', Cloudflare: 'cloudflare', 'Cloudflare WAF': 'cloudflare', DigitalOcean: 'digitalocean', Hetzner: 'hetzner',
};

const AREA_OF: Record<string, string> = {};
skillGroups.forEach((g) => g.items.forEach((t) => { if (!AREA_OF[t]) AREA_OF[t] = AREA_ICON[g.title]; }));

const brandColor = (hex: string) => {
  const n = parseInt(hex, 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 60 ? '#ffffff' : `#${hex}`;
};

/** Which sprite symbol to show for a tool, and its brand colour for hover. */
export function iconRef(name: string, area?: string): { id: string; color: string } {
  const slug = LOGO[name] || (area && ICONS[area] ? area : undefined) || (AREA_OF[name] && ICONS[AREA_OF[name]] ? AREA_OF[name] : undefined);
  if (slug && ICONS[slug]) return { id: `i-${slug}`, color: brandColor(ICONS[slug][1]) };
  const g = (area && GLYPH[area] ? area : undefined) || (AREA_OF[name] && GLYPH[AREA_OF[name]] ? AREA_OF[name] : 'layers');
  return { id: `g-${g}`, color: '#ef1d1d' };
}

export const ROLES = ['Senior DevOps Engineer', 'DevSecOps Engineer', 'Cloud Engineer', 'Platform Engineer'];

/** Outer ring: named badges. The first 6 show at load, the rest rotate in one at a time. */
export const ORBIT = ['AWS EKS', 'Terraform', 'Azure AKS', 'ArgoCD', 'Google GKE', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'Helm', 'Istio', 'Prometheus', 'Grafana', 'Ansible', 'FluxCD', 'Trivy', 'SonarQube', 'Cloudflare', 'DigitalOcean', 'Hetzner', 'Docker', 'Python'];
/** Inner ring: icon-only logos, also rotating through the pool. */
export const ORBIT_INNER = ['Docker', 'Helm', 'Prometheus', 'Grafana', 'Trivy', 'Istio', 'Redis', 'Kafka', 'NGINX', 'Traefik', 'Portainer', 'Uptime Kuma', 'Go', 'Bash / Shell', 'Dependabot', 'OWASP ZAP', 'RHEL 7/8', 'ELK Stack'];
export const ORBIT_SLOTS = 6;

export const BELT = ['AWS', 'Google Cloud', 'DigitalOcean', 'Hetzner', 'Kubernetes', 'Docker', 'Helm', 'Istio', 'Terraform', 'Ansible', 'ArgoCD', 'FluxCD', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'Prometheus', 'Grafana', 'ELK Stack', 'SonarQube', 'Trivy', 'OWASP ZAP', 'Dependabot', 'Cloudflare', 'NGINX', 'Traefik', 'Redis', 'Kafka', 'RHEL 7/8', 'Python', 'Bash / Shell', 'Go', 'Portainer', 'Uptime Kuma'];

export const DOES = [
  { icon: 'layers', title: 'Platform engineering', text: 'Kubernetes on EKS, AKS, GKE and on-premises, with Helm, Istio and autoscaling, built as a platform teams ship on.' },
  { icon: 'shield', title: 'DevSecOps', text: 'SAST, DAST, SCA, image and secrets scanning wired into CI/CD, with policy gates before every release.' },
  { icon: 'cloud', title: 'Cloud infrastructure', text: 'AWS, Azure, Google Cloud, DigitalOcean and Hetzner: networking, compute, storage, identity and cost.' },
  { icon: 'git', title: 'CI/CD and GitOps', text: 'Jenkins, GitHub Actions and GitLab CI/CD pipelines, and ArgoCD or FluxCD keeping clusters equal to Git.' },
  { icon: 'pulse', title: 'Observability and reliability', text: 'Prometheus, Grafana, ELK and CloudWatch, alerting, incident response and root-cause fixes.' },
  { icon: 'linux', title: 'Linux and automation', text: 'Enterprise RHEL administration, Terraform, Ansible, Bash and Python automation for repeatable environments.' },
];

export const STAGES = [
  { icon: 'layers', title: 'Plan and provision', text: 'Infrastructure defined as code and reviewed in Git.', tools: ['Terraform', 'Ansible', 'AWS CloudFormation'] },
  { icon: 'code', title: 'Build', text: 'Lean multi-stage images built on every change.', tools: ['Docker', 'GitHub Actions', 'Jenkins', 'GitLab CI/CD'] },
  { icon: 'shield', title: 'Secure', text: 'SAST, SCA, image and secrets scanning gate the release.', tools: ['Semgrep', 'SonarQube', 'Trivy', 'Gitleaks'] },
  { icon: 'git', title: 'Deploy', text: 'GitOps sync with drift detection and safe rollbacks.', tools: ['ArgoCD', 'FluxCD', 'Helm'] },
  { icon: 'nodes', title: 'Run and scale', text: 'Autoscaling on real demand and mTLS between services.', tools: ['Kubernetes', 'Istio', 'KEDA', 'Karpenter'] },
  { icon: 'pulse', title: 'Observe and improve', text: 'Metrics, logs and alerts, then root-cause fixes.', tools: ['Prometheus', 'Grafana', 'ELK Stack'] },
];

export const DOMAINS = [
  { icon: 'chip', title: 'AI and GPU products', text: 'Inference workloads, AI applications and GPU node pools in production.', where: 'IKONIC · Funavry' },
  { icon: 'nodes', title: 'Web3 and blockchain', text: 'Multi-node blockchain infrastructure behind load-balanced RPC.', where: 'Funavry Technologies' },
  { icon: 'stream', title: 'Media streaming', text: 'A microservice streaming platform across cloud and a data center.', where: 'Forbmax' },
  { icon: 'cloud', title: 'SaaS and cloud-native', text: 'Multi-cloud Kubernetes platforms delivered through GitOps.', where: 'Funavry · IKONIC' },
  { icon: 'server', title: 'Enterprise IT', text: 'RHEL servers, storage and core network services.', where: 'Onyx Tech' },
  { icon: 'shield', title: 'Reliability and security', text: 'Cluster and edge hardening, production alerting and root-cause fixes.', where: 'Funavry Technologies' },
];

export const WORK = [
  { icon: 'layers', where: 'Funavry Technologies', title: 'Multi-cloud Kubernetes platform', text: 'Production clusters on EKS, AKS and GKE, provisioned with Terraform and delivered through ArgoCD and FluxCD, with KEDA and Karpenter autoscaling on real demand.', tools: ['AWS EKS', 'Azure AKS', 'Google GKE', 'Terraform', 'ArgoCD', 'FluxCD', 'KEDA', 'Karpenter', 'Istio'] },
  { icon: 'shield', where: 'Funavry · Forbmax', title: 'Shift-left DevSecOps pipelines', text: 'CI/CD that fails builds on critical findings before deployment: SAST, DAST, SCA, image scanning and secrets detection across three CI platforms.', tools: ['GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'Semgrep', 'SonarQube', 'OWASP ZAP', 'Trivy', 'Gitleaks'] },
  { icon: 'chip', where: 'IKONIC', title: 'AI and GPU workload infrastructure', text: 'Containerised Python/React AI applications and GPU-enabled inference on AWS EKS, Google GKE and DigitalOcean, promoted from dev to production.', tools: ['AWS EKS', 'Google GKE', 'DigitalOcean', 'Docker', 'GitHub Actions', 'ECR', 'Python'] },
  { icon: 'nodes', where: 'Funavry Technologies', title: 'Blockchain node and RPC infrastructure', text: 'Multi-node blockchain infrastructure behind load-balanced RPC endpoints across cloud and hybrid nodes, built for high availability.', tools: ['Kubernetes', 'Blockchain Nodes', 'RPC Infrastructure', 'ALB/NLB', 'IAM/RBAC'] },
  { icon: 'stream', where: 'Forbmax', title: 'Hybrid streaming platform', text: 'A microservice media-streaming platform on Kubernetes across cloud and an on-premises data center, released through ArgoCD.', tools: ['Kubernetes', 'Helm', 'ArgoCD', 'Jenkins', 'NGINX', 'Traefik', 'Ansible'] },
  { icon: 'lock', where: 'Funavry Technologies', title: 'Cluster and edge security hardening', text: 'RBAC, network policies, Istio mTLS and centralized secrets inside the clusters; Cloudflare WAF, rate limiting and Turnstile at the edge.', tools: ['Kubernetes Network Policies', 'IAM/RBAC', 'Istio', 'Secrets Management', 'Cloudflare WAF', 'SSL/TLS'] },
  { icon: 'alert', where: 'Funavry Technologies', title: 'Incident response and root-cause analysis', text: 'PostgreSQL connection exhaustion, failed scale-outs from a conflicting HPA and an Istio metric bypass, and a Cloudflare challenge misconfiguration, each fixed permanently with a runbook.', tools: ['Kubernetes', 'Istio', 'Prometheus', 'Grafana', 'Cloudflare'] },
  { icon: 'pulse', where: 'Forbmax · IKONIC · Funavry', title: 'Monitoring, logging and alerting', text: 'Metrics, dashboards and alerts for clusters and services, with resource requests and limits tuned from real usage.', tools: ['Prometheus', 'Grafana', 'ELK Stack', 'CloudWatch', 'Kiali', 'Uptime Kuma'] },
  { icon: 'server', where: 'Onyx Tech', title: 'Enterprise Linux infrastructure', text: 'RHEL 7/8 servers, LVM and RAID storage, Apache, DNS, NFS and FTP services, SELinux hardening, iptables policies, backup and recovery.', tools: ['RHEL 7/8', 'LVM', 'RAID', 'SELinux', 'iptables', 'DNS', 'NFS', 'rsync'] },
];

export const PRINCIPLES = [
  { title: 'Infrastructure as a product', text: 'Clear ownership, measurable reliability and standards teams can ship against.' },
  { title: 'Security in the default path', text: 'Pipelines, IAM, clusters, secrets and network boundaries, not a late gate.' },
  { title: 'Design for recovery', text: 'Rollback paths, observability, runbooks and a small blast radius.' },
  { title: 'Fix the root cause', text: 'Every incident ends with a permanent fix, not a workaround.' },
];

export const totalTools = skillGroups.reduce((n, g) => n + g.items.length, 0);
