# Atendimento e comunicação com clientes

No atendimento, a IA pode sugerir respostas, organizar perguntas frequentes e até conversar diretamente com clientes num chat. É onde ela mais economiza tempo e onde um erro aparece mais rápido: cada resposta sai em nome da empresa. Este capítulo mostra como usar IA no atendimento sem prometer o que não pode e sem perder o tom humano.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **criar** respostas padrão com regras do que pode e do que não pode ser oferecido;
> - **ajustar** o tom para clientes irritados sem soar robótico;
> - **explicar** por que a empresa responde pelo que a IA escreve ao cliente.

> [!DICA] **De volta à espiral.** No capítulo 8, o modelo de resposta a cliente tinha a regra "ofereça apenas estas soluções". Aqui você entende por que essa regra é a mais importante do atendimento.

> [!INTUIÇÃO] **Pense antes de ler.** O chatbot de uma empresa informou a um cliente uma regra de reembolso que não existe. A empresa precisa cumprir? Guarde para a seção 3.

## 1. Onde a IA ajuda no atendimento

- **Sugerir respostas** que o atendente revisa antes de enviar (o uso mais seguro).
- **Classificar** mensagens por assunto e urgência.
- **Resumir** o histórico de um cliente antes de responder.
- **Montar e atualizar** a base de perguntas frequentes.
- **Atender direto** no chat, com regras e saída para um humano.

Estudos com atendentes que usaram sugestões de IA mostraram ganho de produtividade, maior para os menos experientes: a IA espalha pela equipe o jeito de responder dos melhores atendentes.

## 2. Tom: empatia sem roteiro

Clientes irritados percebem respostas genéricas. Diga à IA o que fazer **e** o que evitar:

```bom
Responda ao cliente abaixo. Ele está irritado com razão: o pedido atrasou duas vezes. Reconheça o problema na primeira frase, sem desculpas genéricas. Diga o que vamos fazer e quando. Evite: "lamentamos o transtorno", "sua satisfação é nossa prioridade", "estamos à disposição". Até 90 palavras.
```

> [!DICA] No simulador [E-mail](#/lab/email), escolha "Recusar pedido do cliente" e compare a firmeza suave com a equilibrada: a versão suave parece gentil, mas deixa o cliente sem saber o que pode ter.

## 3. O que a IA promete, a empresa cumpre

Resposta do "Pense antes de ler": em muitos casos, **sim**. Num caso de 2024, um tribunal no Canadá decidiu que uma companhia aérea tinha de honrar uma informação errada sobre desconto que o chatbot dela deu a um passageiro; o argumento de que o chatbot "era responsável pelos próprios atos" não foi aceito. No Brasil, o Código de Defesa do Consumidor estabelece que a oferta feita ao consumidor obriga o fornecedor.

> [!ATENÇÃO] Toda resposta ao cliente, escrita por pessoa ou por IA, é comunicação da empresa. Prazos, valores, descontos, garantias e exceções só podem ser prometidos se estiverem aprovados.

Regras essenciais para qualquer modelo ou chatbot de atendimento:

1. **Ofereça apenas** soluções de uma lista aprovada.
2. **Nunca prometa** prazos, valores ou exceções fora dessa lista.
3. **Quando não souber,** diga que vai verificar e encaminhe a uma pessoa.
4. **Passe para um humano** em casos de reclamação grave, ameaça de processo, saúde, segurança ou pedido explícito.

## 4. Perguntas frequentes

A IA ajuda a transformar o histórico de atendimento em uma base de perguntas frequentes:

```prompt
Abaixo estão 50 mensagens de clientes (sem nomes). Agrupe-as por assunto, ordene do mais ao menos frequente e, para os 10 assuntos principais, escreva a pergunta como o cliente faria e um rascunho de resposta com base na política anexa. Marque com [VERIFICAR] qualquer resposta que a política não cubra.
```

Antes de publicar, alguém confere cada resposta com a política e com quem conhece a operação.

## 5. Dados de clientes

Mensagens de clientes têm nomes, telefones, endereços e, às vezes, dados de saúde ou financeiros. Use **ferramentas aprovadas** pela empresa para isso, ou tire os dados pessoais antes de colar (capítulo 11). E avise os clientes quando estiverem falando com um assistente automático.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O uso mais seguro de IA no atendimento é:
+ sugerir respostas que o atendente revisa antes de enviar
- deixar o chatbot prometer o que o cliente pedir
- responder sem nenhuma regra
- apagar reclamações
> A pessoa confere antes de sair em nome da empresa.

? O chatbot da empresa prometeu um desconto que não existe. Em geral:
- a empresa não tem nenhuma responsabilidade
+ a empresa pode ter de honrar, porque a oferta ao consumidor a obriga
- só o fornecedor do chatbot responde
- o cliente perde o direito por ter falado com um robô
> O que a IA promete, a empresa responde.

? Para um cliente irritado, a resposta deve:
- começar com "lamentamos o transtorno"
+ reconhecer o problema concreto, dizer o que será feito e quando
- ser longa e cheia de desculpas
- evitar falar do problema
> Empatia é concreta, não roteiro.

? Quando a IA de atendimento não sabe a resposta, deve:
- inventar uma resposta provável
+ dizer que vai verificar e encaminhar a uma pessoa
- encerrar a conversa
- pedir o CPF
> Escalar é parte do desenho.

? Na base de perguntas frequentes gerada por IA, a marcação [VERIFICAR] serve para:
- enfeitar
+ sinalizar respostas que a política não cobre
- traduzir
- apagar a pergunta
> Lacunas ficam visíveis para quem revisa.
```

## 6. Exercícios

**1.** Escreva as quatro regras do seu atendimento num formato que possa entrar num modelo de prompt.

<details>
<summary>Ver solução</summary>

"Regras: 1. Ofereça apenas: {{solucoes_aprovadas}}. 2. Não prometa prazos, valores ou exceções fora dessa lista. 3. Se não souber, diga que vai verificar e que retornaremos em até {{prazo_retorno}}. 4. Em reclamação grave, menção a processo, saúde ou segurança, responda que um atendente vai assumir o caso."

</details>

**2.** Reescreva sem frases feitas: "Lamentamos o transtorno. Sua satisfação é nossa prioridade. Estamos à disposição."

<details>
<summary>Ver solução</summary>

Por exemplo: "Seu pedido atrasou duas vezes, e isso não deveria ter acontecido. Ele sai hoje do centro de distribuição e chega até quinta. Mandei o código de rastreio por e-mail."

</details>

**3.** Cite três situações em que o chatbot deve passar a conversa para uma pessoa.

<details>
<summary>Ver solução</summary>

Quando o cliente pede para falar com uma pessoa; em reclamações graves ou ameaça de processo; em assuntos de saúde ou segurança; quando a pergunta não está na base e envolve dinheiro ou exceção.

</details>
