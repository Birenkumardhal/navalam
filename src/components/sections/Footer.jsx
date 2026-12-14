import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { socialNetworks, telHref, useSiteSettings } from "@/lib/siteSettings";
import { MENU_SLUGS } from "@/lib/defaultMenus";
import { linkProps, toFooterColumns, useMenu } from "@/lib/menus";

const footerCols = { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4", 5: "sm:grid-cols-5" };

function FooterColumn({ title, links }) {
  return (
    <div className="min-w-[150px]">
      <h3 className="font-[family-name:var(--font-manrope)] text-xl font-extrabold text-footer-blue">
        {title}
      </h3>
      <div className="mt-2 h-[5px] w-8 rounded-sm bg-orange" />
      <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-footer-blue">
        {links.map((link, index) => (
          <li key={`${link.label}-${index}`} className="pl-1">
            <Link
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="font-[family-name:var(--font-inter)] text-[15px] font-medium text-footer-text transition-colors hover:text-orange"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const settings = useSiteSettings();
  const columns = toFooterColumns(useMenu(MENU_SLUGS.footer));
  const legalLinks = useMenu(MENU_SLUGS.legal).filter((item) => item?.label);
  const columnCount = columns.length + (socialNetworks.some((network) => settings[network.key]) ? 1 : 0);
  const socialLinks = socialNetworks
    .filter((network) => settings[network.key])
    .map((network) => ({ label: network.label, href: settings[network.key], external: true }));
  const identity = [
    settings.registrationNumber ? `Registration No. ${settings.registrationNumber}` : "",
    settings.pan ? `PAN ${settings.pan}` : "",
  ].filter(Boolean);

  return (
    <footer className="w-full bg-white pt-0 lg:pt-0">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 pt-12 lg:flex-row lg:items-start lg:gap-16 lg:pt-16">
          <div className="w-full max-w-[300px] shrink-0">
            <Image src="/images/footer-logo.png" alt="Navalam Foundation" width={266} height={109} className="h-auto w-[200px]" />
            <p className="mt-6 font-[family-name:var(--font-inter)] text-[15px] leading-7 text-footer-text">
              Navalam Foundation supports education, health, nutrition, and community programmes for families who need ongoing support.
            </p>
            <div className="mt-4 space-y-1.5 font-[family-name:var(--font-inter)] text-[14px] leading-6 text-footer-text">
              {settings.address ? <p>{settings.address}</p> : null}
              {settings.phone ? (
                <p>
                  <a href={telHref(settings.phone)} className="hover:text-orange">{settings.phone}</a>
                </p>
              ) : null}
              {settings.contactEmail ? (
                <p>
                  <a href={`mailto:${settings.contactEmail}`} className="hover:text-orange">{settings.contactEmail}</a>
                </p>
              ) : null}
            </div>
          </div>

          <div className={`grid flex-1 grid-cols-2 gap-x-6 gap-y-8 ${footerCols[columnCount] || "sm:grid-cols-4"}`}>
            {columns.map((column) => (
              <FooterColumn key={column.key} title={column.title} links={column.links} />
            ))}
            {socialLinks.length ? <FooterColumn title="Follow Us" links={socialLinks} /> : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#dfdfdf] py-6 lg:flex-row lg:items-center">
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-2 gap-y-1 font-[family-name:var(--font-inter)] text-[16px] leading-[28px] text-footer-text">
            {legalLinks.map((link, index) => (
              <span key={`${link.url}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 ? <span aria-hidden>·</span> : null}
                <Link href={link.url || "#"} {...linkProps(link)} className="hover:text-orange">
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>
          <div className="font-[family-name:var(--font-inter)] text-[16px] leading-[28px] text-footer-text lg:text-right">
            <p>© 2026 Navalam Foundation. All rights reserved.</p>
            {identity.length ? <p className="text-[13px] leading-6">{settings.legalName} · {identity.join(" · ")}</p> : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
