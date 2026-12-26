

import { authFetch } from "../core/server";

export const getMyAllBatches = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/my-all-batches`;
    const res = await authFetch(api);
    return res;
};


export const getAllBatches = async (query: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/all-batches?${query}`;
    const res = await authFetch(api);
    return res;
};


export const getAllOpenBatches = async (query?: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/all-open-batches?${query}`;
    const res = await authFetch(api, false);
    return res;
};


export const getAllDistrictsofAllOpenBatches = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/all-districts-of-all-open-batches`;
    const res = await authFetch(api, false);
    return res;
};



export const getBatchById = async (id: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/batches/batch-byId/${id}`;
    const res = await authFetch(api, false);
    return res;
};


