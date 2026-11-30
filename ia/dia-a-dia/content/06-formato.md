# Formato, tamanho e tom

A resposta certa no formato errado dá quase o mesmo trabalho que uma resposta errada. Uma lista de compras em texto corrido, um e-mail de três parágrafos quando você queria duas linhas, uma explicação técnica para quem pediu algo simples. Este capítulo mostra como dizer à IA **como** a resposta deve vir.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **escolher** o formato que facilita o uso da resposta (lista, tabela, passos, mensagem pronta);
> - **limitar** o tamanho com números, e não só com "curto";
> - **descrever** o tom com exemplos de uso.

> [!DICA] **De volta à espiral.** No capítulo 2, o formato era a terceira parte do pedido básico. Agora ele se divide em três decisões: **estrutura**, **tamanho** e **tom**.

> [!INTUIÇÃO] **Pense antes de ler.** Pedir "seja breve" e pedir "no máximo 3 frases" dá o mesmo resultado? Guarde para a seção 2.

## 1. Estrutura: pense em onde a resposta vai parar

A melhor estrutura depende do que você vai **fazer** com a resposta.

| Vai usar para... | Peça |
|---|---|
| comparar opções | uma **tabela** com as colunas que importam |
| seguir uma receita ou instalar algo | **passos numerados**, um por linha |
| ir ao mercado | uma **lista** agrupada por seção do mercado |
| mandar no WhatsApp | uma **mensagem pronta**, curta, sem títulos |
| estudar | **tópicos** com uma pergunta de revisão no fim |
| decidir | **prós e contras** e uma recomendação em uma frase |

```bom
Compare três celulares até R$ 1.500 para uma pessoa idosa que quer tela grande e bateria longa. Faça uma tabela com: modelo, tamanho da tela, bateria, ponto forte e ponto fraco. Embaixo, diga em uma frase qual você escolheria e por quê.
```

> [!ATENÇÃO] Preços, modelos e especificações mudam rápido. Uma tabela assim é ponto de partida: confira tudo na loja antes de comprar (capítulo 4).

> [!DICA] No simulador [Monte um prompt](#/lab/anatomia), na "Festa infantil", ligue e desligue "Formato" com o contexto ligado. A mesma informação aparece como texto corrido ou como tabela pronta para imprimir.

## 2. Tamanho: use números

Resposta do "Pense antes de ler": **não**. "Breve" é vago: para a IA, pode ser um parágrafo ou cinco. Números são claros:

- "em no máximo 3 frases";
- "até 100 palavras";
- "5 itens";
- "uma linha por item";
- "um texto que eu leia em voz alta em 1 minuto" (cerca de 130 a 150 palavras).

O modelo não conta palavras com precisão, então o resultado pode passar um pouco. Mas "até 100 palavras" fica muito mais perto de 100 do que "breve".

> [!EXEMPLO] "Resuma este texto" pode devolver meia página. "Resuma este texto em 3 tópicos de uma linha cada" devolve exatamente o que cabe num cartão.

## 3. Tom: diga quem fala com quem

Adjetivos soltos ("profissional", "legal") ajudam pouco. Funciona melhor descrever a **relação**:

| Em vez de | Escreva |
|---|---|
| tom profissional | como um gerente escrevendo a um cliente que reclamou |
| tom legal | como um amigo mandando mensagem para outro |
| tom simples | como se explicasse para alguém de 12 anos |
| tom sério | sem piadas, sem emojis, sem exclamações |

Também vale dizer o que **evitar**: "sem frases motivacionais", "sem jargão", "sem começar com 'Claro!'".

## 4. Juntando as três

```bom
Escreva uma mensagem para o grupo de pais da turma avisando que a festa junina mudou de sábado para domingo, às 15h, no mesmo local. Tom: simpático e direto, como uma mãe falando com outros pais. Formato: mensagem de WhatsApp, sem títulos. Tamanho: até 3 linhas, no máximo um emoji.
```

```resposta
Oi, pessoal! A festa junina mudou para domingo, às 15h, no mesmo lugar de sempre. 🌽 Avisem quem não está no grupo, por favor!
```

## 5. Formatos especiais que você pode pedir

- **Perguntas antes da resposta:** "Antes de responder, me faça até 3 perguntas sobre o que faltar." Ótimo quando você não sabe o que informar.
- **Várias versões:** "Me dê 3 versões: uma formal, uma neutra e uma descontraída."
- **Lista de verificação:** "Transforme isto num checklist com caixas para marcar."
- **Texto para copiar:** "Só o texto final, sem comentários antes ou depois."

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Para comparar três planos de internet, o formato mais útil costuma ser:
- um texto corrido
+ uma tabela com as características lado a lado
- um poema
- uma única frase
> Tabelas facilitam a comparação.

? Qual pedido de tamanho é mais claro?
- seja breve
- não muito longo
+ no máximo 3 frases
- curtinho, por favor
> Números são inequívocos.

? Para acertar o tom, ajuda mais:
- escrever "tom bom"
+ descrever quem fala com quem
- usar letras maiúsculas
- pedir "seja natural"
> A relação define o jeito de falar.

? "Antes de responder, me faça até 3 perguntas" é útil quando:
+ você não sabe bem o que precisa informar
- você já deu todo o contexto
- você quer uma resposta imediata
- nunca
> A IA aponta o que falta.

? Uma comparação de preços de celulares feita pela IA deve ser:
- usada sem conferir
+ conferida na loja, porque preços e modelos mudam
- ignorada sempre
- impressa e guardada para sempre
> É ponto de partida, não fonte final.
```

## 6. Exercícios

**1.** Reescreva com estrutura, tamanho e tom: "faz um texto pro meu chefe sobre minhas férias".

<details>
<summary>Ver solução</summary>

Por exemplo: "Escreva um e-mail ao meu gestor pedindo férias de 10 a 24 de março. Tom: cordial e objetivo, de funcionário para chefe com quem tenho boa relação. Formato: assunto e um parágrafo. Até 80 palavras."

</details>

**2.** Que formato você pediria para: (a) organizar a mudança de casa; (b) escolher entre duas escolas; (c) um recado na geladeira?

<details>
<summary>Ver solução</summary>

(a) Checklist por semana ou por cômodo. (b) Tabela com critérios e uma frase de recomendação, ou prós e contras. (c) Até 3 linhas, letras grandes, sem detalhes.

</details>

**3.** Quantas palavras deve ter um texto para ser lido em voz alta em 2 minutos, mais ou menos?

<details>
<summary>Ver solução</summary>

Falando em ritmo calmo, entre 130 e 150 palavras por minuto: cerca de **260 a 300 palavras**.

</details>
