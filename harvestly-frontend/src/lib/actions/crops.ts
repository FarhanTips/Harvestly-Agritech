

import { authMutate } from "../core/server";
import { CreateCropInput } from "../types/cropType";


export const createCrop = async (newCrop: CreateCropInput) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/add-crop`;
    const res = await authMutate(api, "POST", newCrop);

    return res;
};
