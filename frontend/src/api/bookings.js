import { apiFetch } from "./client";

export function createBooking(payload) {
  return apiFetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}
