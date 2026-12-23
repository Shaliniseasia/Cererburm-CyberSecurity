import type { ServicePageContent } from "./types";

export const applicationCodeSecurity = {
  sample: {
    label: "Sample code finding",
    context: "Severity: high",
    status: "Fixed",
    title: "A database password is written in the code",
    file: "jobs/nightly-backup.js, line 12",
    before: { label: "Before", code: "const password = \"S••••••••9\"" },
    after: { label: "After", code: "const password = process.env.BACKUP_DB_PASSWORD" },
    notes: [
      { term: "Why it matters", text: "Everyone who can read the code can open the database." },
      { term: "Also do this", text: "Change the password. The old one is still in the code’s history." },
      { term: "Keep it fixed", text: "Check every change for new passwords before it is merged." },
    ],
  },
  views: {
    title: "Some weaknesses only show from the inside",
    intro: "Every release can add new ones, so the first review is a start and regular checks keep it true.",
    outside: {
      title: "What a test from outside can see",
      items: ["Login pages and forms", "APIs that answer the internet", "Error messages and headers", "Visible versions of known software"],
    },
    inside: {
      title: "What only the code shows",
      items: ["Passwords and keys left in files", "Vulnerable libraries nobody updated", "Admin functions with no check behind them", "Parts that trust each other without asking"],
    },
  },
  tiers: {
    title: "One service, three ways to take it",
    intro: "We review to OWASP ASVS and NIST SSDF. Tools do the first pass, and an engineer confirms every finding.",
    options: [
      {
        label: "One application",
        title: "Code review",
        items: ["Code, design and settings", "AI-written code included", "Libraries, passwords, keys", "Report in three weeks"],
      },
      {
        label: "One to three repositories",
        title: "Deep codebase review",
        items: ["Led by a senior architect", "What each part trusts", "Customers’ data kept apart", "Trust map in six weeks"],
      },
      {
        label: "All year",
        title: "Yearly programme",
        items: ["Scans on every change", "Monthly report and call", "Quarterly web and API scan", "Yearly manual test, retest"],
      },
    ],
  },
  delivery: {
    phases: [
      { title: "Access and walkthrough", when: "Before we start", length: 2, fixed: false },
      { title: "Code and design report", when: "Week 3", length: 3, fixed: true },
      { title: "Deep review, if chosen", when: "Week 6", length: 3, fixed: true },
      { title: "Continuous checks, if chosen", when: "First findings in week 4, then all year", length: 4, fixed: false },
    ],
    items: [
      { term: "Review report", text: "Findings by file and line, ranked, with a suggested fix" },
      { term: "Trust map", text: "Deep review: who and what each part trusts, and the top risks" },
      { term: "Monthly report", text: "Programme: open, fixed and overdue, on one page" },
      { term: "Retest letter", text: "Confirms which fixes work, ready to share with customers" },
    ],
    note: "Most clients can start with the one-off review. Choose the deep review for systems with history: several repositories, several teams, many customers on one platform. Choose the programme if you release at least monthly; it is a yearly contract for each application, billed monthly. We can work on read-only access, in your environment if you prefer, so the code never has to leave it.",
  },
  fit: { title: "Strongest where you build software and change it often", source: "Sources: FTC Safeguards Rule, 16 CFR 314.4; US FD&C Act, section 524B." },
  begin: ["Choose one application or repository to begin with.", "Give us read-only access and an hour with a lead developer.", "You get a ranked report about three weeks later."],
  together: ["penetration-testing", "ai-application-testing"],
} as const satisfies ServicePageContent & Record<string, unknown>;
