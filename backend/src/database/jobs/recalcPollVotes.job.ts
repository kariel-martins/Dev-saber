import cron from "node-cron";
import { db } from "../client";
import { poll_answered, polls, option_polls } from "../schemas";
import { and, eq, sql } from "drizzle-orm";

export const recalcPollVotes = cron.schedule("*/5 * * * *", async () => {
  try {
    const votesByPoll = await db.execute(sql`
      SELECT poll_id, COUNT(*) as total
      FROM poll_answered
      GROUP BY poll_id
    `);

    for (const row of votesByPoll.rows) {
      await db
        .update(polls)
        .set({ votes: Number(row.total) })
        .where(eq(polls.id, String(row.poll_id)));
    }

    const votesByOption = await db.execute(sql`
      SELECT voted_option, poll_id, COUNT(*) as total
      FROM poll_answered
      WHERE voted_option IS NOT NULL
      GROUP BY voted_option, poll_id
    `);

    for (const row of votesByOption.rows) {
      await db
        .update(option_polls)
        .set({ voted_option: Number(row.total) })
        .where(and(eq(option_polls.text, String(row.voted_option)),eq(option_polls.poll_id, String(row.poll_id))))
    }

    console.log("✅ Votos recalculados com sucesso");
  } catch (error) {
    console.error("❌ Erro no cron de votos:", error);
  }
});

recalcPollVotes.start();
