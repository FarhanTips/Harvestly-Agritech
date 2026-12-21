


import { Router } from "express";
import { createCropController } from "./crops.controller.js";


export const cropRouter = Router();

cropRouter.post("/add-crop", createCropController);
