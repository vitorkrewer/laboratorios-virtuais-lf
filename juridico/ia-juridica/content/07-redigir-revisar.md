# Redigir e revisar peças com IA

A IA escreve rápido e bem formatado. O risco é aceitar um texto genérico, longo e cheio de fórmulas prontas, com tese fraca e pedidos imprecisos. O caminho que funciona é **dividir**: estrutura primeiro, depois cada parte, e por fim uma revisão com critérios.

> [!DICA] **Parte 2 · Na rotina.** Ao terminar, você vai conseguir:
> - **redigir** uma peça em etapas, com a IA;
> - **manter** o estilo do escritório;
> - **revisar** com uma lista de critérios;
> - **simular** a leitura da parte contrária e do juízo.

> [!INTUIÇÃO] **Pense antes de ler.** Peça inteira num pedido só, ou uma parte por vez: qual dá menos trabalho de revisão? Guarde para a seção 1.

## 1. Em etapas

Resposta do "Pense antes de ler": **uma parte por vez**. Um texto longo gerado de uma vez esconde erros no meio; partes menores são revisadas com atenção.

1. **Estrutura**: peça o esqueleto com títulos, os requisitos legais de cada seção e o que vai em cada uma. Ajuste antes de seguir.
2. **Fatos**: só a partir dos seus fatos comprovados, em ordem cronológica, com remissão aos documentos.
3. **Fundamentos**: um tópico por vez, ligando fato, norma e conclusão.
4. **Pedidos**: certos e determinados, com valores quando exigido, coerentes com a fundamentação.
5. **Revisão**: com critérios (seção 3) e leitura adversarial (seção 4).

## 2. O estilo do escritório

Cole uma peça antiga **anonimizada** que represente bem o estilo e peça: "Siga o estilo deste exemplo: tamanho dos parágrafos, uso de títulos, formalidade, forma de citar documentos. Não copie o conteúdo." Guarde instruções permanentes (estilo, regras de citação, o que nunca fazer) nas **instruções personalizadas** da ferramenta ou num modelo de prompt da equipe.

## 3. Revisão com critérios

```prompt
Revise o rascunho abaixo como um advogado sênior exigente. Para cada problema, cite o trecho e sugira a correção.

Critérios:
1. todo fato tem remissão a documento? algum fato não está nos documentos?
2. a fundamentação liga fato, norma e conclusão em cada tópico?
3. os pedidos são certos e determinados e correspondem à fundamentação?
4. há pedidos sem fundamento ou fundamentos sem pedido?
5. há citações de lei, súmula ou julgado? liste todas para eu conferir na fonte oficial;
6. há repetição, frases vazias ou trechos que um juiz pularia?
7. a peça respeita os requisitos do rito informado?

Não reescreva a peça inteira: só a tabela de problemas e as sugestões.
```

## 4. Leitura adversarial

Peça à IA que leia como a **parte contrária** ("quais os três pontos mais fracos desta peça e como você os atacaria?") e como o **juízo** ("o que falta para deferir cada pedido?"). As respostas não são previsões: são perguntas que você precisa responder antes de protocolar.

> [!DICA] O capítulo 10 aprofunda a revisão adversarial com um roteiro completo.

## 5. O que nunca delegar

- a **escolha da tese** e da estratégia;
- a **decisão** de incluir ou não um pedido;
- a **conferência** de cada citação;
- a **leitura final**, inteira, antes de assinar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual é a primeira etapa ao redigir uma peça com IA?
- pedir a peça completa
+ pedir e ajustar a estrutura
- revisar a ortografia
- escolher a fonte
> Esqueleto antes do texto.

? Para manter o estilo do escritório, o mais eficaz é:
- pedir "estilo profissional"
+ colar uma peça antiga anonimizada e pedir que siga a forma, sem copiar o conteúdo
- usar sempre a mesma ferramenta
- escrever em caixa alta
> Exemplo mostra o estilo.

? Na revisão com critérios, o que fazer com as citações encontradas?
- apagar todas
+ listar para conferir na fonte oficial
- pedir que a IA confirme
- trocar por citações mais recentes
> Conferência humana.

? A leitura adversarial serve para:
- prever a sentença
+ levantar fraquezas que você precisa resolver antes de protocolar
- substituir a revisão
- aumentar o tamanho da peça
> Perguntas, não previsões.

? Qual destas decisões nunca deve ser delegada à IA?
- a formatação dos títulos
+ a escolha da tese e da estratégia
- a correção de vírgulas
- a numeração dos tópicos
> Estratégia é sua.
```

## 6. Exercícios

**1.** Escreva o pedido da etapa 1 (estrutura) para uma contestação cível de cobrança.

<details>
<summary>Ver solução</summary>

"Monte o esqueleto de uma contestação em ação de cobrança, procedimento comum: títulos das seções, o que vai em cada uma e os requisitos legais (preliminares do art. 337 do CPC que podem ser cabíveis, impugnação específica dos fatos, provas, pedidos). Não escreva o texto ainda; vou ajustar a estrutura primeiro."

</details>

**2.** A revisão apontou "pedido de danos morais sem fundamentação específica". O que fazer?

<details>
<summary>Ver solução</summary>

Decidir se o pedido se sustenta pelos fatos e provas. Se sim, escrever (ou pedir à IA, a partir dos fatos) um tópico que ligue o fato concreto, o dano e a norma. Se não, retirar o pedido. Pedido sem fundamento enfraquece a peça.

</details>
