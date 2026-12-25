

import { authFetch } from "../core/server";


export const getAllUsers = async (query: string) => {
    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/all-users?${query}`;
    const res = await authFetch(api);
    return res;
};

