import type { ServicePageContent } from "./types";

export const breachDrill = {
  sample: {
    label: "Sample scorecard",
    context: "Tabletop drill",
    status: "95 minutes",
    title: "Where the time went",
    stages: [
      { name: "Someone notices", minutes: 12, label: "12 min" },
      { name: "The right person is reached", minutes: 41, label: "41 min" },
      { name: "The decision is made", minutes: 27, label: "27 min" },
      { name: "Systems are isolated", minutes: 15, label: "15 min" },
    ],
    footer: "Biggest gap: the phone list was on a server the “attack” had taken down. Fix: print it.",
  },
  clock: {
    title: "In a breach, the legal clock starts before the facts are in",
    intro: "A plan nobody has practised is a document. A drill shows which parts of it work.",
    events: [
      { when: "Hour 0", source: "You notice", text: "Who decides, who is called, and can you reach them at night?" },
      { when: "24 hours", source: "EU NIS2", text: "Early warning due from covered firms, transport among them" },
      { when: "72 hours", source: "GDPR", text: "Personal data breach reported to the regulator" },
      { when: "1 month on", source: "EU NIS2", text: "Final report due, with the cause and the fixes" },
    ],
    sources: "Sources: Directive (EU) 2022/2555, Article 23; GDPR, Article 33. Clocks run from becoming aware of the incident.",
  },
  drills: {
    title: "Practise around a table first, then against a live attack",
    intro: "Stories we can play: ransomware, a stolen login, a leaking supplier, a fake change of bank details.",
    options: [
      {
        title: "Tabletop drill",
        items: ["A realistic story, played out over a few hours", "Leaders, legal, IT and communications in one room", "No systems are touched", "Tests decisions, contacts and the written plan"],
      },
      {
        title: "Live attack drill",
        items: ["A controlled attack on agreed systems", "Your technical team responds as if it were real", "Agreed limits and a stop button throughout", "Tests detection, containment and recovery"],
      },
    ],
  },
  delivery: {
    phases: [
      { title: "Plan the story", when: "Week 1", length: 2, fixed: true },
      { title: "Tabletop and scorecard", when: "Week 2", length: 3, fixed: true },
      { title: "Close the gaps", when: "Your pace", length: 3, fixed: false },
      { title: "Live attack drill", when: "When you are ready", length: 3, fixed: false },
    ],
    items: [
      { term: "Scorecard", text: "Time to notice, decide, contain and recover" },
      { term: "Gap list", text: "Missing contacts, unclear roles, tools that did not help" },
      { term: "Updated response plan", text: "Corrected with what the drill showed" },
      { term: "Leadership summary", text: "What worked and what to invest in" },
    ],
    note: "Start with the tabletop. Closing the gaps it finds makes the live drill worth more. A live drill may involve a specialist partner, named in your scope, and never starts without signed limits and named contacts on both sides.",
  },
  fit: { title: "Strongest where an outage or a false payment hurts most", source: "Sources: Regulation (EU) 2022/2554 (DORA); SEBI cyber resilience framework; Directive (EU) 2022/2555 (NIS2); FBI IC3 report 2025." },
  begin: ["Choose the story that worries you most.", "Name the 6 to 12 people who would really be involved.", "The tabletop runs about two weeks later."],
  together: ["24x7-monitoring", "compliance-readiness"],
} as const satisfies ServicePageContent & Record<string, unknown>;
