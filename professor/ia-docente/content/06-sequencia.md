# Sequência didática e planejamento do bimestre

Uma aula boa sozinha não garante aprendizagem. O que garante é a **sequência**: começar pelo que os alunos já sabem, avançar em passos, praticar, revisar e terminar com algo que mostre o que aprenderam. A IA é ótima para rascunhar essa sequência, se você der o ponto de partida e o ponto de chegada.

> [!DICA] **Parte 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **planejar** uma sequência de 3 a 8 aulas com progressão;
> - **distribuir** conteúdos e avaliações ao longo do bimestre;
> - **pedir** à IA cada etapa sem perder a coerência.

## 1. A forma de uma boa sequência

| Momento | Para quê | Exemplo (frações, 5º ano) |
|---|---|---|
| **Levantar o que já sabem** | Começar do ponto certo | Perguntas rápidas com desenhos de pizzas e barras |
| **Apresentar** | Introduzir a ideia nova com exemplos | Dobrar papel em metades, quartos, oitavos |
| **Praticar com apoio** | Fazer junto, errar sem medo | Atividade em duplas com tiras de papel |
| **Praticar sozinho** | Ver quem já consegue | Exercícios graduados |
| **Retomar** | Corrigir os erros mais comuns | Discussão dos erros da prática |
| **Produzir** | Mostrar o que aprendeu | Criar um problema com frações e resolver |

> [!DEFINIÇÃO] **Sequência didática** é um conjunto de aulas planejadas em ordem, com um objetivo comum, em que cada aula prepara a seguinte e a última mostra o que foi aprendido.

## 2. Pedir a sequência

```prompt
Planeje uma sequência didática de 4 aulas de 50 minutos sobre [conteúdo] para [turma].
Ponto de partida: os alunos já sabem [o que já sabem].
Ponto de chegada: ao final, devem ser capazes de [objetivo observável].
Habilidade da BNCC (copiada do documento oficial): "[texto]".
Recursos: [recursos].
Para cada aula, dê: objetivo, abertura, atividade principal, fechamento e tarefa.
A primeira aula levanta o que os alunos sabem; a última tem uma produção final.
Depois das aulas, faça uma tabela resumo e a lista de materiais.
```

> [!DICA] Peça **uma visão geral primeiro** ("só os títulos e objetivos das 4 aulas") e, depois de aprovar, peça cada aula em detalhe. Assim você corrige o rumo antes de a IA escrever páginas.

## 3. Planejar o bimestre

Para o bimestre inteiro, a IA ajuda a **distribuir** o conteúdo no calendário real.

```prompt
Tenho 8 semanas no bimestre, com 4 aulas de Matemática por semana, para o 6º ano.
Conteúdos que preciso trabalhar: [lista].
Semana 4 tem feriado (só 3 aulas). A avaliação da escola é na semana 8.
Distribua os conteúdos nas semanas, deixando:
- uma aula de revisão antes da avaliação;
- uma aula de folga na semana 6 para retomar o que ficar atrasado;
- uma avaliação curta (formativa) a cada 2 semanas.
Entregue em tabela: semana, aulas, conteúdo, atividade principal e avaliação.
```

> [!ATENÇÃO] Confira o calendário: a IA não sabe dos seus feriados, conselhos de classe, provas da rede ou semanas de projeto. Coloque essas datas no pedido.

## 4. Avaliação formativa no caminho

Avaliar só no fim é descobrir tarde demais quem não aprendeu. Inclua pequenas verificações:

- **bilhete de saída**: uma pergunta no fim da aula, respondida em um papel;
- **polegar para cima, de lado ou para baixo**: como cada um se sente sobre o conteúdo;
- **mini quiz** de 3 questões no começo da aula seguinte.

```prompt
Para cada aula da sequência, crie um bilhete de saída com 1 pergunta que mostre se o aluno atingiu o objetivo daquela aula. Indique a resposta esperada e o erro mais comum.
```

## 5. Coerência: a pergunta que você faz no fim

Leia a sequência inteira e responda: **a produção final pede exatamente o que o objetivo prometeu?** Se o objetivo é "resolver problemas com frações" e a produção final é um cartaz colorido sobre frações, falta coerência: troque por uma produção em que o aluno resolve problemas.

> [!DICA] Sequências e planos de bimestre prontos para preencher estão na [Biblioteca de modelos](../../ia/biblioteca/#m=aulas/au-sequencia). No simulador [Monte o pedido de aula](#/lab/pedido), escolha a situação "Sequência didática".

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A primeira aula de uma boa sequência deve:
- aplicar a prova
+ levantar o que os alunos já sabem
- encerrar o conteúdo
- ser só expositiva
> Para começar do ponto certo.

? Por que pedir primeiro só os títulos e objetivos das aulas?
+ para corrigir o rumo antes de a IA escrever tudo em detalhe
- porque a IA não escreve aulas completas
- para a resposta ficar mais longa
- porque é obrigatório
> Corrigir cedo é mais barato.

? O que a IA não sabe e você precisa informar no plano do bimestre?
- o que é uma fração
+ os feriados, conselhos de classe e datas de prova da escola
- como montar uma tabela
- o que é avaliação
> O calendário real é seu.

? Um bilhete de saída serve para:
- dar nota final
+ verificar rapidamente, no fim da aula, quem atingiu o objetivo
- registrar faltas
- avisar as famílias
> É avaliação formativa.

? O objetivo é "resolver problemas com frações" e a produção final é um cartaz decorado. O problema é:
- o cartaz é muito trabalhoso
+ falta coerência: a produção não mostra se o aluno resolve problemas
- cartazes não são permitidos
- não há problema
> A produção final precisa pedir o que o objetivo prometeu.
```

## 6. Exercícios

**1.** Escreva o "ponto de partida" e o "ponto de chegada" de uma sequência sobre pontuação no 4º ano.

<details>
<summary>Ver uma resposta possível</summary>

Partida: "os alunos usam ponto final, mas raramente usam vírgula e travessão". Chegada: "reescrever um diálogo usando travessão, dois-pontos e vírgula corretamente".

</details>

**2.** A IA distribuiu 10 conteúdos em 8 semanas, sem nenhuma revisão. Escreva a mensagem de ajuste.

<details>
<summary>Ver uma resposta possível</summary>

"Junte os conteúdos 3 e 4, que são parecidos, e use a semana liberada para revisão. Garanta uma aula de revisão antes da avaliação da semana 8 e uma aula de folga na semana 6."

</details>
