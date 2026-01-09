
type createAccountType = {
    nameUser: string;
    url_frontend: string;
    token: string;
}

export function createAccount(data: createAccountType) {    
    return(
        `<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bem-vindo à nossa plataforma</title>
    <style>
        /* Estilos básicos para garantir responsividade */
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f4f7;
            color: #51545e;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
        }
        .header {
            padding: 25px;
            text-align: center;
            background-color: #4A90E2;
            color: white;
        }
        .content {
            padding: 30px;
            line-height: 1.6;
        }
        .button-container {
            text-align: center;
            padding: 20px;
        }
        .button {
            background-color: #4A90E2;
            color: white;
            padding: 15px 25px;
            text-decoration: none;
            border-radius: 5px;
            font-weight: bold;
            display: inline-block;
        }
        .footer {
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #9ea0a5;
        }
    </style>
</head>
<body>

    <div class="container">
        <div class="header">
            <h1>Bem-vindo(a)!</h1>
        </div>

        <div class="content">
            <h2>Olá, ${data.nameUser}!</h2>
            <p>Ficamos muito felizes em ter você conosco. Sua conta foi criada com sucesso e agora você tem acesso a todos os nossos recursos exclusivos.</p>
            <p>Para começar a explorar sua nova conta, clique no botão abaixo para confirmar seu e-mail e fazer login:</p>
            
            <div class="button-container">
                <a href="${data.url_frontend}/success-page?token=${data.token}" class="button">Confirmar Minha Conta</a>
            </div>

            <p>Se você não criou esta conta, por favor ignore este e-mail ou entre em contato com nosso suporte.</p>
            <p>Atenciosamente,<br>Equipe MundoDev</p>
        </div>

        <div class="footer">
            <p>&copy; 2025 MundoDev. Todos os direitos reservados.</p>
            <p>Rua Exemplo, 123 - Porto Franco, Ma</p>
            <p><a href="#" style="color: #9ea0a5;">Descadastrar-se</a></p>
        </div>
    </div>

</body>
</html>`
    )
}

type resetPassword = {
     nameUser: string;
    url_frontend: string;
    token: string;
}

export function resetPassword(data: resetPassword) {
    return `<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Recuperação de Senha</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            background-color: #f4f4f7;
            color: #51545e;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            margin-top: 20px;
        }
        .header {
            padding: 25px;
            text-align: center;
            background-color: #4A90E2;
            color: white;
        }
        .content {
            padding: 40px;
            line-height: 1.6;
        }
        .button-container {
            text-align: center;
            padding: 30px 0;
        }
        .button {
            background-color: #4A90E2;
            color: #ffffff !important;
            padding: 15px 30px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
            display: inline-block;
            font-size: 16px;
        }
        .warning-box {
            background-color: #fff9eb;
            border-left: 4px solid #f39c12;
            padding: 15px;
            margin-top: 25px;
            font-size: 14px;
            color: #856404;
        }
        .footer {
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #9ea0a5;
        }
        .link-text {
            word-break: break-all;
            color: #4A90E2;
            font-size: 12px;
        }
    </style>
</head>
<body>

    <div class="container">
        <div class="header">
            <h1 style="margin:0; font-size: 24px;">Recuperação de Senha</h1>
        </div>

        <div class="content">
            <p>Olá, <strong>${data.nameUser}</strong>,</p>
            <p>Recebemos uma solicitação para redefinir a senha da sua conta no <strong>Dev saber</strong>. Se foi você quem solicitou, clique no botão abaixo para escolher uma nova senha:</p>
            
            <div class="button-container">
                <a href="${data.url_frontend}/reset-password?token=${data.token}" class="button">Redefinir Minha Senha</a>
            </div>

            <p><strong>Este link expirará em 2 horas por motivos de segurança.</strong></p>

            <div class="warning-box">
                Se você não solicitou a alteração da sua senha, pode ignorar este e-mail com segurança. Sua senha atual permanecerá a mesma.
            </div>

            <hr style="border: 0; border-top: 1px solid #eaeaec; margin: 30px 0;">
            
            <p style="font-size: 12px;">Se estiver tendo problemas com o botão acima, copie e cole a URL abaixo no seu navegador:</p>
            <p class="link-text">${data.url_frontend}/reset-password?token=${data.token}</p>
        </div>

        <div class="footer">
            <p>&copy; 2025 Mundo dev. Todos os direitos reservados.</p>
            <p>Você recebeu este e-mail porque uma solicitação de senha foi feita para sua conta.</p>
        </div>
    </div>

</body>
</html>`
}