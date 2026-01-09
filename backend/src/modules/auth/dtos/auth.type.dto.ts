import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { tokens_validation, users } from "../../../database/schemas";

export type Auth = InferSelectModel<typeof users>;
export type InsertAuth = InferInsertModel<typeof users>;
export type UpdateAuth = Partial<InferSelectModel<typeof users>>;
export type createAccountType = Omit<Auth, "passwordHash">;
export type selectUser = {
  user: {
    user_id: string;
    emailMask: string;
    surname: string;
    name: string;
  };
  token: string;
};

export type InsertTokenValidate = InferInsertModel<typeof tokens_validation>;
export type TokenValidate = InferSelectModel<typeof tokens_validation>;
export type updateTokenValidate = Partial<
  InferInsertModel<typeof tokens_validation>
>;
