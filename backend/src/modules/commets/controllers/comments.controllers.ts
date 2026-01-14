import { RequestHandler } from "express";
import { AppError } from "../../../core/errors/AppError";
import { ServiceComment } from "../services/comments.service";

const service = new ServiceComment();

export const createComments: RequestHandler = async (req, res) => {
  try {
    const { user_id, poll_id } = req.params;
    const result = await service.registerComment({
      user_id,
      poll_id,
      ...req.body,
    });

    return res.status(201).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar createComments",
      context: "auth/controllers/auth.controller.ts/createComments",
    });
  }
};

export const getAllComments: RequestHandler = async (req, res) => {
  try {
    const { poll_id } = req.params;
    const result = await service.getAllComment(poll_id);

    return res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar getAllComments",
      context: "auth/controllers/auth.controller.ts/getAllComments",
    });
  }
};
