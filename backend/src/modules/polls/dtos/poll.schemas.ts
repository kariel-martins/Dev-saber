import { validation } from "../../../share/middlewars/validations";
import { z } from "zod";
import { schemaVars } from "../../../share/utils/constSchemasVars";

export const validateCreatePoll = validation((getSchema) => ({
  params: getSchema(
    z.object({
      user_id: schemaVars.text,
    })
  ),
  body: getSchema(
    z.object({
      title: schemaVars.text,
      category: schemaVars.text,
      description: schemaVars.text.optional(),
      image: z.instanceof(File).nullable().optional(),
      expires_at: schemaVars.text,
      options: z.array(
        z.object({
            id: z.number(),
            text: z.string(),
        })
      )
    })
  ),
}));
export const validateGetPoll = validation((getSchema) => ({
  params: getSchema(
    z.object({
      poll_id: schemaVars.text,
    })
  ),
}));

export const validateGetPollAll = validation((getSchema) => ({
  params: getSchema(
    z.object({
      user_id: schemaVars.text.optional(),
    })
  ),
}));

export const validataGetAnswered = validation((getSchema) => ({
  params: getSchema(
    z.object({
      user_id: schemaVars.text,
      poll_id: schemaVars.text,
    })
  ),
  query: getSchema(
    z.object({
      voted_option: schemaVars.text,
    })
  ),
}));
