import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { users } from "../../../database/schemas";

export type User = InferSelectModel<typeof users>
export type UpdateUser = Partial<InferInsertModel<typeof users>>