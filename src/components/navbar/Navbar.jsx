"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Logo from "@/components/Logo";
import NavLinks from "@/components/navbar/NavLinks";
import HireMeButton from "@/components/navbar/HireMeButton";
import MobileMenu, { MobileMenuToggle } from "@/components/navbar/MobileMenu";
import { navLinks, navSectionIds } from "@/data/navLinks";
import { useBodyScrollLock, useScrolled, useScrollSpy } from "@/lib/hooks";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const scrolled = useScrolled();
  const [activeId, setActiveId] = useScrollSpy(navSectionIds);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useBodyScrollLock(drawerOpen);

  const handleNavClick = (id) => {
    setActiveId(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
          "border-b border-white/[0.08] bg-[#1f242d]/50 backdrop-blur-xl",
          "shadow-[0_8px_32px_rgba(0,0,0,0.2),0_0_0_1px_rgba(0,238,255,0.05)]",
          scrolled &&
            "border-white/[0.1] bg-[#1f242d]/72 shadow-[0_12px_40px_rgba(0,0,0,0.3),0_0_28px_rgba(0,238,255,0.07)]",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.05] via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00eeff]/25 to-transparent"
        />

        <div className="navbar relative mx-auto min-h-[70px] max-w-[1200px] px-4 sm:min-h-[72px] sm:px-6 lg:px-10">
          <div className="navbar-start">
            <Logo />
          </div>

          <div className="navbar-end gap-2 sm:gap-3 lg:gap-4">
            <NavLinks
              links={navLinks}
              activeId={activeId}
              onNavigate={handleNavClick}
              indicatorId="desktop"
              className="hidden items-center gap-1 lg:flex xl:gap-1.5"
            />
            <HireMeButton
              className="hidden lg:inline-flex"
              onClick={() => setActiveId("contact")}
            />
            <MobileMenuToggle
              open={drawerOpen}
              onToggle={() => setDrawerOpen((open) => !open)}
            />
          </div>
        </div>
      </motion.header>

      <div className="h-[70px] shrink-0 sm:h-[72px]" aria-hidden="true" />

      <MobileMenu
        open={drawerOpen}
        links={navLinks}
        activeId={activeId}
        onClose={() => setDrawerOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  );
}
