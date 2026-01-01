import { Router } from "express";
import controlRoutes from "./control.routes";
import mediaRoutes from "./media.routes";
import adsRoutes from "./ads.routes";

const router = Router();

router.use(controlRoutes);
router.use(mediaRoutes);
router.use(adsRoutes);

export default router;
