"use client";
import { useEffect } from "react";

/** Starts the file download once on mount; the visible "click here" link is the fallback. */
export function AutoDownload({ href }: { href: string }) {
  useEffect(() => {
    if (href && href !== "#") window.location.assign(href);
  }, [href]);
  return null;
}
