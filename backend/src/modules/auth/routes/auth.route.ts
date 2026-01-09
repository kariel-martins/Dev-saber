import { Router } from "express";
import { createAccountValidate, forgotPasswordValidate, loginValidate, resetPasswordValidate, validetionValidate } from "../dtos/auth.schemas.dto";
import { forgotPassword, login, removeTokenAutenticationUser, resetPassword, signUp, validetion, verifyAuthentication } from "../controllers/auth.controller";
import { Authorization } from "../../../share/middlewars/Authorization";

const authRoute = Router()

authRoute.post('/signUp' , createAccountValidate, signUp)
authRoute.post('/signIn', loginValidate, login)
authRoute.get('/validetion', validetionValidate, validetion)
authRoute.get('/verify', Authorization, verifyAuthentication)
authRoute.post('/forgot-password', forgotPasswordValidate, forgotPassword)
authRoute.put('/reset-password', resetPasswordValidate, resetPassword)
authRoute.delete('/remove-authentication', removeTokenAutenticationUser)

export { authRoute }