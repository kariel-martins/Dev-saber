import { z } from "zod"
import { constValidation } from "../../../share/utils/constSchemasvalidate"

export const validateSignUp = z.object({
    name: constValidation.name,
    email: constValidation.email,
    surname: constValidation.name,
    password: constValidation.password,
    confirmPassword: constValidation.password
})

export type SignUpFormData = z.infer<typeof validateSignUp>

export const validateSignIn = z.object({
    email: constValidation.email,
    password: constValidation.password,
})

export type SignInFormData = z.infer<typeof validateSignIn>

export const validateForgotPassword = z.object({
    email: constValidation.email,
})

export type ForgotPasswordFormData = z.infer<typeof validateForgotPassword>

export const validateResetPassword = z.object({
    password: constValidation.password,
    confirmPassword: constValidation.password
})

export type ResetPasswordFormData = z.infer<typeof validateResetPassword>
