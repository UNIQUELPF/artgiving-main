'use client';

import { useEffect } from "react";
import { SiteHeader } from "./site-header";

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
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

  const baseClass = "relative min-h-screen overflow-hidden bg-background text-foreground";

  return (
    <div className={`${baseClass} ${className ?? ""}`}>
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
