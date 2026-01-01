import { Router } from "express";
import { getLayoutConfig } from "../../modules/layout/layout.service";

const router = Router();

router.get("/layout", (_req, res) => {
  res.json(getLayoutConfig());
});

export default router;
