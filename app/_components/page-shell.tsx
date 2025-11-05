'use client';

import { useEffect, useMemo } from "react";
import { useTheme } from "./theme-provider";
import { SiteHeader } from "./site-header";

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const headerEl = document.querySelector<HTMLElement>("[data-site-header]");
    if (!headerEl) {
      return;
    }

    const updateHeight = () => {
      const { height } = headerEl.getBoundingClientRect();
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${Math.round(height)}px`,
      );
    };

    updateHeight();

    let resizeObserver: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => {
        updateHeight();
      });
      resizeObserver.observe(headerEl);
    }

    window.addEventListener("resize", updateHeight);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const baseClass = useMemo(
    () =>
      `relative min-h-screen overflow-hidden ${
        isDark ? "bg-[#050212] text-slate-100" : "bg-[#fefcf8] text-slate-900"
      }`,
    [isDark],
  );

  return (
    <div className={`${baseClass} ${className ?? ""}`}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {isDark ? (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(236,72,153,0.2),transparent_62%)]" />
            <div className="absolute inset-0 opacity-55">
              <div className="absolute -top-[240px] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(236,72,153,0.32),transparent_64%)] blur-3xl" />
              <div className="absolute top-[32%] right-[-160px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,_rgba(14,165,233,0.32),transparent_70%)] blur-3xl" />
              <div className="absolute bottom-[-210px] left-[-140px] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,_rgba(34,211,238,0.28),transparent_72%)] blur-3xl" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(100,116,139,0.12)_1px,transparent_1px)] bg-[size:88px_88px] opacity-25" />
            <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#050212] via-[#050212]/45 to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.2),_transparent_65%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_32%,rgba(244,114,182,0.14),transparent_68%)]" />
            <div className="absolute inset-0 opacity-40">
              <div className="absolute -top-[220px] left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(248,250,252,0.85),transparent_70%)] blur-3xl" />
              <div className="absolute top-[35%] right-[-150px] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,_rgba(186,230,253,0.45),transparent_72%)] blur-3xl" />
              <div className="absolute bottom-[-200px] left-[-140px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(244,214,186,0.5),transparent_74%)] blur-3xl" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(203,213,225,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(226,232,240,0.18)_1px,transparent_1px)] bg-[size:96px_96px] opacity-30" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#fefcf8] via-[#fefcf8]/65 to-transparent" />
          </>
        )}
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        <div
          className="flex-1"
          style={{
            paddingTop:
              "max(var(--page-shell-content-padding, 0px), calc(var(--site-header-height, 0px) + var(--page-shell-gap-after-header, 0px)))",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
