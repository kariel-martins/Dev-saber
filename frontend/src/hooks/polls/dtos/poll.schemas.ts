import { constValidation } from "@/share/utils/constSchemasvalidate";
import z from "zod";
export const validateCreatePoll = z.object({
  title: constValidation.text,
  name_author: constValidation.text,
  description: constValidation.text.optional(),
  category: constValidation.text,
  image: z.instanceof(File).nullable().optional(),
  expires_at: constValidation.text,
  options: z.array(
    z.object({
      id: z.number(),
      text: z.string(),
    })
  ),
});

export type CreatePollFormData = z.infer<typeof validateCreatePoll>;
export type CreatePollData = {
  user_id: string;
  data: z.infer<typeof validateCreatePoll>;
};
