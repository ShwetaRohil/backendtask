import express from "express";
import { getCities } from "./services/pollutionService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const cities = await getCities(req.query.country,req.query.page,req.query.limit);
    res.json(cities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
