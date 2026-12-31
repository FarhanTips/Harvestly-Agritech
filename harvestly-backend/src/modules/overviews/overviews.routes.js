import { Router } from "express";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyUser } from "../../config/verifyAcoountHolder.js";
import { getBuyerOverviewController } from "./overviews.controllers.js";


export const overviewRouter = Router();

// buyer
overviewRouter.get("/buyer-overview", verifyToken, verifyUser, getBuyerOverviewController);


