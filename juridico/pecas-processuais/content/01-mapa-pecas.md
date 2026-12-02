# O mapa das peças: qual peça, em que momento

Antes de redigir, é preciso saber **qual** peça. A escolha depende de três perguntas: em que **fase** o processo está, a que **ato** você responde (citação, decisão interlocutória, sentença) e em que **justiça e rito** o caso tramita. Este capítulo monta esse mapa para o processo civil e o processo do trabalho, e mostra o esqueleto comum a quase todas as peças.

> [!DICA] **Parte 1 · Processo civil.** Ao terminar, você vai conseguir:
> - **identificar** a peça cabível a partir da fase e do ato;
> - **reconhecer** a estrutura comum das peças;
> - **pedir** à IA a estrutura certa, com os requisitos do rito.

> [!INTUIÇÃO] **Pense antes de ler.** O juiz indeferiu um pedido de tutela de urgência no meio do processo. Cabe apelação? Guarde para a seção 2.

## 1. Três perguntas

| Pergunta | Exemplos de resposta |
|---|---|
| **fase** | postulatória, saneamento, instrução, sentença, recurso, cumprimento ou execução |
| **ato** | citação, decisão interlocutória, sentença, acórdão, intimação para se manifestar |
| **justiça e rito** | estadual ou federal (procedimento comum, Juizado Especial), do trabalho (ordinário, sumaríssimo) |

## 2. O mapa

| Situação | Processo civil (CPC) | Processo do trabalho (CLT) |
|---|---|---|
| iniciar a ação | petição inicial (arts. 319 e 320) | reclamação trabalhista (art. 840) |
| responder à ação | contestação, 15 dias (art. 335) | contestação, até a audiência (art. 847) |
| responder à contestação | réplica, 15 dias (arts. 350 e 351) | manifestação sobre a defesa e os documentos |
| decisão interlocutória | agravo de instrumento, nas hipóteses do art. 1.015 | em regra, irrecorrível de imediato |
| sentença | apelação, 15 dias (art. 1.009) | recurso ordinário, 8 dias (art. 895) |
| omissão, contradição, obscuridade ou erro material | embargos de declaração, 5 dias (art. 1.022) | embargos de declaração, 5 dias (art. 897-A) |
| acórdão de tribunal | recurso especial ou extraordinário | recurso de revista, 8 dias (art. 896) |
| cobrar o que foi decidido | cumprimento de sentença (art. 523) | execução trabalhista |
| título extrajudicial | execução (art. 784) e embargos à execução (art. 914) | |

Resposta do "Pense antes de ler": **não**. Contra decisão interlocutória que versa sobre tutela provisória cabe **agravo de instrumento** (art. 1.015, I). Apelação é contra sentença.

> [!ATENÇÃO] Os prazos acima são contados em **dias úteis** e podem ser em dobro em hipóteses legais. Confira sempre a redação vigente no Planalto e o calendário do tribunal.

## 3. O esqueleto comum

Quase toda peça segue esta ordem:

1. **endereçamento**: a quem se dirige (juízo de primeiro grau, tribunal, relator);
2. **identificação**: número do processo e qualificação das partes (completa na inicial, resumida nas demais);
3. **nome da peça** e fundamento legal;
4. **síntese** (fatos ou o que foi decidido);
5. **preliminares**, quando houver;
6. **mérito**, em tópicos que ligam fato, norma e conclusão;
7. **pedidos** (ou requerimentos), certos e determinados;
8. **provas** e documentos;
9. **valor da causa** (na inicial);
10. **fecho**: local, data, advogado e número de inscrição.

## 4. Pedir a estrutura à IA

```prompt
Monte o esqueleto de uma [PEÇA] em [JUSTIÇA E RITO], respondendo a [ATO].
Para cada seção: o que deve conter e o requisito legal, com o artigo (marque [VERIFICAR] os que não tiver certeza).
Não escreva o texto ainda. Não cite julgados.
```

> [!DICA] No simulador [Qual é a peça?](#/lab/qual), treine a identificação da peça cabível em situações civis e trabalhistas.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Contra decisão interlocutória que indefere tutela de urgência no processo civil cabe:
- apelação
+ agravo de instrumento
- recurso ordinário
- réplica
> Art. 1.015, I.

? O prazo da apelação no CPC é de:
- 5 dias úteis
- 8 dias úteis
+ 15 dias úteis
- 30 dias corridos
> Art. 1.003, § 5º.

? Contra a sentença na Justiça do Trabalho cabe:
- apelação
+ recurso ordinário, em 8 dias
- agravo de instrumento
- recurso inominado
> Art. 895 da CLT.

? Embargos de declaração servem para:
- rediscutir provas
+ corrigir omissão, contradição, obscuridade ou erro material
- substituir a apelação
- pedir tutela de urgência
> Art. 1.022 do CPC; art. 897-A da CLT.

? Qual seção existe na petição inicial e normalmente não aparece nas demais peças?
- pedidos
+ valor da causa
- mérito
- fecho
> Arts. 291 e 319, V.
```

## 5. Exercícios

**1.** Qual a peça? (a) o réu foi citado numa ação de cobrança, procedimento comum; (b) saiu a sentença trabalhista, contrária ao seu cliente empregador; (c) a sentença cível não analisou um dos pedidos.

<details>
<summary>Ver solução</summary>

(a) Contestação, 15 dias úteis (CPC, art. 335). (b) Recurso ordinário, 8 dias úteis (CLT, art. 895), com depósito recursal e custas quando exigidos. (c) Embargos de declaração por omissão, 5 dias úteis (CPC, art. 1.022, II), que interrompem o prazo para outros recursos (art. 1.026).

</details>

**2.** Escreva o pedido de estrutura para um recurso ordinário trabalhista.

<details>
<summary>Ver solução</summary>

"Monte o esqueleto de um recurso ordinário trabalhista (CLT, art. 895), contra sentença de vara do trabalho, rito ordinário: petição de interposição dirigida ao juízo de origem, razões dirigidas ao TRT, pressupostos (tempestividade, preparo com depósito recursal e custas, representação), tópicos de mérito e pedido de reforma. Indique o artigo de cada requisito e marque [VERIFICAR] os que não tiver certeza. Não escreva o texto nem cite julgados."

</details>
