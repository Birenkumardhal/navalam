import { useEffect, useState } from "react";
import { api } from "@/lib/api";

// Public site settings, edited by admins under Admin → Settings.
// Fetched once per page load and shared by every component that asks.
export const defaultSettings = {
  legalName: "Navalam Foundation",
  registrationNumber: "",
  pan: "",
  taxExemption: "",
  contactEmail: "",
  phone: "",
  address: "",
  city: "",
  paymentGateway: "Razorpay",
  facebook: "",
  instagram: "",
  twitter: "",
  linkedin: "",
  youtube: "",
  pinterest: "",
  bankAccountName: "",
  bankAccountNumber: "",
  bankIfsc: "",
  bankName: "",
  bankBranch: "",
  upiId: "",
  upiQr: "",
  heroSlides: [],
};

let cache = null;
let pending = null;
const listeners = new Set();

function load() {
  if (pending) return pending;
  pending = api("/api/settings", { timeout: 30000 })
    .then((data) => {
      const incoming = data?.settings || {};
      const merged = { ...defaultSettings };
      for (const key of Object.keys(defaultSettings)) {
        const value = incoming[key];
        if (Array.isArray(defaultSettings[key])) {
          if (Array.isArray(value)) merged[key] = value;
        } else if (typeof value === "string" && value.trim()) {
          merged[key] = value.trim();
        }
      }
      cache = merged;
      listeners.forEach((listener) => listener(merged));
      return merged;
    })
    .catch(() => {
      cache = { ...defaultSettings };
      return cache;
    });
  return pending;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState(cache || defaultSettings);
  useEffect(() => {
    listeners.add(setSettings);
    if (cache) setSettings(cache);
    else load();
    return () => listeners.delete(setSettings);
  }, []);
  return settings;
}

export const socialNetworks = [
  { key: "facebook", label: "Facebook" },
  { key: "twitter", label: "Twitter" },
  { key: "instagram", label: "Instagram" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "youtube", label: "YouTube" },
  { key: "pinterest", label: "Pinterest" },
];

export function telHref(phone) {
  return `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
}
