

import { Router } from "express";
import { createCropController, deleteCropController, getAllCropsController, getAllCropsThreeFieldsController, updateCropController, updateCropStatusController } from "./crops.controller.js";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyAdmin, verifyOperator } from "../../config/verifyAcoountHolder.js";


export const cropRouter = Router();

// Admin
cropRouter.post("/add-crop", verifyToken, verifyAdmin, createCropController);
cropRouter.get("/all-crops", verifyToken, verifyAdmin, getAllCropsController);
cropRouter.patch("/update-crop-status/:id", verifyToken, verifyAdmin, updateCropStatusController);

cropRouter.delete("/delete-crop/:id", verifyToken, verifyAdmin, deleteCropController);

cropRouter.patch("/update-crop/:id", verifyToken, verifyAdmin, updateCropController);

// Operator
cropRouter.get("/all-crops-three-fields",verifyToken, verifyOperator, getAllCropsThreeFieldsController);


