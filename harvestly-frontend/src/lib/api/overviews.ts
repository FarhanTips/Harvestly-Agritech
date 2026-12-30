

import { authFetch } from "../core/server";


export const getBuyerOverview = async () => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/overviews/buyer-overview`;
    const res = await authFetch(api);
    return res;
};

