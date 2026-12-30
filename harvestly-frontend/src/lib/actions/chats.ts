

import { authMutate } from "../core/server";


export const sendChatMessage = async (message: string) => {

    const api = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/chats/general`;
    const res = await authMutate(api, "POST", { message });

    return res;
};
