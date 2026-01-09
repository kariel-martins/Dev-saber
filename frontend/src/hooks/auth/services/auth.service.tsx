import { axiosInstance } from "../../../lib/axios";
import type { ForgotPasswordFormData, ResetPasswordFormData, SignInFormData, SignUpFormData } from "../dtos/schemas";

export async function signUpSevice(data: SignUpFormData) {
    const result = await axiosInstance.post("/auth/signUp", data)
    return result.data
}

export async function signInSevice(data: SignInFormData) {
    const result = await axiosInstance.post("/auth/signIn", data)
    return result.data
}
export async function validetionSevice({ token }: {token: string}) {
const result = await axiosInstance.get(`/auth/validetion?token=${token}`,)
    return result.data
}

export async function forgotPasswordSevice(data: ForgotPasswordFormData) {
const result = await axiosInstance.post("/auth/forgot-Password", data)
    return result.data
}

export type resetFormData = {
    token: string,
    form: ResetPasswordFormData
}
export async function resetPasswordSevice(data: resetFormData) {
const result = await axiosInstance.put(`/auth/reset-password?token=${data.token}`, data.form)
    return result.data
}

export async function removeAuthenticationService() {
const result = await axiosInstance.delete("/auth/remove-authentication")
    return result.data
}