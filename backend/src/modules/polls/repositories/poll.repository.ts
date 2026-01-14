import { and, eq, notExists } from "drizzle-orm";
import { db } from "../../../database/client";
import { option_polls, poll_answered, polls } from "../../../database/schemas";
import {
  Option,
  InsertOption,
  InsertPoll,
  Poll,
  PollOptions,
  ResponceUserPoll,
  InsertPoll_answered,
} from "../dtos/poll.dto";
import { RespositoryExecuteHandler } from "../../../core/handlers/RepositoryHandler";

export class RepositoryPoll {
  private ServiceRepo = new RespositoryExecuteHandler();
  public create(data: InsertPoll): Promise<Poll> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db.insert(polls).values(data).returning();
        return result[0];
      },
      "Erro ao criar a enquete do usuário",
      "polls/repositories/poll.respository/create",
      true
    );
  }
  public createOptions(data: InsertOption): Promise<Option> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db.insert(option_polls).values(data).returning();
        return result[0];
      },
      "Erro ao criar a enquete do usuário",
      "polls/repositories/poll.respository/createOptions"
    );
  }
  public createResponceUser(
    data: InsertPoll_answered
  ): Promise<ResponceUserPoll[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const [answered] = await db
          .insert(poll_answered)
          .values(data)
          .returning();
        const result = await db
          .select()
          .from(poll_answered)
          .where(eq(poll_answered.id, answered.id))
          .innerJoin(polls, eq(polls.id, answered.poll_id))
          .innerJoin(option_polls, eq(option_polls.poll_id, polls.id));
        return result;
      },
      "Erro ao criar a enquete do usuário",
      "polls/repositories/poll.respository/createOptions"
    );
  }
  public findAllPolls(): Promise<PollOptions[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .select()
          .from(polls)
          .innerJoin(option_polls, eq(polls.id, option_polls.poll_id));

        return result;
      },
      "Erro ao buscar enquetes",
      "polls/repositories/auth.repository/findAllPolls"
    );
  }
  public findAllMyPolls(user_id: string): Promise<PollOptions[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .select()
          .from(polls)
          .where(eq(polls.user_id, user_id))
          .innerJoin(option_polls, eq(polls.id, option_polls.poll_id));

        return result;
      },
      "Erro ao buscar enquetes",
      "polls/repositories/auth.repository/findAllPolls"
    );
  }
  public findAllPollsNotUserPaticipated(
    user_id: string
  ): Promise<PollOptions[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .select()
          .from(polls)
          .where(
            notExists(
              db
                .select()
                .from(poll_answered)
                .where(
                  and(
                    eq(poll_answered.poll_id, polls.id),
                    eq(poll_answered.user_id, user_id)
                  )
                )
            )
          )
          .innerJoin(option_polls, eq(polls.id, option_polls.poll_id));
        return result;
      },
      "Erro ao buscar enquetes",
      "polls/repositories/auth.repository/findAllPolls"
    );
  }
  public findAllPollsUserResponsed(
    user_id: string
  ): Promise<ResponceUserPoll[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .select()
          .from(poll_answered)
          .where(eq(poll_answered.user_id, user_id))
          .innerJoin(polls, eq(polls.id, poll_answered.poll_id))
          .innerJoin(option_polls, eq(option_polls.poll_id, polls.id));
        return result;
      },
      "Erro ao buscar enquetes",
      "polls/repositories/auth.repository/findAllPolls"
    );
  }

  public findAllOptions(poll_id: string): Promise<Option[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .select()
          .from(option_polls)
          .where(eq(option_polls.poll_id, poll_id));
        return result;
      },
      "Erro ao buscar opções",
      "polls/repositories/auth.repository/findAllOptions"
    );
  }

  public findByIdPoll(poll_id: string): Promise<PollOptions[]> {
    return this.ServiceRepo.repositoryDefault(
      async () => {
        const result = await db
          .select()
          .from(polls)
          .where(eq(polls.id, poll_id))
          .innerJoin(option_polls, eq(polls.id, option_polls.poll_id));
        return result;
      },
      "Erro ao buscar opções",
      "polls/repositories/auth.repository/findAllOptions"
    );
  }
}
