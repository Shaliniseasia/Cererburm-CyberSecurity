import type { IndustryId } from "./industries";
import type { ServiceSlug } from "./services";

export type Level = "Strong" | "Good" | "On request";

/**
 * How well each service suits each industry, and why.
 * One source for the table on the services page, the table on each service page and the lists on the industries page.
 */
export const fit: Record<ServiceSlug, Record<IndustryId, { level: Level; why: string }>> = {
  "quantum-security": {
    bfsi: { level: "Strong", why: "Payments, KYC files and loan records stay sensitive for years, and SEBI already stresses an encryption inventory." },
    medtech: { level: "Good", why: "Patient records stay private for life, and devices stay in use long after they are sold." },
    "enterprise-platforms": { level: "Good", why: "Cloud providers upgrade their own services; your settings, code and certificates are still yours to change." },
    logistics: { level: "On request", why: "Start with an inventory of partner connections and the certificates used to sign documents." },
    construction: { level: "On request", why: "Useful for long-life infrastructure projects with confidential designs." },
  },
  "penetration-testing": {
    bfsi: { level: "Strong", why: "PCI DSS requires penetration tests at least yearly. Tests under SEBI’s rules need a CERT-In empanelled firm, which we name in your scope." },
    medtech: { level: "Strong", why: "FDA guidance for connected devices recommends security testing, including penetration testing." },
    "enterprise-platforms": { level: "Strong", why: "Portals and custom apps are your code. Salesforce, Zoho and Shopify also review app security before listing." },
    logistics: { level: "Good", why: "Tracking portals, driver apps and carrier APIs are open to the internet all day." },
    construction: { level: "Good", why: "Tender, client and subcontractor portals hold prices, drawings and contracts." },
  },
  "application-code-security": {
    bfsi: { level: "Strong", why: "In lending and payments, one wrong assumption can expose every account. US FTC rules ask non-bank lenders to monitor continuously, or test yearly and scan every six months." },
    medtech: { level: "Strong", why: "US law asks connected-device makers for a software component list, secure development and a plan for weaknesses found after sale." },
    "enterprise-platforms": { level: "Strong", why: "Apex, Deluge, Shopify apps, Lambda functions and notebooks are your code to secure, and they change with every release." },
    logistics: { level: "Good", why: "Older transport systems carry years of added integrations, with keys and customer data." },
    construction: { level: "On request", why: "Useful if you build your own project, bidding or client apps." },
  },
  "ai-application-testing": {
    bfsi: { level: "Strong", why: "Assistants see accounts and KYC files, and CERT-In guidelines call for independent audits of AI from moderate risk up." },
    medtech: { level: "Strong", why: "Patient-facing assistants and note-writing tools handle health data and advice." },
    "enterprise-platforms": { level: "Strong", why: "Agents built with Agentforce, Amazon Bedrock or Databricks can read your records and act on them." },
    logistics: { level: "Good", why: "Agents that read shipping documents take in text written by strangers." },
    construction: { level: "Good", why: "Assistants that read tenders and contracts mix files from competing parties." },
  },
  "cloud-network-review": {
    bfsi: { level: "Good", why: "Shows who can reach customer data, a question auditors and partner banks ask." },
    medtech: { level: "Good", why: "Keeps patient data and device back-ends apart from office systems." },
    "enterprise-platforms": { level: "Strong", why: "On AWS and Databricks, access and exposure are your side of the split; Wiz findings still need people to fix them." },
    logistics: { level: "Strong", why: "Depots, scanners and carrier links meet on one network, and members of the US CTPAT programme must test IT security regularly." },
    construction: { level: "Strong", why: "Temporary site networks and shared project folders outlive the project." },
  },
  "breach-drill": {
    bfsi: { level: "Strong", why: "EU (DORA) and Indian (SEBI) rules ask some larger firms for live attack exercises." },
    medtech: { level: "Good", why: "Practise caring for patients and supporting devices while systems are down." },
    "enterprise-platforms": { level: "Good", why: "Play out a stolen admin login or a connected app that starts copying records." },
    logistics: { level: "Strong", why: "If dispatch stops, trucks stop; transport is also covered by the EU’s NIS2 rules." },
    construction: { level: "Strong", why: "Large staged payments attract fake bank-detail changes. Email payment fraud cost USD 3.05 billion in 2025, by reports to the FBI." },
  },
  "compliance-readiness": {
    bfsi: { level: "Strong", why: "Banks often ask suppliers for ISO 27001 or SOC 2 evidence before they sign." },
    medtech: { level: "Strong", why: "HIPAA requires a risk analysis from US healthcare organisations and their suppliers." },
    "enterprise-platforms": { level: "Strong", why: "The platform’s own certificates do not cover your company or your app." },
    logistics: { level: "Good", why: "Large shippers and retailers can ask carriers and software suppliers for security evidence." },
    construction: { level: "Good", why: "Public and infrastructure tenders can ask bidders for ISO 27001." },
  },
  "24x7-monitoring": {
    bfsi: { level: "Strong", why: "SEBI requires security monitoring from most firms it regulates, and lets a third party run it." },
    medtech: { level: "Good", why: "Hospitals and connected devices run all night, and so do attackers." },
    "enterprise-platforms": { level: "Good", why: "Watches logins, connected apps and unusual exports across cloud and business systems." },
    logistics: { level: "Strong", why: "Freight moves at night and at weekends, when office IT is closed." },
    construction: { level: "Good", why: "Offices and sites are empty for long periods, with systems still online." },
  },
};
