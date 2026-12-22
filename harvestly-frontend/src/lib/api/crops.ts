

import { authFetch } from "../core/server";


export const getAllCrops = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/all-crops`;
    const res = await authFetch(api);
    return res;
};


export const getAllCropsThreeFields = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/crops/all-crops-three-fields`;
    const res = await authFetch(api);
    return res;
};

