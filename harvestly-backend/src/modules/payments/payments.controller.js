

import { getAllPaymentsService, getMyAllPaymentsService } from "./payments.service.js";


// Admin
export const getAllPaymentsController = async (req, res) => {
    const result = await getAllPaymentsService(req.query);
    res.send(result);
}



// user
export const getMyAllPaymentsController = async (req, res) => {
    const result = await getMyAllPaymentsService(req.user.email);
    res.send(result);
}



