import { env } from "../shared/config/env";

export function getHealth() {
  return {
    status: "ok",
    time: new Date().toISOString()
  };
}

export function getVersion() {
  return {
    name: env.APP_NAME,
    version: env.APP_VERSION,
    gitSha: env.GIT_SHA
  };
}
