

import { createCropService } from "./crops.service.js";


export const createCropController = async (req, res) => {
    const result = await createCropService(req.body);
    res.send(result);
}

