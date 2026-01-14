import { AppError } from "../../core/errors/AppError";

export class RespositoryExecuteHandler {
     public async repositoryDefault<T>(fn: ()=> Promise<T> | undefined, message: string, context: string, isOperational?: boolean): Promise<T> {
        try {
            const result = await fn();
            if(!result) {
                throw new AppError(message, 404, isOperational, context);
            }
            return result;
        } catch (error: any) {
            console.error(`Erro em ${context}:`, error?.message, error?.stack);
            if( error instanceof AppError) throw error;
            throw new AppError(message, 500, isOperational, context)
        }
    }
}