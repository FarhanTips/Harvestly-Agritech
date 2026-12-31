

import { Router } from "express";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyAdmin, verifyOperator, verifyUser } from "../../config/verifyAcoountHolder.js";
import { getAdminStatsController, getBuyerStatsController, getOperatorStatsController } from "./viewstats.controller.js";


export const viewRouter = Router();

// buyer
viewRouter.get("/buyer-overview", verifyToken, verifyUser, getBuyerStatsController);


// operator
viewRouter.get("/operator-overview", verifyToken, verifyOperator, getOperatorStatsController);


// Admin
viewRouter.get("/admin-overview", verifyToken, verifyAdmin, getAdminStatsController);

