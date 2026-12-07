/**
 * The "bill of materials": technologies I can discuss in an engineering
 * interview, each tied to where I actually used it. No levels, no scores.
 *
 * `where` keys refer to `sources` below; each renders as a link to the
 * evidence (a project on this page, or the internship entry in the log).
 */

export const sources = {
  internship: { label: 'Internship', href: '#log-internship' },
  gitops: { label: 'GitOps platform', href: '#project-gitops-platform' },
  aws: { label: 'AWS image processor', href: '#project-aws-image-processor' },
  cilium: { label: 'Cilium on AKS', href: '#project-cilium-aks' },
  azure: { label: 'Azure platform', href: '#project-azure-platform' },
  direction: { label: 'Current direction', href: '#trajectory' },
} as const;

export type SourceKey = keyof typeof sources;

export interface Part {
  name: string;
  detail: string;
  where: SourceKey[];
  /** Marks something I'm still learning, drawn in pencil rather than ink. */
  learning?: boolean;
}

export interface PartGroup {
  name: string;
  parts: Part[];
}

export const skills: PartGroup[] = [
  {
    name: 'Kubernetes and platform engineering',
    parts: [
      {
        name: 'Kubernetes operations',
        detail:
          'Multi-node clusters; troubleshooting kubelet, container, storage, DNS and control-plane failures; cordon/drain, taints, affinity.',
        where: ['internship', 'gitops', 'cilium'],
      },
      {
        name: 'Helm',
        detail:
          'Writing reusable charts with helpers and per-environment values; auditing third-party charts with helm show values.',
        where: ['internship', 'gitops', 'cilium'],
      },
      {
        name: 'Gateway API, Envoy Gateway',
        detail:
          'Shared Gateways with HTTPS listeners, HTTPRoutes and TLS terminated at the Gateway, on Envoy Gateway and on Cilium’s own Gateway API controller.',
        where: ['internship', 'gitops', 'azure'],
      },
      {
        name: 'Cilium, eBPF, Hubble',
        detail:
          'Upstream install on BYOCNI, VXLAN datapath, BPF maps, kube-proxy replacement, WireGuard encryption, Gateway API, flow observability.',
        where: ['cilium', 'azure'],
      },
    ],
  },
  {
    name: 'Cloud and infrastructure as code',
    parts: [
      {
        name: 'Terraform',
        detail:
          'azurerm, AzAPI and AWS providers; versioned modules pinned by tag; remote state; applying reviewed saved plans; handing a Day-0 install over to Argo CD with removed blocks.',
        where: ['aws', 'cilium', 'azure'],
      },
      {
        name: 'Microsoft Azure',
        detail:
          'Private AKS, Bastion, Entra ID with Azure RBAC, VNets and private endpoints, ACR, Managed Redis, PostgreSQL Flexible Server, Event Hubs, resource locks, quotas and budgets.',
        where: ['cilium', 'azure'],
      },
      {
        name: 'Amazon Web Services',
        detail: 'S3, CloudFront with OAC, API Gateway, Lambda, IAM, CloudWatch Logs.',
        where: ['aws'],
      },
    ],
  },
  {
    name: 'Networking and security',
    parts: [
      {
        name: 'Linux networking',
        detail: 'Network namespaces, veth pairs, VXLAN, iptables and nftables, captures with tcpdump.',
        where: ['internship', 'cilium'],
      },
      {
        name: 'Network policy',
        detail: 'Kubernetes NetworkPolicy and CiliumNetworkPolicy, including DNS-aware FQDN and L7 HTTP rules.',
        where: ['cilium'],
      },
      {
        name: 'TLS, PKI, cert-manager',
        detail:
          'Certificate issuance from an internal CA, and Let’s Encrypt wildcards through DNS-01 on Azure DNS; ClusterIssuers, certificates for Gateway listeners.',
        where: ['internship', 'gitops', 'azure'],
      },
      {
        name: 'Secrets and identity',
        detail:
          'Sealed Secrets in Git, GitHub OIDC federation to AWS and Azure, Entra Workload ID with identities managed by Azure Service Operator, ABAC-constrained role delegation.',
        where: ['internship', 'gitops', 'aws', 'cilium', 'azure'],
      },
    ],
  },
  {
    name: 'GitOps and CI/CD',
    parts: [
      {
        name: 'Argo CD',
        detail:
          'App-of-apps, sync waves, pruning and self-heal, ignoreDifferences, Server-Side Apply, adopting a Terraform install and managing itself.',
        where: ['internship', 'gitops', 'azure'],
      },
      {
        name: 'GitHub Actions',
        detail:
          'Artifact-driven pipelines, path-filtered build matrices, OIDC to the cloud, SHA-tagged images, cross-repository promotion by commit, Helm lint, render and schema checks.',
        where: ['gitops', 'aws', 'azure'],
      },
      {
        name: 'Policy and security scanning',
        detail: 'Checkov, tfsec and TFLint in pull requests; Gitleaks before every commit; actions pinned to commit SHAs.',
        where: ['aws', 'cilium', 'azure'],
      },
    ],
  },
  {
    name: 'Observability',
    parts: [
      {
        name: 'Prometheus, Grafana',
        detail: 'kube-prometheus-stack delivered by Argo CD, sized after Grafana was OOM-killed.',
        where: ['internship', 'gitops'],
      },
      {
        name: 'Hubble',
        detail: 'Flow verdicts, drop reasons and L7 visibility through the CLI, Relay and UI.',
        where: ['cilium'],
      },
      {
        name: 'OpenTelemetry',
        detail:
          'A collector with Jaeger, Prometheus and Grafana from the workload’s own instrumentation; traces used to verify calls to managed services.',
        where: ['azure'],
      },
    ],
  },
  {
    name: 'Learning now: an internal developer platform',
    parts: [
      {
        name: 'Backstage',
        detail:
          'Service catalog first, then software templates for operational tasks on Kubernetes, then every platform tool integrated into one portal.',
        where: ['direction'],
        learning: true,
      },
      {
        name: 'Keycloak',
        detail: 'OIDC sign-in for Backstage and the platform tools, with access managed by RBAC instead of a login per UI.',
        where: ['direction'],
        learning: true,
      },
      {
        name: 'Proxmox VE, on-prem',
        detail: 'Virtual machines for self-hosted Kubernetes and the platform around it.',
        where: ['direction'],
        learning: true,
      },
      {
        name: 'Tekton, Zot, Kyverno',
        detail: 'Kubernetes-native CI pipelines, an OCI registry, and admission policy as code.',
        where: ['direction'],
        learning: true,
      },
    ],
  },
  {
    name: 'Programming and automation',
    parts: [
      {
        name: 'Bash, HCL, YAML',
        detail: 'Day-to-day automation, Terraform and Kubernetes configuration.',
        where: ['aws', 'gitops', 'cilium'],
      },
      {
        name: 'Python, TypeScript, Go',
        detail:
          'A Python Lambda image handler, a TypeScript webhook pipeline (API, worker, migrations), and Entra token authentication added to Go and .NET services.',
        where: ['aws', 'gitops', 'azure'],
      },
    ],
  },
];
