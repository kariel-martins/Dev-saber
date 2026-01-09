import { assertQueueWithDLQ, assertTopicExchange, bindQueue } from "../../../../share/services/RabbitMQ";

const EXCHANGE = "auth.events";
const DLX = "auth.events.dlx";

const EMAIL_VERIFICATION_QUEUE = "email.verification.send";
const EMAIL_VERIFICATION_PATTERN = "auth.email.verification.requested";

export async function startEmailVerificationConsumer() {
  try {
    await assertTopicExchange(EXCHANGE);
    const ch = await assertQueueWithDLQ(EMAIL_VERIFICATION_QUEUE, DLX);
    await bindQueue(
      EMAIL_VERIFICATION_QUEUE,
      EXCHANGE,
      EMAIL_VERIFICATION_PATTERN
    );

    await ch.prefetch(10);
    console.log(
      `👂 Aguardando mensagens em: ${EMAIL_VERIFICATION_QUEUE} (pattern: ${EMAIL_VERIFICATION_PATTERN})`
    );

    ch.consume(EMAIL_VERIFICATION_QUEUE, async (msg) => {
      if (!msg) return;
      try {
        const event = JSON.parse(msg.content.toString())
        if (!event.email || !event.token || !event.userId) {
          throw new Error("Dados do evento incompletos");
        }

        // await sendEmail(
        //   event.email,
        //   "Create Account",
        //   createContaEmailTemplate("/verify-email", event.token, event.userId)
        // );
        ch.ack(msg);
        console.log("✅ E-mail de verificação enviado:", event.email);
      } catch (err) {
        console.error("❌ Falha ao processar:", err);
        ch.ack(msg, false);
      }
    });
  } catch (error) {
    console.error("❌ Falha ao iniciar consumer de EmailVerification:", error);
    throw error;
  }
}