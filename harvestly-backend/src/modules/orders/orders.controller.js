

import { createOrderService, getMyAllOrdersByBatchIdService, getMyAllOrdersService } from "./orders.service.js";



export const createOrderController = async (req, res) => {
    const result = await createOrderService(req.body);
    res.send(result);
}




// operator
export const getMyAllOrdersByBatchIdController = async (req, res) => {
    const result = await getMyAllOrdersByBatchIdService(req.user.email, req.params.id);
    res.send(result);
}



// user
export const getMyAllOrdersController = async (req, res) => {
    const result = await getMyAllOrdersService(req.user.email, req.query);
    res.send(result);
}
