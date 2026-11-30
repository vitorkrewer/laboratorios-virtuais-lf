# Mostre um exemplo

Descrever um estilo é difícil. "Descontraído, mas não bobo; carinhoso, mas sem melação" pode significar mil coisas. Mostrar uma mensagem que você escreveu e dizer "assim" resolve em segundos. Exemplos são uma das ferramentas mais fortes que você tem, e funcionam tanto para estilo quanto para formato.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **usar** um ou mais exemplos para fixar estilo e formato;
> - **montar** pedidos com o padrão "entrada → saída";
> - **evitar** que a IA copie o exemplo em vez de imitá-lo.

> [!DICA] **De volta à espiral.** No capítulo 3, mostrar uma mensagem antiga mudou o estilo do convite de uma vez. Agora você aprende a fazer isso de propósito, e com mais de um exemplo.

> [!INTUIÇÃO] **Pense antes de ler.** Você mostra um único exemplo de mensagem de aniversário, que fala de praia. A IA vai escrever as próximas mensagens falando de quê? Guarde para a seção 3.

## 1. Um exemplo para o estilo

```bom
Escreva uma mensagem de bom dia para o grupo da família, no mesmo estilo destas que eu costumo mandar:

"Bom dia, família linda! ☀️ Hoje tem feira, quem quiser alguma coisa me avisa até as 9h!"
"Bom diaaa! 🌧️ Dia de chuva, então nada de varal hoje, hein, mãe?"

Hoje é sexta-feira e vamos pedir pizza à noite.
```

A IA percebe o tamanho, o uso de emoji no começo, a informação prática do dia e o jeito carinhoso. Nenhum adjetivo foi necessário.

> [!DICA] No simulador [Conversa](#/lab/iteracao), escolha "Mensagem no estilo da família" e compare a resposta antes e depois de "mostrar exemplo".

## 2. Exemplos para o formato: entrada → saída

Quando você quer que a IA faça a **mesma transformação** várias vezes, mostre pares de entrada e saída. Esse jeito de pedir se chama, em inglês, *few-shot* ("poucos exemplos").

```bom
Classifique cada gasto numa categoria, seguindo os exemplos.

Padaria Pão Quente R$ 23,50 → Alimentação
Posto Central R$ 180,00 → Transporte
Farmácia São João R$ 47,90 → Saúde

Agora classifique:
Uber R$ 32,40
Supermercado Bom Preço R$ 312,15
Assinatura de streaming R$ 44,90
```

```resposta
Uber R$ 32,40 → Transporte
Supermercado Bom Preço R$ 312,15 → Alimentação
Assinatura de streaming R$ 44,90 → Lazer
```

Repare que a IA criou a categoria "Lazer", que não estava nos exemplos. Se você quer só as suas categorias, diga: "use apenas Alimentação, Transporte, Saúde, Casa e Lazer".

> [!DEFINIÇÃO] Um pedido **sem exemplos** é chamado de *zero-shot*; com um exemplo, *one-shot*; com alguns, *few-shot*. Para tarefas repetitivas com formato fixo, dois ou três exemplos costumam bastar.

## 3. O risco de copiar demais

Resposta do "Pense antes de ler": há uma boa chance de as próximas mensagens também falarem de praia. Com um único exemplo, a IA não sabe o que é **estilo** (que você quer manter) e o que é **conteúdo** (que deve mudar). Três jeitos de evitar:

1. **Varie os exemplos.** Dois ou três exemplos sobre assuntos diferentes deixam claro o que é estilo.
2. **Diga o que imitar.** "Imite o tamanho e o tom, não o assunto."
3. **Dê o conteúdo novo.** "Ela adora cozinhar e acabou de se aposentar."

## 4. Exemplos do que você **não** quer

Às vezes é mais fácil mostrar o erro:

```bom
Escreva uma legenda para a foto do nosso cachorro no parque. Evite legendas como esta, que acho forçadas: "Quando a vida te dá parques, você corre! 🐕✨ #blessed #dogmom #vibes". Prefiro algo curto e engraçado, sem hashtags.
```

Exemplos negativos funcionam melhor quando vêm **junto** de uma descrição do que você quer. Só dizer "não faça assim" deixa a IA sem direção.

## 5. Onde exemplos brilham

- respostas a mensagens no seu jeito de escrever;
- planilhas e listas com formato fixo (gastos, contatos, tarefas);
- perguntas de estudo no estilo da sua prova;
- descrições de produtos para vender na internet, todas com o mesmo padrão.

> [!ATENÇÃO] Se o exemplo tiver dados de outras pessoas (nomes, telefones), troque por dados fictícios antes de colar (capítulo 12).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Para que a IA escreva no seu estilo, o mais eficiente é:
- descrever o estilo com muitos adjetivos
+ mostrar uma ou mais mensagens suas como exemplo
- pedir "no meu estilo" sem mostrar nada
- escrever em maiúsculas
> O exemplo mostra tamanho, tom e jeito ao mesmo tempo.

? "Few-shot" é:
+ um pedido com alguns exemplos de entrada e saída
- um tipo de vírus
- uma resposta curta
- um pedido sem contexto
> Poucos exemplos para fixar a transformação.

? Com um único exemplo sobre praia, a IA tende a:
- ignorar o exemplo
+ falar de praia também, confundindo assunto com estilo
- recusar o pedido
- escrever em inglês
> Varie os exemplos ou diga o que imitar.

? Para evitar que a IA invente categorias novas na classificação:
- mostre só um exemplo
+ diga quais são as únicas categorias permitidas
- peça para ela ser criativa
- não dê exemplos
> Exemplos mostram o padrão; limites fecham as opções.

? Um exemplo negativo funciona melhor quando:
- vem sozinho
+ vem junto da descrição do que você quer
- é muito longo
- está em outro idioma
> Sem direção, a IA só sabe o que evitar.
```

## 6. Exercícios

**1.** Monte um pedido com dois exemplos para transformar nomes de tarefas em mensagens de lembrete curtas.

<details>
<summary>Ver solução</summary>

Por exemplo: "Transforme cada tarefa num lembrete curto, como nos exemplos. 'pagar luz' → 'Não esquece: conta de luz vence hoje! 💡' / 'consulta dentista' → 'Lembrete: dentista hoje às 14h 🦷'. Agora: 'levar o cachorro para vacinar', 'devolver livro da biblioteca'."

</details>

**2.** Você mostrou um exemplo de descrição de um bolo de chocolate para vender e todas as descrições novas falam de chocolate. Corrija o pedido.

<details>
<summary>Ver solução</summary>

Acrescentar: "Imite só o tamanho, a estrutura (nome, sabor, ocasião, preço) e o tom. Cada descrição deve falar apenas do produto indicado." E, se possível, mostrar um segundo exemplo com outro produto, como um pão de mel.

</details>

**3.** Por que trocar nomes e telefones reais por fictícios antes de colar exemplos?

<details>
<summary>Ver solução</summary>

Porque o que você cola pode ficar guardado no serviço e, conforme as configurações, ser revisado ou usado em treinamento. Para mostrar o formato, dados fictícios funcionam igual.

</details>
