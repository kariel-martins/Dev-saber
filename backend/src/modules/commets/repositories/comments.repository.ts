import { eq } from "drizzle-orm";
import { db } from "../../../database/client";
import { comments, polls } from "../../../database/schemas";
import { RespositoryExecuteHandler } from "../../../share/middlewars/RepositoryHandler";
import { Comments, InsertComments } from "../dtos/commets.dto";

export class RepositoryComment {
    private ServiceRepoExec = new RespositoryExecuteHandler()

    public async register(data: InsertComments): Promise<Comments> {
        return this.ServiceRepoExec.repositoryDefault(
            async () => {
                const result = await db.insert(comments).values(data).returning()
                return result[0]
            }, "Erro ao criar comentario",
            "comments/repository/comments.repository.ts/register"
        )

    }

    public async getAll(poll_id: string): Promise<Comments[]> {
        return this.ServiceRepoExec.repositoryDefault(
            async () => {
                const result = await db.select().from(comments).where(eq(comments.poll_id, poll_id))
                return result
            }, "Erro ao buscar comentarios",
            "comments/repository/comments.repository.ts/getAll"
        )

    }
}