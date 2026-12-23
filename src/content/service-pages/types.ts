import type { ServiceSlug } from "../services";

export type Term = { term: string; text: string };

/** What every service page has. Each page adds its own sample and explanation on top. */
export type ServicePageContent = {
  delivery: {
    /** `length` is relative, for the chart. `fixed` marks work with a set length. */
    phases: readonly { title: string; when: string; length: number; fixed: boolean }[];
    items: readonly Term[];
    note: string;
  };
  fit: { title: string; source: string };
  begin: readonly string[];
  together: readonly ServiceSlug[];
};
