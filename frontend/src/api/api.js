const BASE_URL = "https://court-craft-production.up.railway.app";

export async function getAvailability(date) {
  const res = await fetch(`${BASE_URL}/availability?date=${date}`);
  return res.json();
}

export async function previewPrice(payload) {
  const res = await fetch(`${BASE_URL}/pricing/preview`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function createBooking(payload) {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function getBookings() {
  const res = await fetch(`${BASE_URL}/bookings`);
  return res.json();
}

export async function cancelBooking(id) {
  const res = await fetch(`${BASE_URL}/bookings/${id}`, {
    method: "DELETE"
  });
  return res.json();
}

export async function getCoaches() {
    const res = await fetch(`${BASE_URL}/coaches`);
    return res.json();
  }
  
  export async function getCoachAvailability(date) {
    const res = await fetch(
      `${BASE_URL}/coaches/availability?date=${date}`
    );
  
    if (!res.ok) {
      throw new Error("Failed to fetch coach availability");
    }
  
    return res.json();
  }