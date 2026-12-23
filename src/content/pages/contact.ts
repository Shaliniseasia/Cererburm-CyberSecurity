/** Contact page copy, word for word from the live page. Address, phone and email come from ../site.ts. */
export const contactPage = {
  title: "Contact",
  description: "Book a free scoping call with Cerebrum Infotech. Write to us or call, and say what you would like looked at, who is asking for it and by when.",
  hero: { title: "Tell us what worries you", lead: "The first call is free and takes about 30 minutes. A written scope and a fixed quote follow.", cta: "Write to us" },
  details: {
    email: "Email",
    phone: "Phone",
    office: "Office",
    weakness: { term: "Weakness in this site", text: "Write to the same address with “Security” in the subject." },
  },
  help: {
    title: "Three things help us answer well",
    items: ["What you would like looked at.", "Who is asking for it: a customer, a regulator or your board.", "The date you need it by."],
    note: "Please leave out passwords, keys and customer data. We never need them in an email.",
  },
} as const;
