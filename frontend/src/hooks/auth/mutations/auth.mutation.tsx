import { useMutation, useQueryClient } from "@tanstack/react-query"
import { forgotPasswordSevice, removeAuthenticationService, resetPasswordSevice, signInSevice, signUpSevice, validetionSevice, type resetFormData } from "../services/auth.service"
import type { UserRequestData, responceValidation } from "../../../types/types.auth"
import type { ForgotPasswordFormData, SignInFormData, SignUpFormData } from "../dtos/schemas"

export function signUpMutate() {
    const queryClient = useQueryClient()
    return useMutation<UserRequestData, Error, SignUpFormData>({
        mutationFn: signUpSevice,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-signUp']})
        }
    })
}

export function signInMutate() {
    const queryClient = useQueryClient()
    return useMutation<UserRequestData, Error, SignInFormData>({
        mutationFn: signInSevice,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-signIn']})
        }
    })
}

export function validationMutate() {
    const queryClient = useQueryClient()
    return useMutation<responceValidation, Error, { token: string }>({
        mutationFn: validetionSevice,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-validetion']})
        }
    })
}

export function forgotPasswordMutate() {
    const queryClient = useQueryClient()
    return useMutation<string, Error, ForgotPasswordFormData>({
        mutationFn: forgotPasswordSevice,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-forgotPassword']})
        }
    })
}
export function resetPasswordMutate() {
    const queryClient = useQueryClient()
    return useMutation<{status: string, message: string}, Error, resetFormData>({
        mutationFn: resetPasswordSevice,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-resetPassword']})
        }
    })
}

export function removeAutheticationMutate() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: removeAuthenticationService,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-remove-authetication']})
        }
    })
}