# Trilhas de aprendizagem

Numa mesma turma, há quem precise rever o básico e quem já está pronto para o desafio. Uma **trilha de aprendizagem** organiza o conteúdo em etapas, com pontos de checagem e caminhos alternativos, para que cada aluno avance no seu ritmo sem que você precise preparar trinta aulas diferentes.

> [!DICA] **Parte 4 · Criar.** Ao terminar, você vai conseguir:
> - **desenhar** uma trilha com etapas, checagens e desvios;
> - **pedir** à IA o conteúdo de cada etapa;
> - **acompanhar** quem está em cada ponto da trilha.

## 1. O que é uma trilha

> [!DEFINIÇÃO] **Trilha de aprendizagem** é uma sequência de etapas com um objetivo final, em que cada etapa tem uma atividade e um **ponto de checagem**. Conforme o resultado, o aluno segue em frente, faz um **reforço** ou pega um **atalho** para o desafio.

```text
Etapa 1 → checagem → acertou? → Etapa 2 → checagem → ... → Produção final
                   ↘ errou? → Reforço 1 → volta à checagem
```

## 2. As peças de uma trilha

| Peça | Para quê | Exemplo (porcentagem, 7º ano) |
|---|---|---|
| **Ponto de partida** | Diagnóstico rápido | 4 perguntas sobre frações e decimais |
| **Etapas** | Avançar em passos | 1) o que é porcentagem; 2) calcular 10%, 25%, 50%; 3) desconto e aumento |
| **Checagens** | Decidir o próximo passo | 3 questões no fim de cada etapa |
| **Reforços** | Outra explicação para quem errou | Vídeo curto, material concreto, exercício guiado |
| **Desafios** | Avançar quem já domina | Problema de juros simples numa compra parcelada |
| **Produção final** | Mostrar o que aprendeu | Comparar promoções de dois mercados |

> [!DICA] Comece pequeno: uma trilha de **3 etapas** para um conteúdo de duas semanas. Depois de testar com a turma, aumente.

## 3. O pedido em duas rodadas

**Primeira rodada: o desenho.**

```prompt
Desenhe uma trilha de aprendizagem sobre [conteúdo] para [turma], para 2 semanas.
Objetivo final: [objetivo observável].
Estrutura: ponto de partida (diagnóstico de 4 perguntas), 3 etapas, uma checagem de 3 questões no fim de cada etapa, um reforço para cada etapa e um desafio para quem acertar tudo.
Entregue só a estrutura, em tabela: etapa, objetivo, atividade principal, checagem, reforço e desafio. Ainda não escreva as atividades por inteiro.
```

**Segunda rodada: o conteúdo de cada etapa**, depois de você aprovar o desenho.

```prompt
Agora escreva a etapa 2 completa: a explicação para o aluno (em até meia página, linguagem simples), a atividade principal, as 3 questões de checagem com gabarito e o reforço (outra forma de explicar, com um exemplo concreto).
```

## 4. Gamificar a trilha (com equilíbrio)

Trilhas combinam bem com elementos de jogo: o mapa da trilha na parede, cada etapa como uma "fase", uma meta coletiva para a turma. Lembre o capítulo 12: **retorno imediato e chance de tentar de novo** valem mais que pontos e rankings.

> [!DICA] No simulador [Monte uma trilha gamificada](#/lab/gamificacao), escolha os elementos e veja o esboço da trilha com o medidor de equilíbrio.

## 5. Acompanhar sem planilha complicada

Uma tabela simples basta: uma linha por aluno, uma coluna por etapa.

| Aluno | Partida | Etapa 1 | Etapa 2 | Etapa 3 | Final |
|---|---|---|---|---|---|
| A | ✔ | ✔ | reforço | | |
| B | ✔ | ✔ | ✔ | desafio | |
| C | reforço | | | | |

Olhando a tabela, você vê quem precisa de você agora (os "reforços") e pode formar pequenos grupos enquanto o resto da turma avança.

> [!ATENÇÃO] Se a planilha for compartilhada on-line, use iniciais ou números, não nomes completos, e não deixe aberta para os alunos verem a situação dos colegas.

## 6. Montar no Canva ou no papel

- **No Canva**: uma apresentação com links (capítulo 11), em que cada etapa é um slide com botões "acertei" e "preciso de reforço".
- **No papel**: um mapa na parede com as etapas; cada aluno avança um marcador. Envelopes com as atividades de cada etapa.
- **Num ambiente virtual da escola**: se a sua rede usa uma plataforma, as checagens podem liberar a próxima etapa automaticamente.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O que diferencia uma trilha de uma lista de atividades?
- a quantidade de exercícios
+ os pontos de checagem que decidem o próximo passo de cada aluno
- o uso de computador
- a nota final
> Reforço para quem precisa, desafio para quem já domina.

? Por que pedir primeiro só a estrutura da trilha?
+ para aprovar o desenho antes de a IA escrever todo o conteúdo
- porque a IA não escreve atividades
- para economizar papel
- porque é proibido pedir tudo de uma vez
> Corrigir o rumo cedo é mais barato.

? O "reforço" de uma etapa deve:
- repetir a mesma explicação, mais devagar
+ explicar de outra forma, com outro exemplo ou material
- ser uma punição
- valer nota extra
> Outro caminho para o mesmo objetivo.

? Na tabela de acompanhamento compartilhada on-line, use:
- nomes completos e notas
+ iniciais ou números
- fotos dos alunos
- o CPF dos alunos
> Proteja os dados e a privacidade.
```

## 7. Exercícios

**1.** Escreva as 3 etapas de uma trilha sobre pontuação para o 4º ano.

<details>
<summary>Ver uma resposta possível</summary>

1) Ponto final e de interrogação: reconhecer e usar. 2) Vírgula em listas. 3) Travessão e dois-pontos em diálogos. Produção final: reescrever uma tirinha em forma de diálogo pontuado.

</details>

**2.** Na tabela da sua trilha, 12 dos 30 alunos estão em "reforço" na etapa 2. O que isso indica?

<details>
<summary>Ver solução</summary>

Que a etapa 2 (ou a explicação dela) precisa ser retomada com a turma toda, e não só no reforço. Muitos erros na mesma etapa costumam indicar um problema na etapa, e não nos alunos.

</details>
