# Medir o ganho

"A IA economizou horas da equipe" é uma frase fácil de dizer e difícil de provar. Às vezes o ganho é real; às vezes o tempo economizado na escrita volta, dobrado, na revisão e na correção de erros. Este capítulo mostra como fazer um **piloto honesto**: medir tempo, qualidade e riscos antes de adotar uma ferramenta ou um modelo de prompt para toda a equipe.

> [!DICA] **Volta 3 · Avaliar.** Ao terminar, você vai conseguir:
> - **planejar** um piloto curto com linha de base e métricas;
> - **avaliar** qualidade com uma rubrica, e não com impressões;
> - **decidir** com base em ganho, custo e risco.

> [!DICA] **De volta à espiral.** No capítulo 1, vimos que estudos mostram ganhos em algumas tarefas e perdas em outras. Agora você aprende a descobrir qual é o caso **na sua** equipe.

> [!INTUIÇÃO] **Pense antes de ler.** A equipe adorou a ferramenta e diz que está "muito mais rápida". Isso basta para decidir? Guarde para a seção 1.

## 1. Impressão não é medida

Resposta do "Pense antes de ler": **não**. A sensação de rapidez vem da escrita, que fica quase instantânea. Mas o tempo total inclui ler, conferir, corrigir e, às vezes, refazer. E a qualidade pode subir, cair ou ficar igual sem ninguém perceber. Um piloto mede as três coisas: **tempo**, **qualidade** e **risco**.

## 2. Desenho de um piloto em duas semanas

1. **Escolha 1 ou 2 tarefas** frequentes e bem definidas (responder reclamações, resumir reuniões).
2. **Meça a linha de base** antes: quanto tempo leva hoje e como é a qualidade.
3. **Defina o jeito de usar**: a ferramenta, o modelo de prompt, o que conferir.
4. **Rode com casos reais** por duas semanas, registrando tempo total (incluindo revisão) e problemas encontrados.
5. **Avalie a qualidade às cegas**: alguém que não sabe quais textos foram feitos com IA dá nota com uma rubrica.
6. **Compare e decida**: adotar, ajustar ou abandonar.

## 3. Rubrica de qualidade

Uma **rubrica** transforma "ficou bom" em critérios que pessoas diferentes aplicam do mesmo jeito:

| Critério | 1 (fraco) | 3 (adequado) | 5 (ótimo) |
|---|---|---|---|
| correção | erros de fato ou de número | sem erros relevantes | sem erros, com fontes ou trechos |
| atende ao pedido | responde a outra coisa | responde ao essencial | responde tudo, na ordem certa |
| clareza | difícil de entender | claro | claro e direto, com a ação no começo |
| tom | inadequado ao público | adequado | adequado e humano |
| segurança | promessa indevida ou dado exposto | sem problemas | sem problemas, com escalonamento correto |

> [!DEFINIÇÃO] **Avaliação às cegas**: quem avalia não sabe qual versão foi feita com IA e qual sem. Isso evita que a opinião sobre a ferramenta contamine a nota.

> [!DICA] No simulador [Modelo](#/lab/modelo), a verificação do modelo é uma mini-rubrica automática. Ela checa a forma do prompt; a rubrica do piloto checa o resultado.

## 4. O que entra na conta

| Ganho | Custo e risco |
|---|---|
| tempo de escrita economizado | tempo de revisão e correção |
| qualidade mais uniforme na equipe | licenças e treinamento |
| menos retrabalho em tarefas repetitivas | erros que passaram e chegaram ao cliente |
| atendimento mais rápido | dados expostos, promessas indevidas |

Uma regra prática: se o tempo total (escrita + revisão) não caiu, ou se apareceram erros graves que a revisão não pegou, o modelo de uso precisa mudar antes de ser adotado.

## 5. A fronteira irregular

Pesquisadores que estudaram consultores usando IA em 2023 descreveram uma "fronteira irregular": em tarefas dentro do que a IA faz bem, quem usou foi mais rápido e entregou mais qualidade; numa tarefa que parecia parecida, mas estava fora dessa fronteira, quem usou IA errou **mais** do que quem trabalhou sem ela. O limite não é óbvio de antemão, e por isso precisa ser medido, tarefa por tarefa.

> [!ATENÇÃO] Pilotos também podem errar: duas semanas com casos fáceis podem esconder problemas que aparecem nos casos difíceis. Inclua de propósito alguns casos complicados.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A equipe diz que está "muito mais rápida" com IA. Isso:
- basta para adotar
+ é uma impressão; é preciso medir tempo total, qualidade e risco
- prova que a qualidade subiu
- prova que não há riscos
> Escrever rápido não é terminar rápido.

? A linha de base de um piloto é:
+ a medida de tempo e qualidade antes de usar a IA
- a primeira linha do prompt
- o preço da licença
- o número de usuários
> Sem ela, não há comparação.

? Avaliação às cegas significa que quem avalia:
- não lê os textos
+ não sabe quais textos foram feitos com IA
- é uma IA
- avalia só o tamanho
> Evita que a opinião sobre a ferramenta contamine a nota.

? O tempo que entra na conta do ganho é:
- só o tempo de escrita
+ escrita mais revisão e correção
- só o tempo de revisão
- o tempo de carregar a página
> O tempo economizado pode voltar na revisão.

? A "fronteira irregular" indica que:
- a IA é boa em tudo
- a IA é ruim em tudo
+ o desempenho varia entre tarefas parecidas, e é preciso medir cada uma
- só tarefas técnicas se beneficiam
> O limite não é óbvio de antemão.
```

## 6. Exercícios

**1.** Escolha uma tarefa da sua equipe e escreva as três métricas que você mediria num piloto.

<details>
<summary>Ver solução</summary>

Exemplo para respostas a clientes: tempo total por resposta (incluindo revisão); nota média de qualidade numa rubrica, avaliada às cegas; número de respostas com promessa indevida ou erro de fato.

</details>

**2.** Adapte a rubrica da seção 3 para resumos de reunião (troque ou ajuste dois critérios).

<details>
<summary>Ver solução</summary>

Por exemplo: trocar "tom" por "fidelidade" (1: inventa ou distorce; 3: sem distorções relevantes; 5: cada item rastreável à fala de origem) e "segurança" por "completude das pendências" (1: faltam responsáveis ou prazos; 3: pendências principais completas; 5: tudo completo, com "não definido" onde faltou).

</details>

**3.** No piloto, o tempo de escrita caiu 60%, mas o de revisão dobrou, e o total caiu 10%. Dois erros graves chegaram a clientes. O que você recomendaria?

<details>
<summary>Ver solução</summary>

Não adotar ainda. O ganho é pequeno e há risco real. Ajustar o modelo de prompt (regras do que não prometer, exigência de trecho ou fonte), criar um checklist de revisão para os pontos que falharam e repetir o piloto, incluindo casos difíceis.

</details>
