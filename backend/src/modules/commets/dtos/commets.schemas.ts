import { validation } from "../../../share/middlewars/validations";
import { z } from "zod"
import { schemaVars } from "../../../share/utils/constSchemasVars";

export const validateCreateComment = validation((getSchema)=> ({
    params: getSchema(z.object({
        user_id: schemaVars.id,
        poll_id: schemaVars.id
    })),
    body: getSchema(z.object({
        text: schemaVars.text,
    }))
}))

export const validateGetAllComment = validation((getSchema)=> ({
    params: getSchema(z.object({
        poll_id: schemaVars.id
    }))
}))