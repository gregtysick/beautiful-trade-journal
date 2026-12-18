"use client";

import { useEffect } from "react";

/**
 * Registers the install-target service worker.
 *
 * The worker is a strict pass-through (no caching), so registration can
 * never change app behavior; it only lets browsers offer a clean install.
 * The https gate keeps plain-http local development untouched.
 */
export function PWARegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in window.navigator)) return;
    const isHttps = window.location.protocol === "https:";
    const isLocal = window.location.hostname === "localhost";
    if (!isHttps && !isLocal) return;

    const timer = window.setTimeout(() => {
      window.navigator.serviceWorker
        .register("/sw.js")
        .catch(() => {
          // Failure must not affect the app: this worker is a no-op.
        });
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
