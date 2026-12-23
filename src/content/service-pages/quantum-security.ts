import type { ServicePageContent } from "./types";

export const quantumSecurity = {
  sample: {
    label: "Sample encryption inventory",
    context: "One lending product",
    status: "Two items to move first",
    title: "How long must each one hold?",
    mark: "After 2035, RSA and elliptic curves are not allowed (NIST)",
    items: [
      { name: "App to server traffic", algorithm: "X25519 key exchange", needed: "Needed until 2037", until: 2037, action: "Move first" },
      { name: "Loan e-signatures", algorithm: "RSA-2048", needed: "Needed until 2042", until: 2042, action: "Move first" },
      { name: "Stored KYC files", algorithm: "AES-256", needed: "Needed until 2037", until: 2037, action: "Keep" },
      { name: "Supplier file transfer", algorithm: "RSA-2048", needed: "Needed until 2029", until: 2029, action: "Move later" },
    ],
  },
  dates: {
    title: "Data you send today may still need to be secret in 2035",
    intro: "Traffic recorded today can be decrypted once quantum computers are strong enough. Nobody knows that date, so the data that must stay secret longest comes first.",
    events: [
      { when: "Now", source: "SEBI, CERT-In", text: "Indian guidance already asks for an inventory of the encryption you use" },
      { when: "2028–29", source: "RBI committee", text: "Proposes moving high-priority systems by 2028 and aiming for full adoption by 2029" },
      { when: "2030", source: "NIST", text: "RSA and elliptic-curve algorithms deprecated after this year" },
      { when: "2035", source: "NIST", text: "RSA and elliptic-curve algorithms not allowed after this year" },
    ],
    sources: "Sources: SEBI cyber resilience framework and annual report 2025–26; RBI committee report, 9 December 2026 (a proposal); NIST IR 8547, October 2026; CERT-In BOM guidelines v2.0, July 2025.",
  },
  stages: {
    title: "Start with an inventory of one product",
    intro: "See it first: we can demonstrate quantum-resistant connections on our own systems, with measured speeds.",
    steps: [
      { title: "Inventory", when: "About 1 week", text: "Every key, certificate, secure connection and encryption library in one product" },
      { title: "Assessment", when: "About 3 weeks", text: "Risks ranked by how long the data must stay secret, with a migration plan and budget ranges" },
      { title: "Migration", when: "Two-week sprints", text: "Quantum-resistant connections where your cloud or servers support them, each tested and with a way back" },
      { title: "Certificates and care", when: "With a specialist partner", text: "Certificates, code signing and key stores, then a yearly inventory update" },
    ],
  },
  delivery: {
    phases: [
      { title: "Inventory", when: "Week 1", length: 2, fixed: true },
      { title: "Assessment", when: "Weeks 2 to 4", length: 3, fixed: true },
      { title: "Migration sprints", when: "From week 5, two weeks each", length: 4, fixed: false },
      { title: "Yearly update", when: "After migration", length: 2, fixed: false },
    ],
    items: [
      { term: "Encryption inventory", text: "Keys, certificates and libraries as a cryptographic bill of materials (CycloneDX)" },
      { term: "Risk register", text: "Each item ranked by how long its data must stay secret" },
      { term: "Migration plan", text: "What to change first, budget ranges and questions for your vendors" },
      { term: "Test evidence", text: "Results for every change, with a tested way back" },
    ],
    note: "The inventory can be booked on its own or alongside a test. This is a new field, so we say it plainly: we have not yet completed a post-quantum migration for a client. We show you our method and a working demonstration before you decide.",
  },
  fit: { title: "Built for banking and finance, useful wherever data lives long", source: "Source: SEBI cyber resilience framework and annual report 2025–26." },
  begin: ["Choose one product, such as mobile banking, lending or trading.", "Name one owner and give us read-only access and a test system.", "The first inventory is in your hands about a week after access."],
  together: ["cloud-network-review", "application-code-security"],
} as const satisfies ServicePageContent & Record<string, unknown>;
