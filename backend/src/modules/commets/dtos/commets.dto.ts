import { InferInsertModel, InferSelectModel } from "drizzle-orm"
import { comments } from "../../../database/schemas"

export type InsertComments = InferInsertModel<typeof comments>
export type Comments = InferSelectModel<typeof comments>
export type UpdateComments = Partial<InsertComments>