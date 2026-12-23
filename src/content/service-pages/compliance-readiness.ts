import type { ServicePageContent } from "./types";

export const complianceReadiness = {
  sample: {
    label: "Sample gap report",
    context: "ISO 27001:2022",
    status: "2 of 4 ready",
    title: "What the auditor will ask to see",
    columns: ["Control", "Evidence today", "State"],
    rows: [
      { control: "Backups are restored as a test", reference: "A.8.13", evidence: "Restore record, this quarter", state: "Ready" },
      { control: "Weaknesses are tracked and fixed", reference: "A.8.8", evidence: "Patch log with owners", state: "Ready" },
      { control: "Access rights are reviewed", reference: "A.5.18", evidence: "No record of a review", state: "Gap" },
      { control: "The incident plan is prepared", reference: "A.5.24", evidence: "Written, never practised", state: "Gap" },
    ],
    footer: "Each gap gets an owner and a date, so you know when you will be ready.",
  },
  questionnaire: {
    title: "One customer questionnaire can hold up a deal",
    intro: "Most of this work is evidence: doing the right things regularly, and being able to show it.",
    items: [
      { question: "Can you send your ISO 27001 certificate or SOC 2 report?", answer: "Not yet" },
      { question: "When did you last review who has access?", answer: "Not recorded" },
      { question: "Do you test your incident response plan?", answer: "Plan exists, never tested" },
      { question: "When was your last penetration test?", answer: "Two years ago" },
    ],
    source: "Illustration of typical buyer questions.",
  },
  handover: {
    title: "We prepare you; an independent body decides",
    intro: "GDPR, DPDP and HIPAA are laws with no official certificate: you receive a gap or audit report instead.",
    steps: [
      { label: "Our team", title: "Find and close gaps", text: "Gap review, policies, technical fixes and evidence, built around how you already work." },
      { label: "With our specialists", title: "Internal audit", text: "A practice audit with a written report, so there are no surprises." },
      { label: "Independent body", title: "Certificate or report", text: "Accredited bodies issue ISO 27001 certificates. CPA firms issue SOC 2 reports." },
    ],
  },
  delivery: {
    phases: [
      { title: "Gap review", when: "Weeks 1 to 4", length: 4, fixed: true },
      { title: "Close the gaps", when: "Set by the gap report", length: 4, fixed: false },
      { title: "Internal audit", when: "Before the real one", length: 2, fixed: false },
      { title: "External audit", when: "By an independent body", length: 3, fixed: false },
    ],
    items: [
      { term: "Gap report", text: "Where you stand against each requirement" },
      { term: "Action plan", text: "Who does what, in which order" },
      { term: "Policies and evidence", text: "Written to match what you really do" },
      { term: "Internal audit report", text: "Ready to show the external auditor" },
    ],
    note: "We are clear about roles: we prepare and support you, and we do not issue ISO certificates or SOC 2 reports ourselves. Whoever audits you must be independent of whoever built or fixed your systems.",
  },
  fit: { title: "Strongest where a buyer or regulator asks first", source: "India’s main DPDP duties apply from 13 May 2027 (DPDP Rules 2025). HIPAA: 45 CFR 164.308." },
  begin: ["Tell us who is asking, for which framework and by when.", "Share your current policies and a contact in IT, HR and legal.", "You get the gap report about four weeks later."],
  together: ["penetration-testing", "breach-drill"],
} as const satisfies ServicePageContent & Record<string, unknown>;
