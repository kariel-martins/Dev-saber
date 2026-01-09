import cron from "node-cron";
import { db } from "../client";
import { option_polls, poll_answered } from "../schemas";
import { eq } from "drizzle-orm";

export const recalcPollVotes = cron.schedule("*/1 * * * *", async () => {
  try {
    const answered = await db.select().from(poll_answered);
    if (answered.length === 0) return console.error("Não há votos ainda");
    const quantAnswer: number = answered.length;
    let quantVotedOption: number = 0;
    console.log(quantAnswer);

    answered.forEach(async (answer) => {
      if (!answer.voted_option) return console.error("Não há votos ainda");
      const result = await db
        .select()
        .from(option_polls)
        .where(eq(option_polls.text, answer.voted_option));
      quantVotedOption = result.length;
    });
  } catch (error) {}
});
