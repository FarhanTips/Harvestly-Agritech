

import { getAllUsersService, updateOperatorisVerifiedService } from "./users.service.js";


export const getAllUsersController = async (req, res) => {
    const result = await getAllUsersService(req.query.userRole);
    res.send(result);
}


export const updateOperatorisVerifiedController = async (req, res) => {
    if (typeof req.body.isVerified !== "boolean") {
        return res.status(400).send({ msg: "Invalid isVerified value" });
    }

    const result = await updateOperatorisVerifiedService(req.params.id, req.body);
    res.send(result);
}

