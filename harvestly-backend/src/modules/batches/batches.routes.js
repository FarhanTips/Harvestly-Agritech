


import { Router } from "express";
import { createBatchController, deleteBatchController, getMyAllBatchesController } from "./batches.controller.js";


export const batchRouter = Router();


// Operator
batchRouter.post("/add-batch", createBatchController);
batchRouter.get("/my-all-batches", getMyAllBatchesController);
batchRouter.delete("/delete-batch/:id", deleteBatchController);

