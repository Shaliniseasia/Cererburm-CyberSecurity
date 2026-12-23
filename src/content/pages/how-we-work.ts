/** How we work page copy, word for word from the live page. */
export const howWeWorkPage = {
  title: "How we work",
  description: "Six steps from a free scoping call to a retest: signed permission first, critical issues within one business day, and fixes confirmed by a second engineer.",
  hero: { title: "Every job ends with a fix and a retest", lead: "A report alone changes nothing. We stay until the weakness is closed and someone else has checked it." },
  steps: [
    { title: "Scope", text: "A free call, then a written scope and a fixed quote." },
    { title: "Authorise", text: "You sign the scope, the test windows and the rules. Nothing is tested before that." },
    { title: "Test", text: "Critical issues reach you within one business day of being confirmed." },
    { title: "Report", text: "A second person reviews it, then we walk your team through it." },
    { title: "Fix", text: "Your developers close the findings, or ours do." },
    { title: "Retest", text: "An engineer who did not make the fix confirms that it works." },
  ],
  roles: {
    title: "Who does what",
    intro: "It helps to know this before you compare quotes.",
    items: [
      { term: "We do", text: "Test, review, fix with your team, retest, and help you prepare for an audit." },
      { term: "Independent bodies do", text: "Accredited bodies issue ISO 27001 certificates, and CPA firms issue SOC 2 reports." },
      { term: "Empanelled firms do", text: "Audits that require CERT-In empanelment are carried out by an empanelled firm, named in your scope." },
      { term: "Specialists do", text: "When a job needs one, you see the name in your scope before you sign." },
    ],
  },
  data: {
    title: "How we treat your data",
    items: [
      { term: "Permission first", text: "Nothing is tested before you have signed the scope, the test windows and the rules." },
      { term: "As little access as possible", text: "Read-only accounts wherever the job allows it." },
      { term: "In your environment", text: "Code can stay with you: we can work on read-only access inside your systems." },
      { term: "Deleted at the end", text: "Evidence is kept only for the engagement, then securely deleted." },
    ],
  },
} as const;
