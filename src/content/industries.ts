/** The five industries, word for word. Every page that names an industry reads it from here. */
export const industries = {
  bfsi: {
    name: "Banking and finance",
    stakes: "Money, KYC files and trust",
    atStake: "At stake: money, KYC files and trust.",
    question: "Which of your data must still be secret in 2035?",
    start: "Good place to start: quantum inventory, then penetration testing.",
  },
  medtech: {
    name: "MedTech",
    stakes: "Patient safety and lifelong records",
    atStake: "At stake: patient safety and lifelong records.",
    question: "What security evidence will your next submission or hospital buyer ask for?",
    start: "Good place to start: penetration testing with a code review.",
  },
  "enterprise-platforms": {
    name: "Enterprise platforms",
    stakes: "Customer records in rented platforms",
    atStake: "At stake: customer records in rented platforms.",
    note: "Companies that run on, or build for, Salesforce, Zoho, AWS, Databricks, Shopify or Wiz.",
    question: "Who checks the code and settings you added on top?",
    start: "Good place to start: application and code security, then cloud review.",
  },
  logistics: {
    name: "Logistics",
    stakes: "Dispatch, tracking and carrier links",
    atStake: "At stake: dispatch, tracking and carrier links.",
    question: "How long can you run if dispatch goes down tonight?",
    start: "Good place to start: breach drill, then cloud and network review.",
  },
  construction: {
    name: "Construction",
    stakes: "Staged payments, drawings and bids",
    atStake: "At stake: staged payments, drawings and bids.",
    question: "How do you check a request to change bank details?",
    start: "Good place to start: breach drill, then cloud and network review.",
  },
} as const;

export type IndustryId = keyof typeof industries;

export const industryIds = Object.keys(industries) as IndustryId[];
