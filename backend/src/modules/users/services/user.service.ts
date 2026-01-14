
import { RespositoryExecuteHandler } from "../../../core/handlers/RepositoryHandler";
import { serviceExecuteHandler } from "../../../core/handlers/serviceHandler";
import { UpdateUser, User } from "../dtos/user.dto";
import { RepositoryUser } from "../repositories/user.repository";

export class ServiceUser {
    private execService = new serviceExecuteHandler()
    private readonly repo: RepositoryUser;

     constructor() {
        const repoHandler = new RespositoryExecuteHandler();
        this.repo = new RepositoryUser(repoHandler);
    }


  public async UpdateUser(user_id: string, data: UpdateUser): Promise<User> {
    return this.execService.serviceDefault(
      async () => {
        const result = await this.repo.Update(user_id, data);

        return result;
      },
      "Error ao executar UpdateUser",
      "users/service/user.service/UpdateUser",
      true
    );
  }
}
