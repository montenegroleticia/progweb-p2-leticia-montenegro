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
| 1 | Problema 8: a confirmação de remover mostra "#1" em vez do que vai ser apagado | 6 (reconhecer em vez de lembrar) | 3 | Já resolvido no `frontend/`: o `confirm` diz o nome e o e-mail do paciente |
| 2 | Problema 5: depois de cancelar uma edição, o foco se perde | SPA, foco depois da ação | 3 | Quando a edição entrar, o Cancelar devolve o foco para o campo Nome |
| 3 | Problema 1: o erro aparece no topo, longe do campo | 9 (sair do erro) | 2 | Mostrar o erro embaixo do campo com problema, com "Erro:" no texto, e levar o foco até ele |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `Cabecalho`, `Aviso`, `FormPaciente`, `ListaPacientes`, `ItemPaciente`
- Estado e onde ele mora: a lista de pacientes e o aviso ficam no `App`, que é o pai comum do formulário e da lista. Cada campo do formulário tem o seu estado dentro do `FormPaciente`

## Link do Figma
- Protótipo (modo apresentação): https://www.figma.com/proto/E6BiSNhh4f4JNzSbySfVis/Projeto-2---Let%C3%ADcia-Montenegro?node-id=4-2&starting-point-node-id=4%3A2
- Arquivo: https://www.figma.com/design/E6BiSNhh4f4JNzSbySfVis/Projeto-2---Let%C3%ADcia-Montenegro

Tem dois fluxos: "Cadastrar e remover paciente" (as telas 1 a 5) e "Erro e tentar de novo" (erro, carregando e volta pra lista). Os quatro estados da lista estão na segunda linha de frames

## Teste com uma pessoa
(em casa: quem testou e dois pontos em que ela travou)
