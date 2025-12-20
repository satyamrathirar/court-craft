import { useEffect, useState } from "react";
import {
  getAvailability,
  previewPrice,
  createBooking
} from "../api/api";
import { getCoaches } from "../api/api";
import { getCoachAvailability } from "../api/api";


export default function BookingPage() {
  const [date, setDate] = useState("");
  const [availability, setAvailability] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [court, setCourt] = useState(null);

  const [addCoach, setAddCoach] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [coaches, setCoaches] = useState([]);
  const [coachAvailability, setCoachAvailability] = useState([]);



  const [addEquipment, setAddEquipment] = useState(false);

  const [price, setPrice] = useState(null);
  const [bookingResult, setBookingResult] = useState(null);

  /* -------------------- Fetch availability -------------------- */
  useEffect(() => {
    if (!date) return;
    getAvailability(date).then((data) => {
      setAvailability(data);
      setSelectedSlots([]);
      setCourt(null);
      setPrice(null);
    });
  }, [date]);

  useEffect(() => {
    getCoaches().then(setCoaches);
  }, []);
  
  useEffect(() => {
    if (!date) return;
    getCoachAvailability(date).then(setCoachAvailability);
  }, [date]);
  

  /* -------------------- Slot selection logic -------------------- */
  function toggleSlot(slot) {
    setSelectedSlots((prev) => {
      // If already selected → unselect
      if (prev.some((s) => s.startHour === slot.startHour)) {
        return prev.filter((s) => s.startHour !== slot.startHour);
      }

      // Max 2 slots
      if (prev.length === 2) return prev;

      // First slot → always allowed
      if (prev.length === 0) return [slot];

      // Second slot must be consecutive
      const existing = prev[0];
      const isConsecutive =
        slot.startHour === existing.endHour ||
        slot.endHour === existing.startHour;

      if (!isConsecutive) return prev;

      return [...prev, slot].sort((a, b) => a.startHour - b.startHour);
    });
  }

  /* -------------------- Derived booking time -------------------- */
  const startHour =
    selectedSlots.length > 0
      ? Math.min(...selectedSlots.map((s) => s.startHour))
      : null;

  const endHour =
    selectedSlots.length > 0
      ? Math.max(...selectedSlots.map((s) => s.endHour))
      : null;

  const duration = selectedSlots.length;

  /* -------------------- Pricing preview -------------------- */
  useEffect(() => {
    if (!startHour || !endHour || !court) return;
  
    previewPrice({
      date,
      startHour,
      endHour,
      court,
      equipments: addEquipment ? [{ id: 1, qty: 2, price: 100 }] : [],
      coach:
        addCoach && selectedCoach
          ? { id: selectedCoach.id, hourlyRate: selectedCoach.hourlyRate }
          : null
    }).then(setPrice);
  }, [
    startHour,
    endHour,
    court,
    addCoach,
    addEquipment,
    selectedCoach
  ]);

  
  
  

  /* -------------------- Booking -------------------- */
  async function handleBooking() {
    try {
      const res = await createBooking({
        date,
        startHour,
        endHour,
        courtId: court.id,
        equipments: addEquipment ? [{ id: 1, qty: 2 }] : [],
        coachId: addCoach && selectedCoach ? selectedCoach.id : null
      });
  
      alert("Booking confirmed!");
  
      // Reset page state (soft refresh)
      setDate("");
      setAvailability([]);
      setSelectedSlots([]);
      setCourt(null);
      setAddCoach(false);
      setAddEquipment(false);
      setSelectedCoach(null);
      setPrice(null);
      setBookingResult(res);
  
    } catch (err) {
      console.error("Booking error:", err);
  
      alert(
        "Selected coach is not available for this time slot.\n" +
        "Please change the time or select another coach."
      );
    }
  }
  
  

  return (
    <div>
      <h2>Book a Court</h2>

      {/* Date */}
      <label>
        Date:{" "}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      {/* Time Slots */}
      {availability.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h3>Select Time Slot (max 2 consecutive hours)</h3>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {availability.map((s) => {
              const isSelected = selectedSlots.some(
                (x) => x.startHour === s.startHour
              );

              return (
                <button
                  key={s.startHour}
                  onClick={() => {
                    toggleSlot(s);
                    setCourt(null);
                  }}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: isSelected ? "#2563eb" : "#e5e7eb",
                    color: isSelected ? "white" : "black",
                    border: isSelected
                      ? "2px solid #1e40af"
                      : "1px solid #9ca3af",
                    borderRadius: 4
                  }}
                >
                  {s.startHour}:00 – {s.endHour}:00
                </button>
              );
            })}
          </div>

          {/* Duration indicator */}
          {selectedSlots.length > 0 && (
            <p style={{ marginTop: 8, fontWeight: "bold" }}>
              Selected: {duration} hour{duration > 1 ? "s" : ""} (
              {startHour}:00 – {endHour}:00)
            </p>
          )}
        </div>
      )}

      {/* Court selection */}
      {selectedSlots.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h3>Select Court</h3>

          <div style={{ display: "flex", gap: 8 }}>
            {availability
              .find((s) => s.startHour === selectedSlots[0].startHour)
              ?.courts.map((c) => {
                const isSelected = court?.id === c.courtId;

                return (
                  <button
                    key={c.courtId}
                    disabled={!c.available}
                    onClick={() =>
                      setCourt({ id: c.courtId, type: c.type })
                    }
                    style={{
                      padding: "6px 12px",
                      backgroundColor: !c.available
                        ? "#9ca3af"
                        : isSelected
                        ? "#16a34a"
                        : "#e5e7eb",
                      color: !c.available
                        ? "#374151"
                        : isSelected
                        ? "white"
                        : "black",
                      border: isSelected
                        ? "2px solid #166534"
                        : "1px solid #9ca3af",
                      borderRadius: 4,
                      cursor: c.available ? "pointer" : "not-allowed",
                      opacity: c.available ? 1 : 0.6
                    }}
                  >
                    {c.name} ({c.type})
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Options */}
{court && (
  <div style={{ marginTop: 16 }}>
    <h3>Options</h3>

    {/* Equipment */}
    <label>
      <input
        type="checkbox"
        checked={addEquipment}
        onChange={(e) => setAddEquipment(e.target.checked)}
      />{" "}
      Add Equipment
    </label>

    <br />

    {/* Coach checkbox */}
    <label>
      <input
        type="checkbox"
        checked={addCoach}
        onChange={(e) => {
          setAddCoach(e.target.checked);
          setSelectedCoach(null);
          if (!e.target.checked) setPrice(null);
        }}
      />{" "}
      Add Coach
    </label>

    {/* Coach selection (only if checkbox checked) */}
    {addCoach && (
  <div style={{ marginTop: 8 }}>
    <h4>Select Coach</h4>

    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {coachAvailability.map((c) => {
        const fitsSlot = c.availability.some(
          (a) => startHour >= a.start && endHour <= a.end
        );

        const isSelected = selectedCoach?.id === c.id;

        return (
          <button
            key={c.id}
            disabled={!fitsSlot}
            onClick={() =>
              setSelectedCoach({
                id: c.id,
                hourlyRate: c.hourly_rate
              })
            }
            style={{
              padding: "6px 12px",
              backgroundColor: !fitsSlot
                ? "#9ca3af"
                : isSelected
                ? "#7c3aed"
                : "#e5e7eb",
              color: !fitsSlot ? "#374151" : isSelected ? "white" : "black",
              border: isSelected
                ? "2px solid #5b21b6"
                : "1px solid #9ca3af",
              borderRadius: 4,
              cursor: fitsSlot ? "pointer" : "not-allowed",
              opacity: fitsSlot ? 1 : 0.6
            }}
          >
            {c.name}
            <br />
            <small>
              {c.availability.length
                ? `${c.availability[0].start}:00–${c.availability[0].end}:00`
                : "Unavailable"}
            </small>
          </button>
        );
      })}
    </div>
  </div>
)}


  </div>
)}


      {/* Price */}
      {price && (
        <div style={{ marginTop: 16 }}>
          <h3>Price Breakdown</h3>
          <ul>
            {price.breakdown.map((b, i) => (
              <li key={i}>
                {b.label}: ₹{b.amount}
              </li>
            ))}
          </ul>
          <strong>Total: ₹{price.total}</strong>
        </div>
      )}

      {/* Book */}
      {price && (
        <div style={{ marginTop: 16 }}>
          <button onClick={handleBooking}>Book Now</button>
        </div>
      )}

      {bookingResult && (
        <p>
          Booking ID: <strong>{bookingResult.bookingId}</strong>
        </p>
      )}
    </div>
  );
}
