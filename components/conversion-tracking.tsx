"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { conversionForHref } from "@/lib/conversion-events";

type EventProperties = Record<string, string | number | boolean>;

export function trackConversion(eventName: string, properties?: EventProperties) {
  if (navigator.doNotTrack === "1" || "globalPrivacyControl" in navigator && navigator.globalPrivacyControl) return;
  try {
    if (eventName !== "privacy_click") {
      const scope = String(properties?.stage || properties?.location || "form");
      const known = ["header", "footer", "floating", "form", "page", "validation", "verification", "response", "timeout", "network", "file_read"];
      const context = window.location.pathname.includes("/dis-cephe-dekoratif-elemanlari") ? "facade" : known.includes(scope) ? scope : "page";
      void fetch("/api/interaction", {
        method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "origin",
        headers: { "X-Ardic-Action": eventName, "X-Ardic-Context": context, "X-Ardic-Language": document.documentElement.lang.split("-")[0] }
      }).catch(() => {});
    }
    track(eventName, properties);
  } catch {
    // Analytics should never interfere with navigation or form behavior.
  }
}

function linkLocation(link: HTMLAnchorElement) {
  const explicitLocation = link.dataset.trackLocation;

  if (explicitLocation) {
    return explicitLocation;
  }

  if (link.closest("header")) {
    return "header";
  }

  if (link.closest("footer")) {
    return "footer";
  }

  return "page";
}

export function ConversionTracking() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest("a") : null;

      if (!(target instanceof HTMLAnchorElement)) {
        return;
      }

      const href = target.getAttribute("href") || "";
      const location = linkLocation(target);
      const eventName = conversionForHref(href, window.location.href);
      if (eventName) trackConversion(eventName, { location, language: document.documentElement.lang });
    }

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
