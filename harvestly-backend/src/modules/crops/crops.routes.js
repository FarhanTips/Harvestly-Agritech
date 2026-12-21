


import { Router } from "express";
import { createCropController, getAllCropsController } from "./crops.controller.js";


export const cropRouter = Router();

cropRouter.post("/add-crop", createCropController);
cropRouter.get("/all-crops", getAllCropsController);
