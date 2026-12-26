

import { ObjectId } from "mongodb";
import { createBatchService, deleteBatchService, getAllBatchesService, getAllDistrictsOfAllOpenBatchesService, getAllOpenBatchesService, getBatchByIdService, getMyAllBatchesService, updateBatchService, updateBatchStatusService } from "./batches.service.js";


// Operator

export const createBatchController = async (req, res) => {
    const result = await createBatchService(req.body);
    res.send(result);
}


export const getMyAllBatchesController = async (req, res) => {
    const result = await getMyAllBatchesService(req.user.email);
    res.send(result);
}


export const deleteBatchController = async (req, res) => {
    const result = await deleteBatchService(req.params.id, req.user.email);
    res.send(result);
}


export const updateBatchStatusController = async (req, res) => {
    const result = await updateBatchStatusService(req.params.id, req.body, req.user.email);
    res.send(result);
}

export const updateBatchController = async (req, res) => {
    const result = await updateBatchService(req.params.id, req.body, req.user.email);
    res.send(result);
}



// Admin
export const getAllBatchesController = async (req, res) => {
    const result = await getAllBatchesService(req.query.batchStatus);
    res.send(result);
}


// Public
export const getAllOpenBatchesController = async (req, res) => {
    const result = await getAllOpenBatchesService(req.query);
    res.send(result);
}


export const getAllDistrictsOfAllOpenBatchesController = async (req, res) => {
    const result = await getAllDistrictsOfAllOpenBatchesService();
    res.send(result);
}


export const getBatchByIdController = async (req, res) => {
    if (!ObjectId.isValid(req.params.id)) {
        return res.status(404).json(null);
    }
    const result = await getBatchByIdService(req.params.id);
    // console.log(result);
    if (!result) {
        return res.status(404).send(null);
    }
    res.send(result);
}

