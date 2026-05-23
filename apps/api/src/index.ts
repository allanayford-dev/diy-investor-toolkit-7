import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { v1Router } from "./routes/v1.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:3000" }));
app.use(express.json());

app.use("/api/v1", v1Router);

app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});
