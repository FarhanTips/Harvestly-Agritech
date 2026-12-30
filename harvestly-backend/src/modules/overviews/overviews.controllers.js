

import { getBuyerOverviewService } from "./overview.service.js";



// buyer
export const getBuyerOverviewController = async (req, res) => {
    const result = await getBuyerOverviewService(req.user.email);
    res.send(result);
}

