# Ideias com método

Peça "10 ideias de nome para uma padaria" e você recebe 10 nomes que mais gente já recebeu: o modelo tende às continuações mais prováveis, e o provável é o óbvio. Para ideias de verdade, a IA funciona melhor com o mesmo método de uma boa sessão de criatividade: **divergir** (muitas opções diferentes), **restringir** (critérios e limites que forçam originalidade) e **convergir** (escolher e melhorar).

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **gerar** opções realmente variadas, evitando as respostas óbvias;
> - **usar** restrições como motor de originalidade;
> - **filtrar** e combinar ideias com critérios.

> [!DICA] **De volta à espiral.** No livro do dia a dia, a [temperatura](../dia-a-dia/#/teoria/por-dentro) espalhava as chances entre continuações. Nos aplicativos você não controla a temperatura, mas pode controlar o pedido, e isso tem efeito parecido.

> [!INTUIÇÃO] **Pense antes de ler.** Pedir "seja criativo" deixa as ideias mais originais? Guarde para a seção 2.

## 1. Divergir: quantidade e variedade

- **Peça muitas** (20, 30) e diga que a maioria será descartada: isso tira o peso de cada ideia.
- **Exija categorias diferentes**: "5 nomes descritivos, 5 com trocadilho, 5 com nome de pessoa, 5 em outra língua".
- **Proíba o óbvio**: "não use as palavras pão, trigo, forno, delícia nem sabor".
- **Peça em rodadas**: "agora 10 ideias que nenhuma das anteriores parece".

## 2. "Seja criativo" não basta

Resposta do "Pense antes de ler": **pouco**. A instrução é vaga demais para mudar as probabilidades de forma útil. O que funciona é **restrição concreta**:

```bom
Sugira 15 nomes para uma padaria de bairro em Belo Horizonte. Regras: no máximo 2 palavras; nenhuma destas palavras: pão, trigo, forno, delícia, sabor, padaria; 5 nomes devem fazer referência a algo de Minas Gerais, 5 a um horário do dia e 5 a um sentimento. Ao lado de cada um, a ideia por trás em 5 palavras.
```

Restrições forçam o modelo a sair do caminho mais provável, como acontece com pessoas em exercícios de criatividade.

> [!DICA] No simulador [Votação](#/lab/votacao), várias respostas sorteadas convergem para a mais comum quando o objetivo é acertar. Para ideias, o raciocínio se inverte: o que você quer é justamente o que **não** é a resposta mais comum.

## 3. Técnicas que funcionam bem com IA

| Técnica | Pedido |
|---|---|
| combinação forçada | "combine o conceito de padaria com o de biblioteca e sugira 5 serviços" |
| inversão | "como faríamos a pior padaria possível? Agora inverta cada item numa ideia" |
| outro público | "como esta padaria seria pensada para idosos? E para quem trabalha à noite?" |
| analogia | "o que uma padaria pode aprender com academias de ginástica?" |
| SCAMPER | substituir, combinar, adaptar, modificar, propor outro uso, eliminar, reorganizar, aplicado a um produto existente |

## 4. Convergir: filtrar com critérios

Depois de divergir, peça ajuda para escolher, mas com **os seus** critérios:

```prompt
Das 30 ideias acima, avalie cada uma de 1 a 5 em: (a) custo para testar em um mês, (b) diferença em relação às padarias do bairro, (c) chance de trazer clientes novos. Mostre só as 5 com maior soma, numa tabela, e para cada uma sugira o teste mais barato possível.
```

> [!ATENÇÃO] Antes de usar um nome comercial, confira se ele já está registrado (no Brasil, no INPI) e se o domínio e os perfis estão disponíveis. A IA não sabe disso e pode sugerir nomes que já existem.

## 5. A sua voz no centro

A IA é ótima para **ampliar** o espaço de opções e péssima para **decidir o que tem a sua cara**. Use-a para sair do bloqueio, testar variações e combinar ideias, e deixe a escolha e o acabamento com você (e com o seu público).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Por que ideias pedidas sem método costumam ser óbvias?
+ o modelo tende às continuações mais prováveis
- o modelo não sabe criar
- faltam palavras em português
- o prompt é curto demais sempre
> O provável é o óbvio.

? O que mais aumenta a originalidade?
- escrever "seja criativo"
+ restrições concretas, como palavras proibidas e categorias obrigatórias
- pedir menos ideias
- pedir em inglês
> Restrições tiram o modelo do caminho mais provável.

? O método recomendado tem três fases:
+ divergir, restringir e convergir
- copiar, colar e enviar
- perguntar, votar e decidir
- resumir, traduzir e revisar
> Muitas opções, limites, depois escolha.

? Na fase de convergir, a escolha deve se basear:
- no gosto do modelo
+ nos seus critérios explícitos
- na ideia mais longa
- na primeira ideia
> A decisão é sua.

? Antes de adotar um nome comercial sugerido pela IA, você deve:
- usar direto
+ conferir registro, domínio e perfis disponíveis
- pedir outro nome igual
- registrar sem pesquisar
> A IA não sabe o que já está registrado.
```

## 6. Exercícios

**1.** Escreva um pedido com restrições para gerar 12 ideias de atividade para a festa de fim de ano da empresa.

<details>
<summary>Ver solução</summary>

"Sugira 12 atividades para a festa de fim de ano de uma empresa de 40 pessoas. Regras: nada de amigo secreto, karaokê ou bingo; 4 atividades para quem não gosta de se expor, 4 em equipe e 4 que envolvam as famílias; custo de até R$ 30 por pessoa. Para cada uma, o material e o tempo."

</details>

**2.** Aplique a inversão: "como seria o pior atendimento por WhatsApp possível?" e transforme três respostas em boas práticas.

<details>
<summary>Ver solução</summary>

Por exemplo: "demorar horas para responder" → definir tempo máximo de resposta e avisar quando estiver fora do horário; "responder com áudio longo" → texto curto, áudio só se o cliente pedir; "mandar para outro setor sem explicar" → transferir com o resumo do caso e o nome de quem vai atender.

</details>

**3.** Por que pedir "a ideia por trás em 5 palavras" ao lado de cada nome ajuda?

<details>
<summary>Ver solução</summary>

Porque deixa visível o conceito de cada opção, facilita comparar e combinar ideias e ajuda a perceber quando várias sugestões são, na verdade, a mesma ideia com palavras diferentes.

</details>
