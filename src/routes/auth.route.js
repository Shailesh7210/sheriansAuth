import { Router } from "express";
import { getMe, register } from "../controllers/auth.controllers";




const authRouter = Router();


authRouter.post("/register", register)
authRouter.get("/get-me", getMe )


export default authRouter;