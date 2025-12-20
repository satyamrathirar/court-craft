import BookingPage from "./pages/BookingPage";
import HistoryPage from "./pages/HistoryPage";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>CourtCraft 🏸</h1>
      <BookingPage />
      <hr />
      <HistoryPage />
    </div>
  );
}
