import dotenv from "dotenv"
import path from "path"
import { AppError } from "../core/errors/AppError"

const nodeEnv = process.env.NODE_ENV || "development"
const envPath = path.resolve(process.cwd(), `.env.${nodeEnv}`)

dotenv.config({path: envPath})
 
function getRequireEnv(key: string): string {
    const val = process.env[key];
    if (!val) throw new AppError(`Variável de ambiente ${key} não definida`, 500, false, "config/env.ts");
    return val
}

export function env() {
    const reqVars = ["PORT", "URL_DATABASE", "URL_BACKEND", "URL_FRONTEND", "URL_RABBITMQ", "SECRET_KEY", "RESEND_API_KEY"]

    reqVars.forEach((key) => {
        if(!process.env[key]) {
            throw new AppError(`Variavel de ambiente ${key}`, 500, false, "config/env.ts")
        }
    })

    return {
        port: Number(getRequireEnv("PORT")) || 3333,
        url_database: getRequireEnv("URL_DATABASE"),
        url_backend: getRequireEnv("URL_BACKEND"),
        url_frontend: getRequireEnv("URL_FRONTEND"),
        url_rabbitmq: getRequireEnv("URL_RABBITMQ"),
        jwtSecret: getRequireEnv("SECRET_KEY"),
        resend_api_key: getRequireEnv("RESEND_API_KEY")
    }
}