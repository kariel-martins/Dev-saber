import { RequestHandler } from "express";
import { ServiceAuth } from "../services/auth.service";
import { AppError } from "../../../core/errors/AppError";

const service = new ServiceAuth();
export const signUp: RequestHandler = async (req, res) => {
  try {
    const auth = await service.registerAccountUser(req.body);
    res.status(200).json(auth);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar signUp",
      context: "auth/controllers/auth.controller.ts/signUp",
    });
  }
};

export const login: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body;
    const auth = await service.loginUser(email, password);
    res.cookie("auth_token", auth.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 2, // 2 horas
    });
    return res.status(200).json(auth.user);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar login",
      context: "auth/controllers/auth.controller.ts/login",
    });
  }
};

export const validetion: RequestHandler = async (req, res) => {
  try {
    const { token } = req.query;
    if (token !== token?.toString() || !token)
      throw new AppError("Token invalido ou vazio", 400);
    const result = await service.validateEmailUser(token);
    res.cookie("auth_token", result, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 2, // 2 horas
    });
    return res.status(200);
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar validetion",
      context: "auth/controllers/auth.controller.ts/validetion",
    });
  }
};

export const verifyAuthentication: RequestHandler = async (_req, res) => {
  return res.status(200).json({ ok: true });
};

export const forgotPassword: RequestHandler = async (req, res) => {
  try {
    const { email } = req.body
    const result = await service.forgotPassword(email)
    return res.status(200).json({status: "ok", result})
  }catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar forgotPassword",
      context: "auth/controllers/auth.controller.ts/forgotPassword",
    });
  }
};

export const resetPassword: RequestHandler = async (req, res) => {
  try {
    const { token } = req.query
    const { password } = req.body
    if (token !== token?.toString() || !token)
      throw new AppError("Token invalido ou vazio", 400);
    const result = await service.resetPassword(token, password)
    return res.status(200).json(result)
  } catch (error: any) {
    if (error instanceof AppError) {
      return res
        .status(error.statusCode)
        .json({ errors: { default: error.message } });
    }
    return res.status(500).json({
      message: "Erro ao processar forgotPassword",
      context: "auth/controllers/auth.controller.ts/forgotPassword",
    });
  }
};

export const removeTokenAutenticationUser: RequestHandler = async (
  req,
  res
) => {
  try {
    res.clearCookie("auth_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
    });

    Object.keys(req.cookies || {}).forEach((cookieName) => {
      res.clearCookie(cookieName, { path: "/" });
    });

    return res.status(200).json({ message: "Logout realizado com sucesso" });
  } catch (error: any) {
    console.error("Erro ao remover autenticação:", error);
    return res.status(500).json({
      errors: {
        default: "Erro ao processar logout",
        context:
          "auth/controllers/auth.controller.ts/removeTokenAutenticationUser",
      },
    });
  }
};