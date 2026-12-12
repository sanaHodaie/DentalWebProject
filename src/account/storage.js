export const SESSION_KEY = "labkhande-demo-profile";
export const REVIEWS_KEY = "labkhande-demo-reviews";
export function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}
export function readReviews() {
  try {
    const data = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
export async function demoIdentity(phone) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("labkhande-demo:" + phone),
  );
  return Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
