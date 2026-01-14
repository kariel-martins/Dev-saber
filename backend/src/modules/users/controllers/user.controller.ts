import { RequestHandler } from "express";
import { ServiceUser } from "../services/user.service";
import { AppError } from "../../../core/errors/AppError";

const service =  new ServiceUser()

export const UpdateUser: RequestHandler = async (req, res) => {
    try {
        const { user_id } = req.params
        const result = await service.UpdateUser(user_id, req.body)

        return result
    }catch (error: any) {
        if (error instanceof AppError) {
          return res
            .status(error.statusCode)
            .json({ errors: { default: error.message } });
        }
        return res.status(500).json({
          message: "Erro ao processar UpdateUser",
          context: "users/controllers/user.controller.ts/UpdateUser",
        });
      }
}