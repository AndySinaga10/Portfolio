export type ProjectKind = "case-study" | "highlight";

export const kindLabels: Record<ProjectKind, { name: string; cta: string }> = {
  "case-study": { name: "Case study", cta: "Read case study" },
  highlight: { name: "Project highlight", cta: "View project highlight" },
};

export interface CaseStudy {
  slug: string;
  /** A full UX case study, or a project highlight that shows the work without the full process. */
  kind: ProjectKind;
  title: string;
  company: string;
  description: string;
  image: string;
  imageAlt: string;
  /** ISO 8601 date or interval covered by the project. */
  period: string;
  /** Date this page's content last changed. Update it when editing the page. */
  lastModified: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "pashouses",
    kind: "highlight",
    title: "Pashouses PropTech App",
    company: "Pashouses",
    description:
      "Canvassing tracker, lead distribution, chat and KPR calculator: how Andi Yusup Sinaga designed Pashouses' sales tools and property website.",
    image: "/og/pashouses.jpg",
    imageAlt: "Pashouses DashSales, tracker and KPR calculator shown on three phones",
    period: "2022-10/2024-01",
    lastModified: "2026-11-08",
  },
  {
    slug: "nadi-refund",
    kind: "case-study",
    title: "Nadi Refund System",
    company: "Nadi Healthcare",
    description:
      "UX case study by Andi Yusup Sinaga: transforming traditional medical service refund workflows into a seamless semi-automated experience at Nadi Healthcare.",
    image: "/og/nadi-refund.jpg",
    imageAlt: "Nadi refund system UX case study shown on four phone screens",
    period: "2022-08",
    lastModified: "2026-12-15",
  },
  {
    slug: "nadi-highlight",
    kind: "highlight",
    title: "MyPharma App & Dashboard",
    company: "Nadi Healthcare",
    description:
      "How Andi Yusup Sinaga designed MyPharma, a medical e-commerce app and pharmacy dashboard covering prescriptions, checkout, refunds and subscriptions.",
    image: "/og/nadi-highlight.jpg",
    imageAlt: "MyPharma medical e-commerce mobile app screens for Nadi Healthcare",
    period: "2022-04",
    lastModified: "2026-11-08",
  },
  {
    slug: "nle-multi-destination",
    kind: "case-study",
    title: "NLE Multi Destination",
    company: "National Logistic Ecosystem",
    description:
      "UX case study by Andi Yusup Sinaga: redesigning multi-destination truck search and results for Bea Cukai's National Logistics Ecosystem website and mobile app.",
    image: "/og/nle-multi-destination.jpg",
    imageAlt: "NLE multi-destination UX case study cover with logistics search screens",
    period: "2021-11",
    lastModified: "2026-12-15",
  },
];

export function getCaseStudy(slug: string) {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`Unknown case study: ${slug}`);
  return study;
}
