import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chips, ExternalLink, secondaryButton } from "@/components/ui";
import { certificates } from "@/data/site";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Certificates from my internship and courses.",
};

export default function CertificatesPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <Link href="/#about" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Back to home
      </Link>
      <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">Certificates</h1>
      <ul className="mt-10 space-y-14">
        {certificates.map((certificate) => (
          <li
            key={certificate.id}
            id={certificate.id}
            className="grid items-center gap-8 md:grid-cols-[1.6fr_1fr] lg:gap-14"
          >
            <ExternalLink href={certificate.file} className="card block overflow-hidden">
              <Image
                src={certificate.image}
                alt={`${certificate.title} certificate from ${certificate.issuer}`}
                width={certificate.width}
                height={certificate.height}
                sizes="(min-width: 1280px) 720px, (min-width: 768px) 60vw, 100vw"
                className="h-auto w-full"
              />
            </ExternalLink>
            <div>
              <p className="text-sm text-muted">{certificate.date}</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">{certificate.title}</h2>
              <p className="mt-1 font-medium text-accent">{certificate.issuer}</p>
              <p className="mt-4 text-muted">{certificate.text}</p>
              {certificate.tags.length > 0 && (
                <div className="mt-5">
                  <Chips items={certificate.tags} />
                </div>
              )}
              <ExternalLink href={certificate.file} className={`${secondaryButton} mt-6`}>
                Open full size <ArrowUpRight className="size-4" aria-hidden />
              </ExternalLink>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
