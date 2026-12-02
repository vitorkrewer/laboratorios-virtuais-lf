# Prazos: por que a IA não conta por você

Perder um prazo é um dos erros mais graves da advocacia, e contar prazo é justamente uma tarefa em que modelos de linguagem falham: dependem de calendário, feriados locais, suspensões e regras de início que mudam com a forma de intimação. Este capítulo revisa as regras básicas e mostra onde a IA ajuda (e onde não).

> [!DICA] **Parte 2 · Na rotina.** Ao terminar, você vai conseguir:
> - **aplicar** as regras de contagem do CPC e da CLT;
> - **identificar** o que muda o início e o fim de um prazo;
> - **usar** a IA para organizar a agenda, nunca como calendário.

> [!INTUIÇÃO] **Pense antes de ler.** A IA disse que o prazo de 15 dias úteis termina numa sexta-feira. O que ela pode não saber? Guarde para a seção 3.

## 1. As regras básicas

**Processo civil (CPC):**

- na contagem de prazo em dias, computam-se **só os dias úteis** (art. 219), para prazos processuais;
- exclui-se o dia do começo e inclui-se o do vencimento (art. 224);
- o prazo é prorrogado para o primeiro dia útil seguinte se começar ou vencer em dia sem expediente forense, com expediente reduzido ou com indisponibilidade do sistema (art. 224, § 1º);
- no Diário de Justiça eletrônico, considera-se publicada a decisão no **primeiro dia útil seguinte ao da disponibilização**, e o prazo começa no primeiro dia útil seguinte ao da publicação (art. 224, §§ 2º e 3º);
- os prazos ficam **suspensos de 20 de dezembro a 20 de janeiro** (art. 220);
- há prazos em dobro em hipóteses legais, como para a Fazenda Pública (art. 183), a Defensoria (art. 186) e o Ministério Público (art. 180).

**Processo do trabalho (CLT):** os prazos são contados em **dias úteis**, com exclusão do dia do começo e inclusão do vencimento (art. 775), e também ficam suspensos de 20 de dezembro a 20 de janeiro (art. 775-A).

**Juizados Especiais:** os prazos processuais também são contados em dias úteis.

## 2. O que muda a conta

| Fator | Por que importa |
|---|---|
| forma da intimação | DJe, portal eletrônico, carta, oficial de justiça: cada uma tem marco inicial próprio (CPC, art. 231) |
| feriados **nacionais** | fixos e móveis, previstos em lei |
| feriados **locais** e pontos facultativos | dependem do município, do estado e de atos do tribunal |
| suspensões e indisponibilidades | portarias do tribunal, falhas do sistema |
| prazo em dobro | Fazenda Pública, Defensoria, Ministério Público e outras hipóteses legais |

> [!ATENÇÃO] No recurso, o feriado local precisa ser **comprovado** pelo recorrente (CPC, art. 1.003, § 6º). Guarde o ato do tribunal que suspendeu o expediente.

## 3. Por que não perguntar à IA

Resposta do "Pense antes de ler": ela pode não saber **o feriado municipal, a portaria do tribunal, a indisponibilidade do sistema, a data exata da disponibilização** e até o calendário do ano (o modelo não "olha" para um calendário quando responde). Além disso, modelos de linguagem erram contas simples de datas.

Use, na ordem:

1. o **sistema de controle de prazos** do escritório ou do processo eletrônico;
2. o **calendário oficial** do tribunal (feriados e suspensões do ano);
3. uma conferência por uma **segunda pessoa** nos prazos fatais.

## 4. Onde a IA ajuda

- **organizar a agenda**: "transforme estas 30 intimações em uma tabela com processo, ato, prazo em dias e o que fazer", deixando a data final em branco para o sistema calcular;
- **explicar uma regra** para estudo, com o artigo, para você conferir;
- **montar checklists**: o que verificar antes de considerar um prazo como contado.

> [!DICA] No simulador [Calculadora de prazos](#/lab/prazos), conte um prazo em dias úteis com feriados nacionais e a suspensão de fim de ano, e veja o que muda com cada regra. Ele serve para estudar: no trabalho, use o calendário do seu tribunal.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? No CPC, os prazos processuais contados em dias:
- incluem sábados e domingos
+ computam só os dias úteis
- contam o dia da intimação
- não são suspensos no fim do ano
> Art. 219.

? Uma decisão foi disponibilizada no DJe numa segunda-feira (dia útil, sem feriados na semana). O prazo começa:
- na segunda
- na terça
+ na quarta: publicação na terça, início no primeiro dia útil seguinte
- na quinta
> Art. 224, §§ 2º e 3º.

? Entre 20 de dezembro e 20 de janeiro, os prazos:
- correm normalmente
+ ficam suspensos no CPC e na CLT
- são contados em dobro
- só correm na Justiça do Trabalho
> Arts. 220 do CPC e 775-A da CLT.

? Por que não usar a IA para calcular o prazo final?
- porque é proibido pela OAB
+ porque ela pode não saber feriados locais, portarias e a data exata da intimação, e erra contas de datas
- porque prazos não podem ser calculados
- porque a IA sempre soma dias corridos
> Use o sistema e o calendário oficial.

? Num recurso, o feriado local que prorrogou o prazo:
- é presumido pelo tribunal
+ deve ser comprovado pelo recorrente
- não existe para fins processuais
- só vale na Justiça do Trabalho
> Art. 1.003, § 6º.
```

## 5. Exercícios

**1.** Uma intimação foi disponibilizada no DJe numa quinta-feira; sexta é dia útil; a semana seguinte não tem feriados. Em que dia começa um prazo de 5 dias úteis, e em que dia termina?

<details>
<summary>Ver solução</summary>

Publicação: sexta (primeiro dia útil após a disponibilização). Início: segunda (primeiro dia útil após a publicação). Contando segunda (1), terça (2), quarta (3), quinta (4) e sexta (5): termina na sexta da semana seguinte. Confira sempre no calendário do tribunal.

</details>

**2.** Escreva um pedido para a IA organizar 20 intimações sem calcular datas.

<details>
<summary>Ver solução</summary>

"Organize as intimações abaixo numa tabela com: processo, data de disponibilização, ato a praticar, prazo em dias e se é contado em dias úteis, e observações. Deixe a coluna 'data final' em branco: o cálculo será feito no sistema de prazos. Não calcule datas."

</details>
