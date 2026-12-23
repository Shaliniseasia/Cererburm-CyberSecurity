/** Services page copy, word for word from the live page. */
export const servicesPage = {
  title: "Cybersecurity services",
  description: "Eight cybersecurity services: penetration testing, code security, AI testing, cloud review, quantum security, breach drills, compliance and 24/7 monitoring.",
  hero: { title: "Eight services, each answering one question", lead: "Take one on its own or join several under a single scope. Every one ends with evidence you can show a customer, an auditor or your board." },
  platforms: {
    title: "On the platforms you already use",
    intro: "The platform looks after its own security. Your code, settings and access are yours, and that is the part we check.",
    items: [
      {
        name: "Salesforce",
        text: "Apex code, flows, sharing rules, connected apps, Agentforce agents.",
        start: [
          { slug: "application-code-security", label: "application and code security" },
          { slug: "ai-application-testing", label: "AI application testing" },
        ],
      },
      {
        name: "Zoho",
        text: "Deluge scripts, Creator apps, user roles, links to other systems.",
        start: [
          { slug: "application-code-security", label: "application and code security" },
          { slug: "penetration-testing", label: "penetration testing" },
        ],
      },
      {
        name: "AWS",
        text: "Access rights, open storage, network rules, logs, your own applications.",
        start: [
          { slug: "cloud-network-review", label: "cloud and network review" },
          { slug: "application-code-security", label: "application and code security" },
        ],
      },
      {
        name: "Databricks",
        text: "Workspace access, data permissions, notebooks, secrets, AI agents.",
        start: [
          { slug: "cloud-network-review", label: "cloud and network review" },
          { slug: "ai-application-testing", label: "AI application testing" },
        ],
      },
      {
        name: "Shopify",
        text: "Custom and public apps, theme code, staff access, customer data.",
        start: [
          { slug: "penetration-testing", label: "penetration testing" },
          { slug: "application-code-security", label: "application and code security" },
        ],
      },
      {
        name: "Wiz",
        text: "Working through its findings: sort, fix, and prove the fix.",
        start: [
          { slug: "cloud-network-review", label: "cloud and network review" },
          { slug: "application-code-security", label: "application and code security" },
        ],
      },
    ],
    note: "Platform names belong to their owners. We are independent of them, and naming them here does not mean a partnership.",
  },
  matrix: { title: "Where each service fits best", intro: "“On request” means we can do it, and will tell you if something else should come first.", corner: "Service", region: "Services by industry, scrolls sideways on small screens" },
  closing: "Not sure which one you need?",
} as const;
