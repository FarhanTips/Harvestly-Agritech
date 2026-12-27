

import { authMutate } from "../core/server";
import { CreateOrderInputType } from "../types/orderType";



export const createOrder = async (newOrder: CreateOrderInputType) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/orders/add-order`;
    const res = await authMutate(api, "POST", newOrder);

    return res;
};

