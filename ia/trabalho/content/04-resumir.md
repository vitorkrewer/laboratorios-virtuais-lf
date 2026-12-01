# Resumir reuniões, documentos e conversas

Resumir é uma das tarefas em que a IA mais economiza tempo, e uma das mais traiçoeiras. Economiza porque lê em segundos o que levaria uma hora. É traiçoeira porque ninguém relê a reunião inteira para conferir o resumo. Este capítulo mostra como pedir resumos que servem para alguma coisa e como checar se são fiéis.

> [!DICA] **Volta 1 · Entender e aplicar.** Ao terminar, você vai conseguir:
> - **pedir** resumos com objetivo e público definidos;
> - **extrair** decisões, pendências e pontos em aberto;
> - **conferir** a fidelidade de um resumo, procurando o que não estava no original.

> [!DICA] **De volta à espiral.** No livro anterior, o [contexto](../dia-a-dia/#/teoria/contexto) tinha quatro peças: situação, público, objetivo e o que já foi tentado. Num resumo, o público e o objetivo decidem quase tudo.

> [!INTUIÇÃO] **Pense antes de ler.** Existe "o resumo certo" de uma reunião? Guarde para a seção 1.

## 1. Resumo para quem e para quê

Resposta do "Pense antes de ler": **não existe um só**. A mesma reunião gera resumos muito diferentes:

| Para | Precisa de | Formato |
|---|---|---|
| quem faltou | o que foi decidido e por quê | texto corrido curto |
| a equipe | quem faz o quê, até quando | tabela de pendências |
| a diretoria | impacto e o que depende dela | 3 a 5 linhas |
| os participantes | registro e próximos passos | e-mail de follow-up |

```bom
Resuma a reunião abaixo para a diretoria, em no máximo 4 linhas: o que muda no prazo, o que depende de decisão deles e o impacto. Use só o que está na transcrição.

"""
[transcrição]
"""
```

> [!DICA] No simulador [Resumo](#/lab/resumo), troque o objetivo e veja o mesmo material virar quatro textos diferentes. Clique num item para ver de que falas ele veio.

## 2. Decisões, pendências e o que ficou em aberto

O formato mais útil para reuniões de trabalho separa três coisas:

- **decisões**: o que foi fechado;
- **pendências**: tarefa, responsável e prazo;
- **em aberto**: o que ficou para depois ou depende de alguém.

Peça explicitamente que a IA escreva "não definido" quando o responsável ou o prazo não foram ditos. Sem isso, ela tende a **preencher** com o que parece provável.

## 3. Fidelidade: o erro que ninguém vê

Um resumo pode errar de três jeitos:

1. **Omitir** algo importante (o mais comum, e o menos grave).
2. **Distorcer**: "a verba deve ser aprovada" vira "a verba foi aprovada".
3. **Inventar**: um item que soa como continuação natural da conversa, mas ninguém disse.

> [!ATENÇÃO] Distorções e invenções são perigosas porque o resumo vira o registro oficial. Daqui a um mês, ninguém vai lembrar o que foi dito, só o que foi escrito.

Como conferir sem reler tudo:

- peça que cada item traga **quem disse** ou o **trecho** de origem;
- confira com atenção **decisões, números, datas e responsáveis**;
- desconfie de itens "redondos demais" que resolvem um problema da reunião.

> [!DICA] No modo "Conferir: há algo inventado?" do simulador, dois itens não estão na transcrição. Encontre-os antes de clicar em "conferir".

## 4. Documentos e conversas longas

Para documentos, a lógica é a mesma, com uma diferença: diga **o que procurar**. "Resuma este contrato" gera um resumo genérico; "liste prazos, multas e obrigações da nossa empresa, com o número da cláusula" gera algo que você usa e confere (capítulo 5).

Para sequências longas de e-mails:

```bom
Esta é uma conversa de e-mails com um cliente. Diga em 5 linhas: o que ele pediu, o que já prometemos, o que está pendente e quem precisa responder agora.
```

## 5. Transcrição automática

Muitas ferramentas de videoconferência transcrevem e resumem reuniões automaticamente. Três cuidados:

- **avise** os participantes de que a reunião está sendo gravada ou transcrita, e siga a política da empresa;
- a transcrição erra **nomes, números e termos técnicos**: confira esses itens no resumo;
- reuniões sensíveis (pessoas, demissões, negociações) podem não ser lugar para transcrição automática.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O que mais melhora um resumo de reunião?
- pedir que seja detalhado
+ dizer para quem é e para que vai servir
- colar a transcrição duas vezes
- pedir em tópicos sempre
> Público e objetivo decidem o resumo.

? Num resumo para a equipe, o formato mais útil costuma ser:
+ decisões, pendências com responsável e prazo, e o que ficou em aberto
- um texto corrido longo
- só a primeira frase da reunião
- uma lista de participantes
> Quem faz o quê, até quando.

? "A verba deve ser aprovada" virou "a verba foi aprovada" no resumo. Esse erro é:
- uma omissão
+ uma distorção
- uma melhoria
- uma tradução
> O sentido mudou.

? Para não deixar a IA preencher lacunas, peça que:
- invente o que faltar
+ escreva "não definido" quando prazo ou responsável não foram ditos
- deixe a tabela vazia
- use datas aproximadas
> Sem essa instrução, ela completa com o provável.

? Ao usar transcrição automática de reuniões:
- não é preciso avisar ninguém
+ avise os participantes e confira nomes, números e termos técnicos
- confie nos números transcritos
- use sempre em reuniões sobre pessoas
> Transparência e conferência.
```

## 6. Exercícios

**1.** Escreva o pedido de resumo de uma reunião de planejamento para um colega que vai assumir o projeto.

<details>
<summary>Ver solução</summary>

"Resuma a reunião abaixo para um colega que vai assumir o projeto e não participou de nenhuma reunião anterior. Explique o objetivo do projeto, as decisões tomadas e por quê, as pendências com responsável e prazo e os riscos mencionados. Use só o que está na transcrição; se algo não foi definido, escreva 'não definido'."

</details>

**2.** Um resumo diz "O cliente aceitou o novo prazo". Que pergunta você faria antes de registrar isso?

<details>
<summary>Ver solução</summary>

"Em que trecho o cliente aceitou?" Se não houver uma fala clara de aceite (e não só um "vamos ver"), o item é uma distorção e deve ir para "em aberto".

</details>

**3.** Por que pedir "quem disse" em cada item ajuda a conferir?

<details>
<summary>Ver solução</summary>

Porque você confere cada item procurando só aquela fala, em vez de reler tudo. Itens sem origem identificável são candidatos a invenção.

</details>
