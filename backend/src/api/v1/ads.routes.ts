import { Router } from "express";
import { fetchCurrentAds } from "../../modules/ads/ads.service";
import { ApiError } from "../../modules/shared/http/errors";

const router = Router();

router.get("/ads/current", (req, res) => {
  const slot = req.query.slot;

  if (typeof slot !== "string" || !slot) {
    throw new ApiError(400, {
      code: "INVALID_SLOT",
      message: "slot query parameter is required"
    });
  }

  res.json(fetchCurrentAds(slot));
});

export default router;
