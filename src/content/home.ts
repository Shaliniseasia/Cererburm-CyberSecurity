/** Homepage copy, word for word from the supplied content document. */

export const hero = {
  title: ["Small gaps let attackers in. as.,dnfkjashd", "We find them first."],
  lead: "We test, review and watch software for companies trusted with money, health records and deliveries.",
  cta: "Book a scoping call",
} as const;

export const climb = {
  note: "An illustration, not a real case.",
  instruction: "Close any gap and the climb ends there.",
  outcome: "Customer records are copied.",
  /** These three come from the interactive version on the company's current site. */
  stopped: (step: number) => `Stopped at step ${step}. The records stay put.`,
  close: "Close this gap",
  reopen: "Reopen",
  steps: [
    { title: "A password is left in old code", foundBy: "application and code security", service: "application-code-security" },
    { title: "It still opens a test server", foundBy: "cloud and network review", service: "cloud-network-review" },
    { title: "One account can open another customer’s invoice", foundBy: "penetration testing", service: "penetration-testing" },
    { title: "The alert arrives on Saturday night", foundBy: "24/7 monitoring", service: "24x7-monitoring" },
    { title: "Nobody knows who should decide", foundBy: "breach drill", service: "breach-drill" },
  ],
} as const;

export const finding = {
  title: "You see exactly what we saw",
  body: [
    "Each finding shows the request, the answer and the fix, so your developers can repeat it without calling us.",
    "When it is fixed, we test it again and put the result in writing.",
  ],
  cta: "How a job runs",
  label: "Sample finding",
  severity: "Severity: high",
  status: "Closed after retest",
  name: "One account can open another customer’s invoice",
  columns: ["Request", "Answer", "What came back"],
  /** `changed` is the one digit the finding is about. */
  requests: [
    { method: "GET", path: "/invoices/1048", changed: "2", answer: 200, result: "Customer A’s invoice", tone: "own" },
    { method: "GET", path: "/invoices/1048", changed: "3", answer: 200, result: "Customer B’s invoice", tone: "leak" },
    { method: "GET", path: "/invoices/1048", changed: "3", answer: 403, result: "Refused, after the fix", tone: "fixed" },
  ],
  notes: [
    { term: "Why it matters", text: "Anyone with a login can read every invoice by changing one number." },
    { term: "The fix", text: "Check who owns the invoice on the server, for every request." },
    { term: "The retest", text: "Repeated by an engineer who did not make the fix." },
  ],
} as const;

export const services = {
  title: "Which question is yours?",
  groups: [
    { title: "Find the gaps", items: ["penetration-testing", "application-code-security", "ai-application-testing", "cloud-network-review"] },
    { title: "Be ready for a bad night", items: ["breach-drill", "24x7-monitoring"] },
    { title: "Show the evidence", items: ["compliance-readiness"] },
  ],
} as const;

export const quantum = {
  title: "Will our data still be secret in ten years?",
  body: "Find where your encryption relies on algorithms that are being retired, then move your most important data to quantum-resistant ones.",
  cta: "Quantum security for BFSI",
  timeline: [
    { when: "Now", source: "SEBI, CERT-In", text: "Indian guidance already asks for an inventory of the encryption you use." },
    { when: "2028–29", source: "RBI committee", text: "Proposes moving high-priority systems by 2028 and aiming for full adoption by 2029." },
    { when: "2030", source: "NIST", text: "RSA and elliptic-curve algorithms deprecated after this year." },
    { when: "2035", source: "NIST", text: "RSA and elliptic-curve algorithms not allowed after this year." },
  ],
  sources:
    "Sources: SEBI cyber resilience framework and annual report 2025–26; RBI committee report, 9 December 2026 (a proposal); NIST IR 8547, October 2026; CERT-In BOM guidelines v2.0, July 2025.",
} as const;

export const industries = { title: "What we would ask you first" } as const;

/** Shown in the bar above the navigation on every page. */
export const notice = "The first call is free and takes about 30 minutes.";

export const footer = {
  privacy: "This site has no analytics or advertising trackers.",
  report: "Report a weakness in this site.",
} as const;
