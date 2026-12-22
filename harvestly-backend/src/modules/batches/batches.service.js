

import { batchesCollection } from "./batches.model.js";


export const createBatchService = async (newBatch) => {
    const result = await batchesCollection.insertOne(newBatch);
    return result;
}


