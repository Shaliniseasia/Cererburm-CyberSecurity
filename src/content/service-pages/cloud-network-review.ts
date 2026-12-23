import type { ServicePageContent } from "./types";

export const cloudNetworkReview = {
  sample: {
    label: "Sample access map",
    context: "Cloud and office network",
    status: "One route to close",
    title: "How a supplier login reaches customer data",
    route: [
      { name: "Supplier VPN login", detail: "No second factor" },
      { name: "Build server", detail: "Shared with suppliers" },
      { name: "Administrator role", detail: "More rights than it needs" },
      { name: "Customer exports", detail: "Readable" },
    ],
    notes: [
      { term: "This week", text: "Take administrator rights away from the build server." },
      { term: "This month", text: "Require a second factor for every supplier login." },
      { term: "Later", text: "Give suppliers their own network." },
    ],
  },
  split: {
    title: "Your cloud provider secures the cloud. The settings are yours.",
    intro: "One open storage folder or one over-powerful account can undo everything the provider does.",
    provider: {
      title: "The provider looks after",
      items: ["Data centres and hardware", "The physical network", "The base services you rent", "Patching those base services"],
    },
    you: {
      title: "You look after",
      items: ["Who has access, and how much", "What is open to the internet", "Encryption, backups and logs", "Everything you build on top"],
    },
    source: "Based on the AWS shared responsibility model; the exact split changes with each service.",
  },
  covers: {
    title: "Cloud accounts, network and access in one review",
    intro: "We review AWS, Azure, GCP and your own network against the CIS Benchmarks and NIST SP 800-115.",
    items: [
      { term: "Access", text: "Administrator rights, unused accounts, multi-factor login" },
      { term: "Exposure", text: "Storage, databases and ports open to the internet" },
      { term: "Logging", text: "Would you see an attack, and could you trace it?" },
      { term: "Encryption and backup", text: "Keys, stored data, and backups that restore" },
      { term: "Firewalls and remote access", text: "Old rules, VPN settings, supplier connections" },
      { term: "Segmentation", text: "Can one infected laptop reach everything?" },
    ],
  },
  delivery: {
    phases: [
      { title: "Read-only access", when: "Before we start", length: 2, fixed: false },
      { title: "Review", when: "Weeks 1 and 2", length: 4, fixed: true },
      { title: "Gap list and fix plan", when: "Week 3", length: 2, fixed: true },
      { title: "Hardening, then recheck", when: "When you are ready", length: 3, fixed: false },
    ],
    items: [
      { term: "Gap list", text: "Each weakness, where it is and how serious it is" },
      { term: "Fix plan", text: "What to do this week, this month and later" },
      { term: "Access map", text: "Who can reach what, across accounts and sites" },
      { term: "Recheck", text: "A second look once the changes are in" },
    ],
    note: "We use read-only access and change nothing during the review. If you already have a scanning tool, we use its results, remove the noise and turn the rest into a fix plan.",
  },
  fit: { title: "Strongest where there are many accounts, sites or suppliers", source: "Sources: AWS and Databricks shared responsibility models; CTPAT minimum security criteria, 4.3." },
  begin: ["List your cloud accounts, offices and sites.", "Create a read-only account for us; we give you the exact steps.", "You get the gap list and fix plan about three weeks later."],
  together: ["quantum-security", "24x7-monitoring"],
} as const satisfies ServicePageContent & Record<string, unknown>;
