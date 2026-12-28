

import { createOrderService, getMyAllOrdersByBatchIdService } from "./orders.service.js";



export const createOrderController = async (req, res) => {
    const result = await createOrderService(req.body);
    res.send(result);
}




// operator
export const getMyAllOrdersByBatchIdController = async (req, res) => {
    const result = await getMyAllOrdersByBatchIdService(req.user.email, req.params.id);
    res.send(result);
}

