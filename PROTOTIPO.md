# Protótipo · Projeto 2

Autor: Letícia Montenegro

## O produto
Um sistema para clínicas que permite cadastrar pacientes e agendar, acompanhar e cancelar as consultas deles.

## Telas do fluxo principal
1. Pacientes: lista dos pacientes cadastrados, com o formulário de novo paciente ao lado
2. Novo paciente: formulário preenchido e o aviso de sucesso depois de salvar
3. Consultas: lista das consultas com o formulário para agendar uma consulta para um paciente

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Problema 8: a confirmação de remover mostra "#1" em vez do que vai ser apagado | 6 (reconhecer em vez de lembrar) | 3 | Resolvido: o `confirm` diz o nome e o e-mail do paciente, e o da consulta diz de quem é e quando |
| 2 | Problema 5: depois de cancelar uma edição, o foco se perde | SPA, foco depois da ação | 3 | Resolvido: Cancelar, Salvar e Editar levam o foco para o primeiro campo do formulário, e depois de remover o foco vai para o título da lista |
| 3 | Problema 1: o erro aparece no topo, longe do campo | 9 (sair do erro) | 2 | Resolvido: o erro aparece embaixo do campo com problema, com "Erro:" no texto, `aria-describedby` e o foco no campo. Vale também para o 409 de e-mail repetido que vem da API |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `Cabecalho`, `Menu`, `Aviso`, `Carregando`, `ErroLista`, `ErroCampo`, `FormPaciente`, `ListaPacientes`, `ItemPaciente`, `FormConsulta`, `ListaConsultas`, `ItemConsulta`
- Estado e onde ele mora: cada página (`PacientesPage`, `ConsultasPage`) guarda a lista, o estado da tela, o aviso e quem está sendo editado, porque é o pai comum do formulário e da lista. Cada campo tem o seu estado dentro do formulário

## Link do Figma
- Protótipo (modo apresentação): https://www.figma.com/proto/E6BiSNhh4f4JNzSbySfVis/Projeto-2---Let%C3%ADcia-Montenegro?node-id=4-2&starting-point-node-id=4%3A2
- Arquivo: https://www.figma.com/design/E6BiSNhh4f4JNzSbySfVis/Projeto-2---Let%C3%ADcia-Montenegro

Tem dois fluxos: "Cadastrar e remover paciente" (as telas 1 a 5) e "Erro e tentar de novo" (erro, carregando e volta pra lista). Os quatro estados da lista estão na segunda linha de frames

## Teste com uma pessoa
(em casa: quem testou e dois pontos em que ela travou)
