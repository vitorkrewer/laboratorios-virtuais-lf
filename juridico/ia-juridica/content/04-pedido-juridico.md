# O pedido jurídico: as partes que a IA não adivinha

"Faça uma contestação" é o pior pedido possível. A IA não sabe o rito, o juízo, os fatos, os documentos, a tese, o que o cliente quer nem o estilo do escritório. Ela vai preencher tudo isso com o caso médio, e o caso médio não é o seu. Este capítulo monta o pedido jurídico parte por parte.

> [!DICA] **Parte 1 · Fundamentos.** Ao terminar, você vai conseguir:
> - **montar** um pedido com papel, contexto processual, fatos, tarefa, fontes, formato e restrições;
> - **delimitar** o material que a IA pode usar;
> - **pedir** o que falta, em vez de deixar a IA supor.

> [!INTUIÇÃO] **Pense antes de ler.** O que é mais perigoso num pedido jurídico: faltar o tom ou faltar o rito? Guarde para a seção 2.

## 1. As sete partes

| Parte | O que dizer | Exemplo |
|---|---|---|
| **papel** | quem a IA deve ser | "advogado trabalhista que atua para empregadores" |
| **contexto processual** | justiça, rito, fase, juízo, prazo | "reclamação trabalhista, rito ordinário, contestação para a audiência" |
| **fatos** | só os comprovados, anonimizados | "[RECLAMANTE], vendedor externo de 2022 a 2026..." |
| **tarefa** | a peça ou a parte da peça | "rascunho da contestação, só mérito" |
| **fontes** | o que pode e o que não pode ser citado | "use só os artigos abaixo; não cite julgados" |
| **formato** | estrutura, tamanho, estilo | "tópicos com títulos, parágrafos curtos, sem latim" |
| **restrições e verificação** | o que não fazer e o que entregar no fim | "não acrescente fatos; liste o que falta provar" |

## 2. Rito primeiro

Resposta do "Pense antes de ler": **faltar o rito**. Um tom inadequado se corrige em minutos; uma peça montada com os requisitos e prazos do rito errado pode estar inteira errada. Diga sempre:

- a **justiça** (estadual, federal, do trabalho) e o **procedimento** (comum, Juizado Especial, sumaríssimo);
- a **fase** e o ato a que você responde (citação, sentença, decisão interlocutória);
- o **prazo** que você já contou (não peça à IA para contar).

## 3. Fatos: os seus, e só os seus

A IA tende a completar lacunas com o que é comum. Para evitar:

- separe **fatos comprovados** (com o documento que prova) de **alegações** do cliente;
- peça que a IA **não acrescente** fatos e marque [CONFIRMAR] o que depender de prova;
- peça, no fim, a lista do que está **faltando** para sustentar cada pedido.

## 4. Um pedido completo

```prompt
Você é advogado(a) trabalhista com experiência na defesa de empresas, e escreve de forma objetiva.

Contexto processual: reclamação trabalhista, rito ordinário, vara do trabalho; vamos apresentar contestação escrita antes da audiência.

Fatos comprovados (anonimizados):
"""
[RECLAMANTE] trabalhou como vendedor externo de março de 2022 a agosto de 2026. Visitava clientes com roteiro livre, sem registro de ponto e sem controle por aplicativo (declaração do gerente e política de vendas, docs. 3 e 4). Pede horas extras de 2 horas por dia.
"""

Tarefa: rascunho do tópico de mérito sobre horas extras.

Fontes: use só a CLT, indicando os artigos; marque [VERIFICAR] os que precisar conferir. Não cite julgados, súmulas nem doutrina; onde um precedente ajudaria, escreva [PESQUISAR PRECEDENTE: tema].

Formato: títulos curtos, parágrafos de até 5 linhas, sem latim, até 2 páginas.

Restrições: não acrescente fatos. O que depender de prova, marque [CONFIRMAR].

No fim, liste: (1) provas que precisamos juntar; (2) argumentos que o reclamante deve usar contra esta tese; (3) informações que faltaram.
```

## 5. Faça a IA perguntar

Antes de redigir, um pedido curto economiza retrabalho: "Antes de começar, me faça até 5 perguntas sobre o que falta para fazer esta peça bem". As perguntas da IA costumam revelar lacunas do próprio caso.

> [!DICA] No simulador [Monte o pedido jurídico](#/lab/pedido), ligue e desligue cada parte e veja o rascunho mudar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual informação, se faltar, mais compromete o rascunho de uma peça?
- o tom
+ o rito e a fase processual
- o tamanho da fonte
- o nome do escritório
> Requisitos e prazos mudam com o rito.

? Para evitar que a IA acrescente fatos, o pedido deve:
- pedir uma peça bem completa
+ separar fatos comprovados de alegações e proibir acréscimos, marcando [CONFIRMAR]
- colar o processo inteiro
- pedir um texto mais longo
> Só os seus fatos.

? Sobre prazos, o recomendado é:
- pedir à IA o prazo final
+ contar você mesmo e informar o prazo no pedido
- não mencionar o prazo
- pedir à IA para incluir feriados locais
> Prazo é responsabilidade sua.

? A parte "fontes" do pedido serve para:
- pedir mais julgados
+ dizer o que pode e o que não pode ser citado
- informar o nome dos autores
- escolher a fonte tipográfica
> Delimita o material.

? Pedir que a IA faça perguntas antes de redigir ajuda porque:
- deixa a resposta mais longa
+ revela lacunas do caso antes do rascunho
- obriga a IA a pesquisar na internet
- substitui a revisão
> Perguntas economizam retrabalho.
```

## 6. Exercícios

**1.** Identifique as partes que faltam: "Faça uma apelação contra a sentença que negou o dano moral."

<details>
<summary>Ver solução</summary>

Faltam: papel; contexto processual (justiça, rito, quem apela); fatos e o que a sentença decidiu (com o trecho); fontes (o que citar e o que não citar); formato; restrições e o que entregar no fim. O prazo deve ter sido contado por você.

</details>

**2.** Escreva a parte "fontes" para uma contestação cível em que você já tem dois acórdãos pesquisados.

<details>
<summary>Ver solução</summary>

"Use só os artigos do CPC e do Código Civil que tiver certeza de que existem, indicando o número; marque [VERIFICAR] os demais. De jurisprudência, use apenas os dois acórdãos colados abaixo, citando o trecho exato de cada um. Não cite outros julgados, súmulas ou doutrina."

</details>
