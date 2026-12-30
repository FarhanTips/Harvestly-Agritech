

import { Router } from "express";
import { cropRouter } from "../modules/crops/crops.routes.js";
import { batchRouter } from "../modules/batches/batches.routes.js";
import { userRouter } from "../modules/users/users.routes.js";
import { paymentRouter } from "../modules/payments/payments.routes.js";
import { orderRouter } from "../modules/orders/orders.routes.js";
import { chatRouter } from "../modules/chats/chats.routes.js";
import { viewRouter } from "../modules/viewstats/viewstats.routes.js";



const router = Router();

router.use("/crops", cropRouter);
router.use("/batches", batchRouter);
router.use("/users", userRouter);
router.use("/payments", paymentRouter);
router.use("/orders", orderRouter);
router.use("/chats", chatRouter);
router.use("/stats", viewRouter);



export default router;

