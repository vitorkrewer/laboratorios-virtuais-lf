# Pesquisa de jurisprudência: a IA planeja, você busca

Se a IA não deve citar julgados de memória, onde ela ajuda na pesquisa? Em tudo o que vem **antes** e **depois** da busca: transformar o problema em perguntas, sugerir termos, organizar o que você encontrou e comparar fundamentos com citação do inteiro teor.

> [!DICA] **Parte 2 · Na rotina.** Ao terminar, você vai conseguir:
> - **planejar** uma pesquisa com a IA, sem pedir julgados;
> - **priorizar** precedentes pela hierarquia e pela força vinculante;
> - **comparar** decisões que você mesmo reuniu, com o trecho de cada uma.

> [!DICA] **De volta à espiral.** O capítulo 2 mostrou o risco das citações inventadas. Aqui está o fluxo que evita esse risco sem abrir mão da IA.

> [!INTUIÇÃO] **Pense antes de ler.** Um acórdão de tribunal estadual e uma tese de recurso repetitivo do STJ sobre o mesmo tema: qual pesa mais na sua peça? Guarde para a seção 2.

## 1. O fluxo em quatro passos

| Passo | Quem faz | O que sai |
|---|---|---|
| 1. **planejar** | IA, com os seus fatos | perguntas jurídicas, palavras-chave, sinônimos, dispositivos de lei, tribunais |
| 2. **buscar** | você, nos sites oficiais | lista de julgados com link e inteiro teor |
| 3. **organizar** | IA, só com o que você colou | quadro comparativo, com o trecho de cada fundamento |
| 4. **decidir** | você | quais julgados entram, e como |

## 2. Hierarquia e força dos precedentes

Resposta do "Pense antes de ler": a **tese de recurso repetitivo do STJ**. O art. 927 do CPC lista o que juízes e tribunais devem observar: decisões do STF em controle concentrado, súmulas vinculantes, acórdãos em incidente de resolução de demandas repetitivas e de assunção de competência, julgamentos de recursos extraordinário e especial repetitivos, súmulas do STF e do STJ e a orientação do plenário ou órgão especial a que o juiz estiver vinculado. Desde 2026, a lei que regulamentou a relevância no recurso especial incluiu também esses julgamentos entre os precedentes de observância obrigatória.

Na Justiça do Trabalho, súmulas e orientações jurisprudenciais do TST e as teses firmadas em recursos repetitivos e em incidentes têm peso equivalente na prática.

Use a IA para **organizar** essa hierarquia, não para afirmar qual tese existe.

## 3. Planejar com IA

```prompt
Vou pesquisar jurisprudência para este caso (fatos anonimizados):
"""
[cole os fatos]
"""
Me ajude a planejar a pesquisa:
1. as perguntas jurídicas que precisam de resposta;
2. palavras-chave e sinônimos para cada pergunta, e combinações com E, OU e aspas;
3. os dispositivos de lei envolvidos (marque [VERIFICAR] os que não tiver certeza);
4. em quais tribunais faz mais sentido buscar, e por quê;
5. o que procurar no inteiro teor para saber se o julgado serve.

Não cite julgados, súmulas, temas nem números de processos. A busca eu vou fazer nos sites oficiais.
```

## 4. Comparar o que você encontrou

Com os julgados em mãos (inteiro teor baixado do site oficial), a IA vira uma ótima ajudante de leitura:

```prompt
Abaixo estão 5 acórdãos que pesquisei, cada um entre marcadores com o número do processo.
Monte um quadro com: tribunal e órgão, data, tese adotada, fundamento principal (com o trecho exato e a página), fatos que diferenciam cada caso do meu, e se o julgado ajuda ou prejudica a nossa tese.
Use só os textos colados. Se algo não estiver neles, escreva [NÃO CONSTA].
```

Ferramentas como o **NotebookLM** fazem isso com citação clicável: cada afirmação aponta para o trecho do documento que você carregou.

> [!ATENÇÃO] Mesmo com o inteiro teor colado, confira o trecho citado antes de levar para a peça. Resumos de acórdão erram sobre quem ganhou e sobre o que foi efetivamente decidido.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? No fluxo de pesquisa proposto, quem faz a busca dos julgados?
- a IA, pela memória dela
+ você, nos sites oficiais dos tribunais
- o cliente
- ninguém: basta o planejamento
> A IA planeja e organiza.

? Qual destes tem força de observância obrigatória pelo art. 927 do CPC?
- um acórdão isolado de turma de tribunal estadual
+ a tese firmada em recurso especial repetitivo
- um artigo de doutrina
- uma decisão monocrática antiga
> Repetitivos estão no art. 927.

? Ao pedir o planejamento da pesquisa, o pedido deve:
+ proibir citações de julgados e pedir termos, dispositivos e tribunais
- pedir os 10 julgados mais importantes
- pedir só súmulas
- pedir a resposta final
> Você busca; a IA sugere caminhos.

? Para comparar acórdãos com a IA, o mais seguro é:
- pedir que ela lembre dos acórdãos
+ colar o inteiro teor e exigir o trecho de cada fundamento
- colar só as ementas
- pedir só um resumo geral
> Inteiro teor e trecho.

? Por que conferir o trecho mesmo com o inteiro teor colado?
- não precisa conferir
+ porque resumos erram sobre quem ganhou e o que foi decidido
- porque o tribunal exige
- porque o NotebookLM não cita
> Conferir é abrir e ler.
```

## 5. Exercícios

**1.** Liste três palavras-chave e uma combinação de busca para "dano moral por atraso de voo internacional".

<details>
<summary>Ver solução</summary>

Exemplos: "atraso de voo", "transporte aéreo internacional", "dano moral". Combinação: ("atraso de voo" OU "cancelamento de voo") E "internacional" E "dano moral". Vale buscar também os tratados e dispositivos discutidos no tema e conferir no STF e no STJ como a questão foi resolvida.

</details>

**2.** Você encontrou dois acórdãos contrários à sua tese. O que pedir à IA?

<details>
<summary>Ver solução</summary>

"Compare os dois acórdãos colados com os fatos do meu caso e liste as diferenças de fato e de fundamento que permitiriam distinguir o meu caso (distinção), com o trecho de cada acórdão." A decisão de enfrentar ou não os precedentes contrários é sua; omitir precedente obrigatório costuma ser um erro estratégico.

</details>
