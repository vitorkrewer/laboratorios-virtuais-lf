# Contexto: quem, para quem e para quê

Duas pessoas pedem "um texto sobre alimentação saudável". Uma é nutricionista preparando um folheto para uma clínica; a outra é mãe querendo convencer o filho de 12 anos a comer verduras. O pedido é igual, a resposta ideal é completamente diferente. O que separa as duas é o **contexto**, e esta volta começa por ele.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **incluir** as quatro peças de contexto: situação, público, objetivo e o que já tentou;
> - **separar** o contexto útil do que não muda nada;
> - **usar** as instruções personalizadas do seu assistente para não repetir o básico.

> [!DICA] **De volta à espiral.** No capítulo 2, o contexto era "a sua situação". Agora ele ganha partes: para **quem** é a resposta e **para quê** ela serve.

> [!INTUIÇÃO] **Pense antes de ler.** Você pede um e-mail para a escola do seu filho. Sem dizer o motivo da falta, a IA escreve um e-mail com o motivo. Que motivo? Guarde para a seção 3.

## 1. As quatro peças do contexto

| Peça | Pergunta | Exemplo |
|---|---|---|
| **Situação** | o que está acontecendo? | "minha filha vai faltar três dias por uma cirurgia simples" |
| **Público** | quem vai ler ou usar? | "a coordenadora da escola" |
| **Objetivo** | o que seria sucesso? | "quero saber como ela repõe a prova de quinta" |
| **O que já tentei** | o que não funcionou? | "já falei com a professora, mas ela pediu que eu escrevesse à coordenação" |

O **objetivo** é a peça mais esquecida e uma das mais poderosas. "Um e-mail para a escola" pode querer justificar a falta, pedir reposição, reclamar ou agradecer. Dizer o objetivo faz a IA organizar a resposta em torno dele.

> [!DICA] No simulador [Monte um prompt](#/lab/anatomia), escolha "E-mail para a escola", ligue só "Contexto" e depois acrescente "Objetivo". Repare que a segunda parte do e-mail muda de "peço que a falta seja justificada" para um pedido concreto de reposição.

## 2. O público muda tudo

O mesmo conteúdo pode ser explicado de jeitos muito diferentes. Dizer quem vai ler é o atalho mais curto para acertar vocabulário, tamanho e exemplos.

```bom
Explique o que é a taxa Selic para meu pai, de 70 anos, que tem dinheiro na poupança e quer saber se deveria mudar. Sem jargão.
```

```bom
Explique o que é a taxa Selic para uma turma de 1º ano de Administração, com um exemplo numérico e os termos técnicos certos.
```

> [!ATENÇÃO] O primeiro pedido envolve uma decisão financeira. A IA pode explicar o conceito e as perguntas a fazer, mas a decisão deve considerar a situação completa e, se possível, a orientação de um profissional.

## 3. Sem contexto, a IA completa sozinha

Resposta do "Pense antes de ler": ela **inventa um motivo plausível**, porque um e-mail de falta "costuma" ter um. Pode ser doença, viagem, consulta. E mesmo quando você dá o motivo de forma genérica ("cirurgia simples"), ela pode enfeitar com detalhes que você nunca deu, como o tipo de cirurgia.

Isso é a alucinação do capítulo 4 aparecendo num lugar inesperado: no **seu próprio texto**. Por isso vale reler qualquer texto que vai sair com o seu nome e, quando importar, dizer explicitamente o que **não** incluir:

```bom
Não cite detalhes médicos e não acrescente informações que eu não dei.
```

> [!DICA] No simulador, com o e-mail, desligue "Limites" e leia o aviso em vermelho embaixo da resposta.

## 4. Contexto útil e contexto que pesa

Nem tudo o que é verdade é útil. Pergunte-se: **essa informação muda a resposta?**

| Pedido: "sugira um presente" | Muda a resposta? |
|---|---|
| para minha sogra, de 65 anos | sim |
| ela adora jardinagem e lê romances policiais | sim |
| até R$ 150 | sim |
| eu a conheci em 2009, num casamento | não |
| comprei um vaso para ela no ano passado | sim: evite repetir |

## 5. Contexto que vale para sempre

Muitos assistentes têm um lugar para **instruções personalizadas** ou **preferências**: um texto que vale para todas as conversas. É o lugar para o contexto que não muda:

```prompt
Moro em Belo Horizonte, sou professora do ensino fundamental e tenho dois filhos (8 e 12 anos). Prefiro respostas curtas, em português do Brasil, com listas quando houver passos. Quando não tiver certeza de algo, diga.
```

> [!ATENÇÃO] Coloque ali só o que você não se importa que fique guardado. Nada de documentos, endereço completo, dados de saúde ou financeiros (capítulo 12).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual peça do contexto responde "o que seria sucesso?"
- situação
- público
+ objetivo
- formato
> O objetivo organiza a resposta.

? Para explicar um assunto do jeito certo, o atalho mais curto é:
+ dizer quem vai ler
- pedir "explique bem"
- pedir um texto longo
- usar palavras difíceis no pedido
> O público define vocabulário, tamanho e exemplos.

? Sem o motivo da falta, a IA escreve um e-mail para a escola:
- recusando a tarefa
+ com um motivo inventado, porque e-mails assim costumam ter um
- sempre sem motivo
- pedindo seu CPF
> Ela completa as lacunas com o que é provável.

? Qual informação muda a sugestão de presente?
- o ano em que você conheceu a pessoa
+ o orçamento e os gostos da pessoa
- a cor do seu carro
- o nome do seu bairro
> Pergunte: essa informação muda a resposta?

? Instruções personalizadas servem para:
- guardar senhas
+ dar o contexto fixo que vale para todas as conversas
- desligar a IA
- mudar o idioma do celular
> Assim você não repete o básico a cada vez.
```

## 6. Exercícios

**1.** Complete com as quatro peças de contexto: "Escreva uma mensagem para o meu vizinho sobre o barulho."

<details>
<summary>Ver solução</summary>

Por exemplo: "Meu vizinho de cima arrasta móveis depois da meia-noite quase todo dia (situação). A mensagem é para ele mesmo, que é simpático e com quem me dou bem (público). Quero que ele mude o horário sem ficar chateado (objetivo). Já comentei de passagem no elevador, mas não mudou nada (o que já tentei). Escreva em tom cordial, curto, para WhatsApp."

</details>

**2.** Escreva dois pedidos para explicar "o que é inflação": um para uma criança de 9 anos e outro para uma reunião de condomínio que vai discutir reajuste da taxa.

<details>
<summary>Ver solução</summary>

Criança: "Explique o que é inflação para uma criança de 9 anos, com um exemplo de figurinhas ou lanche, em até 4 frases." Condomínio: "Explique em 1 minuto de fala o que é inflação e por que ela justifica reajustes de contas fixas, para uma reunião de condomínio. Linguagem simples, sem defender um valor específico."

</details>

**3.** Escreva suas próprias instruções personalizadas em até 4 linhas, sem dados sensíveis.

<details>
<summary>Ver solução</summary>

Resposta pessoal. Um bom texto diz em que cidade ou região você está (sem endereço), sua ocupação ou área de interesse, como prefere as respostas (tamanho, formato, tom) e pede para a IA avisar quando não tiver certeza.

</details>
