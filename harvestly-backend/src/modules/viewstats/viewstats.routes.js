

import { Router } from "express";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyOperator, verifyUser } from "../../config/verifyAcoountHolder.js";
import { getBuyerStatsController, getOperatorStatsController } from "./viewstats.controller.js";


export const viewRouter = Router();

// buyer
viewRouter.get("/buyer-overview", verifyToken, verifyUser, getBuyerStatsController);


// operator
viewRouter.get("/operator-overview", verifyToken, verifyOperator, getOperatorStatsController);

