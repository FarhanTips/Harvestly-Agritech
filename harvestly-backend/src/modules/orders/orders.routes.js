

import { Router } from "express";
import { createOrderController } from "./orders.controller.js";


export const orderRouter = Router();

// buyer
orderRouter.post("/add-order", createOrderController);






