# Garagem & Estilo - Frontend

Interface web em React + Tailwind CSS que consome a API da Garagem & Estilo
(carros, motos, marcas de roupa e usuarios). O app cuida de login com JWT,
navegacao entre telas, rotas protegidas e o CRUD de cada recurso.

## Tecnologias

- React 18 (Vite)
- Tailwind CSS
- React Router para a navegacao
- Axios para falar com a API (com o token JWT enviado automaticamente)
- Nginx para servir o build e fazer proxy da API
- Docker e Docker Compose

## Como rodar tudo com Docker

O `docker-compose.yml` deste projeto sobe a aplicacao **completa**: frontend, API
e os dois bancos (MongoDB e PostgreSQL). Ele constroi a API a partir da pasta
`../garagem-estilo-api`, entao mantenha as duas pastas lado a lado:

```
p2/
├── garagem-estilo-api/        (backend)
└── garagem-estilo-frontend/   (este projeto)
```

Na pasta `garagem-estilo-frontend`, rode:

```bash
docker compose up --build
```

Quando subir, acesse:

- Frontend: http://localhost:8080
- API (Swagger): http://localhost:3000/docs

Para parar: `Ctrl+C` e, se quiser apagar os volumes dos bancos,
`docker compose down -v`.

## Porta e acesso a API

- O frontend e servido pelo nginx na porta **8080**.
- O navegador conversa **somente** com o frontend. Toda chamada para `/api/...`
  e repassada pelo nginx para o container da API (`api:3000`), entao nao ha
  problema de CORS e nao e preciso expor a API para o navegador.
- O caminho da API e configuravel pela variavel de ambiente `VITE_API_URL`
  (veja `.env.example`). O padrao e `/api`.

## Primeiro acesso

Nao ha usuario pre-cadastrado. Na tela de login clique em **Criar conta** para
se registrar (a conta entra automaticamente). Para ter um administrador (que
pode remover usuarios), cadastre um usuario com perfil `admin` pela tela de
usuarios depois de logado, ou ajuste o perfil pelo Swagger da API.

## Estrutura

```
src/
├── components/   componentes reutilizaveis (layout, modal, tabela de CRUD)
├── context/      estado global (autenticacao e avisos)
├── pages/        telas (login, painel, carros, motos, marcas, usuarios)
├── services/     configuracao do axios e tratamento de erros
└── App.jsx       rotas da aplicacao
```

## Desenvolvimento (opcional, sem Docker)

O fluxo de entrega e via Docker, mas para desenvolver localmente:

```bash
npm install
npm run dev
```

O Vite sobe em http://localhost:5173 e faz proxy de `/api` para
http://localhost:3000 (a API precisa estar rodando).
