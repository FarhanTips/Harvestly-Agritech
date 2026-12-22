


import { Router } from "express";
import { createBatchController } from "./batches.controller.js";


export const batchRouter = Router();


// Operator
batchRouter.post("/add-batch", createBatchController);


