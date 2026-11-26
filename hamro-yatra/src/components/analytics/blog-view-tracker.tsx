"use client";

import { useEffect, useRef } from "react";

export default function BlogViewTracker({ slug }: { slug: string }) {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (!slug || trackedRef.current) return;
    trackedRef.current = true;

    try {
      const payload = JSON.stringify({ slug });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/analytics/blog-view", blob);
      } else {
        fetch("/api/analytics/blog-view", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Ignore background analytics network issues
    }
  }, [slug]);

  return null;
}
