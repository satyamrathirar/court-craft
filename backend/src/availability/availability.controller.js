import { getCourtAvailability } from "./availability.service.js";

export async function getAvailability(req, res) {
  const { date } = req.query;

  if (!date) {
    return res.status(400).json({ error: "date is required (YYYY-MM-DD)" });
  }

  try {
    const data = await getCourtAvailability(date);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
