# O pedido do professor

A IA não conhece a sua turma. Não sabe se são 35 alunos no 6º ano ou 12 na educação de jovens e adultos, se a escola tem projetor, se metade da sala ainda não lê com fluência. Tudo isso muda o que é uma boa aula. Este capítulo mostra **as seis informações** que transformam uma resposta genérica numa resposta que serve.

> [!DICA] **Parte 1 · Lembrar e aplicar.** Ao terminar, você vai conseguir:
> - **lembrar** as seis partes do pedido do professor;
> - **reescrever** um pedido vago num pedido completo;
> - **ajustar** a resposta em rodadas, sem começar do zero.

> [!INTUIÇÃO] **Pense antes de ler.** Qual destas informações você acha que mais muda um plano de aula: o nome da escola, o ano da turma ou a cor do seu caderno? Por quê?

## 1. As seis partes

| Parte | Pergunta que responde | Exemplo |
|---|---|---|
| **Tarefa** | O que você quer? | Monte um plano de aula |
| **Turma** | Para quem? | 5º ano, 30 alunos, metade com dificuldade de leitura |
| **Objetivo** | O que o aluno deve aprender? | Reconhecer frações equivalentes |
| **Tempo e recursos** | Com o quê e em quanto tempo? | 50 minutos, só quadro e papel |
| **Formato** | Como você quer receber? | Tabela com momento, tempo e o que o aluno faz |
| **Limites** | O que não pode? | Sem materiais pagos; nada de inventar habilidade da BNCC |

Nem todo pedido precisa das seis. Um comunicado simples precisa de tarefa, turma e informações. Um plano de aula precisa de quase todas.

> [!DEFINIÇÃO] **Pedido do professor**, neste livro: **tarefa + turma + objetivo + tempo e recursos + formato + limites**. Um jeito de lembrar: *o quê, para quem, para quê, com o quê, como e o que não*.

## 2. Do vago ao completo

```ruim
Faça um plano de aula sobre frações.
```

```bom
Monte um plano de aula sobre frações equivalentes para uma turma de 5º ano com 30 alunos. Metade da turma ainda tem dificuldade de leitura.
Objetivo: o aluno deve reconhecer que 1/2, 2/4 e 3/6 representam a mesma quantidade.
Tenho 50 minutos, quadro, papel colorido e tesoura. Não tenho projetor.
Organize em uma tabela com: momento, tempo, o que o professor faz e o que o aluno faz.
Inclua uma atividade prática e uma pergunta final para eu saber quem aprendeu.
Não cite códigos da BNCC; eu mesma vou incluir.
```

A primeira versão pode trazer uma aula com vídeo (sem projetor), com texto longo (metade não lê com fluência) e sem verificação de aprendizagem. A segunda já descarta tudo isso.

> [!DICA] Para achar o que falta no seu pedido, pergunte-se: **"se eu pedisse isso a uma colega experiente, o que ela me perguntaria antes de responder?"** As respostas são as informações que a IA precisa.

## 3. O tamanho da resposta e o tom

Dois ajustes simples evitam respostas longas demais:

- **Diga o tamanho.** "Em até uma página", "no máximo 5 atividades", "cada questão com até 3 linhas".
- **Diga quem vai ler.** "Para eu usar" (pode ser técnico) é diferente de "para entregar aos alunos do 3º ano" (linguagem simples) ou "para as famílias" (cordial, sem termos pedagógicos).

## 4. Ajustar em rodadas

A primeira resposta é um **rascunho**. Em vez de começar de novo, diga o que mudar:

```prompt
Gostei da estrutura. Agora:
1. troque a atividade 2 por algo que dê para fazer em duplas;
2. reduza a introdução para 5 minutos;
3. acrescente uma versão da atividade prática para quem terminar antes.
```

> [!ATENÇÃO] Se a conversa ficar longa e confusa, a IA começa a "esquecer" o que foi combinado no início. Quando isso acontecer, **abra uma conversa nova** e cole o pedido completo, já com os ajustes.

