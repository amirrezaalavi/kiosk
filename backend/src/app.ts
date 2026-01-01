import express from "express";
import cors from "cors";
import v1Routes from "./api/v1";
import { errorHandler } from "./modules/shared/http/errors";
import "./modules/shared/db/migrate";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api/v1", v1Routes);

  app.use(errorHandler);

  return app;
}
