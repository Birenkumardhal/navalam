import { apiFetch } from "@/lib/api";
const STORAGE_KEY = "nalvalam-newsletter-emails";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(normalizeEmail(value));
}

function readSubscribers() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.map((item) => normalizeEmail(item)).filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function isNewsletterSubscriber(email) {
  return readSubscribers().includes(normalizeEmail(email));
}

export function rememberNewsletterSubscriber(email) {
  const clean = normalizeEmail(email);
  if (!clean) return;
  const next = new Set(readSubscribers());
  next.add(clean);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    // Storage can be unavailable. The server still records the subscription.
  }
}

export async function subscribeToNewsletter({ name = "", email, source }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = normalizeEmail(email);

  if (source === "newsletter" && cleanName.length < 2) {
    return { ok: false, error: "Enter your name." };
  }
  if (!isValidEmail(cleanEmail)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (isNewsletterSubscriber(cleanEmail)) {
    return { ok: false, duplicate: true };
  }

  let response;
  try {
    response = await apiFetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source,
        name: cleanName || "Newsletter subscriber",
        email: cleanEmail,
      }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return { ok: false, error: "We couldn't subscribe you just now. Please try again." };
  }

  if (response.status === 409) {
    rememberNewsletterSubscriber(cleanEmail);
    return { ok: false, duplicate: true };
  }
  if (!response.ok) {
    return { ok: false, error: "We couldn't subscribe you just now. Please try again." };
  }

  rememberNewsletterSubscriber(cleanEmail);
  return { ok: true };
}
