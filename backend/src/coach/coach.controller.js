import { getActiveCoaches } from "./coach.service.js";
import { getCoachAvailability } from "./coach.service.js";

export async function getCoaches(req, res) {
  try {
    const coaches = await getActiveCoaches();
    res.json(coaches);
  } catch (err) { 
    res.status(500).json({ error: err.message });
  }
}


export async function getCoachesAvailability(req, res) {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ error: "date is required" });
    }

    const coaches = await getCoachAvailability(date);
    res.json(coaches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
