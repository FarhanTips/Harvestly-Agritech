

import { createCropService, getAllCropsService } from "./crops.service.js";


export const createCropController = async (req, res) => {
    const result = await createCropService(req.body);
    res.send(result);
}


export const getAllCropsController = async (req, res) => {
    const result = await getAllCropsService(req.body);
    res.send(result);
}

