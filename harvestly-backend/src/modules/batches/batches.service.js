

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


export const updateBatchStatusService = async (id, body) => {

    if (body.status === "cancelled" || body.status === "dispatched") {
        const result = await batchesCollection.updateOne(
            { _id: new ObjectId(id), status: "open" },
            {
                $set: { status: body.status }
            }
        );
        return result;
    }
    if (body.status === "delivered") {
        const result = await batchesCollection.updateOne(
            { _id: new ObjectId(id), status: "dispatched" },
            {
                $set: { status: "delivered" }
            }
        );
        return result;
    }
    return { msg: "Invalid status request" }

}


export const updateBatchService = async (id, body) => {

    const result = await batchesCollection.updateOne(
        { _id: new ObjectId(id), status: "open" },
        {
            $set: body
        }
    );
    return result;

}


