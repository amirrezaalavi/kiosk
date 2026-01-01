import { Router } from "express";
import { getHealth, getVersion } from "../../modules/control/control.service";

const router = Router();

router.get("/health", (_req, res) => {
  res.json(getHealth());
});

router.get("/version", (_req, res) => {
  res.json(getVersion());
});

export default router;
