

import { getBuyerStatsService } from "./viewstats.service.js";



// buyer
export const getBuyerStatsController = async (req, res) => {
    const result = await getBuyerStatsService(req.user.email);
    res.send(result);
}

