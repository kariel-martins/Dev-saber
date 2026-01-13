import { app } from "./app";
import { env } from "./config/env";
import { recalcPollVotes } from "./database/jobs/recalcPollVotes.job";
import { startEmailVerificationConsumer } from "./modules/auth/messages/consumers/auth.consumers";

const { port } = env()

async function bootstrap() {
  try {
    recalcPollVotes.start()
    
    await startEmailVerificationConsumer()
    app.listen(port, () => {
      console.log("Servindo rodando na porta: ", process.env.PORT);
    });
  } catch (err) {
    console.error("Erro ao iniciar servidor: ", err);
  }
}
bootstrap();
