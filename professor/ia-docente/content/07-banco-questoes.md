# Banco de questões com gabarito comentado

Criar questões é um dos trabalhos mais demorados do professor, e um dos que a IA faz mais rápido. O cuidado está na **qualidade**: uma questão mal feita mede sorte, não aprendizagem. Este capítulo mostra como pedir questões em vários níveis, como reconhecer um defeito antes de aplicar e como guardar tudo num banco que cresce a cada bimestre.

> [!DICA] **Parte 2 · Aplicar e analisar.** Ao terminar, você vai conseguir:
> - **pedir** questões em níveis diferentes de complexidade, com gabarito comentado;
> - **identificar** os defeitos mais comuns de uma questão;
> - **organizar** um banco de questões reutilizável.

> [!INTUIÇÃO] **Pense antes de ler.** Numa questão de múltipla escolha, por que a alternativa errada deveria ser "quase certa"? Guarde para a seção 3.

## 1. Níveis de complexidade (taxonomia de Bloom)

A **taxonomia de Bloom** organiza o que pedimos ao aluno do mais simples ao mais complexo. Variar os níveis mostra se o aluno decorou ou aprendeu.

| Nível | O aluno... | Exemplo (ciclo da água) |
|---|---|---|
| **Lembrar** | reconhece, lista | Qual etapa transforma vapor em gotas? |
| **Entender** | explica com as próprias palavras | Por que a roupa seca mais rápido ao sol? |
| **Aplicar** | usa num caso novo | O que acontece com a água de uma poça num dia quente? |
| **Analisar** | compara, separa as partes | Compare a evaporação num dia seco e num dia úmido |
| **Avaliar** | julga com critério | Um colega disse que a chuva "vem do mar". Ele está certo? Justifique |
| **Criar** | produz algo novo | Proponha um experimento para mostrar a condensação |

> [!DEFINIÇÃO] **Gabarito comentado** é o gabarito que explica **por que** a resposta certa está certa e **por que** cada alternativa errada está errada. Ele serve para você corrigir mais rápido e para o aluno aprender com o erro.

## 2. O pedido

```prompt
Crie 10 questões de múltipla escolha sobre [conteúdo] para [turma].
Objetivo avaliado: [objetivo observável ou habilidade copiada do documento oficial].
Distribua assim: 3 de lembrar e entender, 4 de aplicar, 3 de analisar ou avaliar.
Cada questão com 4 alternativas e só uma correta.
As alternativas erradas devem representar erros comuns dos alunos sobre o tema.
Evite: "todas as anteriores", "nenhuma das anteriores", negações duplas e alternativa certa sempre mais longa.
Entregue primeiro a folha do aluno, sem respostas. Depois, o gabarito comentado: por que a certa está certa e qual erro de raciocínio leva a cada alternativa errada.
```

> [!ATENÇÃO] **Confira todos os gabaritos.** A IA erra contas e, às vezes, marca como certa uma alternativa errada. Resolva cada questão você mesmo antes de aplicar.

## 3. Distratores que ensinam

Resposta do "Pense antes de ler": se a alternativa errada é absurda, o aluno acerta por eliminação, sem saber o conteúdo. Um bom **distrator** representa um **erro real de raciocínio**. Quando o aluno o escolhe, você descobre qual é a confusão dele.

> [!EXEMPLO] Quanto é 1/2 + 1/3?
> - a) 2/5 (somou numeradores e denominadores: erro mais comum)
> - b) 2/6 (somou numeradores e multiplicou denominadores)
> - c) **5/6** (correta)
> - d) 1/5 (manteve o numerador e somou os denominadores)
>
> Quem marca a letra **a** precisa rever o conceito de denominador comum. O gabarito comentado diz isso.

## 4. Os defeitos mais comuns

| Defeito | Exemplo | Por que atrapalha |
|---|---|---|
| **Pista na gramática** | "Um ___" e só uma alternativa no masculino | O aluno acerta pela concordância |
| **Alternativa certa mais longa** | A certa tem detalhes; as erradas são curtas | Alunos aprendem a "chutar a maior" |
| **Palavras absolutas** | "sempre", "nunca", "todos" só nas erradas | Elimina alternativas sem saber o conteúdo |
| **Duas certas** | Alternativas que dizem a mesma coisa | A questão não tem resposta única |
| **Negação escondida** | "Qual NÃO é..." sem destaque | O aluno erra por leitura, não por conteúdo |
| **Enunciado que não pergunta** | Texto longo sem pergunta clara | Mede leitura, não o objetivo |

