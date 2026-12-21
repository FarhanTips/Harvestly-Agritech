


import { Router } from "express";
import { createCropController, getAllCropsController, updateCropStatusController } from "./crops.controller.js";


export const cropRouter = Router();

cropRouter.post("/add-crop", createCropController);
cropRouter.get("/all-crops", getAllCropsController);
cropRouter.patch("/update-crop-status/:id", updateCropStatusController);
