import { ApiResponse } from "@/types/api-response"
import { Resend } from 'resend';

export default defineEventHandler(async (event) => {

  const config = useRuntimeConfig(event)
  const body = await readBody(event);

  const { username, email, password, token } = body;
  const verifySecurityToken = await verifyTurnstileToken(token)

  const resend = new Resend(config.RESEND_API_KEY);

  if(!token || !verifySecurityToken.success) {
    return sendError(event, createError({ statusCode: 400, statusMessage: 'You failed the verification challenge' }));
  }

  if (!username || !email || !password) {
    return sendError(event, createError({ statusCode: 400, statusMessage: 'Missing required fields' }));
  }

  try {
    const response = await $fetch<ApiResponse>(`${config.public.API_CLASSIC_URL}/auth/create-account`, {
      method: 'POST',
      body: {
        username,
        email,
        password,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.success) {
      return sendError(event, createError({ statusCode: 400, statusMessage: response.message || 'Registration failed' }));
    }

    // Extrair os últimos 3 caracteres da senha
    const maskedPassword = password.slice(-3);

    // Criar o HTML do e-mail
    const emailTemplate = `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h2>Bem-vindo ao L2 Arena!</h2>
        <p>Olá ${username},</p>
        <p>Agradecemos por se cadastrar no nosso servidor. Estamos muito felizes em tê-lo como parte da nossa comunidade!</p>
        <p><strong>Suas informações de cadastro são:</strong></p>
        <ul>
          <li><strong>Login:</strong> ${username}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Senha:</strong> ***${maskedPassword}</li>
        </ul>
        <p>Se você tiver qualquer dúvida ou precisar de ajuda, não hesite em nos contatar.</p>
        <p>Atenciosamente, <br>l2arena.online</p>
        <p>Participe da nossa comunidade no <a href="https://discord.gg/h2eDuaQN4J" target="_blank">discord</a></p>
      </div>
    `;

    // Enviar o e-mail usando o Resend
    const delivery = await resend.emails.send({
      from: 'l2arena.online <no-reply@l2arena.online>',
      to: email,
      subject: 'Bem-vindo ao L2 Arena',
      html: emailTemplate,
    });

    const delivered = !delivery.error?.name;

    return { success: true, account: response.account, delivered: delivered };
  } catch (error: unknown) {
    console.error('Error during account creation:', error);

    if (error instanceof Error) {
      return sendError(event, createError({ statusCode: 500, statusMessage: error.message }));
    } else {
      return sendError(event, createError({ statusCode: 500, statusMessage: 'An unknown error occurred. Please try again later.' }));
    }
  }
});
