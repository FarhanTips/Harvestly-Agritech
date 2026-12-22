

import { authMutate } from "../core/server";
import { CreateBatchInputType } from "../types/batchType";


export const createBatch = async (newBatch: CreateBatchInputType) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/add-batch`;
    const res = await authMutate(api, "POST", newBatch);

    return res;
};

