import { AppError } from "../../core/errors/AppError";

export class serviceExecuteHandler {
     public async serviceDefault<T>(fn: ()=> Promise<T>, message: string, context: string, isOperational?: boolean): Promise<T> {
        try {
            return await fn();
        } catch (error: any) {
            console.error(`Erro em ${context}:`, error?.message, error?.stack);
            if( error instanceof AppError) throw error;
            throw new AppError(message, 500, isOperational, context)
        }
    }
}