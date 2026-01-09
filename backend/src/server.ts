import { app } from "./app";
import { env } from "./config/env";
import { startEmailVerificationConsumer } from "./modules/auth/messages/consumers/auth.consumers";

const { port } = env()

async function bootstrap() {
  try {
    await startEmailVerificationConsumer()
    app.listen(port, () => {
      console.log("Servindo rodando na porta: ", process.env.PORT);
    });
  } catch (err) {
    console.error("Erro ao iniciar servidor: ", err);
  }
}
bootstrap();
