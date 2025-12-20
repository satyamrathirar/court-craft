import { getActiveCoaches } from "./coach.service.js";

export async function getCoaches(req, res) {
  try {
    const coaches = await getActiveCoaches();
    res.json(coaches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
