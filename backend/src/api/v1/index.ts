import { Router } from "express";
import controlRoutes from "./control.routes";
import mediaRoutes from "./media.routes";

const router = Router();

router.use(controlRoutes);
router.use(mediaRoutes);

export default router;
