import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import FigmaPrototypeLink from "@/components/product/FigmaPrototypeLink";
import { kindLabels, type ProjectKind } from "@/data/caseStudies";

type FeaturedProject = {
  kind: ProjectKind;
  company: string;
  title: string;
  teaser: string;
  tags: string[];
  thumbnail: string;
  thumbnailAlt: string;
  href: string;
};

// Project highlights show the work without the full UX process.
const projectHighlights: FeaturedProject[] = [
  {
    kind: "highlight",
    company: "Pashouses",
    title: "Pashouses",
    teaser: "Public website and internal mobile app featuring canvassing tracker and usability testing reports.",
    tags: ["Web App", "Mobile App", "Usability Testing"],
    thumbnail: "/thumbnail-pashouses.png",
    thumbnailAlt: "Pashouses DashSales inventory, canvassing tracker and KPR calculator shown on three phones",
    href: "/projects/pashouses",
  },
  {
    kind: "highlight",
    company: "Nadi Healthcare",
    title: "MyPharma Mobile & Dashboard",
    teaser: "End-to-end medical e-commerce platform for purchasing over-the-counter and prescription medications.",
    tags: ["E-Commerce", "Pharma", "Product Design"],
    thumbnail: "/project-nadi.png",
    thumbnailAlt: "MyPharma medical e-commerce app screens on three phones, built at Nadi Healthcare",
    href: "/projects/nadi-highlight",
  },
];

// Full UX case studies get their own section below the live products.
const uxCaseStudies: FeaturedProject[] = [
  {
    kind: "case-study",
    company: "Nadi Healthcare",
    title: "Nadi Refund System",
    teaser: "Transforming traditional medical service refund workflows into a seamless semi-automated experience.",
    tags: ["Healthcare", "Mobile App", "UX Research"],
    thumbnail: "/thumbnail-nadi-refund.png",
    thumbnailAlt: "Nadi Refund System UX case study cover with refund status and pharmacy screens on four phones",
    href: "/projects/nadi-refund",
  },
  {
    kind: "case-study",
    company: "National Logistic Ecosystem",
    title: "NLE Multi Destination",
    teaser: "Redesigning multi-destination truck search and results for Bea Cukai's logistics website and mobile app.",
    tags: ["Logistics", "Web App", "Mobile App"],
    thumbnail: "/NLE-UX.png",
    thumbnailAlt: "NLE multi-destination UX case study cover with logistics tracking screens on phones",
    href: "/projects/nle-multi-destination",
  },
];

const moreWork = [
  {
    company: "Nadi Healthcare",
    title: "MyPharma Prototype",
    teaser: "Interactive high-fidelity prototyping and usability testing to validate user flows and stress points.",
    isFigmaPrototype: true,
    thumbnail: "/mypharma-proto.png",
    thumbnailAlt: "MyPharma mobile app prototype homepage shown on a phone",
    href: "https://www.figma.com/proto/t5RYxCI2jBDkibPeoBbqly/MyPharma?page-id=0%3A1&node-id=10668-22517&starting-point-node-id=9270%3A50419&t=WCuLU1hc0AVaewNI-1&fuid=1519166877991708250",
  },
  {
    company: "National Logistic Ecosystem",
    title: "Mobile NLE Prototype",
    teaser: "Nationwide logistics ecosystem app covering booking transactions and cargo documentation.",
    isFigmaPrototype: true,
    thumbnail: "/Mobile-NLE.png",
    thumbnailAlt: "National Logistics Ecosystem mobile app prototype with a map of Indonesia on a phone",
    href: "https://www.figma.com/proto/9K22neTq3AJiY9YZ4sRrTI/Mobile-NLE?page-id=0%3A1&node-id=2-80271&viewport=1647%2C1158%2C0.11&t=ae2U95m6ipWg1HSD-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2%3A80271&show-proto-sidebar=1",
  },
];

// Live products open the real site in a new tab; there is no case study page for them.
// The first one is shown large, the rest two-up below it.
const liveProducts = [
  {
    title: "Main Cepat",
    teaser:
      "Free browser party game with Hitung Cepat and Cari Kembar, played solo or with friends, in a bold neo-brutalist interface.",
    thumbnail: "/work/maincepat-og.jpg",
    thumbnailAlt: "Main Cepat cover: chunky number and plus-minus cards beside the words Main Cepat, a quick maths game with friends",
    href: "https://maincepat.web.id",
    cta: "Visit maincepat.web.id",
  },
  {
    title: "Rumah Silsilah",
    teaser:
      "A home for family trees: keep names, photos and stories from ancestors to grandchildren, free and right in the browser.",
    thumbnail: "/work/rumahsilsilah.jpg",
    thumbnailAlt: "Rumah Silsilah homepage with an interactive family tree of portraits across three generations",
    href: "https://rumahsilsilah.web.id",
    cta: "Visit rumahsilsilah.web.id",
  },
  {
    title: "Project Lead at Lorry Saudi Arabia",
    teaser:
      "Logistics platform for transportation companies to manage fleets, drivers, trips and shipments from dispatch to final delivery.",
    thumbnail: "/work/lorry-saudi-arabia.jpg",
    thumbnailAlt:
      "Lorry logistics platform homepage showing a shipment route map and a driver trip card",
    href: "https://lorrysa.com",
    cta: "Visit lorrysa.com",
  },
];

