import { AppError } from "../../../errors/AppError";
import { serviceExecuteHandler } from "../../../share/middlewars/serviceHandler";
import { Comments, InsertComments } from "../dtos/commets.dto";
import { RepositoryComment } from "../repositories/comments.repository";

type commentData = Omit<Comments, "user_id">;

export class ServiceComment {
  private repo = new RepositoryComment();
  private ServiceServExec = new serviceExecuteHandler();

  public async registerComment(data: InsertComments): Promise<Comments> {
    return this.ServiceServExec.serviceDefault(
      async () => {
        const result = await this.repo.register(data);
        return result;
      },
      "Erro ao criar commentario do usuário",
      "comments/service/comments.service.ts/registerComment"
    );
  }
  public async getAllComment(poll_id: string): Promise<commentData[]> {
    return this.ServiceServExec.serviceDefault(
      async () => {
        const comments = await this.repo.getAll(poll_id);

        return comments.map(({ user_id, ...rest }) => rest);
      },
      "Erro ao buscar comentários da enquete",
      "comments/service/comments.service.ts/getAllComment"
    );
  }
}
