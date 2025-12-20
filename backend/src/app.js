import express from "express";
import cors from "cors";
import { db } from "./db.js";
import routes from "./routes.js";


const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1");
    res.json({ status: "OK", db: "connected" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

app.use(routes);