// Two-up cards that link to a project page, styled like the live product cards.
function ProjectCardGrid({ projects, numbered = false }: { projects: FeaturedProject[]; numbered?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
      {projects.map((project, index) => (
        <Link key={project.href} href={project.href} className="group flex flex-col">
          <div className="relative mb-5 aspect-[846/471] overflow-hidden bg-plum">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest">
            {kindLabels[project.kind].name}
            {numbered && ` ${String(index + 1).padStart(2, "0")}`} &middot; {project.company}
          </p>
          <h3 className="mb-3 text-3xl font-extrabold leading-tight transition-colors group-hover:text-coral-ink">
            {project.title}
          </h3>
          <p className="mb-4 text-lg leading-relaxed">{project.teaser}</p>
          <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
            {kindLabels[project.kind].cta}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <>
      <section id="projects" className="bg-cream text-plum">
        <div className="mx-auto max-w-screen-2xl px-6 py-24 md:px-10 lg:py-32">
          <h2 className="section-title mb-16 font-black uppercase lg:mb-20">
            Selected
            <br />
            <span className="text-coral-ink">Work</span>
          </h2>

          <h3 className="mb-10 border-t-4 border-plum pt-6 text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
            Live products
          </h3>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
            {liveProducts.map((project, index) => {
              const lead = index === 0;
              return (
                <a
                  key={project.href}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex flex-col ${
                    lead ? "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-8" : ""
                  }`}
                >
                  <div
                    className={`relative mb-6 overflow-hidden bg-plum ${
                      lead ? "aspect-[1200/630] md:col-span-7 md:mb-0" : "aspect-[16/9]"
                    }`}
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      fill
                      sizes={lead ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 50vw"}
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className={lead ? "flex flex-col md:col-span-5" : "contents"}>
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest">Live product</p>
                    <h4
                      className={`mb-3 font-extrabold leading-tight transition-colors group-hover:text-coral-ink ${
                        lead ? "text-4xl lg:text-5xl" : "text-3xl md:text-4xl"
                      }`}
                    >
                      {project.title}
                    </h4>
                    <p className="mb-4 text-lg leading-relaxed">{project.teaser}</p>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                      {project.cta}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          <h3 className="mb-10 mt-24 border-t-4 border-plum pt-6 text-3xl font-extrabold uppercase tracking-tight md:text-4xl lg:mt-32">
            Prototypes &amp; documents
          </h3>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
            {moreWork.map((project) => {
              const cardClass = "group flex flex-col";
              const cardBody = (
                <>
                  <div className="relative mb-5 aspect-[846/471] overflow-hidden bg-plum">
                    <Image
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest">{project.company}</p>
                  <h4 className="mb-3 text-2xl font-extrabold leading-tight transition-colors group-hover:text-coral-ink">
                    {project.title}
                  </h4>
                  <p className="mb-4 leading-relaxed">{project.teaser}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                    {project.isFigmaPrototype ? (
                      <>
                        Try the prototype
                        <Play aria-hidden="true" className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Open PDF case study
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </>
                    )}
                  </span>
                </>
              );

              return project.isFigmaPrototype ? (
                <FigmaPrototypeLink
                  key={project.title}
                  href={project.href}
                  title={project.title}
                  className={cardClass}
                >
                  {cardBody}
                </FigmaPrototypeLink>
              ) : (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {cardBody}
                </a>
              );
            })}
          </div>

          <h3 className="mb-10 mt-24 border-t-4 border-plum pt-6 text-3xl font-extrabold uppercase tracking-tight md:text-4xl lg:mt-32">
            Project highlights
          </h3>
          <ProjectCardGrid projects={projectHighlights} />
        </div>
      </section>

      <section id="case-studies" className="bg-cream text-plum">
        <div className="mx-auto max-w-screen-2xl px-6 pb-24 md:px-10 lg:pb-32">
          <h2 className="mb-10 border-t-4 border-plum pt-6 text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
            UX case studies
          </h2>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
            {uxCaseStudies.map((project, index) => (
              <Link key={project.href} href={project.href} className="group flex flex-col">
                <div className="relative mb-5 aspect-[846/471] overflow-hidden bg-plum">
                  <Image
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest">
                  {kindLabels[project.kind].name} {String(index + 1).padStart(2, "0")} &middot;{" "}
                  {project.company}
                </p>
                <h3 className="mb-3 text-3xl font-extrabold leading-tight transition-colors group-hover:text-coral-ink">
                  {project.title}
                </h3>
                <p className="mb-4 text-lg leading-relaxed">{project.teaser}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  {kindLabels[project.kind].cta}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
