# Autocrítica, revisão e votação

Pedir à própria IA que critique e melhore o que escreveu parece estranho: se ela soubesse fazer melhor, não teria feito melhor da primeira vez? Mas funciona, porque **gerar** e **avaliar com critérios** são tarefas diferentes, e o rascunho pronto é um contexto novo. Este capítulo mostra o ciclo gerar → criticar → revisar e a técnica de pedir várias respostas e ficar com a maioria.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **montar** um ciclo de autocrítica com critérios explícitos;
> - **aplicar** a autoconsistência (votação entre várias respostas);
> - **explicar** quando votar ajuda e quando piora.

> [!DICA] **De volta à espiral.** No capítulo 5, a revisão era uma etapa da cadeia. Aqui ela vira técnica própria, com critérios e com uma ferramenta estatística: a votação.

> [!INTUIÇÃO] **Pense antes de ler.** Se uma resposta isolada acerta 40% das vezes, pedir 15 respostas e ficar com a mais comum melhora ou piora o acerto? Guarde para a seção 3.

## 1. Gerar, criticar, revisar

```prompt
Etapa 1. Escreva a descrição do produto abaixo para a loja virtual.

Etapa 2. Agora avalie a descrição com estes critérios, de 1 a 5, justificando cada nota: (a) todas as informações técnicas corretas e presentes; (b) benefício principal na primeira frase; (c) até 80 palavras; (d) sem promessas que o produto não cumpre.

Etapa 3. Reescreva a descrição corrigindo tudo o que ficou abaixo de 5. Mostre só a versão final.
```

O que faz o ciclo funcionar:

- **critérios explícitos**: "melhore" leva a mudanças aleatórias; critérios levam a correções;
- **avaliação separada da escrita**: a crítica olha o texto pronto, com o contexto focado em achar problemas;
- **limite de rodadas**: depois de 1 ou 2 ciclos, o ganho costuma ser pequeno, e o texto pode até piorar (ficar mais longo e "polido" demais).

> [!ATENÇÃO] Autocrítica não verifica fatos que o modelo não conhece. Se a descrição tiver uma especificação inventada, a IA pode avaliá-la como "correta". Para fatos, compare com a fonte (a ficha técnica).

## 2. Autoconsistência: perguntar várias vezes

Para perguntas com uma resposta certa (uma conta, uma classificação, uma extração), dá para gerar **várias respostas independentes** e ficar com a mais frequente. A técnica foi chamada de **autoconsistência** (*self-consistency*) em pesquisas de 2022, combinada com raciocínio passo a passo.

> [!DEFINIÇÃO] **Autoconsistência**: gerar várias respostas para a mesma pergunta, com sorteio, e escolher a resposta final por maioria.

Sem programar, você pode: abrir 3 ou 5 conversas novas com o mesmo prompt, ou pedir "resolva de três jeitos diferentes, independentes, e diga se os resultados concordam".

## 3. Quando votar ajuda

Resposta do "Pense antes de ler": **piora**. A matemática é a mesma de um júri: se cada resposta acerta **mais** da metade das vezes, a maioria acerta mais que cada uma, e cada vez mais com mais respostas. Se cada uma acerta **menos** da metade, a maioria converge para o erro.

> [!DICA] No simulador [Votação](#/lab/votacao), compare a curva com 65% e com 40% de acerto isolado. O cálculo é exato, com uma simplificação importante: supõe respostas independentes.

Na prática, as respostas de um mesmo modelo **não são independentes**: elas tendem a repetir o mesmo erro, se ele vier de algo que o modelo "acredita". Então:

- votação ajuda contra **erros aleatórios** (uma conta errada aqui, outra ali);
- votação **não** ajuda contra **erros sistemáticos** (uma informação falsa que o modelo sempre repete);
- o custo é multiplicado pelo número de respostas.

## 4. Discordância como sinal

Mesmo sem votar formalmente, **discordância entre respostas** é uma informação valiosa: se 3 respostas dão 3 resultados diferentes, o problema é difícil para o modelo e merece conferência humana ou outra ferramenta (calculadora, fonte oficial).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A autocrítica funciona melhor com:
+ critérios explícitos para avaliar o texto
- o pedido "melhore"
- muitas rodadas seguidas
- textos sem rascunho
> Critérios levam a correções, não a mudanças aleatórias.

? Autocrítica verifica bem fatos que o modelo não conhece?
- sim, sempre
+ não: para fatos, compare com a fonte
- sim, se houver 3 rodadas
- só em inglês
> Uma especificação inventada pode ser avaliada como correta.

? Autoconsistência é:
- revisar o texto uma vez
+ gerar várias respostas e escolher a mais frequente
- pedir a mesma resposta em outro idioma
- usar sempre temperatura zero
> Votação entre respostas independentes.

? Se cada resposta acerta 40% das vezes, votar entre muitas respostas:
- melhora o acerto
+ piora o acerto: a maioria converge para o erro
- não muda nada
- garante 100%
> Votar só ajuda acima de 50%.

? A votação ajuda menos contra:
- erros aleatórios de conta
+ erros sistemáticos que o modelo sempre repete
- respostas diferentes a cada vez
- classificações ambíguas
> Respostas de um mesmo modelo não são independentes.
```

## 5. Exercícios

**1.** Escreva critérios de autocrítica para um e-mail de cobrança.

<details>
<summary>Ver solução</summary>

(a) Pedido e prazo no primeiro parágrafo; (b) valor e referência corretos, conforme a fatura; (c) tom cordial e firme, sem ameaças que a empresa não vai cumprir; (d) até 120 palavras; (e) próximo passo claro.

</details>

**2.** Com 70% de acerto isolado, a maioria de 3 respostas acerta quanto? (Dica: a maioria acerta se pelo menos 2 das 3 acertam.)

<details>
<summary>Ver solução</summary>

$P = 3 \times 0{,}7^2 \times 0{,}3 + 0{,}7^3 = 0{,}441 + 0{,}343 = 0{,}784$, ou seja, cerca de 78%, supondo respostas independentes.

</details>

**3.** Três respostas para a mesma conta deram R$ 1.240, R$ 1.420 e R$ 1.240. O que você faz?

<details>
<summary>Ver solução</summary>

A maioria indica R$ 1.240, mas a discordância mostra que o problema é propenso a erro. Para um valor que importa, refaça a conta numa calculadora ou planilha em vez de confiar só na votação.

</details>
