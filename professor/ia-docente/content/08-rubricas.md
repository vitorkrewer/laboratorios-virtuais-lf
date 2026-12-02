# Rubricas e correção com feedback

"Bom", "regular", "precisa melhorar". Comentários assim não dizem ao aluno **o que fazer** para avançar, e tornam a nota difícil de explicar para a família. Uma **rubrica** resolve as duas coisas: deixa claro o que se espera e dá uma devolutiva que ensina.

> [!DICA] **Parte 2 · Aplicar e avaliar.** Ao terminar, você vai conseguir:
> - **montar** uma rubrica com critérios e níveis observáveis;
> - **trocar** palavras vagas por descrições do que o aluno faz;
> - **usar** a IA para rascunhar devolutivas a partir da sua rubrica, sem entregar a nota a ela.

## 1. O que é uma rubrica

> [!DEFINIÇÃO] **Rubrica** é uma tabela de avaliação com **critérios** (o que será observado) e **níveis** (como é cada grau de desempenho), cada nível descrito pelo que o aluno faz.

| Critério | Iniciante | Em desenvolvimento | Proficiente | Avançado |
|---|---|---|---|---|
| **Organização do texto** | Ideias soltas, sem parágrafos | Parágrafos, mas sem ligação entre eles | Introdução, desenvolvimento e conclusão ligados | Organização clara e com conectivos variados |
| **Uso de argumentos** | Opinião sem justificativa | Uma justificativa geral | Dois argumentos com exemplo | Argumentos com exemplo e resposta a uma objeção |

Repare: **nenhum nível usa "bom" ou "ruim"**. Cada um descreve algo que você consegue ver no trabalho.

## 2. Do vago ao observável

| Vago | Observável |
|---|---|
| Boa apresentação | Fala de frente para a turma, em voz audível, sem ler o tempo todo |
| Capricho | Título, nome, data e figuras com legenda |
| Entendeu o conteúdo | Explica o conceito com um exemplo diferente do da aula |
| Participou | Fez pelo menos uma pergunta ou contribuição para o grupo |

> [!DICA] No [montador de rubrica](#/lab/rubrica), escreva seus critérios e níveis: a ferramenta destaca palavras vagas ("bom", "adequado", "satisfatório") e gera a tabela pronta para copiar.

## 3. Pedir a rubrica à IA

```prompt
Crie uma rubrica para avaliar [atividade] de [turma].
Objetivo da atividade: [objetivo observável].
Critérios: [liste 3 a 5, ou peça sugestão].
Use 4 níveis: iniciante, em desenvolvimento, proficiente e avançado.
Descreva cada nível pelo que o aluno faz, sem palavras como "bom", "ruim", "adequado" ou "satisfatório".
Inclua a pontuação de cada nível e, no final, uma versão em linguagem simples para os alunos lerem antes de começar.
```

> [!ATENÇÃO] Os critérios precisam medir **o objetivo da atividade**. Se o objetivo é "argumentar", capricho e letra bonita não deveriam pesar na nota. Corte critérios que não têm relação com o objetivo.

## 4. Entregue a rubrica antes

A rubrica funciona melhor quando o aluno a conhece **antes** de fazer o trabalho. Ele sabe aonde precisa chegar e pode se autoavaliar. Peça a versão para os alunos:

```prompt
Reescreva esta rubrica para alunos de [idade], com frases curtas, na forma "Eu consigo...", para eles marcarem antes de entregar o trabalho.
[cole a rubrica]
```

## 5. Devolutiva que faz avançar

Uma boa devolutiva tem três partes: **o que está bom** (específico), **o próximo passo** (um só, concreto) e **uma pergunta** que faz o aluno pensar.

```ruim
Bom trabalho, mas precisa melhorar a conclusão.
```

```bom
Seus dois argumentos estão bem explicados, principalmente o exemplo da conta de luz. Próximo passo: na conclusão, retome a sua opinião em uma frase, em vez de repetir a introdução. Que solução você daria para o problema que apresentou?
```

A IA pode **rascunhar** devolutivas a partir das suas observações:

```prompt
Com base nesta rubrica e nas minhas anotações sobre o trabalho, escreva uma devolutiva de até 60 palavras para o aluno, com: o que está bom (específico), um próximo passo concreto e uma pergunta.
Rubrica: [cole]
Minhas anotações: [o que você observou, sem nome do aluno]
```

> [!ATENÇÃO] **A nota é sua.** Não peça à IA para dar nota a trabalhos de alunos. Use-a para organizar critérios e rascunhar comentários que você revisa.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual descrição de nível é observável?
- "Trabalho bom"
- "Apresentação satisfatória"
+ "Apresenta introdução, desenvolvimento e conclusão ligados entre si"
- "Demonstrou esforço"
> Descreve o que dá para ver no trabalho.

? O objetivo da atividade é argumentar. Qual critério deveria ser cortado?
- uso de argumentos
- organização do texto
+ letra bonita
- resposta a uma objeção
> Critérios devem medir o objetivo.

? A rubrica funciona melhor quando o aluno:
+ a conhece antes de fazer o trabalho
- só a vê depois da nota
- nunca a vê
- a recebe no fim do ano
> Ele sabe aonde chegar e pode se autoavaliar.

? Uma boa devolutiva tem:
- só a nota
+ o que está bom, um próximo passo concreto e uma pergunta
- uma lista de todos os erros
- elogios gerais
> Específica e com um passo de cada vez.

? Sobre usar IA na correção:
- a IA deve dar as notas
+ a IA pode organizar critérios e rascunhar comentários; a nota é do professor
- a IA não pode ser usada em nada
- basta colar o trabalho com o nome do aluno
> E sem dados que identifiquem o aluno.
```

## 6. Exercícios

**1.** Reescreva de forma observável: "Pesquisa completa".

<details>
<summary>Ver uma resposta possível</summary>

"Responde às três perguntas da pesquisa, usa pelo menos duas fontes e indica de onde tirou cada informação."

</details>

**2.** Escreva uma devolutiva com as três partes para: "o aluno resolveu os problemas certo, mas não mostrou os cálculos".

<details>
<summary>Ver uma resposta possível</summary>

"Todos os resultados estão corretos, o que mostra que você entendeu as operações. Próximo passo: escreva os cálculos de cada problema, para eu e você vermos o caminho. Se um colega errasse o problema 3, como você explicaria a ele?"

</details>
