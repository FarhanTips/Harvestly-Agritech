

import { getAllPaymentsService } from "./payments.service.js";



export const getAllPaymentsController = async (req, res) => {
    const result = await getAllPaymentsService(req.body);
    res.send(result);
}






