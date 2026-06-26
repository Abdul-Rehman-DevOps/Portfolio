'use client';

import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const capabilities = [
  {
    title: 'Cloud Platforms',
    summary: 'Multi-cloud and VPS infrastructure for production workloads, client environments, and scalable product systems.',
    items: [
      'AWS',
      'Azure',
      'Google Cloud',
      'DigitalOcean',
      'Hetzner',
      'Vultr',
      'cPanel',
      'Linux',
      'RHEL 7/8',
    ],
  },
  {
    title: 'AWS & Azure Services',
    summary: 'Hands-on cloud services used for compute, networking, storage, deployment, and secure platform operations.',
    items: [
      'EC2',
      'EKS',
      'ECS',
      'RDS',
      'S3',
      'VPC',
      'IAM',
      'ECR',
      'Amplify',
      'CloudWatch',
      'CloudTrail',
      'AKS',
      'Azure VMs',
      'Azure Blob',
      'App Service',
    ],
  },
  {
    title: 'CI/CD & GitOps',
    summary: 'Release systems with build automation, security gates, promotion paths, and declarative deployments.',
    items: [
      'GitHub Actions',
      'Jenkins',
      'Pipeline as Code',
      'GitLab CI/CD',
      'Azure DevOps',
      'CodePipeline',
      'CodeBuild',
      'Argo CD',
      'Flux',
      'GitOps',
    ],
  },
  {
    title: 'Containers & Runtime',
    summary: 'Container platforms, ingress layers, scaling controls, and service runtime patterns for production apps.',
    items: [
      'Kubernetes',
      'Docker',
      'Docker Swarm',
      'Multi-stage builds',
      'Helm',
      'Ingress',
      'Nginx',
      'Traefik',
      'Karpenter',
      'KEDA',
      'Istio',
      'Kiali',
    ],
  },
  {
    title: 'Infrastructure as Code',
    summary: 'Repeatable infrastructure with modules, templates, automation, and controlled environment changes.',
    items: ['Terraform', 'CloudFormation', 'Ansible', 'Bash', 'Shell', 'Python', 'YAML', 'JSON'],
  },
  {
    title: 'Monitoring & Observability',
    summary: 'Operational visibility for clusters, applications, cloud accounts, and incident response.',
    items: ['Prometheus', 'Grafana', 'CloudWatch', 'Zabbix', 'ELK Stack', 'Logs', 'Metrics', 'Alerts', 'Runbooks'],
  },
  {
    title: 'Security & DevSecOps',
    summary: 'Security built into pipelines, clusters, cloud accounts, access control, and runtime posture.',
    items: [
      'IAM',
      'RBAC',
      'Trivy',
      'SonarQube',
      'OWASP',
      'SAST',
      'DAST',
      'Vault',
      'KMS',
      'Falco',
      'OPA',
      'SELinux',
      'SSL/TLS',
      'Defguard',
      'Zero Trust',
      'Network Policies',
    ],
  },
  {
    title: 'AI / MLOps / Web3',
    summary: 'Infrastructure for GPU workloads, model serving, AI apps, blockchain nodes, and RPC-style systems.',
    items: [
      'GPU workloads',
      'MLOps',
      'Model serving',
      'Python AI apps',
      'AI bots',
      'Blockchain nodes',
      'RPC',
      'API gateways',
      'Rate limiting',
      'Backups',
    ],
  },
  {
    title: 'Languages & Frameworks',
    summary: 'Application and scripting ecosystem used around infrastructure, automation, and deployment workflows.',
    items: ['Python', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'PHP', 'Laravel', '.NET'],
  },
  {
    title: 'Linux & Systems',
    summary: 'Core systems administration, networking, storage, backups, and troubleshooting fundamentals.',
    items: [
      'RHEL 7/8',
      'YUM/RPM',
      'LVM',
      'Partitioning',
      'RAID',
      'Apache',
      'DNS',
      'NFS',
      'FTP',
      'rsync',
      'Tape backups',
      'iptables',
      'top',
      'htop',
      'iostat',
      'netstat',
      'pidstat',
      'SUID',
      'SGID',
      'Sticky bits',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-container section-rule scroll-mt-20" aria-labelledby="skills-heading">
      <Reveal>
        <SectionHeader
          id="skills-heading"
          eyebrow="Complete skill map"
          title="A full-stack DevOps toolkit, organized for production."
          lead="Cloud, Kubernetes, CI/CD, security, monitoring, automation, Linux, AI infrastructure, and Web3 systems - the tools I use to build platforms that are fast, secure, and stable."
          className="mb-8 sm:mb-10"
        />
      </Reveal>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
        {capabilities.map((capability, i) => (
          <Reveal key={capability.title} delay={i * 35}>
            <article className="h-full card-surface p-5 sm:p-6">
              <h3 className="font-display text-lg font-black text-heading">{capability.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{capability.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {capability.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-red-500/20 bg-red-950/20 px-3 py-1.5 text-xs font-mono text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
