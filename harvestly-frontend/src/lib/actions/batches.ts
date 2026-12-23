

import { authMutate } from "../core/server";
import { CreateBatchInputType, UpdateBatchInputType } from "../types/batchType";


export const createBatch = async (newBatch: CreateBatchInputType) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/add-batch`;
    const res = await authMutate(api, "POST", newBatch);

    return res;
};


export const deleteBatch = async (batchId: string) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/delete-batch/${batchId}`;
    const res = await authMutate(api, "DELETE");

    return res;
};


export const updateBatchStatus = async (batchId: string, status: string) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/update-batch-status/${batchId}`;
    const res = await authMutate(api, "PATCH", {status});

    return res;
};


export const updateBatch = async (batchId: string, editedBatch: UpdateBatchInputType) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/update-batch/${batchId}`;
    const res = await authMutate(api, "PATCH", editedBatch);

    return res;
};


