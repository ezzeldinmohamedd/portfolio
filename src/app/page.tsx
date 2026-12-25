import { ArrowRight, ArrowUpRight, Check, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Chips, ExternalLink, IconBadge, primaryButton, secondaryButton, Section } from "@/components/ui";
import { about, experience, featured, profile, projects, skills } from "@/data/site";

export default function Home() {
  return (
    <>
      <div className="relative isolate flex min-h-screen-section items-center">
        <div className="hero-backdrop absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto w-full max-w-page px-5 py-16 sm:px-8 lg:py-10">
          <h1 className="max-w-5xl text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
            I build <span className="text-accent">full-stack web apps</span> from idea to production.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-pretty text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className={primaryButton}>
              View my work
            </a>
            <a href={profile.cv} download className={`${secondaryButton} bg-bg`}>
              <Download className="size-4" aria-hidden /> Download CV
            </a>
          </div>
        </div>
      </div>

      <Section fullHeight tinted id="about" title="About me">
        <p className="max-w-5xl text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl lg:text-4xl lg:leading-tight">
          {about.statement.map((part) => (
            <span key={part.text} className={part.highlight ? "text-accent" : undefined}>
              {part.text}
            </span>
          ))}
        </p>
        <p className="mt-6 max-w-3xl text-lg text-pretty text-muted">{about.text}</p>
        <dl className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {about.facts.map(({ icon: Icon, ...fact }) => (
            <div key={fact.label} className="border-t-2 border-accent pt-4">
              <dt className="flex items-center gap-2 text-sm text-muted">
                <Icon className="size-4 text-accent" aria-hidden /> {fact.label}
              </dt>
              <dd className="mt-2">
                <span className="block text-lg font-semibold">{fact.value}</span>
                <span className="mt-1 block text-sm text-muted">{fact.detail}</span>
                {fact.certificate && (
                  <Link
                    href={fact.certificate}
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                  >
                    View certificate <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section fullHeight id="work" title="Featured project">
        <article className="card grid overflow-hidden md:grid-cols-[1.1fr_1fr]">
          <Image
            src={featured.image}
            alt="AL Mounira home page with its archive search bar"
            width={1440}
            height={900}
            sizes="(min-width: 768px) 640px, 100vw"
            className="h-full w-full border-line object-cover max-md:border-b md:border-r"
          />
          <div className="self-center p-6 sm:p-8 lg:p-10">
            <p className="text-sm text-muted">{featured.meta}</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight">{featured.title}</h3>
            <p className="mt-3 mb-5 text-muted">{featured.summary}</p>
            <Chips items={featured.tags} />
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-accent">
              <Link href={featured.caseStudy} className="inline-flex items-center gap-1 hover:underline">
                Read the case study <ArrowRight className="size-4" aria-hidden />
              </Link>
              <ExternalLink href={featured.live} className="inline-flex items-center gap-1 hover:underline">
                Visit the site <ArrowUpRight className="size-4" aria-hidden />
              </ExternalLink>
            </div>
          </div>
        </article>
      </Section>

      <Section fullHeight tinted id="experience" title="Experience">
        <ol className="grid gap-5 md:grid-cols-2">
          {experience.map((job) => (
            <li key={job.place} className="card flex flex-col p-6 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <IconBadge icon={job.icon} />
                <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                  {job.date}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{job.role}</h3>
              <p className="mt-1 font-medium text-accent">{job.place}</p>
              <ul className="mt-4 mb-6 flex-1 space-y-2 text-muted">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <Chips items={job.tags} />
              {job.link && (
                <Link
                  href={job.link.href}
                  className="mt-5 inline-flex items-center gap-1 self-start font-semibold text-accent hover:underline"
                >
                  {job.link.label} <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
              {job.certificate && (
                <Link
                  href={job.certificate}
                  className="mt-5 inline-flex items-center gap-1 self-start font-semibold text-accent hover:underline"
                >
                  View certificate <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section fullHeight id="projects" title="Other projects">
        <ul className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title} className="card flex flex-col p-6 lg:p-8">
              <IconBadge icon={project.icon} />
              <h3 className="mt-5 text-lg font-semibold">{project.title}</h3>
              {project.label && <p className="mt-1 text-sm font-medium text-accent">{project.label}</p>}
              <p className="mt-3 mb-8 flex-1 text-muted">{project.text}</p>
              <Chips items={project.tags} />
            </li>
          ))}
        </ul>
      </Section>

      <Section fullHeight tinted id="skills" title="Skills">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div key={skill.group} className="card p-6">
              <dt className="mb-5 flex items-center gap-3 text-lg font-semibold">
                <IconBadge icon={skill.icon} /> {skill.group}
              </dt>
              <dd>
                <Chips items={skill.items} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
