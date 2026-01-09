import { Resend } from "resend";
import { env } from "../../config/env";

const { resend_api_key } = env();

const resend = new Resend(resend_api_key);

export async function sendEmail({ to, subject, html}: {to:string, subject: string, html: string}) {
  try {
    const { data, error } = await resend.emails.send({
      from: "Polls Dev <teste@mundodev.shop>",
      to,
      subject,
      html
    });

    if (error) {
        console.log(error)
      return Response.json({ error }, { status: 500 });
    }
    console.log(data)
    return Response.json(data);
  } catch (error) {
     console.log(error)
    return Response.json({ error }, { status: 500 });
  }
}
