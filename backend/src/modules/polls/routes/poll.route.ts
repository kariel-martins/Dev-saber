import { Router } from "express";
import {
  validataGetAnswered,
  validateCreatePoll,
  validateGetPoll,
  validateGetPollAll,
} from "../dtos/poll.schemas";
import {
  createPoll,
  getAllMyPoll,
  getAllPoll,
  getAllPollParticipated,
  getPoll,
  resgisteResponce,
} from "../controllers/poll.controllers";

const pollRoute = Router();

pollRoute.post("/create-polls/:user_id", validateCreatePoll, createPoll);
pollRoute.get(
  "/user/:user_id/participated",
  validateGetPollAll,
  getAllPollParticipated
);
pollRoute.get("/user/:user_id/my-polls", validateGetPollAll, getAllMyPoll);
pollRoute.get("/user/:user_id", validateGetPollAll, getAllPoll);
pollRoute.get("/:poll_id", validateGetPoll, getPoll);

pollRoute.post(
  "/:poll_id/user/:user_id",
  validataGetAnswered,
  resgisteResponce
);

export { pollRoute };
