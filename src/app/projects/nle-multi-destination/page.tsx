import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CaseStudyExtras from "@/components/product/CaseStudyExtras";
import { getCaseStudy } from "@/data/caseStudies";

const study = getCaseStudy("nle-multi-destination");
const ogTitle = "NLE Multi Destination UX Case Study | Andi Yusup Sinaga";

export const metadata: Metadata = {
  title: "NLE Multi Destination UX Case Study",
  description: study.description,
  alternates: { canonical: "/projects/nle-multi-destination" },
  openGraph: {
    type: "article",
    url: "/projects/nle-multi-destination",
    title: ogTitle,
    description: study.description,
    images: [{ url: study.image, width: 1200, height: 630, alt: study.imageAlt }],
  },
  twitter: { card: "summary_large_image", title: ogTitle, images: [study.image] },
};

const accent = "#ff6f61";

const meta = [
  { label: "Role", value: "UI/UX Designer" },
  { label: "Timeline", value: "November 2021" },
  { label: "Tools", value: "Figma" },
  { label: "Client", value: "NLE, Bea Cukai" },
];

const responsibilities = [
  "Lead designer for the website and mobile app",
  "Gathered information about logistics and every related aspect",
  "Presented mockups to the client and revised them when needed",
  "Gathered feedback from potential users and logistics platforms",
];

const steps = [
  {
    title: "Solution",
    body: "First, separate the search form from the search results. Then redesign the form so it stays balanced with up to four destinations; more can still be added below for the rare cases that need them. In the results, information repeated in every row moves to a shared header, so each row shows only what differs.",
  },
  {
    title: "Validate",
    body: "The client and potential users found no problems on the web. On mobile, though, multi destination was tricky: with so little screen space, arrows or commas broke the layout, and the system has to support four destinations and more.",
  },
  {
    title: "Iteration",
    body: "On mobile, the form now shows the number of destinations requested. Tapping it opens a bottom sheet with the full destination list, so any number of destinations fits without crowding the other fields.",
  },
  {
    title: "Conclusion",
    body: "A website and mobile app on a very short timeline meant researching efficiently to meet the client's needs and keep end users comfortable. Starting with very little information was hard, but in the end we satisfied the client and answered every tricky request.",
  },
];

// Parts of the full case study, in order, rendered from the PDF into public/case-studies/nle-multi-destination.
const caseStudyParts = [
  { height: 4355, alt: "Cover, project background, goals and objective, my roles and the problem" },
  { height: 4355, alt: "Define problem and solution: multi-destination truck search form and grouped results" },
  { height: 4355, alt: "Validate and iteration: mobile search results and the destination bottom sheet" },
  { height: 4354, alt: "Conclusion with final web and mobile screens, and previous project shots" },
];

function SectionLabel({
  as: Tag = "h2",
  children,
}: {
  as?: "h2" | "p";
  children: React.ReactNode;
}) {
  return (
    <Tag className="mb-4 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-cream/85 sm:mb-5 sm:text-sm">
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
      {children}
    </Tag>
  );
}

export default function NleMultiDestinationPage() {
  return (
    <main className="min-h-screen bg-plum text-cream">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 pt-28 pb-12 sm:pt-32 sm:pb-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-cream/85 hover:text-coral transition-colors mb-8 sm:mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to projects
        </Link>

        <SectionLabel as="p">National Logistic Ecosystem · UX Case Study</SectionLabel>

        <h1 className="font-display text-5xl sm:text-7xl font-black uppercase leading-[0.95] tracking-tight mb-4">
          NLE Multi Destination UX Case
        </h1>

        <p className="text-cream/85 text-sm sm:text-base leading-relaxed max-w-2xl mb-10">
          Redesigning multi-destination truck search and results for Bea
          Cukai&rsquo;s National Logistics Ecosystem website and mobile app.
        </p>

        <div className="flex flex-wrap gap-2 mb-12">
          {["Logistics", "Web App", "Mobile App"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-bold uppercase tracking-wider border"
              style={{
                color: accent,
                backgroundColor: `${accent}18`,
                borderColor: `${accent}55`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="relative w-full overflow-hidden bg-plum-deep mb-12">
          <Image
            src="/NLE-UX.png"
            alt={study.imageAlt}
            width={831}
            height={513}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {meta.map((item) => (
            <div key={item.label} className="bg-plum-deep p-4 sm:p-5">
              <p className="text-[11px] sm:text-xs text-cream/75 uppercase tracking-wider mb-1.5">
                {item.label}
              </p>
              <p className="text-sm sm:text-base font-semibold text-cream">{item.value}</p>
            </div>
          ))}
        </div>

        <section className="mb-16 sm:mb-20">
          <SectionLabel>Project Background</SectionLabel>
          <div className="space-y-4 text-sm sm:text-base text-cream/85 leading-relaxed max-w-3xl">
            <p>
              The NLE team at Bea Cukai asked our team at Dasa to re-engineer
              the NLE website and to design and build a mobile app.
            </p>
            <p>
              The look and feel needed work to become usable while staying
              friendly, and the new flow differed from the existing one, so we
              gathered requirements to meet the client&rsquo;s goals and
              expectations, for both the client and the future users of the
              website and app.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
          <div className="bg-plum-deep p-5 sm:p-7">
            <h3 className="text-lg sm:text-xl font-bold mb-3">Goals and Objective</h3>
            <p className="text-sm text-cream/85 leading-relaxed">
              Make NLE the orchestrator for every logistics platform in
              Indonesia, scalable enough to serve the rest of the world. Two
              roles use it, logistics company representatives and end
              customers, so it had to be simple for the first and friendly for
              the second without explaining it in too many words.
            </p>
          </div>
          <div className="bg-plum-deep p-5 sm:p-7">
            <h3 className="text-lg sm:text-xl font-bold mb-3">The Problem</h3>
            <p className="text-sm text-cream/85 leading-relaxed">
              Truck services allow several destinations per request. The
              existing form added a field below for each one, so even two or
              three destinations broke the layout. In the results they were
              joined by commas, which broke the design too, and every row
              repeated the same information, making the list hard to read.
            </p>
          </div>
        </section>

        <section className="mb-16 sm:mb-20">
          <SectionLabel>My Roles and Responsibility</SectionLabel>
          <ol className="max-w-3xl divide-y divide-cream/15 border-y border-cream/15">
            {responsibilities.map((item, i) => (
              <li key={item} className="flex gap-4 py-3 text-sm sm:text-base text-cream/85">
                <span style={{ color: accent }} className="font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-16 sm:mb-20">
          <SectionLabel>From Solution to Iteration</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {steps.map((item) => (
              <div key={item.title} className="bg-plum-deep p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-cream mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-cream/85 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionLabel>Full Case Study</SectionLabel>
          <div className="flex flex-col bg-plum-deep">
            {caseStudyParts.map((part, i) => (
              <Image
                key={part.alt}
                src={`/case-studies/nle-multi-destination/part-${i + 1}.jpg`}
                alt={`NLE multi destination case study, part ${i + 1} of ${caseStudyParts.length}: ${part.alt}`}
                width={1600}
                height={part.height}
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="w-full h-auto"
              />
            ))}
          </div>
        </section>

        <CaseStudyExtras slug="nle-multi-destination" />
      </div>
    </main>
  );
}
