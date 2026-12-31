

import { getAdminStatsService, getBuyerStatsService, getOperatorStatsService } from "./viewstats.service.js";



// buyer
export const getBuyerStatsController = async (req, res) => {
    const result = await getBuyerStatsService(req.user.email);
    res.send(result);
}


// buyer
export const getOperatorStatsController = async (req, res) => {
    const result = await getOperatorStatsService(req.user.email);
    res.send(result);
}


// Admin
export const getAdminStatsController = async (req, res) => {
    const result = await getAdminStatsService();
    res.send(result);
}

