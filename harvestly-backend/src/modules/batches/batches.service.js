

import { ObjectId } from "mongodb";
import { batchesCollection } from "./batches.model.js";


export const createBatchService = async (newBatch) => {
    const result = await batchesCollection.insertOne(newBatch);
    return result;
}


export const getMyAllBatchesService = async () => {
    const result = await batchesCollection.find().toArray();
    return result;
}


export const deleteBatchService = async (id) => {
    const result = await batchesCollection.deleteOne({ _id: new ObjectId(id) });
    return result;
}




