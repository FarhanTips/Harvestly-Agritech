


import { Router } from "express";
import { createBatchController, deleteBatchController, getAllBatchesController, getAllDistrictsOfAllOpenBatchesController, getAllOpenBatchesController, getBatchByIdController, getMyAllBatchesController, updateBatchController, updateBatchStatusController } from "./batches.controller.js";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyAdmin, verifyOperator } from "../../config/verifyAcoountHolder.js";


export const batchRouter = Router();


// Operator
batchRouter.post("/add-batch", verifyToken, verifyOperator, createBatchController);
batchRouter.get("/my-all-batches", verifyToken, verifyOperator, getMyAllBatchesController);

batchRouter.delete("/delete-batch/:id", verifyToken, verifyOperator, deleteBatchController);

batchRouter.patch("/update-batch-status/:id", verifyToken, verifyOperator, updateBatchStatusController);

batchRouter.patch("/update-batch/:id", verifyToken, verifyOperator, updateBatchController);


// Admin
batchRouter.get("/all-batches", verifyToken, verifyAdmin, getAllBatchesController);


// Public
batchRouter.get("/all-open-batches", getAllOpenBatchesController);
batchRouter.get("/all-districts-of-all-open-batches", getAllDistrictsOfAllOpenBatchesController);

batchRouter.get("/batch-byId/:id", getBatchByIdController);




