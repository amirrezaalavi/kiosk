import dotenv from "dotenv";

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT || 3000),
  APP_NAME: process.env.APP_NAME || "kiosk-backend",
  APP_VERSION: process.env.APP_VERSION || "0.0.0",
  GIT_SHA: process.env.GIT_SHA || "unknown",
  DB_PATH: process.env.DB_PATH || "./data/app.db"
};
