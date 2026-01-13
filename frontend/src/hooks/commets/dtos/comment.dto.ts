import { constValidation } from "@/share/utils/constSchemasvalidate"
import { z } from "zod"
export const CreateCommentsSchema = z.object({
    text: constValidation.text
})

export type CreateCommentsFormData = z.infer<typeof CreateCommentsSchema>