# O que é (e o que não é) um assistente de IA

ChatGPT, Claude, Gemini, Copilot, Meta AI: os nomes mudam, mas por trás de todos está o mesmo tipo de programa, um **modelo de linguagem**. Antes de aprender a pedir bem, vale entender o que ele faz de fato. Isso explica por que às vezes ele acerta de forma impressionante e às vezes erra com toda a confiança.

> [!DICA] **Volta 1 · Lembrar e entender.** Ao terminar, você vai conseguir:
> - **explicar** em uma frase o que um modelo de linguagem faz;
> - **diferenciar** um assistente de IA de um buscador e de uma pessoa;
> - **reconhecer** para que ele é bom e onde ele costuma falhar.

> [!INTUIÇÃO] **Pense antes de ler.** Se você perguntar a mesma coisa duas vezes, receberá a mesma resposta? Guarde sua aposta para a seção 3.

## 1. Um completador de textos muito treinado

Pense no teclado do celular que sugere a próxima palavra. Você escreve "bom" e ele sugere "dia". Um modelo de linguagem faz algo parecido, só que numa escala enorme: foi treinado com uma quantidade gigantesca de textos (livros, sites, artigos, código) e aprendeu padrões de como as palavras costumam se seguir.

> [!DEFINIÇÃO] Um **modelo de linguagem** é um programa que, dado um texto, calcula quais continuações são mais prováveis e gera a resposta **um pedaço por vez**, cada pedaço escolhido a partir de tudo o que veio antes.

Com treino suficiente, "prever a próxima palavra" vira algo surpreendentemente capaz: o modelo resume, traduz, explica, escreve código, organiza ideias. Mas a mecânica de base continua a mesma, e ela explica quase tudo o que você vai ver neste livro.

