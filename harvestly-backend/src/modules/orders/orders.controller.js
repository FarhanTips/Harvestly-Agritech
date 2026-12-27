

import { createOrderService } from "./orders.service.js";



export const createOrderController = async (req, res) => {
    const result = await createOrderService(req.body);
    res.send(result);
}


