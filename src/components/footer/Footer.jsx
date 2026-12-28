"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import SocialIconList from "@/components/ui/SocialIconList";
import BackToTopButton from "@/components/footer/BackToTopButton";
import Container from "@/components/ui/Container";
import { getPortfolio } from "@/lib/api";
import { mapFooterData } from "@/lib/portfolio-mapper";

const FALLBACK_FOOTER = mapFooterData(null);

export default function Footer({ data = null, hideBackToTop = false } = {}) {
  const [liveFooter, setLiveFooter] = useState(null);

  useEffect(() => {
    if (data) return undefined;
    let active = true;
    getPortfolio()
      .then((portfolio) => {
        if (active && portfolio?.siteContent) {
          setLiveFooter(mapFooterData(portfolio.siteContent));
        }
      })
      .catch(() => {
        // Keep fallback footer silently if backend is unreachable
      });
    return () => {
      active = false;
    };
  }, [data]);

  const footer = data || liveFooter || FALLBACK_FOOTER;

  return (
    <footer className="overflow-hidden border-t border-white/[0.06] bg-[#1a1e26]/95 backdrop-blur-sm">
      <Container className="px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div className="min-w-0">
            <Logo brandName={footer.brandName} />
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#9ca3af]">
              {footer.description}
            </p>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              {footer.quickLinksHeading}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-x-6">
              {footer.quickLinks.map((link, idx) => (
                <li key={`${link.href}-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9ca3af] transition-colors duration-300 hover:text-[#00eeff]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              {footer.socialLinksHeading}
            </h3>
            <div className="mt-4">
              <SocialIconList socials={footer.socials} />
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 bg-[#15171e]">
        <Container className="flex flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6 sm:py-5 lg:px-10">
          <p className="text-center text-xs text-[#9ca3af] sm:text-left sm:text-sm">
            {footer.copyright}
          </p>
          {!hideBackToTop && <BackToTopButton />}
        </Container>
      </div>
    </footer>
  );
}
