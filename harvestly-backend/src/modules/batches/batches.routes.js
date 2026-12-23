


import { Router } from "express";
import { createBatchController, deleteBatchController, getMyAllBatchesController, updateBatchController, updateBatchStatusController } from "./batches.controller.js";


export const batchRouter = Router();


// Operator
batchRouter.post("/add-batch", createBatchController);
batchRouter.get("/my-all-batches", getMyAllBatchesController);
batchRouter.delete("/delete-batch/:id", deleteBatchController);
batchRouter.patch("/update-batch-status/:id", updateBatchStatusController);
batchRouter.patch("/update-batch/:id", updateBatchController);

