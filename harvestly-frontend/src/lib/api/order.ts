

import { authFetch } from "../core/server";


export const getMyAllOrdersByBatchId = async (BatchId: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/orders/my-all-orders-by-batchId/${BatchId}`;
    const res = await authFetch(api);
    return res;
};


export const getMyAllOrders = async (query: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/orders/my-all-orders?${query}`;
    const res = await authFetch(api);
    return res;
};

