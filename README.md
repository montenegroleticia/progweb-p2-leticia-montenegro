# Clínica · Agendamentos (Projeto 2)

SPA em React que consome a API do meu Projeto 1: cadastro de pacientes e das consultas deles.
Programação Web, UEPB, 2026.2. Autora: Letícia Montenegro.

## Links

- Aplicação publicada: https://p2-leticia-clinica.vercel.app
- API (Render): https://p1-leticia-clinica-api.onrender.com
- Repositório do Projeto 1: https://github.com/montenegroleticia/progweb-p1-leticia-montenegro
- Protótipo no Figma: https://www.figma.com/proto/E6BiSNhh4f4JNzSbySfVis/Projeto-2---Let%C3%ADcia-Montenegro?node-id=4-2&starting-point-node-id=4%3A2

> A API está no plano grátis do Render: ela dorme depois de 15 minutos sem acesso e leva cerca de um minuto para acordar. Enquanto isso a tela mostra "Carregando…" e, se demorar demais, o erro com o botão "Tentar de novo".

## Como rodar

Precisa do Node 22.12 ou superior e do backend do Projeto 1 rodando em http://localhost:3000.

```bash
cd frontend
npm install
cp .env.example .env   # opcional, o padrão já é http://localhost:3000
npm run dev            # http://localhost:5173
npm run lint
npm run build
```

O backend precisa liberar a origem `http://localhost:5173` no CORS (variável `CORS_ORIGIN` do Projeto 1).
Em produção, a Vercel recebe `VITE_API_URL` com o endereço do Render e o Render recebe o endereço da Vercel em `CORS_ORIGIN`.

## Rotas

| Rota | O que tem |
|---|---|
| `/` | redireciona para `/pacientes` |
| `/pacientes` | lista, cadastro, edição e remoção de pacientes |
| `/consultas` | lista, agendamento, edição e remoção de consultas |
| qualquer outra | página "não encontrada" |

O `vercel.json` manda toda rota para o `index.html`, então recarregar `/consultas` no ar não dá 404.

## Organização

```
frontend/src/
  pages/        PacientesPage, ConsultasPage, NaoEncontrada (estado da tela e useEffect da busca)
  components/   formulários, listas, itens, Aviso, Carregando, ErroLista, ErroCampo, Menu, Cabecalho
  services/     api.js (o único fetch), pacienteService, consultaService, regras e erros
  utils/        formatar.js
```

Cada lista tem os quatro estados: carregando, erro (com "Tentar de novo"), vazio e sucesso (a lista com o aviso da última ação).
As mensagens de regra da API (e-mail repetido, paciente com consultas, paciente que não existe) aparecem na tela.

## Os três problemas do relatório, resolvidos

| Problema do REL_HEURISTICA.md | Como resolvi |
|---|---|
| 8: a confirmação de remover mostrava "#1" | O `confirm` diz o nome e o e-mail do paciente ("Remover o paciente Ana Exemplo (ana@exemplo.com)?") e, na consulta, de quem é e quando |
| 5: o foco se perdia depois de cancelar a edição | Cancelar, salvar e editar levam o foco para o primeiro campo do formulário; depois de remover, o foco vai para o título da lista |
| 1: o erro aparecia longe do campo | O erro aparece embaixo do campo, com "Erro:" no texto, `aria-invalid`, `aria-describedby` e o foco no campo. O 409 de e-mail repetido que vem da API também cai embaixo do campo E-mail |

## Semana 7

A pasta `s7/banco-react` é a Parte A da Semana 7 (o painel de clientes em React).
