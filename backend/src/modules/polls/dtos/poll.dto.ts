import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { option_polls, poll_answered, polls } from "../../../database/schemas";

export type Poll = InferSelectModel<typeof polls>;
export type InsertPoll = InferInsertModel<typeof polls>;
export type UpdatePoll = Partial<InferInsertModel<typeof polls>>;

export type Option = InferSelectModel<typeof option_polls>;
export type InsertOption = InferInsertModel<typeof option_polls>;

export type Poll_answered = InferSelectModel<typeof poll_answered>;
export type InsertPoll_answered = InferInsertModel<typeof poll_answered>;

export type createPoll = {
  user_id: string;
  name_author: string;
  category: string;
  title: string;
  description?: string;
  expires_at: Date;
  image?: string | null | undefined;
  options: [InsertOption];
};

export type PollOptions = {
  polls: Poll;
  option_polls: Option;
};

export type ResponceUserPoll = {
  polls: Poll;
  option_polls: Option;
  poll_answered: Poll_answered;
};

export type RequestUserPoll = {
        expires_at: Date;
        name_author: string;
        category: string;
        title: string;
        description: string | null;
        image: string | null;
        id: string;
        status: string;
        created_at: Date;
        winner: string | null;
        votes: number;
        response: string | null;
    option_polls: [{
        id: number;
        poll_id: string;
        text: string;
        voted_option: number | null;
     }];
    poll_answered: {
        id: string;
        created_at: Date;
        poll_id: string;
        voted_option: string | null;
    };
}