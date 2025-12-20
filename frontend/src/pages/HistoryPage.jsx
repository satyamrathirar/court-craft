import { useEffect, useState } from "react";
import { getBookings, cancelBooking } from "../api/api";

export default function HistoryPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getBookings().then(setBookings);
  }, []);

  async function cancel(id) {
    await cancelBooking(id);
    setBookings(b =>
      b.map(x => x.id === id ? { ...x, status: "CANCELLED" } : x)
    );
  }

  return (
    <div>
      <h2>Booking History</h2>

      {bookings.map(b => (
        <div key={b.id}>
          <strong>{b.date}</strong>
          {" "}({b.start_hour}-{b.end_hour})
          {" "}₹{b.total_price}
          {" "}[{b.status}]
          {b.status === "CONFIRMED" && (
            <button onClick={() => cancel(b.id)}>Cancel</button>
          )}
        </div>
      ))}
    </div>
  );
}
