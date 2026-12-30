

import { Router } from "express";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyUser } from "../../config/verifyAcoountHolder.js";
import { getBuyerStatsController } from "./viewstats.controller.js";


export const viewRouter = Router();

// buyer
viewRouter.get("/buyer-overview", verifyToken, verifyUser, getBuyerStatsController);

