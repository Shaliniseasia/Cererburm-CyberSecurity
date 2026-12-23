import type { ServicePageContent } from "./types";

export const monitoring = {
  sample: {
    label: "Sample night log",
    context: "Saturday",
    status: "Contained as agreed",
    title: "A login that should not have happened",
    entries: [
      { time: "02:14", text: "Finance account signs in from a new country", who: "Alert" },
      { time: "02:16", text: "An engineer reads it and checks the account’s history", who: "Us" },
      { time: "02:21", text: "Your named contact picks up the phone", who: "You" },
      { time: "02:26", text: "The account is locked, as agreed in advance", who: "Us" },
      { time: "08:00", text: "A short written summary is in your inbox", who: "Us" },
    ],
    footer: "Real response times are agreed in your scope.",
  },
  week: {
    title: "An office day covers less than a quarter of the week",
    intro: "An alert at 9 p.m. on Friday can wait until Monday, unless someone is awake to read it.",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    scale: ["Midnight", "Noon", "Midnight"],
    office: "40 office hours",
    empty: "128 hours when the office is empty",
    source: "Calculation: 5 days of 8 hours is 40 of the 168 hours in a week.",
  },
  stages: {
    title: "One team watches, calls and responds",
    intro: "The engineers who watch your systems know how software is built and run, so an alert reaches people who can act on it.",
    steps: [
      { title: "Connect", when: "Setup", text: "Cloud, applications, email and user logins send their logs to one place" },
      { title: "Watch", when: "Day and night", text: "Alerts read around the clock, with false alarms removed" },
      { title: "Respond", when: "With your contact", text: "We call your named contact and guide the containment steps you have agreed" },
      { title: "Improve", when: "Every month", text: "A summary of what was seen, what was done and what to tighten" },
    ],
  },
  delivery: {
    phases: [
      { title: "Connect and tune", when: "Weeks 1 to 4", length: 4, fixed: true },
      { title: "Watched around the clock", when: "From about week 5", length: 6, fixed: false },
      { title: "Monthly summary", when: "Every month", length: 3, fixed: false },
    ],
    items: [
      { term: "Alerts handled", text: "Checked by a person before they reach you" },
      { term: "A call when it matters", text: "To your named contact, with clear next steps" },
      { term: "Monthly summary", text: "What was seen, what was done, what to tighten" },
      { term: "Response plan", text: "Who is called and what may be switched off" },
    ],
    note: "This is a new service, run by our own operations engineers. We agree in advance who can be called at night and what may be switched off without asking. Response times are set in your scope.",
  },
  fit: { title: "Strongest where the business runs nights and weekends", source: "Source: SEBI cyber resilience framework, August 2024." },
  begin: ["List the systems that must never go unwatched.", "Name who can be called at night, and what they can decide.", "Watching starts about four weeks after setup begins."],
  together: ["breach-drill", "cloud-network-review"],
} as const satisfies ServicePageContent & Record<string, unknown>;
