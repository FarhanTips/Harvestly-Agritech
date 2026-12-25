

import { ObjectId } from "mongodb";
import { batchesCollection } from "./batches.model.js";


//  Operator

export const createBatchService = async (newBatch) => {
    const result = await batchesCollection.insertOne(newBatch);
    return result;
}


export const getMyAllBatchesService = async (operatorEmail) => {
    const result = await batchesCollection.find({ operatorEmail: operatorEmail }).toArray();
    return result;
}


export const deleteBatchService = async (id, operatorEmail) => {
    const result = await batchesCollection.deleteOne({ _id: new ObjectId(id), operatorEmail: operatorEmail });
    return result;
}


export const updateBatchStatusService = async (id, body, operatorEmail) => {

    if (body.status === "cancelled" || body.status === "dispatched") {
        const result = await batchesCollection.updateOne(
            { _id: new ObjectId(id), status: "open", operatorEmail: operatorEmail },
            {
                $set: { status: body.status }
            }
        );
        return result;
    }
    if (body.status === "delivered") {
        const result = await batchesCollection.updateOne(
            {
                _id: new ObjectId(id),
                status: "dispatched",
                operatorEmail: operatorEmail
            },
            {
                $set: { status: "delivered" }
            }
        );
        return result;
    }
    return { msg: "Invalid status request" }

}


export const updateBatchService = async (id, body, operatorEmail) => {

    const result = await batchesCollection.updateOne(
        {
            _id: new ObjectId(id),
            status: "open",
            operatorEmail: operatorEmail
        },
        {
            $set: {
                title: body.title,
                description: body.description,
                district: body.district,
                harvestDate: body.harvestDate,
                totalKg: body.totalKg,
                availableKg: body.availableKg,
                pricePerKg: body.pricePerKg,
                minOrderKg: body.minOrderKg,
                deliveryCharge: body.deliveryCharge,
                image: body.image
            }
        }
    );
    return result;

}



// Admin
export const getAllBatchesService = async (batchStatus) => {
    const query = (batchStatus && batchStatus !== "all")
        ? { status: batchStatus }
        : {};
    const result = await batchesCollection.find(query).toArray();
    return result;
}



// Operator
export const getAllOpenBatchesService = async (batchStatus) => {

    const result = await batchesCollection.find({status: "open"}).toArray();
    return result;
}

