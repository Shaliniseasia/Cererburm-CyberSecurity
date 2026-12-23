/** The eight services, word for word. Every page that names a service reads it from here. */
export const services = {
  "quantum-security": {
    question: "Will our data still be secret in ten years?",
    name: "Quantum security for BFSI welrkjewj",
    shortName: "Quantum security for BFSI",
    what: "Find where your encryption relies on algorithms that are being retired, then move your most important data to quantum-resistant ones.",
    first: "Encryption inventory in about a week",
  },
  "penetration-testing": {
    question: "Can someone read another customer’s data in our app?",
    name: "Penetration testing (VAPT)",
    shortName: "Penetration testing",
    what: "With your permission, we attack your web apps, APIs and mobile apps the way a criminal would, then show you what to fix first.",
    first: "Report in about four weeks",
  },
  "application-code-security": {
    question: "What is hiding in our code?",
    name: "Application and code security",
    shortName: "Application and code security",
    what: "We find the weaknesses in your code and design, help you fix them, and keep checking as your software changes.",
    first: "Report in about three weeks",
  },
  "ai-application-testing": {
    question: "Can our AI assistant be tricked?",
    name: "AI application security testing",
    shortName: "AI application testing",
    what: "We test chatbots, document search and AI agents for the ways they can be tricked into leaking data or taking actions they shouldn’t.",
    first: "Report in about three weeks",
  },
  "cloud-network-review": {
    question: "What have we left open in the cloud?",
    name: "Cloud and network review",
    shortName: "Cloud and network review",
    what: "We check who can get in, what is exposed and what is logged across your cloud accounts and networks, then give you the fixes in order.",
    first: "Gap list in about three weeks",
  },
  "breach-drill": {
    question: "Who decides what in the first hour of an attack?",
    name: "Breach drill",
    shortName: "Breach drill",
    what: "We rehearse a cyberattack with your leaders and engineers, and measure how fast you notice, decide and recover.",
    first: "Tabletop drill in about two weeks",
  },
  "compliance-readiness": {
    question: "A customer wants ISO 27001 or SOC 2 evidence. Are we ready?",
    name: "Compliance readiness and audits",
    shortName: "Compliance and audits",
    what: "We find and close the gaps between how you work today and what ISO 27001, SOC 2, GDPR, DPDP or HIPAA asks for, before the auditor arrives.",
    first: "Gap report in about four weeks",
  },
  "24x7-monitoring": {
    question: "Who is watching on Saturday night?",
    name: "24/7 monitoring",
    shortName: "24/7 monitoring",
    what: "Our engineers watch your cloud, applications and users around the clock, call you when it matters and lead the response.",
    first: "Watching from about week five",
  },
} as const;

export type ServiceSlug = keyof typeof services;

export const serviceSlugs = Object.keys(services) as ServiceSlug[];
