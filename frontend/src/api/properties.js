import { apiFetch } from "./client";

export function listProperties() {
  return apiFetch("/api/properties");
}

// for admin panel / upload page
export async function createPropertyWithImages(fields, files) {
  const fd = new FormData();
  Object.entries(fields).forEach(([k, v]) => fd.append(k, v));
  files.forEach((f) => fd.append("images", f)); // must match upload.array("images")
  const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/properties`, {
    method: "POST",
    body: fd
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
