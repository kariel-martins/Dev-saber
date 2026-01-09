import { z } from "zod";
import { schemaVars } from "../../../share/utils/constSchemasVars";
import { validation } from "../../../share/middlewars/validations";

export const createAccountValidate = validation((getSchema) => ({
  body: getSchema(
    z.object({
      name: schemaVars.text,
      surname: schemaVars.text,
      email: schemaVars.email,
      password: schemaVars.password,
      confirmPassword: schemaVars.password,
    })
  ),
}));
export const loginValidate = validation((getSchema) => ({
  body: getSchema(
    z.object({
      email: schemaVars.email,
      password: schemaVars.password,
    })
  ),
}));

export const validetionValidate = validation((getSchema) => ({
  query: getSchema(
    z.object({
      token: schemaVars.text,
    })
  ),
}));

export const forgotPasswordValidate = validation((getSchema) => ({
  body: getSchema(
    z.object({
      email: schemaVars.email,
    })
  ),
}));

export const resetPasswordValidate = validation((getSchema) => ({
  query: getSchema(
    z.object({
      token: schemaVars.text
    })
  ),
  body: getSchema(
    z.object({
      password: schemaVars.password,
      confirmPassword: schemaVars.password,
    })
  ),
}));