import type { ServicePageContent } from "./types";

export const penetrationTesting = {
  sample: {
    label: "Sample findings list",
    context: "Web app and API",
    status: "After retest",
    title: "What we found, worst first",
    findings: [
      { severity: "High", name: "One account can open another customer’s invoice", state: "Closed" },
      { severity: "High", name: "A password reset link works twice", state: "Closed" },
      { severity: "Medium", name: "No limit on login attempts", state: "Closed" },
      { severity: "Low", name: "Error pages name the software version", state: "Accepted by client" },
    ],
    footer: "The retest letter lists the same four lines, so you can show a customer what was closed.",
  },
  climb: {
    title: "A serious flaw can look like normal use",
    intro: "A scanner sees a page that loads correctly. A tester sees that it loaded for the wrong person.",
    steps: [
      { label: "Step 1", title: "An ordinary login", text: "Someone signs in with a normal customer account." },
      { label: "Step 2", title: "One number changed", text: "They edit the invoice number in the web address." },
      { label: "Step 3", title: "Another customer’s data", text: "The app shows it, because nobody checks who is asking." },
    ],
    source: "Illustration of broken access control, the first item in the OWASP Top 10:2025.",
  },
  covers: {
    title: "Tested by hand, ranked by business risk",
    intro: "We test to OWASP WSTG, the OWASP API Security Top 10 and MASVS, and score findings with CVSS.",
    items: [
      { term: "Login and sessions", text: "Password reset, multi-factor login, session theft" },
      { term: "Access control", text: "Can one user see or change what belongs to another?" },
      { term: "Business logic", text: "Skipped payments, reused coupons, broken approvals" },
      { term: "Injection and input", text: "Harmful input reaching databases, files or browsers" },
      { term: "APIs", text: "Hidden endpoints, too much data returned, missing limits" },
      { term: "Mobile apps", text: "Data stored on the phone, app-to-server traffic" },
    ],
  },
  delivery: {
    phases: [
      { title: "Scope and access", when: "Before we start", length: 2, fixed: false },
      { title: "Testing", when: "Weeks 1 to 3", length: 4, fixed: true },
      { title: "Report and readout", when: "Week 4", length: 2, fixed: true },
      { title: "Your fixes, our retest", when: "When you are ready", length: 3, fixed: false },
    ],
    items: [
      { term: "Executive summary", text: "Overall risk in business terms, for leaders and boards" },
      { term: "Ranked findings", text: "Evidence, severity, steps to reproduce and how to fix each one" },
      { term: "Readout session", text: "A walkthrough with your engineers, so every finding has an owner" },
      { term: "Retest letter", text: "Confirms which fixes work, ready to share with customers" },
    ],
    note: "Every finding is confirmed by a tester, never pasted from a scanner. Testing can be black-box, grey-box or white-box. Critical issues are reported within one business day of being confirmed.",
  },
  fit: { title: "Strongest where someone will ask you for proof", source: "Sources: PCI DSS v4.0.1; SEBI cyber resilience framework; FDA premarket cybersecurity guidance, February 2026; marketplace review rules." },
  begin: ["Tell us the web addresses, apps and user roles to cover.", "Give us a test environment and two accounts for each role.", "Sign the scope, test windows and rules, and testing begins."],
  together: ["application-code-security", "ai-application-testing"],
} as const satisfies ServicePageContent & Record<string, unknown>;
