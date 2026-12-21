


import { Router } from "express";
import { createCropController, deleteCropController, getAllCropsController, updateCropController, updateCropStatusController } from "./crops.controller.js";


export const cropRouter = Router();

cropRouter.post("/add-crop", createCropController);
cropRouter.get("/all-crops", getAllCropsController);
cropRouter.patch("/update-crop-status/:id", updateCropStatusController);
cropRouter.delete("/delete-crop/:id", deleteCropController);
cropRouter.patch("/update-crop/:id", updateCropController);


