

import { ObjectId } from "mongodb";
import { cropsCollection } from "./crops.model.js";
import { batchesCollection } from "../batches/batches.model.js";

// Admin
export const createCropService = async (newCrop) => {
    const result = await cropsCollection.insertOne(newCrop);
    return result;
}


export const getAllCropsService = async () => {
    const result = await cropsCollection.find().toArray();
    return result;
}

export const updateCropStatusService = async (id, body) => {

    const result = await cropsCollection.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: { isActive: body.isActive }
        }
    );
    return result;

}


// export const deleteCropService = async (id) => {
//     const result = await cropsCollection.deleteOne({ _id: new ObjectId(id) });
//     return result;
// }


export const deleteCropService = async (id) => {

    const existingBatch = await batchesCollection.findOne({cropId: id});

    if (existingBatch) {
        return {
            success: false,
            msg: "Cannot delete crop because it is used in a batch."
        };
    }

    const result = await cropsCollection.deleteOne({_id: new ObjectId(id)});

    return {
        success: result.deletedCount > 0,
        msg: result.deletedCount > 0
            ? "Crop deleted successfully"
            : "Crop not found"
    };
};


export const updateCropService = async (id, body) => {

    const result = await cropsCollection.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: body
        }
    );
    return result;

}


// Operator
export const getAllCropsThreeFieldsService = async () => {
    const result = await cropsCollection.find(
        { isActive: true },
        { projection: { name: 1, category: 1 } }
    ).toArray();
    return result;
}


