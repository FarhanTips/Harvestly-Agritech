

import { Router } from "express";
import { cropRouter } from "../modules/crops/crops.routes.js";
import { batchRouter } from "../modules/batches/batches.routes.js";


const router = Router();

router.use("/crops", cropRouter);
router.use("/batches", batchRouter);



export default router;

