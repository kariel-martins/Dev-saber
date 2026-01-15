
## 🚀 Dev Saber


  Dev Saber é uma plataforma de enquetes voltada para desenvolvedores e programadores, criada para facilitar a troca de conhecimento, networking e engajamento da comunidade tech.
  O sistema permite que usuários criem enquetes, participem de votações, acompanhem resultados em tempo real e interajam através de comentários.
  
  Projeto desenvolvido com foco em arquitetura escalável, boas práticas, organização modular e tecnologias modernas.
  
  ## 🔗 Demo: Em breve

## 📌 Principais Funcionalidades

  - Autenticação & Usuários
  - Cadastro e login de usuários
  - Autenticação via JWT
  - Gerenciamento de perfil

## 📊 Enquetes (Polls)

  - Criação de enquetes
  - Votação em tempo real
  - Visualização de resultados
  - Histórico de participações

## 💬 Interações

  - Comentários em enquetes
  - Engajamento entre usuários

## ⚙️ Sistema

  - Integração com fila de mensagens (RabbitMQ)
  - Envio de e-mails (Resend)
  - API REST modularizada
  - Separação clara entre camadas (Controller, Service, Repository)

## 🛠️ Tecnologias Utilizadas
  - Backend:
      Node.js
      TypeScript
      Express
      Drizzle ORM
      PostgreSQL
      Docker
      RabbitMQ
      JWT
      Zod (validação)
      Arquitetura modular por domínio
  
  - Frontend:
      React
      Vite
      TypeScript
      TailwindCSS
      React Router
      React Query
      React Hook Form
      Zod

## 📋 Pré-requisitos
  Antes de iniciar, certifique-se de ter instalado:
  - Node.js v18+
  - Docker e Docker Compose
  - PostgreSQL
  - Git

## ⚙️ Instalação e Execução
### 1️⃣ Clonar o repositório
  - Terminal:

    ```bash
      git clone https://github.com/kariel-martins/Dev-saber
      cd Dev-saber
    ```
### 2️⃣ Configurar o Backend
  - Terminal:
    ```bash
      cd backend
      npm install
    ```
    
   - Crie o arquivo .env:
        ```env
        PORT=3401
        NODE_ENV=development
        
        URL_BACKEND=http://localhost:3401
        URL_FRONTEND=http://localhost:5173
        
        # Banco de dados
        URL_DATABASE=
        
        # RabbitMQ
        URL_RABBITMQ=
        
        # Serviço de email
        RESEND_API_KEY=
        
        # JWT
        SECRET_KEY=
        ```   
 - Subir os containers:
    ```bash
    docker-compose up -d
    ```
        
 - Rodar o backend:
    ```bash
    npm run start:dev
    ```
   
### 3️⃣ Configurar o Frontend
   - Em outro terminal:
        ```bash
        cd frontend
        npm install
        ```
    
   - Crie o arquivo .env:
        ```env
        VITE_URL_BACKEND=http://localhost:3401/api
        ```
        
   - Rodar o frontend:
        ```bash
        npm run dev
        ```

## 🌐 Acesso Local
### Serviço URL
- Frontend http://localhost:5173
- Backend API	http://localhost:3401

## 🗂️ Estrutura do Projeto
### 📦 Backend
    backend/src
    ├── config
    ├── core
    │   ├── errors
    │   └── handlers
    ├── database
    ├── docs
    ├── modules
    │   ├── auth
    │   │   ├── controllers
    │   │   ├── dtos
    │   │   ├── messages
    │   │   ├── repositories
    │   │   ├── routes
    │   │   └── services
    │   ├── polls
    │   ├── users
    │   └── comments
    ├── middlewares
    ├── services
    ├── utils
    ├── types
    ├── routes.ts
    └── server.ts

### 🎨 Frontend
      frontend/src
          ├── assets
          ├── components
          │   ├── form
          │   └── ui
          ├── contexts
          ├── hooks
          ├── lib
          ├── pages
          ├── services
          ├── share
          ├── types
          ├── App.tsx
          ├── main.tsx
          └── index.css

## 🧱 Arquitetura

### O projeto segue princípios de:

  - Separação de responsabilidades
  - Arquitetura em camadas
  - Modularização por domínio
  - Baixo acoplamento
  - Alta coesão
  - Padrão Repository + Service

## 📄 Licença

Este projeto está sob a licença MIT.
Sinta-se livre para usar, modificar e contribuir.

## 👨‍💻 Autor

Desenvolvido por Kariel Emanoel Silva Martins

  - 💼 LinkedIn: https://www.linkedin.com/in/kariel-martins

  - 📧 Email: karielemanoel.17@gmail.com
