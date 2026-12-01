# Decompor tarefas e encadear prompts

"Leia estas 200 avaliações, encontre os problemas, conte, conclua e escreva um relatório com recomendações." Num prompt só, a IA faz tudo de uma vez, e é aí que aparecem problemas esquecidos e porcentagens inventadas. Dividir a tarefa em etapas, cada uma com seu prompt, é a técnica que mais aumenta a confiabilidade de tarefas grandes. Este capítulo abre a segunda volta.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **decompor** uma tarefa grande em etapas com entrada e saída claras;
> - **encadear** prompts, usando a saída de um como entrada do próximo;
> - **posicionar** pontos de conferência onde os erros custam mais.

> [!DICA] **De volta à espiral.** No capítulo 3, o passo a passo acontecia dentro de uma resposta. Numa cadeia, cada passo é uma conversa (ou mensagem) separada, com um contexto menor e focado, e você pode olhar o resultado antes de seguir.

> [!INTUIÇÃO] **Pense antes de ler.** Se a última etapa da cadeia revisa o relatório e diz "tudo confere", o relatório está certo? Guarde para a seção 3.

## 1. Uma etapa, uma tarefa

Uma boa cadeia segue o fluxo **extrair → organizar → analisar → escrever → revisar**:

| Etapa | Pedido | Saída |
|---|---|---|
| 1. Extrair | para cada avaliação, liste problemas e elogios | tabela |
| 2. Agrupar e contar | com a tabela, conte por problema, citando as avaliações | contagem |
| 3. Concluir e escrever | com a contagem, escreva 3 linhas para a gerência | relatório |
| 4. Revisar | confira se cada frase tem origem na contagem | relatório conferido |

Vantagens:

- cada prompt é **simples**, com menos chance de erro;
- as saídas intermediárias são **conferíveis**;
- dá para **trocar** uma etapa sem refazer tudo (outro formato de relatório, por exemplo);
- etapas mecânicas (contar, somar) podem sair da IA e ir para uma **planilha**.

> [!DICA] No simulador [Cadeia](#/lab/cadeia), compare o prompt único com a cadeia de 4 etapas nas mesmas seis avaliações.

## 2. Saídas que viram entradas

O segredo de uma cadeia é que a saída de uma etapa tenha um **formato previsível** para a próxima. Peça tabelas, listas numeradas ou campos fixos (capítulo 7), e cole a saída da etapa anterior entre marcações:

```prompt
Abaixo está a tabela de problemas extraídos das avaliações. Conte quantas avaliações citam cada problema e liste os números das avaliações. Não use nenhuma informação fora da tabela.

<tabela>
[saída da etapa 1]
</tabela>
```

## 3. Onde conferir

Resposta do "Pense antes de ler": **não necessariamente**. A revisão final só confere o relatório contra a contagem; se a contagem já veio errada da etapa 1, tudo "confere" e a conclusão continua errada. Erros nas etapas iniciais **se propagam** e ficam invisíveis para as etapas seguintes.

Por isso, confira com mais cuidado as etapas que **viram base para as outras**, geralmente a extração. Uma amostra de 5 a 10 linhas costuma bastar para pegar erros sistemáticos.

> [!DICA] No simulador, ligue "erro na etapa 1" e veja a conclusão mudar. Depois ligue "conferir entre etapas".

## 4. Cadeias no dia a dia, sem programar

Você não precisa de programação para usar cadeias:

- faça cada etapa numa **mensagem separada** da mesma conversa, colando a saída quando necessário; ou
- use **conversas separadas** para etapas que precisam de contexto limpo (por exemplo, a revisão, para não ser influenciada pelo que veio antes);
- guarde os prompts de cada etapa como um **modelo** da equipe (veja [modelos de prompt](../trabalho/#/teoria/modelos-equipe)).

Com programação, as cadeias viram fluxos automáticos, assunto do livro para programadores.

## 5. Quando não dividir

Dividir tem custo: mais tempo, mais passos manuais, mais lugares para colar errado. Para tarefas curtas e de baixo risco, um bom prompt único basta. Divida quando a tarefa tem **várias operações diferentes**, quando o material é **grande** ou quando o resultado vai embasar uma **decisão**.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Numa cadeia de prompts:
- tudo é feito num único pedido
+ a saída de uma etapa vira a entrada da próxima
- cada etapa usa um modelo diferente, obrigatoriamente
- não há como conferir resultados intermediários
> Cada etapa é pequena e conferível.

? A ordem típica de uma cadeia de análise é:
+ extrair, organizar, analisar, escrever, revisar
- escrever, revisar, extrair
- revisar, escrever, contar
- analisar, extrair, escrever
> Do material bruto ao texto final.

? A revisão final diz "tudo confere", mas a extração errou. O relatório:
- está certo
+ pode estar errado: a revisão só confere contra a etapa anterior
- é refeito automaticamente
- é descartado
> Erros iniciais se propagam.

? A etapa que mais merece conferência é:
- a última, sempre
+ a que vira base para as outras, geralmente a extração
- nenhuma
- a mais curta
> Erros na base contaminam tudo.

? Para a próxima etapa usar bem a saída da anterior, peça:
- texto livre
+ um formato previsível, como tabela ou lista numerada
- uma resposta em outro idioma
- só um resumo
> Formato fixo vira boa entrada.
```

## 6. Exercícios

**1.** Divida em etapas: "Leia as atas das últimas 10 reuniões e me diga quais decisões nunca foram executadas."

<details>
<summary>Ver solução</summary>

1) Para cada ata, extrair as decisões numa tabela (decisão, data, responsável). 2) Para cada decisão, procurar nas atas seguintes menções de execução ou conclusão. 3) Listar as decisões sem nenhuma menção posterior, com a ata de origem. 4) Conferir uma amostra no texto original.

</details>

**2.** Em qual etapa do exercício anterior você faria a conferência mais cuidadosa? Por quê?

<details>
<summary>Ver solução</summary>

Na etapa 1 (extração de decisões): se uma decisão não for extraída, ela nunca aparece como "não executada", e o erro fica invisível nas etapas seguintes.

</details>

**3.** Por que a etapa de revisão às vezes deve ser feita numa conversa nova?

<details>
<summary>Ver solução</summary>

Para que a revisão não seja influenciada pelo raciocínio e pelas escolhas das etapas anteriores, que estariam no contexto. Uma conversa limpa olha o texto com "olhos novos".

</details>
