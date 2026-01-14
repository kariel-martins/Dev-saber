import { randomUUID } from "crypto";
import { env } from "../../../config/env";
import { AppError } from "../../../core/errors/AppError";
import { CryptoService } from "../../../share/services/CryptoService";
import { sendEmail } from "../../../share/services/EmailService";
import { JWTService } from "../../../share/services/JWTService";
import { createAccount, resetPassword } from "../../../share/utils/templates";
import {
  createAccountType,
  InsertAuth,
  selectUser,
} from "../dtos/auth.type.dto";
import { RepositoryAuth } from "../repositories/auth.repository";
import { MaskData } from "../../../share/utils/maskFunctions";
import { serviceExecuteHandler } from "../../../core/handlers/serviceHandler";

type InsertAuthRename = Omit<InsertAuth, "passwordHash"> & { password: string };

const { url_frontend } = env();
export class ServiceAuth {
  private repo = new RepositoryAuth();
  private serviceJwt = new JWTService();
  private ServiceExecute = new serviceExecuteHandler();
  private cryptoService = new CryptoService();
  private mask = new MaskData();

  public async registerAccountUser(
    data: InsertAuthRename
  ): Promise<createAccountType | AppError> {
    return this.ServiceExecute.serviceDefault(
      async () => {
        const path: string = "auth/service/auth.service/registerAccountUser";
        const alreadyExists = await this.repo.getUserNotExists(
          data.email,
          "ativo"
        );

        if (alreadyExists instanceof AppError) return alreadyExists;

        const password = await this.cryptoService.hashText(data.password);
        const numRandom = randomUUID();
        const token_hash = await this.cryptoService.hashText(numRandom);
        const user = await this.repo.registerAccountUser({
          ...data,
          passwordHash: password,
        });

        const tokenValidation = await this.repo.createTokenValidate({
          user_id: user.id,
          token_hash,
          type: "VERIFY_EMAIL",
          expires_at: new Date(Date.now() + 15 * 60 * 1000),
        });

        const token = await this.serviceJwt.sign(
          {
            scope: numRandom,
            purpose: "VERIFY_EMAIL",
            sub: tokenValidation.id,
          },
          15
        );
        if (
          token === "INVALID_TOKEN" ||
          token === "JWT_SECRET_NOT_FOUND" ||
          token === "ERRO_TOKEN_SIGN"
        )
          throw new AppError(token, 500, true, path);

        const isValid = await sendEmail({
          to: data.email,
          subject: "Create Account",
          html: createAccount({
            nameUser: data.name,
            url_frontend,
            token: token,
          }),
        });

        if (isValid.status !== 200)
          throw new AppError(
            "Error ao enviar email",
            isValid.status,
            true,
            path
          );
        return user;
      },
      "Erro ao executar registerAccountUser",
      "auth/service/auth.service/registerAccountUser",
      true
    );
  }

  public async validateEmailUser(token: string): Promise<selectUser> {
    return this.ServiceExecute.serviceDefault(
      async () => {
        const path: string = "auth/service/auth.service/validateEmailUser";
        const payload = this.serviceJwt.verify(token);

        if (
          payload === "INVALID_TOKEN" ||
          payload === "JWT_SECRET_NOT_FOUND" ||
          payload === "ERRO_TOKEN_VERIFY"
        )
          throw new AppError(token, 400, true, path);

        if (!payload || payload.purpose !== "VERIFY_EMAIL")
          throw new AppError("Token inválido", 400, true, path);

        const tokenRecord = await this.repo.getTokenValidation(
          payload.sub ?? ""
        );

        const isValidToken = await this.cryptoService.verifyText(
          payload.scope,
          tokenRecord.token_hash
        );

        if (!isValidToken)
          throw new AppError("token invalido", 400, true, path);

        await this.repo.updateTokenValidate(tokenRecord.token_hash, {
          type: "VERIFY_EMAIL",
          used_at: new Date(),
        });

        const updateUser = await this.repo.updateUser(tokenRecord.user_id, {
          email_verified_at: new Date(),
          status: "ativo",
        });

        const authToken = await this.serviceJwt.sign(
          { scope: updateUser.id, purpose: "AUTH_TOKEN" },
          120
        );

        const result = {
          user: {
            user_id: updateUser.id,
            emailMask: this.mask.maskEmail(updateUser.email),
            surname: updateUser.surname,
            name: updateUser.name,
            create_at: updateUser.created_at,
            content: updateUser.content
          },
          token: authToken,
        };

        return result;
      },
      "Erro ao executar validateEmailUser",
      "auth/service/auth.service/validateEmailUser",
      true
    );
  }

  public async loginUser(email: string, password: string): Promise<selectUser> {
    return this.ServiceExecute.serviceDefault(
      async () => {
        const path: string = "auth/service/auth.service/getUser";
        const user = await this.repo.getUser(email, "ativo");
        const passwordVerify = await this.cryptoService.verifyText(
          password,
          user.passwordHash
        );
        if (!passwordVerify)
          throw new AppError("Senha inválida", 400, true, path);

        const token = await this.serviceJwt.sign(
          { scope: user.id, purpose: "AUTH_TOKEN" },
          2 * 60
        );
        const result = {
          user: {
            user_id: user.id,
            emailMask: this.mask.maskEmail(user.email),
            surname: user.surname,
            name: user.name,
            create_at: user.created_at,
            content: user.content
          },
          token,
        };
        return result;
      },
      "Erro ao executar getUser",
      "auth/service/auth.service/getUser",
      true
    );
  }

  public async forgotPassword(email: string): Promise<{ message: string }> {
    return this.ServiceExecute.serviceDefault(
      async () => {
        const result = await this.repo.getUser(email, "ativo");

        const token = await this.serviceJwt.sign(
          { scope: result.id, purpose: "RESET_TOKEN" },
          15
        );

        const onSuccess = await sendEmail({
          to: result.email,
          subject: "Reset password",
          html: resetPassword({ nameUser: result.name, url_frontend, token }),
        });
        if (!onSuccess.ok) throw new AppError("Error ao enviar email", 500);

        return { message: "Messagem enviada com sucesso" };
      },
      "Error ao executar forgotPassword",
      "auth/service/auth.service/forgotPassword",
      true
    );
  }

  public async resetPassword(
    token: string,
    password: string
  ): Promise<{ message: string }> {
    return this.ServiceExecute.serviceDefault(
      async () => {
        const path = "auth/service/auth.service/resetPassword";
        const isValidToken = this.serviceJwt.verify(token);
        if (
          !isValidToken ||
          isValidToken === "INVALID_TOKEN" ||
          isValidToken === "JWT_SECRET_NOT_FOUND" ||
          isValidToken === "ERRO_TOKEN_VERIFY"
        )
          throw new AppError("Token inválido", 500, true, path);
        const passwordHash = await this.cryptoService.hashText(password);
        await this.repo.updateUser(isValidToken.scope, {
          passwordHash,
        });
        return { message: "Senha redefinida com sucesso" };
      },
      "Erro ao executar resetPassword",
      "auth/service/auth.service/resetPassword",
      true
    );
  }
}
