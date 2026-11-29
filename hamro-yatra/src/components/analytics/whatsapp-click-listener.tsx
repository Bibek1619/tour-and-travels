"use client";

import { useEffect } from "react";
import { trackWhatsAppClick } from "@/lib/track-whatsapp";

export default function WhatsappClickListener() {
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Find closest anchor tag
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";

      // Check if this link is a WhatsApp or direct phone link for 9856006671
      const isWhatsAppLink =
        href.includes("wa.me") ||
        href.includes("whatsapp.com") ||
        (href.includes("9856006671") && (href.startsWith("https://") || href.startsWith("http://")));

      if (isWhatsAppLink) {
        // Derive clean descriptive label - prioritize explicit data attribute
        const explicitLabel =
          anchor.getAttribute("data-whatsapp-label") ||
          anchor.closest("[data-whatsapp-label]")?.getAttribute("data-whatsapp-label");

        const buttonText =
          anchor.getAttribute("aria-label") ||
          anchor.getAttribute("title") ||
          anchor.innerText?.trim() ||
          "";

        let label = "WhatsApp Link";
        if (explicitLabel) {
          label = explicitLabel;
        } else if (buttonText) {
          label = buttonText.slice(0, 80);
        } else if (anchor.classList.contains("fixed") || anchor.closest(".fixed")) {
          label = "Floating WhatsApp Button";
        } else {
          label = `WhatsApp (${window.location.pathname})`;
        }

        trackWhatsAppClick(label, href);
      }

      // Check if user clicked on any blog post link
      if (href.startsWith("/blog/") && href !== "/blog") {
        const parts = href.split("?")[0].split("#")[0].split("/");
        const slug = parts[2];
        if (slug) {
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
            // Ignore analytics network issues
          }
        }
      }
    };

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick, { capture: true });
    };
  }, []);

  return null;
}
