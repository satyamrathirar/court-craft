import { calculatePrice } from "./pricing.service.js";

export async function previewPrice(req, res) {
  try {
    const result = await calculatePrice(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
