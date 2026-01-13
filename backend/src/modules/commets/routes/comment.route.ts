import { Router } from "express";
import { validateCreateComment, validateGetAllComment } from "../dtos/commets.schemas";
import { createComments, getAllComments } from "../controllers/comments.controllers";



const commentRoute = Router()

commentRoute.get("/polls/:poll_id", validateGetAllComment, getAllComments)
commentRoute.post("/user/:user_id/polls/:poll_id", validateCreateComment, createComments)
export { commentRoute }