

import { Router } from "express";
import { cropRouter } from "../modules/crops/crops.routes.js";
import { batchRouter } from "../modules/batches/batches.routes.js";
import { userRouter } from "../modules/users/users.routes.js";
import { paymentRouter } from "../modules/payments/payments.routes.js";


const router = Router();

router.use("/crops", cropRouter);
router.use("/batches", batchRouter);
router.use("/users", userRouter);
router.use("/payments", paymentRouter);



export default router;

