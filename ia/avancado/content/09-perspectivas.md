# Perspectivas, debate e pensamento crítico

Perguntar "o que você acha?" a um modelo de linguagem costuma render uma resposta equilibrada, genérica e, muitas vezes, alinhada ao que você já parecia pensar. Para decisões e análises de verdade, é mais útil fazer a IA **olhar o problema de vários lugares**: pelos interessados, pelo melhor argumento contrário, por critérios explícitos. Este capítulo mostra como.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **gerar** análises a partir de várias perspectivas;
> - **pedir** o melhor argumento contrário (e não um espantalho);
> - **organizar** uma decisão com matriz de critérios e pesos.

> [!DICA] **De volta à espiral.** No livro do dia a dia, a [bajulação](../dia-a-dia/#/teoria/avaliar) fazia a IA concordar com quem pergunta. No capítulo 6, a autocrítica precisava de critérios. Aqui as duas ideias viram método.

> [!INTUIÇÃO] **Pense antes de ler.** Se você pede "argumentos contra a minha proposta", a IA tende a dar os mais fortes ou os mais fáceis de rebater? Guarde para a seção 2.

## 1. Várias perspectivas

```prompt
Vamos avaliar a proposta de adotar a semana de 4 dias na nossa agência de 30 pessoas. Analise separadamente do ponto de vista de: (1) um sócio preocupado com o faturamento; (2) um funcionário com filhos pequenos; (3) um cliente que exige atendimento rápido; (4) a pessoa de RH que vai implementar. Para cada um: principal ganho, principal medo e a pergunta que faria. No fim, liste os pontos em que as perspectivas concordam e onde entram em conflito.
```

O valor está nos **conflitos**: eles mostram o que precisa ser negociado. As "falas" são simulações; para decisões reais, use-as para preparar a conversa com as pessoas de verdade, não para substituí-la.

> [!DICA] No simulador [Votação](#/lab/votacao), várias respostas independentes reduziam erros aleatórios. Várias perspectivas são a versão qualitativa da mesma ideia: olhares diferentes revelam o que um só deixa passar.

## 2. O melhor argumento contrário

Resposta do "Pense antes de ler": sem instrução, muitas vezes **os mais fáceis de rebater**. Modelos tendem a apresentar objeções genéricas e, logo em seguida, a refutá-las a seu favor. Peça explicitamente a versão forte:

```bom
Apresente o argumento mais forte contra a minha proposta, como o faria um especialista inteligente e bem-intencionado que discorda. Não o refute. Depois diga que evidência me faria mudar de ideia.
```

> [!DEFINIÇÃO] **Steelman** (o oposto do "espantalho"): apresentar o argumento contrário na sua forma mais forte e honesta antes de responder a ele.

## 3. Debate estruturado

Para decisões complexas, simule um debate com papéis e regras:

1. **Defensor**: o melhor caso a favor.
2. **Crítico**: o melhor caso contra, respondendo ao defensor.
3. **Árbitro**: avalia os dois com critérios definidos por você e aponta o que falta saber.

Faça cada papel numa mensagem separada (ou conversa separada, para o árbitro não "torcer" por quem escreveu antes). E lembre: o árbitro também é o modelo, com os mesmos vieses (capítulo 12).

## 4. Matriz de decisão

Para escolher entre opções, critérios explícitos com pesos evitam que a IA decida por você "no feeling":

| Critério | Peso | Opção A | Opção B | Opção C |
|---|---|---|---|---|
| custo em 12 meses | 3 | 4 | 2 | 5 |
| prazo de implantação | 2 | 3 | 5 | 2 |
| suporte | 1 | 5 | 3 | 2 |
| **total ponderado** | | **23** | **19** | **21** |

```prompt
Monte uma matriz de decisão para as três propostas abaixo. Critérios e pesos: custo em 12 meses (3), prazo de implantação (2), suporte (1). Dê notas de 1 a 5 com uma justificativa de uma linha baseada nos números das propostas. Calcule o total ponderado e mostre a conta. Se faltar dado para alguma nota, marque [FALTA DADO] em vez de estimar.
```

> [!ATENÇÃO] Confira a conta do total na planilha, e desconfie das notas: elas são julgamentos. O mais útil da matriz é deixar visível **por que** uma opção ganhou e quanto a decisão muda se você mexer nos pesos.

## 5. Para estudar e pensar melhor

As mesmas técnicas servem para aprender: peça "explique o tema X como três professores de escolas de pensamento diferentes" ou "quais são as principais críticas a esta teoria e como os defensores respondem?". Em temas controversos, peça explicitamente as **posições em disputa** e as **evidências** de cada lado, e vá às fontes.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O mais valioso numa análise com várias perspectivas costuma ser:
- a perspectiva mais longa
+ os pontos de conflito entre as perspectivas
- a opinião do modelo
- o número de perspectivas
> Os conflitos mostram o que precisa ser negociado.

? "Steelman" significa:
+ apresentar o argumento contrário na sua forma mais forte
- atacar uma versão fraca do argumento
- um tipo de aço
- ignorar objeções
> O oposto do espantalho.

? Sem instrução, pedindo "argumentos contra", a IA tende a:
- dar os mais fortes
+ dar objeções genéricas e logo refutá-las
- recusar
- concordar com o crítico
> Peça a versão forte e sem refutação.

? Numa matriz de decisão, os pesos servem para:
- deixar a tabela bonita
+ dizer quanto cada critério importa para você
- substituir as notas
- esconder o resultado
> Mudar os pesos mostra quão sensível é a decisão.

? Faltou um dado para dar nota a uma opção. A IA deve:
- estimar uma nota média
+ marcar que falta o dado
- dar nota máxima
- tirar a opção da tabela
> Lacunas visíveis evitam decisões com base em chute.
```

## 6. Exercícios

**1.** Escreva o pedido de perspectivas para decidir se uma escola deve proibir celulares em sala.

<details>
<summary>Ver solução</summary>

"Analise a proibição de celulares em sala numa escola de ensino médio do ponto de vista de: estudante, professor, família e direção. Para cada um: principal ganho, principal medo e uma pergunta. No fim, os pontos de acordo e de conflito, e que dados a escola deveria coletar antes de decidir."

</details>

**2.** Na matriz da seção 4, troque o peso de "prazo" de 2 para 4. Quem ganha?

<details>
<summary>Ver solução</summary>

A: 4×3 + 3×4 + 5×1 = 29. B: 2×3 + 5×4 + 3×1 = 29. C: 5×3 + 2×4 + 2×1 = 25. A e B empatam: a decisão é sensível ao peso do prazo, e isso deve ser discutido.

</details>

**3.** Por que o "árbitro" de um debate simulado deve, de preferência, ficar numa conversa separada?

<details>
<summary>Ver solução</summary>

Para não ser influenciado pelo tom e pela ordem das mensagens anteriores, nem "torcer" pelo argumento que o próprio modelo acabou de escrever. Uma conversa limpa, com os dois argumentos e os critérios, dá uma avaliação mais neutra (ainda sujeita aos vieses do modelo).

</details>