> [!DICA] No simulador [Próxima palavra](#/lab/temperatura), escolha "O céu está…" e clique em "próximo pedaço" algumas vezes. As barras mostram as chances de cada continuação.

## 2. O que ele não é

| Ele **não** é | Por quê | Consequência |
|---|---|---|
| um buscador | não consulta uma lista de páginas a cada pergunta (a não ser quando o serviço tem busca na web ligada) | pode não saber de fatos recentes, e não "acha" a resposta: gera |
| um banco de respostas prontas | cada resposta é montada na hora | duas respostas para a mesma pergunta podem ser diferentes |
| uma pessoa | não tem experiências, intenções nem memória de você entre conversas, a menos que o serviço tenha um recurso de memória ligado | não "sabe" quem você é nem do que você precisa, a não ser que você diga |
| um oráculo | aprendeu de textos que têm erros, opiniões e lacunas | pode errar, e erra no mesmo tom confiante com que acerta |

Muitos serviços hoje juntam o modelo com outras ferramentas: busca na web, leitura de arquivos, calculadora, memória de conversas anteriores. Isso ajuda muito, mas não muda a regra principal deste livro: **a resposta é gerada, e por isso precisa ser lida com atenção.**

## 3. Por que a resposta muda

Resposta do "Pense antes de ler": **em geral, não**. A cada passo o modelo tem várias continuações possíveis, cada uma com uma probabilidade, e **sorteia** uma delas, dando mais chance às mais prováveis. Um sorteio diferente no começo leva a uma frase diferente, que leva a um texto diferente. Isso é útil para ideias criativas (peça de novo e ganhe outras opções) e é um alerta para fatos: se duas respostas discordam, ao menos uma está errada.

> [!EXEMPLO] Pergunte duas vezes "me dê um nome para um gato laranja". Você pode receber "Laranjinha" numa e "Cenoura" na outra. As duas são boas. Agora pergunte duas vezes a data de um evento histórico pouco conhecido: se as datas forem diferentes, você acabou de descobrir que precisa conferir.

## 4. Para que ele é bom

Um bom jeito de pensar é: o assistente é ótimo com **linguagem** e razoável com **conhecimento geral**, e exige cuidado com **fatos específicos**.

- **Muito bom:** reescrever, resumir, mudar o tom, organizar ideias soltas em tópicos, explicar um conceito de outro jeito, dar ideias, traduzir, criar perguntas de estudo.
- **Bom, com conferência:** explicar assuntos conhecidos, sugerir passos de um plano, comparar opções, ajudar com contas simples.
- **Arriscado sem conferência:** datas, números, nomes, citações, leis, doses de remédio, links, referências bibliográficas, fatos recentes.

> [!ATENÇÃO] Para saúde, dinheiro, questões jurídicas e segurança, use a IA para **entender** e **preparar perguntas**, e decida com um profissional e com fontes oficiais.

## 5. Prompt: a palavra que dá nome a tudo

O texto que você escreve para o assistente se chama **prompt** (lê-se "prômpt"). Pode ser uma pergunta, um pedido, um texto colado com uma instrução. **Engenharia de prompt** é o nome pomposo para algo simples: escrever pedidos de um jeito que aumente a chance de a resposta servir. O resto deste livro é isso.

```ruim
me fala sobre cachorro
```

```bom
Vou adotar um cachorro e moro em apartamento pequeno. Quais portes e temperamentos combinam melhor com isso? Responda em uma lista curta.
```

O segundo pedido não usa nenhuma "palavra mágica". Ele só diz o que a IA não tinha como adivinhar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um modelo de linguagem gera uma resposta:
- copiando uma resposta pronta de um banco de dados
+ escolhendo um pedaço de texto por vez, a partir de probabilidades
- consultando sempre a Wikipédia
- pensando como uma pessoa
> Ele calcula as continuações mais prováveis e sorteia entre elas.

? Por que a mesma pergunta pode ter respostas diferentes?
- o sistema está com defeito
+ cada pedaço da resposta é sorteado entre os mais prováveis
- a IA mudou de opinião
- alguém editou a resposta
> O sorteio é parte do funcionamento.

? Em qual destas tarefas a IA costuma ser mais confiável?
+ reescrever um texto seu num tom mais gentil
- informar a dose de um remédio para uma criança
- dar o link exato de um documento oficial
- dizer o resultado de um jogo de ontem
> Trabalhar com a linguagem de um texto que você deu é o ponto forte.

? "Prompt" é:
- um tipo de vírus
- o nome de um assistente específico
+ o texto que você escreve para a IA
- a resposta da IA
> Pode ser pergunta, pedido ou texto com instrução.

? Duas respostas da IA dão datas diferentes para o mesmo fato. Isso indica que:
- as duas estão certas
+ pelo menos uma está errada, e é preciso conferir numa fonte confiável
- a IA está sendo criativa
- a data não importa
> Discordância é um sinal de alerta útil.
```

## 6. Exercícios

**1.** Explique a um parente, em duas frases e sem termos técnicos, o que um assistente de IA faz.

<details>
<summary>Ver solução</summary>

Uma possibilidade: "É um programa que leu uma quantidade enorme de textos e aprendeu a continuar frases de um jeito que faz sentido. Ele escreve muito bem, mas às vezes inventa coisas, então tudo o que for fato importante precisa ser conferido."

</details>

**2.** Classifique cada pedido como "muito bom", "bom, com conferência" ou "arriscado sem conferência": (a) deixar um e-mail mais educado; (b) explicar o que é fotossíntese; (c) dizer o horário de funcionamento de uma loja hoje.

<details>
<summary>Ver solução</summary>

(a) Muito bom: trabalha só com a linguagem do seu texto. (b) Bom, com conferência: assunto conhecido e estável. (c) Arriscado: é um fato específico e atual, que pode ter mudado; confira no site ou no aplicativo da loja.

</details>

**3.** Reescreva o pedido "fala sobre viagem" acrescentando duas informações que a IA não tem como adivinhar.

<details>
<summary>Ver solução</summary>

Por exemplo: "Vou viajar com dois filhos pequenos para a praia em julho, de carro, por 5 horas. Que cuidados e o que levar para a viagem ficar tranquila?" Entraram: quem viaja, para onde, quando e como.

</details>
