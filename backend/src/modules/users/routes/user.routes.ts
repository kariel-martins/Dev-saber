import { Router } from "express";
import { validateUpdateUser } from "../dtos/user.schemas";
import { UpdateUser } from "../controllers/user.controller";

const userRouter = Router()

userRouter.put("/profile/:user_id", validateUpdateUser, UpdateUser)

export { userRouter }