## 5. Guarde seus pedidos

Um bom pedido vira **modelo**: você guarda, troca o que está entre colchetes e usa de novo na semana seguinte.

```prompt
Monte um plano de aula sobre [conteúdo] para [ano e turma, com características importantes].
Objetivo: o aluno deve [verbo observável: identificar, comparar, resolver, explicar...] [o quê].
Tenho [tempo] e [recursos disponíveis].
Organize em uma tabela com: momento, tempo, o que o professor faz e o que o aluno faz.
Inclua uma atividade prática e uma pergunta final de verificação.
[Limites: o que não pode.]
```

> [!DICA] Modelos prontos para preencher e copiar estão na [Biblioteca de modelos](../../ia/biblioteca/#c=aulas) da Oficina de Prompts. O [Construtor passo a passo](../../ia/construtor/) faz as perguntas deste capítulo e monta o pedido para você.

> [!DICA] No simulador [Monte o pedido de aula](#/lab/pedido), comece só com a tarefa e ligue uma parte por vez. Repare no que a IA "adivinha" quando falta cada informação.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual informação mais muda um plano de aula?
- o nome da escola
+ o ano da turma e o que os alunos já sabem
- a cor do material
- a data de hoje
> A turma decide o nível, o tempo e as atividades.

? "O aluno deve reconhecer que 1/2 e 2/4 são a mesma quantidade" é:
- o formato do pedido
+ o objetivo de aprendizagem
- um limite
- o tom
> Diz o que o aluno precisa aprender.

? A primeira resposta veio quase boa. O melhor próximo passo é:
- apagar tudo e pedir de novo, igual
+ dizer exatamente o que mudar
- aceitar como está
- pedir "melhore"
> Ajustar em rodadas é mais rápido que recomeçar.

? Por que dizer "sem projetor" no pedido?
+ para a IA não sugerir atividades que dependem de vídeo ou slides
- porque a IA precisa saber o nome do equipamento
- não faz diferença
- para a resposta ficar mais longa
> Recursos são um limite real da aula.

? Quando a conversa ficou longa e a IA esqueceu o que foi combinado, o melhor é:
- insistir na mesma conversa
+ abrir uma conversa nova e colar o pedido completo com os ajustes
- desistir da IA
- escrever em maiúsculas
> Conversa nova, pedido completo.
```

## 6. Exercícios

**1.** Identifique as partes do pedido: "Crie 8 questões de interpretação de texto sobre a fábula A cigarra e a formiga para o 3º ano, com 3 alternativas cada e gabarito. As questões devem ter frases curtas."

<details>
<summary>Ver solução</summary>

Tarefa: criar 8 questões de interpretação. Turma: 3º ano. Conteúdo: a fábula. Formato: 3 alternativas e gabarito. Limite: frases curtas. Falta o objetivo (por exemplo, "localizar informações e identificar a moral da história") e, se for o caso, o tempo.

</details>

**2.** Reescreva como pedido completo: "atividade sobre o ciclo da água".

<details>
<summary>Ver uma resposta possível</summary>

"Sugira uma atividade de 30 minutos sobre o ciclo da água para uma turma de 6º ano com 32 alunos. Objetivo: o aluno deve explicar, com as próprias palavras, as etapas de evaporação, condensação e precipitação. Tenho garrafas PET, água, gelo e uma janela com sol. Descreva em passos numerados e diga o que o aluno entrega no final."

</details>

**3.** Escreva uma mensagem de ajuste para uma resposta que veio com atividades longas demais para 50 minutos.

<details>
<summary>Ver uma resposta possível</summary>

"A aula tem só 50 minutos. Reduza para três momentos (abertura de 5 minutos, atividade de 30 e fechamento de 15) e corte o que não couber. Mantenha a atividade prática."

</details>
