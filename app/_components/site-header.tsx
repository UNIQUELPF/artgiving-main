'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "./theme-toggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations } from "../i18n/use-translations";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { navigation, site } = useTranslations((messages) => messages.common);

  return (
    <header
      data-site-header
      className="fixed inset-x-0 top-0 z-40 border-b border-foreground/15 bg-background/75 shadow-[0_10px_35px_-25px_rgba(15,23,42,0.45)] backdrop-blur-md supports-[backdrop-filter]:bg-background/65"
    >
      <div className="mx-auto w-full max-w-6xl px-6 pb-6 pt-8 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-start gap-4 sm:gap-6">
          <Link
            href="/"
            className="flex flex-col font-semibold uppercase tracking-[0.32em] text-foreground transition hover:text-foreground/80"
          >
            <span className="text-sm tracking-[0.5em] text-foreground/60">
              {site.shortName}
            </span>
            <span className="text-xl leading-tight tracking-[0.26em] sm:text-[1.5rem]">
              {site.name}
            </span>
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
        <nav className="mt-7 flex w-full flex-wrap items-center justify-center gap-3 px-1 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-foreground/70 md:justify-start md:gap-5">
          {navigation.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full border border-transparent px-4 py-1.5 transition ${
                  active
                    ? "bg-foreground text-background shadow-sm shadow-foreground/30"
                    : "border-foreground/10 text-foreground/60 hover:border-foreground/25 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
