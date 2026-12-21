

import { Router } from "express";
import { cropRouter } from "../modules/crops/crops.routes.js";


const router = Router();

router.use("/crops", cropRouter);



export default router;

