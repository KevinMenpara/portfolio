"use client";

import { useEffect, useState } from "react";

/** The address the visitor tried, shown git-style once the page has loaded. */
export function MissingPath() {
  const [path, setPath] = useState<string | null>(null);
  useEffect(() => setPath(window.location.pathname), []);
  return (
    <p className="font-mono text-sm text-muted break-all">
      error: pathspec &apos;{path ?? "…"}&apos; did not match any page
    </p>
  );
}
