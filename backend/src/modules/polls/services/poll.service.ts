import { AppError } from "../../../core/errors/AppError";
import { serviceExecuteHandler } from "../../../core/handlers/serviceHandler";

import {
  createPoll,
  InsertOption,
  InsertPoll_answered,
  Poll,
  PollOptions,
  RequestUserPoll,
} from "../dtos/poll.dto";
import { RepositoryPoll } from "../repositories/poll.repository";

type typeAnswered = Omit<RequestUserPoll, "user_id">;

export class ServicePoll {
  private repo = new RepositoryPoll();
  private service = new serviceExecuteHandler();

  public async registerPoll(data: createPoll): Promise<{ message: string }> {
    return this.service.serviceDefault(
      async () => {
        const { expires_at, ...rest } = data;

        const poll = await this.repo.create({
          ...rest,
          expires_at: new Date(expires_at),
          status: "active",
        });
        await Promise.all(
          data.options.map((option) => {
            this.repo.createOptions({
              poll_id: poll.id,
              text: option.text,
              voted_option: null,
            });
          })
        );

        return { message: "Enquete criada com sucesso" };
      },
      "Erro ao criar a enquete do usuário",
      "polls/service/poll.service/registerPoll"
    );
  }
  public async registerResponceUserPoll(
    data: InsertPoll_answered
  ): Promise<RequestUserPoll> {
    return this.service.serviceDefault(
      async () => {
        const poll = await this.repo.createResponceUser(data);
        const map = new Map<string, any>();

        poll.forEach((row) => {
          const { user_id, ...pollWithoutUser } = row.polls;
          const { user_id: userId, ...Answerd } = row.poll_answered;
          const option = row.option_polls;

          if (!map.has(pollWithoutUser.id)) {
            map.set(pollWithoutUser.id, {
              ...pollWithoutUser,
              option_polls: [],
              poll_answered: [],
            });
          }
          const result = map.get(pollWithoutUser.id);
          if (!result)
            throw new AppError(
              "Error ao agrupar dados do registerResponceUserPoll",
              500
            );
          if (!result.option_polls.some((opt: any) => opt.id === option.id)) {
            result.option_polls.push(option);
          }
          if (!result.poll_answered.some((opt: any) => opt.id === Answerd.id)) {
            result.poll_answered.push(Answerd);
          }
        });
        return Array.from(map.values())[0];
      },
      "Erro ao criar a enquete do usuário",
      "polls/service/poll.service/registerPoll"
    );
  }

  public async getAllPolls(user_id?: string): Promise<PollOptions[]> {
    return this.service.serviceDefault(
      async () => {
        const rows = !user_id || user_id == "undefined" 
          ? await this.repo.findAllPolls()
          : await this.repo.findAllPollsNotUserPaticipated(user_id)
        const map = new Map<string, any>();

        rows.forEach((row) => {
          const { user_id, ...pollWithoutUser } = row.polls;
          const option = row.option_polls;

          if (!map.has(pollWithoutUser.id)) {
            map.set(pollWithoutUser.id, { ...pollWithoutUser, options: [] });
          }
          map.get(pollWithoutUser.id).options.push(option);
        });
        return Array.from(map.values());
      },
      "Erro ao criar a enquete do usuário",
      "polls/service/poll.service/registerPoll"
    );
  }

  public async getAllPollsParticipated(user_id: string): Promise<RequestUserPoll[]> {
    return this.service.serviceDefault(
      async () => {
        const rows = await this.repo.findAllPollsUserResponsed(user_id)
        const map = new Map<string, any>();

         rows.forEach((row) => {
          const { user_id, ...pollWithoutUser } = row.polls;
          const { user_id: userId, ...Answerd } = row.poll_answered;
          const option = row.option_polls;

          if (!map.has(pollWithoutUser.id)) {
            map.set(pollWithoutUser.id, {
              ...pollWithoutUser,
              option_polls: [],
              poll_answered: {},
            });
          }
          const result = map.get(pollWithoutUser.id);
          if (!result)
            throw new AppError(
              "Error ao agrupar dados do registerResponceUserPoll",
              500
            );
          if (!result.option_polls.some((opt: any) => opt.id === option.id)) {
            result.option_polls.push(option);
          }
          if (result.poll_answered.id !== Answerd.id) {
            result.poll_answered = Answerd;
          }
        });
        return Array.from(map.values());
      },
      "Erro ao criar a enquete do usuário",
      "polls/service/poll.service/registerPoll"
    );
  }

  public async getPoll(poll_id: string): Promise<PollOptions> {
    return this.service.serviceDefault(
      async () => {
        const rows = await this.repo.findByIdPoll(poll_id);
        const map = new Map<string, any>();

        rows.forEach((row) => {
          const { user_id, ...pollWithoutUser } = row.polls;
          const option = row.option_polls;

          if (!map.has(pollWithoutUser.id)) {
            map.set(pollWithoutUser.id, { ...pollWithoutUser, options: [] });
          }
          map.get(pollWithoutUser.id).options.push(option);
        });
        return Array.from(map.values())[0];
      },
      "Erro ao criar a enquete do usuário",
      "polls/service/poll.service/registerPoll"
    );
  }
  public async getAllMyPolls(user_id: string): Promise<PollOptions[]> {
    return this.service.serviceDefault(
      async () => {
      const rows = await this.repo.findAllMyPolls(user_id);
        const map = new Map<string, any>();

        rows.forEach((row) => {
          const { user_id, ...pollWithoutUser } = row.polls;
          const option = row.option_polls;

          if (!map.has(pollWithoutUser.id)) {
            map.set(pollWithoutUser.id, { ...pollWithoutUser, options: [] });
          }
          map.get(pollWithoutUser.id).options.push(option);
        });
        return Array.from(map.values());
      },
      "Erro ao criar a enquete do usuário",
      "polls/service/poll.service/registerPoll"
    );
  }
}
