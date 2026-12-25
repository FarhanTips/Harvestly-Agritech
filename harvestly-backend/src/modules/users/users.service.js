

import { ObjectId } from "mongodb";
import { usersCollection } from "./users.model.js";


export const getAllUsersService = async (userRole) => {
    const query = (userRole && userRole !== "all")
        ? { userRole }
        : {};
    const result = await usersCollection.find(query).toArray();

    return result;
};


export const updateOperatorisVerifiedService = async (id, body) => {

    const result = await usersCollection.updateOne(
        { _id: new ObjectId(id), userRole: "operator" },
        {
            $set: { isVerified: body.isVerified }
        }
    );
    return result;

}

