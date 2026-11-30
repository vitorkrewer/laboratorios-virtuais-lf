# Papéis e limites

"Aja como um chef de cozinha", "você é um professor de matemática", "finja que é meu personal trainer". Dar um papel à IA é uma das dicas mais repetidas na internet. Ela funciona, mas não do jeito que muita gente imagina. Este capítulo mostra o que o papel muda, o que ele não muda e por que os **limites** costumam valer mais que o papel.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **usar** papéis para ajustar foco, vocabulário e jeito de responder;
> - **explicar** por que um papel não transforma a IA num especialista confiável;
> - **escrever** limites claros, incluindo "diga se não souber".

> [!DICA] **De volta à espiral.** No capítulo 6, o tom era "quem fala com quem". O papel é a mesma ideia levada mais longe: define **quem a IA deve ser** na conversa.

> [!INTUIÇÃO] **Pense antes de ler.** Escrever "você é um médico experiente" deixa as respostas sobre saúde mais corretas? Guarde para a seção 2.

## 1. O que um papel muda

Um papel funciona como um atalho de contexto: com poucas palavras, ele sugere vocabulário, prioridades e formato.

| Papel | O que tende a mudar |
|---|---|
| professor paciente | explica por partes, usa exemplos, faz perguntas de checagem |
| revisor rigoroso | aponta problemas em vez de elogiar |
| entrevistador de emprego | faz perguntas difíceis, uma por vez |
| guia de viagem local | sugere lugares menos turísticos, dá dicas práticas |

O papel fica mais útil quando vem com **o que fazer**:

```bom
Aja como um entrevistador de RH para uma vaga de atendente de loja. Faça uma pergunta por vez, espere minha resposta e, depois de cada uma, me dê uma dica curta de como melhorar. Comece.
```

> [!DICA] No simulador [Conversa](#/lab/iteracao), em "Explicar um assunto", peça "papel de professor". Repare que a resposta ganha uma abertura e termina com uma pergunta para você conferir o que entendeu.

## 2. Papel não é diploma

Resposta do "Pense antes de ler": **não necessariamente**. O papel muda o **jeito** da resposta (termos técnicos, estrutura, segurança no tom), mas o conhecimento vem do mesmo modelo, com as mesmas lacunas. Pior: uma resposta "de médico" soa ainda mais confiável, o que torna um erro mais perigoso.

> [!ATENÇÃO] Para saúde, direito, finanças e segurança, use a IA para entender termos, organizar dúvidas e preparar perguntas para o profissional, e não como substituta dele. Um bom pedido nessas áreas é: "Quais perguntas devo levar à consulta sobre...?".

## 3. Limites: o que não pode

Limites dizem à IA o que **evitar**. São ótimos para cortar respostas inúteis ou perigosas.

- **Orçamento e recursos:** "até R$ 200", "só com o que tenho em casa", "sem carro".
- **Restrições:** "sem glúten", "nada com amendoim", "sem exercícios de impacto".
- **Conteúdo:** "não cite marcas", "não invente dados", "não inclua detalhes médicos".
- **Ajuda que você não quer:** "não me dê a resposta do exercício, só dicas".

```bom
Monte um cardápio de jantar para 5 dias para duas pessoas. Limites: até R$ 250 no total, sem carne vermelha, nada que leve mais de 30 minutos e sem forno (o meu quebrou).
```

## 4. "Diga se não souber"

Por padrão, a IA tenta responder sempre: é para isso que foi treinada. Dar **permissão explícita** para não saber ajuda a reduzir invenções:

```prompt
Se você não tiver certeza ou se a informação puder ter mudado, diga isso claramente em vez de chutar.
```

E dá para pedir que ela pergunte antes:

```prompt
Se faltar alguma informação para uma boa resposta, me pergunte antes de responder.
```

> [!EXEMPLO] "Qual o horário do último ônibus da linha 501 hoje?" Com a permissão para não saber, uma boa resposta é: "Não tenho acesso aos horários atualizados; confira no aplicativo da empresa de transporte ou no site da prefeitura."

## 5. Não seja enganado pela concordância

Modelos de linguagem tendem a **concordar com você**: se você diz "acho que meu plano é ótimo, certo?", a resposta tende a confirmar. Isso tem nome em inglês, *sycophancy* (bajulação). Para ter uma opinião útil:

- não diga o que você acha antes de perguntar;
- peça críticas explicitamente: "aponte três problemas neste plano";
- peça os dois lados: "quais os melhores argumentos contra?".

Isso será aprofundado no capítulo 13.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Dar um papel à IA ("aja como professor") muda principalmente:
+ o jeito da resposta: vocabulário, foco e estrutura
- o conhecimento que o modelo tem
- a velocidade da resposta
- nada
> O conhecimento vem do mesmo modelo.

? "Você é um médico experiente" torna a resposta:
- tão confiável quanto uma consulta
+ com cara de especialista, mas com as mesmas lacunas
- sempre errada
- proibida
> E o tom confiante torna o erro mais perigoso.

? Qual é um bom limite para um cardápio?
- faça algo bom
+ até R$ 250 no total e sem carne vermelha
- capriche
- seja criativo
> Limites dizem o que evitar.

? Escrever "se não tiver certeza, diga" serve para:
- deixar a resposta mais longa
+ dar permissão para não chutar, reduzindo invenções
- trocar o idioma
- deixar a IA mais rápida
> Por padrão, ela tenta responder sempre.

? Para receber uma crítica honesta do seu plano:
- comece dizendo que o plano é ótimo
+ peça explicitamente que aponte problemas
- peça elogios
- não mostre o plano
> Modelos tendem a concordar com quem pergunta.
```

## 6. Exercícios

**1.** Escreva um pedido com papel e instruções para treinar uma entrevista de bolsa de estudos.

<details>
<summary>Ver solução</summary>

Por exemplo: "Aja como avaliador de uma bolsa de estudos universitária. Faça 5 perguntas, uma por vez, esperando minha resposta. Depois de cada resposta, dê uma nota de 1 a 5 e uma sugestão concreta. No final, diga meus dois pontos mais fortes e o que mais preciso treinar."

</details>

**2.** Transforme em limites: "quero ideias de passeio, mas não tenho carro, tenho pouco dinheiro e meu filho de 4 anos cansa rápido".

<details>
<summary>Ver solução</summary>

"Sugira passeios para um sábado: sem carro (só ônibus ou a pé), gasto total de até R$ 50, adequados para uma criança de 4 anos, com caminhadas curtas e lugar para sentar."

</details>

**3.** Reescreva para evitar a concordância automática: "Fiz este currículo e acho que ficou perfeito, né?"

<details>
<summary>Ver solução</summary>

"Revise este currículo como um recrutador exigente. Aponte os três maiores problemas e sugira como corrigir cada um. Não comente o que já está bom."

</details>