> [!DICA] Treine o olho no [revisor de questões](#/lab/questoes): você recebe questões com defeitos e marca os problemas. Depois, use a mesma lista para revisar as questões que a IA criar.

## 5. Questões abertas também

Questões abertas mostram o raciocínio. Peça a **resposta esperada** e os **critérios de correção**:

```prompt
Crie 3 questões abertas sobre [conteúdo] para [turma], nos níveis aplicar, analisar e criar.
Para cada uma, dê: a resposta esperada, o que conta como resposta completa, parcial e insuficiente, e o erro mais comum.
```

## 6. Seu banco de questões

Guarde cada questão aprovada numa planilha com estas colunas:

| Coluna | Para quê |
|---|---|
| Conteúdo / habilidade | Encontrar rápido |
| Nível de Bloom | Equilibrar as provas |
| Dificuldade (fácil, média, difícil) | Montar provas para níveis diferentes |
| Enunciado e alternativas | A questão |
| Gabarito comentado | Correção e devolutiva |
| Usada em (turma e data) | Não repetir na mesma turma |
| Observação | "60% errou: rever o conteúdo" |

> [!DICA] Depois de aplicar, anote quantos alunos acertaram cada questão. Uma questão que quase todos erram pode estar mal escrita, ou pode mostrar o conteúdo que precisa ser retomado.

> [!DICA] Para concursos, avaliações externas e questões com taxonomia de Bloom em formato acadêmico, use o [Gerador de prompts didáticos](../../ia/gerador/).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um bom distrator é:
- uma alternativa absurda
+ uma alternativa errada que representa um erro comum de raciocínio
- "todas as anteriores"
- sempre a alternativa mais curta
> Quando o aluno o escolhe, você descobre a confusão dele.

? "Proponha um experimento para mostrar a condensação" está no nível:
- lembrar
- entender
- aplicar
+ criar
> O aluno produz algo novo.

? A alternativa correta é sempre a mais longa. Isso é um problema porque:
+ o aluno pode acertar sem saber o conteúdo
- deixa a prova bonita demais
- a IA não consegue corrigir
- não é um problema
> É uma pista que mede esperteza, não aprendizagem.

? O gabarito comentado explica:
- só qual é a letra certa
+ por que a certa está certa e qual erro leva a cada alternativa errada
- a nota de cada aluno
- o tempo da prova
> Serve para corrigir e para o aluno aprender com o erro.

? Antes de aplicar questões criadas pela IA, você deve:
- confiar no gabarito
+ resolver cada questão e conferir o gabarito
- trocar a ordem das alternativas, só isso
- aumentar o número de questões
> A IA erra contas e marcações.
```

## 7. Exercícios

**1.** Encontre o defeito: "A capital do Brasil é uma ___ planejada. a) Brasília, cidade moderna construída para ser capital b) Rio c) São Paulo d) Salvador".

<details>
<summary>Ver solução</summary>

Há dois defeitos: a alternativa certa é muito mais longa e detalhada, e o enunciado com lacuna não combina com as alternativas (a lacuna pede "cidade", as alternativas trazem nomes). Reescreva: "Qual cidade foi planejada e construída para ser a capital do Brasil?", com quatro nomes de cidades no mesmo formato.

</details>

**2.** Escreva três distratores para: "Quantos lados tem um hexágono?" (resposta: 6).

<details>
<summary>Ver uma resposta possível</summary>

5 (confusão com o pentágono), 8 (confusão com o octógono), 7 (confusão com o heptágono). Todos representam confusões reais entre nomes de polígonos.

</details>

**3.** Classifique no nível de Bloom: "Um colega disse que 0,5 é menor que 0,25 porque 5 é menor que 25. Ele está certo? Explique."

<details>
<summary>Ver solução</summary>

Avaliar: o aluno julga um raciocínio com base em um critério (o valor posicional) e justifica.

</details>
