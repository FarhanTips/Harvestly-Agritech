

import { createBatchService } from "./batches.service.js";


export const createBatchController = async (req, res) => {
    const result = await createBatchService(req.body);
    res.send(result);
}

