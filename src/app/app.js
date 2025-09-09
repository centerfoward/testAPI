import express from "express";
import cors from "cors";
import morgan from "morgan";
import { errorMiddleware } from "./errorHandling.js";

export default function createApp({ itemRouter }) {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(morgan("dev"));

  app.get("/api/v1/status", (req, res) => {
    res.json({
      ok: true,
      service: "clean-srp-api",
      time: new Date().toISOString(),
    });
  });

  app.use("/api/v1/items", itemRouter);

  app.use((req, res) =>
    res.status(404).json({ ok: false, error: "Not Found" })
  );
  app.use(errorMiddleware);
  return app;
}
