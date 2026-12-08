import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-charcoal text-on-forest-deep border-t border-white/10">
      <Container className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="inline-block bg-light-surface px-4 py-3 rounded-lg w-fit">
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={SITE_CONFIG.logo.width}
              height={SITE_CONFIG.logo.height}
              sizes="140px"
              className="h-10 w-auto object-contain mix-blend-multiply"
            />
          </div>
          <p className="font-body text-body-sm text-warm-sand text-pretty max-w-xs">
            {SITE_CONFIG.description}
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="font-label text-label-md uppercase tracking-widest text-peach-light">
            {FOOTER_COLUMNS[0].title}
          </h3>
          <ul className="flex flex-col gap-3 font-body text-body-sm text-on-forest-deep">
            {FOOTER_COLUMNS[0].links.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-peach-light transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-4">
          <h3 className="font-label text-label-md uppercase tracking-widest text-peach-light">
            {FOOTER_COLUMNS[1].title}
          </h3>
          <ul className="flex flex-col gap-3 font-body text-body-sm text-on-forest-deep">
            {FOOTER_COLUMNS[1].links.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-peach-light transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-4">
          <h3 className="font-label text-label-md uppercase tracking-widest text-peach-light">
            {FOOTER_COLUMNS[2].title}
          </h3>
          <ul className="flex flex-col gap-3 font-body text-body-sm text-on-forest-deep">
            {FOOTER_COLUMNS[2].links.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-peach-light transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="text-warm-sand pt-2">{SITE_CONFIG.headquarters}</li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.emails.general}`}
                className="hover:text-peach-light transition-colors"
              >
                {SITE_CONFIG.emails.general}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-warm-sand">
            {SITE_CONFIG.copyright}
          </p>
          <div className="flex items-center gap-6 font-body text-body-sm text-warm-sand">
            <Link href="/contact" className="hover:text-peach-light transition-colors">
              LinkedIn
            </Link>
            <Link href="/contact" className="hover:text-peach-light transition-colors">
              Instagram
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
