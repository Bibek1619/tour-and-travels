/**
 * Helper to record WhatsApp clicks for analytics
 */
export function trackWhatsAppClick(label?: string, href?: string) {
  if (typeof window === "undefined") return;
  try {
    const payload = JSON.stringify({
      page: window.location.pathname + window.location.search,
      label: label || "WhatsApp Link",
      href: href || "https://wa.me/9779856006671",
      phoneNumber: "9856006671",
    });

    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/whatsapp-click", blob);
    } else {
      fetch("/api/analytics/whatsapp-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Silent fail so user navigation is never hindered
  }
}
