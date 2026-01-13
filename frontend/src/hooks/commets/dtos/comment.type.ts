export type commentData = {
  poll_id: string;
  id: string;
  created_at: Date;
  parent_id: string | null;
  text: string;
  surname: string;
  likes: number | null;
};
