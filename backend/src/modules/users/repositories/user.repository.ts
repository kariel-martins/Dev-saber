import { eq } from "drizzle-orm";
import { db } from "../../../database/client";
import { users } from "../../../database/schemas";
import { UpdateUser, User } from "../dtos/user.dto";
import { RespositoryExecuteHandler } from "../../../core/handlers/RepositoryHandler";

export class RepositoryUser {
    constructor(
        private readonly repoService: RespositoryExecuteHandler
    ) {}
    public async Update(user_id: string, data: UpdateUser): Promise<User> {
        return this.repoService.repositoryDefault(
            async ()=> {
                const [result] = await db.update(users).set(data).where(eq(users.id, user_id)).returning()

                return result
            },
             "Erro ao executar Update",
      "users/repository/user.repository/Update",
        )

    }
}