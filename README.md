# Digital Hub (Express + EJS + MongoDB)

## Rodar localmente
```bash
npm install
cp .env.example .env   # preencha MONGODB_URI
npm run dev            # http://localhost:3000
```

## Publicar no Render
1. Suba esta pasta para um repositório no GitHub.
2. No MongoDB Atlas → **Network Access** → libere `0.0.0.0/0` (o Render não tem IP fixo no plano gratuito).
3. No Render: **New → Web Service** → escolha o repositório.
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Em **Environment**, adicione:
   - `MONGODB_URI` → sua string do Atlas (inclua o nome do banco, ex.: `.../digital_hub?...`)
   - `ADMIN_PASSWORD` → (recomendado) senha para acessar o site
5. Deploy. Na primeira execução os 9 projetos de exemplo são criados.

> Sem `ADMIN_PASSWORD`, qualquer pessoa com o link pode editar e apagar seus projetos.
