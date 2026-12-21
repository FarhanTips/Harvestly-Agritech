

import { cropsCollection } from "./crops.model.js";


export const createCropService = async (newCrop) => {
    const result = await cropsCollection.insertOne(newCrop);
    return result;
}

