

import { authMutate } from "../core/server";
import { CreateCropInputType } from "../types/cropType";


export const createCrop = async (newCrop: CreateCropInputType) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/add-crop`;
    const res = await authMutate(api, "POST", newCrop);

    return res;
};

export const updateCropStatus = async (cropId: string, status: boolean) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/update-crop-status/${cropId}`;
    const res = await authMutate(api, "PATCH", {isActive: status});

    return res;
};

export const deleteCrop = async (cropId: string) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/delete-crop/${cropId}`;
    const res = await authMutate(api, "DELETE");

    return res;
};


export const updateCrop = async (cropId: string, updatedCrop: Record<string, string>) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/update-crop/${cropId}`;
    const res = await authMutate(api, "PATCH", updatedCrop);

    return res;
};
