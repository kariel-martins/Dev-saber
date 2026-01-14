import { RequestHandler } from "express";
import { AppError } from "../../../core/errors/AppError";
import { ServicePoll } from "../services/poll.service";

const service = new ServicePoll();

export const createPoll: RequestHandler = async (req, res) => {
  try {
    const { user_id } = req.params;
    const result = await service.registerPoll({ user_id, ...req.body });
    return res.status(204).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createPoll",
      context: "poll/controllers/poll.controller.ts/createPoll",
    });
  }
};

export const resgisteResponce: RequestHandler = async (req, res) => {
  try {
    const { poll_id, user_id } = req.params;
    const { voted_option } = req.query;
    if (voted_option !== voted_option?.toString() || !voted_option)
      return new AppError("Deve conter voted_option", 400);
    const result = await service.registerResponceUserPoll({
      user_id,
      poll_id,
      voted_option,
    });
    console.log(result)
    res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createPoll",
      context: "poll/controllers/poll.controller.ts/createPoll",
    });
  }
};

export const getPoll: RequestHandler = async (req, res) => {
  try {
    const { poll_id } = req.params;
    const result = await service.getPoll(poll_id);
    res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createPoll",
      context: "poll/controllers/poll.controller.ts/createPoll",
    });
  }
};

export const getAllPoll: RequestHandler = async (req, res) => {
  try {
    const { user_id } = req.params
    const result = await service.getAllPolls(user_id);
    return res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createPoll",
      context: "poll/controllers/poll.controller.ts/createPoll",
    });
  }
};

export const getAllMyPoll: RequestHandler = async (req, res) => {
  try {
    const { user_id } = req.params
    const result = await service.getAllMyPolls(user_id);
    return res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createPoll",
      context: "poll/controllers/poll.controller.ts/createPoll",
    });
  }
};

export const getAllPollParticipated: RequestHandler = async (req, res) => {
  try {
    const { user_id } = req.params
    const result = await service.getAllPollsParticipated(user_id);
    return res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createPoll",
      context: "poll/controllers/poll.controller.ts/createPoll",
    });
  }
};

export const updatePoll: RequestHandler = async (req, res) => {};

export const deletePoll: RequestHandler = async (req, res) => {};
