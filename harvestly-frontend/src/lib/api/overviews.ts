

import { authFetch } from "../core/server";


export const getBuyerOverview = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/stats/buyer-overview`;
    const res = await authFetch(api);
    return res;
};


export const getOperatorOverview = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/stats/operator-overview`;
    const res = await authFetch(api);
    return res;
};


export const getAdminOverview = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/stats/admin-overview`;
    const res = await authFetch(api);
    return res;
};

