

import { authMutate } from "../core/server";


export const updateOperatorisVerified = async (userId: string, isVerified: boolean) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/update-operator-isVerified/${userId}`;
    const res = await authMutate(api, "PATCH", {isVerified: isVerified});

    return res;
};



