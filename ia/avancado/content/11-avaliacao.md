# Testar prompts como um profissional

"Funcionou quando eu testei" é a frase que antecede muita decepção. Um prompt que acerta três vezes seguidas pode errar na quarta, com outro texto de entrada, outro dia ou outro modelo. Quem usa IA com seriedade **testa o prompt contra um conjunto fixo de casos**, mede o resultado e só então decide se a mudança melhorou ou piorou. É o que se chama de avaliação (em inglês, *eval*).

> [!DICA] **Volta 3 · Avaliar.** Ao terminar, você vai conseguir:
> - **montar** um conjunto de casos de teste com respostas esperadas;
> - **comparar** versões de um prompt com números, não com impressão;
> - **usar** (com cuidado) uma IA para avaliar respostas de outra.

> [!DICA] **De volta à espiral.** No livro de trabalho, o [modelo de prompt da equipe](../trabalho/#/teoria/modelos-equipe) tinha uma etapa de "testar com casos reais". Aqui essa etapa vira método.

> [!INTUIÇÃO] **Pense antes de ler.** Você trocou uma frase do prompt e a resposta do caso que você estava olhando melhorou. O prompt ficou melhor? Guarde para a seção 1.

## 1. Por que testar com vários casos

Resposta do "Pense antes de ler": **não dá para saber**. A mudança pode ter melhorado aquele caso e piorado outros. E, como a resposta varia de uma execução para outra, até o mesmo caso pode ter melhorado por sorte.

No simulador [Few-shot](#/lab/fewshot), trocar um exemplo mudava o resultado de vários casos de teste ao mesmo tempo, alguns para melhor e outros para pior. Só a contagem total dizia se a troca valeu.

## 2. Montar o conjunto de casos

| Tipo de caso | Para quê | Exemplo (classificar e-mails) |
|---|---|---|
| típico | garantir o básico | pedido de segunda via de boleto |
| difícil | onde a dúvida é real | reclamação que também pede orçamento |
| extremo | entradas estranhas | e-mail vazio, em inglês, só com anexo |
| armadilha | erros conhecidos | e-mail com "urgente" que não é urgente |

Para cada caso, escreva **antes** a resposta esperada (ou os critérios de uma boa resposta). Comece com 10 a 20 casos; casos reais (sem dados pessoais) valem mais do que inventados.

> [!DEFINIÇÃO] **Conjunto de avaliação**: lista fixa de entradas com resposta esperada, usada para medir e comparar versões de um prompt.

## 3. Medir

- **Respostas com gabarito** (categoria, sim/não, número): conte acertos. É o caso mais simples e confiável.
- **Respostas abertas** (resumos, e-mails): use uma **rubrica**, isto é, critérios verificáveis com nota, por exemplo: "cita o prazo (0/1)", "tem até 120 palavras (0/1)", "não inventa dado que não está no texto (0/1)".
- **Repita**: rode cada caso mais de uma vez quando possível. Um prompt que acerta 9 de 10 em todas as rodadas é mais confiável do que um que alterna entre 10 e 6.

> [!EXEMPLO] Versão A do prompt: 14 de 20 casos certos. Versão B: 17 de 20, mas errou dois casos que A acertava. Antes de adotar B, olhe esses dois: se forem casos críticos (por exemplo, reclamações graves classificadas como "dúvida"), talvez B precise de ajuste.

## 4. IA como juíza

Para respostas abertas em grande quantidade, é comum pedir que um modelo avalie as respostas de outro (ou do mesmo). Funciona razoavelmente, desde que:

1. A rubrica seja **explícita** e com critérios verificáveis.
2. A juíza veja o **texto de origem** para checar fatos.
3. Você **confira uma amostra** à mão e compare com as notas da juíza.

> [!ATENÇÃO] Pesquisas com modelos juízes encontraram vieses consistentes: preferência pela resposta que aparece **primeiro** (ou segunda, dependendo do modelo), pela resposta **mais longa** e pelas respostas **do próprio modelo**. Mitigações: trocar a ordem e avaliar duas vezes, pedir nota por critério em vez de "qual é melhor", e não deixar o modelo avaliar a si mesmo sem conferência humana. O capítulo 12 aprofunda.

```prompt
Você vai avaliar um resumo. Abaixo estão o TEXTO ORIGINAL e o RESUMO. Para cada critério, responda 0 ou 1 e cite o trecho que justifica: (1) menciona todos os prazos do original; (2) não contém nenhuma informação ausente do original; (3) tem até 120 palavras; (4) diz quem precisa agir. Não dê nota geral. Não avalie estilo.
```

## 5. Quando refazer os testes

Rode o conjunto de novo sempre que: mudar o prompt, mudar o modelo ou a versão do aplicativo, mudar o tipo de entrada (novos clientes, novo formato de documento). Guarde os resultados de cada versão: sem histórico, não há como saber se você melhorou.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma mudança no prompt melhorou o caso que você estava olhando. Isso prova que o prompt melhorou?
- sim
+ não; é preciso medir em vários casos e, se possível, repetir
- sim, se a resposta ficou mais longa
- só se o modelo disser que melhorou
> Pode ter piorado outros casos ou melhorado por sorte.

? A resposta esperada de cada caso de teste deve ser escrita:
+ antes de rodar o prompt
- depois de ver a resposta da IA
- pela própria IA
- só para os casos difíceis
> Senão você ajusta o gabarito à resposta.

? Uma rubrica é:
- uma assinatura
+ uma lista de critérios verificáveis com nota
- um tipo de modelo
- um resumo do prompt
> Ela transforma "achei bom" em algo medível.

? Qual NÃO é um viés conhecido de modelos juízes?
- preferir a resposta mais longa
- preferir a resposta de certa posição
- preferir as próprias respostas
+ preferir sempre a resposta mais curta
> Os vieses documentados vão no sentido da verbosidade, da posição e da autopreferência.

? Quando refazer o conjunto de testes?
- só uma vez por ano
+ ao mudar prompt, modelo ou tipo de entrada
- nunca, se passou da primeira vez
- só quando um cliente reclamar
> Qualquer dessas mudanças pode alterar o desempenho.
```

## 6. Exercícios

**1.** Escreva 4 casos de teste (um de cada tipo da seção 2) para um prompt que extrai a data de vencimento de boletos.

<details>
<summary>Ver solução</summary>

Típico: boleto com "Vencimento: 10/03/2027" → 10/03/2027. Difícil: boleto com data de emissão e de vencimento próximas → só a de vencimento. Extremo: imagem ilegível ou texto sem data → "não encontrada". Armadilha: boleto com "pagável até 15/03 com multa" além do vencimento 10/03 → 10/03.

</details>

**2.** Prompt A acertou 16/20; prompt B, 16/20. Como decidir?

<details>
<summary>Ver solução</summary>

Compare **quais** casos cada um errou (os erros de um podem ser mais graves), rode de novo para ver a estabilidade, e considere custo e simplicidade: com desempenho igual, o prompt mais curto e fácil de manter costuma ser a melhor escolha. Se possível, aumente o conjunto de casos.

</details>

**3.** Escreva uma rubrica de 4 critérios para avaliar respostas de atendimento ao cliente.

<details>
<summary>Ver solução</summary>

(1) Responde à pergunta feita (0/1); (2) não promete nada fora da política anexada (0/1); (3) informa o próximo passo e o prazo (0/1); (4) até 100 palavras e sem jargão interno (0/1).

</details>
