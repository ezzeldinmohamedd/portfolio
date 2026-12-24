import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, primaryButton, Section } from "@/components/ui";
import { caseStudy, featured } from "@/data/site";

export const metadata: Metadata = {
  title: featured.title,
  description: featured.summary,
};

const frame = "h-auto w-full rounded-2xl border border-line";

export default function AlMouniraPage() {
  return (
    <>
      <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
        <Link href="/#work" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Back to work
        </Link>
        <p className="mt-8 text-sm text-muted">{featured.meta}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{featured.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{featured.summary}</p>
        <ExternalLink href={featured.live} className={`${primaryButton} mt-7`}>
          Visit almounira.com <ArrowUpRight className="size-4" aria-hidden />
        </ExternalLink>
        <Image
          src={featured.image}
          alt="AL Mounira home page in English"
          width={1440}
          height={900}
          sizes="(min-width: 1280px) 1216px, 100vw"
          preload
          className={`${frame} mt-10`}
        />
      </div>

      <Section id="overview" title="What the client needed">
        <div className="grid gap-6 text-muted md:grid-cols-2 lg:gap-12">
          <p>{caseStudy.need}</p>
          <p>{caseStudy.role}</p>
        </div>
      </Section>

      <Section id="features" title="What I built">
        <div className="grid gap-8 md:grid-cols-3">
          {caseStudy.features.map((feature) => (
            <div key={feature.title}>
              <h3 className="font-semibold">{feature.title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {feature.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="screens" title="Arabic and mobile">
        <div className="grid items-center gap-6 md:grid-cols-[2fr_1fr]">
          <Image
            src="/projects/home-ar.png"
            alt="AL Mounira home page in Arabic, laid out right to left"
            width={1440}
            height={900}
            sizes="(min-width: 768px) 800px, 100vw"
            className={frame}
          />
          <Image
            src="/projects/home-mobile.png"
            alt="AL Mounira home page on a phone"
            width={615}
            height={917}
            sizes="320px"
            className={`${frame} mx-auto max-w-xs`}
          />
        </div>
      </Section>

      <Section id="stack" title="Tech stack">
        <dl className="divide-y divide-line">
          {caseStudy.stack.map((row) => (
            <div key={row.layer} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="font-semibold">{row.layer}</dt>
              <dd className="text-muted">{row.tools}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-muted">
          The source code is private because it belongs to the client.
        </p>
      </Section>
    </>
  );
}
