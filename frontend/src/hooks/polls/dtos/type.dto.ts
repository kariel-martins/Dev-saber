export type Polls = {
  id: string;
  status: string;
  name_author: string;
  created_at: Date;
  title: string;
  response: string;
  description: string | null;
  category: string;
  winner: string | null;
  image: string | null;
  votes: number;
  positive_votes: number | null;
  negative_positive: number | null;
  expires_at: Date;
  options: [
    {
      id: number;
      poll_id: string;
      text: string;
      voted_option: number;
    }
  ];
};
export type AnswerUserPoll = {
  id: string;
  status: string;
  created_at: Date;
  name_author: string;
  title: string;
  description: string | null;
  category: string;
  winner: string | null;
  image: string | null;
  votes: number;
  response: string | null;
  expires_at: Date;
  option_polls: [
    {
      id: number;
      poll_id: string;
      text: string;
      voted_option: number;
    }
  ];
  poll_answered: {
    poll_id: string;
    voted_option: string | null;
    id: string;
    created_at: Date;
  };
};