"use client";

import { useEffect } from "react";
import { domestic, internationalOrigin } from "@/lib/i18n/locales";
import { parseSelectedProjects } from "@/lib/projects";
import { track } from "@vercel/analytics";
import { conversionForHref } from "@/lib/conversion-events";

type EventProperties = Record<string, string | number | boolean>;

export function trackConversion(eventName: string, properties?: EventProperties) {
  if (navigator.doNotTrack === "1" || "globalPrivacyControl" in navigator && navigator.globalPrivacyControl) return;
  try {
    if (eventName !== "privacy_click") {
      const scope = String(properties?.stage || properties?.location || "form");
      const known = ["header", "footer", "floating", "form", "page", "validation", "verification", "response", "timeout", "network", "file_read"];
      const context = known.includes(scope) ? scope : "page";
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

      // The verified enquiry form runs on .com. Keep the public project list
      // when moving between hosts, even from the main quote button.
      if (!domestic || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.altKey || event.shiftKey || target.target || target.origin !== window.location.origin ||
          target.pathname !== "/contact") return;
      const destination = new URL("/tr/contact", internationalOrigin);
      destination.search = target.search;
      destination.hash = target.hash;
      if (!destination.searchParams.has("selected")) {
        try {
          const ids = parseSelectedProjects(JSON.parse(sessionStorage.getItem("ardic-selected-work-v1") || "[]"));
          if (ids.length) destination.searchParams.set("selected", ids.join(","));
        } catch { /* Optional session storage. */ }
      }
      event.preventDefault();
      window.location.assign(destination.href);
    }

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
