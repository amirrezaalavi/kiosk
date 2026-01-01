import { Router } from "express";
import controlRoutes from "./control.routes";
import mediaRoutes from "./media.routes";
import adsRoutes from "./ads.routes";
import layoutRoutes from "./layout.routes";

const router = Router();

router.use(controlRoutes);
router.use(mediaRoutes);
router.use(adsRoutes);
router.use(layoutRoutes);

export default router;
