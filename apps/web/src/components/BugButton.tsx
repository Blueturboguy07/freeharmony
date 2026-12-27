"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import "@/lib/publik-report.js";
import pkg from "../../package.json";

// Fixed page names for the report. Never an address: it holds scan ids.
const visited: string[] = [];
const pageName = (path: string) =>
  path.startsWith("/scan/side") ? "side scan" : path.split("/")[1] || "home";

/** "Report a Bug". Sits in the header; `floating` puts it at the top right of a page with no header. */
export default function BugButton({ className, floating }: { className?: string; floating?: boolean }) {
  const slot = useRef<HTMLSpanElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (visited.at(-1) !== pageName(path)) visited.push(pageName(path));
  }, [path]);

  useEffect(
    () =>
      PublikReport.mount({
        app: "FreeHarmony",
        version: pkg.version,
        platform: "web",
        target: floating ? undefined : slot.current,
        pages: () => visited,
        colors: {
          bg: "#0c0a08",
          surface: "#1b1714",
          text: "#f2ede6",
          muted: "#8f8a82",
          line: "#6b665f",
          warn: "#d9a44a",
        },
      }),
    [floating],
  );

  return floating ? null : <span ref={slot} className={className} />;
}
