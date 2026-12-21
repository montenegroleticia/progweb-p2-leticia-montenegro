# banco-react (Semana 8)

O painel de clientes da Semana 7, agora lendo e gravando na API da demo (`s3/banco-api` do Projeto 1), com rotas.

- `/` clientes: listar, cadastrar, editar e remover
- `/contas` contas: listar, abrir e remover, com o cliente escolhido num select
- qualquer outro endereço mostra a página não encontrada

```bash
npm install     # uma vez
npm run dev     # http://localhost:5173 (a API precisa estar em http://localhost:3000)
npm run lint
npm run build
```

A variável `VITE_API_URL` troca o endereço da API (ver `.env.example`).
