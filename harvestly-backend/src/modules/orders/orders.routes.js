

import { Router } from "express";
import { createOrderController, getMyAllOrdersByBatchIdController, getMyAllOrdersController } from "./orders.controller.js";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyOperator, verifyUser } from "../../config/verifyAcoountHolder.js";


export const orderRouter = Router();

// buyer
orderRouter.post("/add-order",verifyToken, verifyUser, createOrderController);


// operator
orderRouter.get("/my-all-orders-by-batchId/:id", verifyToken , verifyOperator, getMyAllOrdersByBatchIdController);


// user
orderRouter.get("/my-all-orders", verifyToken , verifyUser, getMyAllOrdersController);


