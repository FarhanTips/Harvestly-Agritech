

import { authFetch } from "../core/server";


export const getAllPayments = async (query?: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/payments/all-payments?${query}`;
    const res = await authFetch(api);
    return res;
};



export const getMyAllPayments = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/payments/my-all-payments`;
    const res = await authFetch(api);
    return res;
};


