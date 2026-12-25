

import { createCropService, deleteCropService, getAllCropsService, getAllCropsThreeFieldsService, updateCropService, updateCropStatusService } from "./crops.service.js";


export const createCropController = async (req, res) => {
    const result = await createCropService(req.body);
    res.send(result);
}


export const getAllCropsController = async (req, res) => {
    const result = await getAllCropsService(req.body);
    res.send(result);
}

export const updateCropStatusController = async (req, res) => {
    if (typeof req.body.isActive !== "boolean") {
        return res.status(400).send({ msg: "Invalid isActive value" });
    }

    const result = await updateCropStatusService(req.params.id, req.body);
    res.send(result);
}

export const deleteCropController = async (req, res) => {
    const result = await deleteCropService(req.params.id);
    res.send(result);
}


export const updateCropController = async (req, res) => {
    const result = await updateCropService(req.params.id, req.body);
    res.send(result);
}



export const getAllCropsThreeFieldsController = async (req, res) => {
    const result = await getAllCropsThreeFieldsService();
    res.send(result);
}

