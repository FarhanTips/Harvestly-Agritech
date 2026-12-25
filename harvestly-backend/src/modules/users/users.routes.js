

import { Router } from "express";
import { getAllUsersController, updateOperatorisVerifiedController } from "./users.controller.js";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyAdmin } from "../../config/verifyAcoountHolder.js";


export const userRouter = Router();


// Admin
userRouter.get("/all-users", verifyToken, verifyAdmin, getAllUsersController);

userRouter.patch("/update-operator-isVerified/:id", verifyToken, verifyAdmin, updateOperatorisVerifiedController);




