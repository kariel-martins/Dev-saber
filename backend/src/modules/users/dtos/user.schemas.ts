import { validation } from "../../../share/middlewars/validations";
import { z } from "zod"
import { schemaVars } from "../../../share/utils/constSchemasVars";

export const validateUpdateUser = validation((getSchemas)=>({
    body: getSchemas(z.object({
        content: schemaVars.text,
        name: schemaVars.text,
    })),
    params: getSchemas(z.object({
        user_id: schemaVars.id
    }))
}))