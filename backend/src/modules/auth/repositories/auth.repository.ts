import { and, eq } from "drizzle-orm";
import { db } from "../../../database/client";
import { tokens_validation, users } from "../../../database/schemas";
import {
  Auth,
  createAccountType,
  InsertAuth,
  InsertTokenValidate,
  TokenValidate,
  UpdateAuth,
  updateTokenValidate,
} from "../dtos/auth.type.dto";
import { AppError } from "../../../core/errors/AppError";
import { RespositoryExecuteHandler } from "../../../core/handlers/RepositoryHandler";

export class RepositoryAuth {
  private ServiceRepo = new RespositoryExecuteHandler();

  public async registerAccountUser(
    data: InsertAuth
  ): Promise<createAccountType> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db.insert(users).values(data).returning();
        return result[0];
      },
      "Erro ao criar a contar do usuário",
      "auth/repositories/auth.respository/registerAccountUser",
      true
    );
  }

  public async createTokenValidate(
    data: InsertTokenValidate
  ): Promise<TokenValidate> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .insert(tokens_validation)
          .values(data)
          .returning();
        return result[0];
      },
      "Erro ao criar a contar do usuário",
      "auth/repositories/auth.respository/registerAccountUser"
    );
  }
  public async getUser(
    email: string,
    status: string
  ): Promise<Auth> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        console.log(email)
        const [result] = await db
          .select()
          .from(users)
          .where(and(eq(users.email, email), eq(users.status, status)));
        return result;
      },
      "Erro ao buscar usuário ou Usuário inválido",
      "auth/repositories/auth.respository/getUser"
    );
  }

  public async getTokenValidation(token_id: string): Promise<TokenValidate> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const [result] = await db
          .select()
          .from(tokens_validation)
          .where(eq(tokens_validation.id, token_id))
        return result;
      },
      "Erro ao buscar usuário",
      "auth/repositories/auth.respository/getUser"
    );
  }

  public async getUserNotExists(
    email: string,
    status: string
  ): Promise<void | AppError> {
    try {
      const [result] = await db
        .select()
        .from(users)
        .where(and(eq(users.email, email), eq(users.status, status)));
      if (result)
        throw new AppError(
          "Usuário já existe",
          400,
          true,
          "auth/repositories/auth.respository/getUserNotExists"
        );
    } catch (error) {
      if (error instanceof AppError) return error;
      throw new AppError(
        "Erro ao verificar o usuário",
        500,
        true,
        "auth/repositories/auth.respository/getUserNotExists"
      );
    }
  }

  public async updateUser(
    user_id: string,
    data: UpdateAuth
  ): Promise<createAccountType> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const [result] = await db.update(users).set(data).where(eq(users.id, user_id)).returning();
        return result;
      },
      "Erro ao atualizar o usuário",
      "auth/repositories/auth.respository/updateUser"
    );
  }

  public async updateTokenValidate(
    token_hash: string,
    data: updateTokenValidate
  ): Promise<TokenValidate> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .update(tokens_validation)
          .set(data)
          .where(eq(tokens_validation.token_hash, token_hash))
          .returning();
        return result[0];
      },
      "Erro ao criar a contar do usuário",
      "auth/repositories/auth.respository/updateTokenValidate"
    );
  }
}
