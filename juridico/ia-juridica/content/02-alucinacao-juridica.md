# Jurisprudência inventada: o erro que mais custa

O erro mais conhecido da IA no Direito tem nome: **alucinação**. O modelo produz uma ementa bem escrita, com número de processo, órgão julgador, relator e data, para um julgado que nunca existiu. Ou atribui a uma súmula real um texto que ela não tem. Na tela, a citação falsa é idêntica a uma verdadeira.

> [!DICA] **Parte 1 · Fundamentos.** Ao terminar, você vai conseguir:
> - **explicar** por que a IA inventa citações jurídicas;
> - **reconhecer** os sinais de uma citação suspeita;
> - **conferir** leis, súmulas e julgados nas fontes oficiais;
> - **descrever** as consequências processuais já aplicadas pelos tribunais.

> [!DICA] **De volta à espiral.** No capítulo 1, você viu que a IA gera o texto mais provável. Uma ementa "provável" é exatamente o que uma ementa inventada parece.

> [!INTUIÇÃO] **Pense antes de ler.** Se você perguntar à IA "esse julgado existe?", a resposta "sim" vale como conferência? Guarde para a seção 3.

## 1. Por que a IA inventa

O modelo aprendeu o **formato** de milhões de citações: "STJ, REsp nº ..., Rel. Min. ..., Terceira Turma, julgado em ...". Quando você pede "jurisprudência que sustente esta tese", ele completa o padrão com números e nomes plausíveis. Ele não está mentindo de propósito: está gerando texto. Mas o resultado, numa peça, é uma informação falsa dirigida ao juízo.

Os casos mais comuns:

- **julgado inexistente**, com número e relator inventados;
- **julgado real com conteúdo trocado**: o número existe, mas a decisão diz outra coisa;
- **súmula com texto inventado** ou atribuída ao tribunal errado;
- **artigo de lei revogado** ou com a redação anterior a uma reforma;
- **doutrina inventada**: livro, autor e página que não existem.

## 2. O que os tribunais já fizeram

Não é hipótese. Tribunais brasileiros já aplicaram multa por **litigância de má-fé** em casos de citações inexistentes produzidas com IA:

- o TSE multou advogados que citaram julgados inexistentes em recursos, e afirmou que citar jurisprudência que não existe no repositório do tribunal permite a multa;
- tribunais de justiça, como o TJSC e o TJSP, aplicaram multa a partes que usaram jurisprudência e doutrina inexistentes em recursos;
- na Justiça do Trabalho, turmas do TRT da 2ª e da 3ª Região aplicaram multa por citação de súmula e julgados falsos, com base no art. 793-B da CLT, e houve envio de ofício à OAB para apuração disciplinar.

> [!ATENÇÃO] Em regra, a multa por litigância de má-fé recai sobre a **parte**, e a responsabilidade do advogado é apurada em ação própria e na via disciplinar da OAB. Há decisões que estenderam a sanção ao advogado. Para o cliente, o prejuízo é o mesmo: multa, perda de credibilidade da tese e um problema a explicar.

## 3. Conferir é abrir a fonte

Resposta do "Pense antes de ler": **não**. Perguntar à IA se o julgado existe é pedir que ela confirme o próprio texto; ela pode "confirmar" com a mesma segurança com que inventou. Conferir é **abrir a fonte oficial e ler**.

| O que conferir | Onde |
|---|---|
| leis e códigos, na redação vigente | Planalto (planalto.gov.br) |
| julgados e súmulas do STF | portal do STF |
| julgados e súmulas do STJ | portal do STJ |
| súmulas, OJs e julgados do TST | portal do TST |
| julgados de tribunais estaduais, federais e regionais | site de cada tribunal |
| doutrina | o próprio livro ou artigo |

Uma regra prática: **nenhum julgado entra na peça sem que você tenha aberto o inteiro teor** e lido o trecho que vai citar.

## 4. Como pedir para reduzir o risco

A melhor defesa é não pedir citações à IA. Peça a estrutura e os argumentos, e deixe espaços marcados para a pesquisa que **você** vai fazer.

```ruim
Escreva a fundamentação da apelação com jurisprudência do STJ sobre dano moral por negativação indevida.
```

```bom
Escreva a fundamentação da apelação sobre dano moral por negativação indevida usando só os fatos e os artigos de lei abaixo. Não cite julgados, súmulas nem doutrina. Onde um precedente ajudaria, escreva [PESQUISAR PRECEDENTE: tema], para eu buscar no site do tribunal.
```

Quando você já tem os julgados (porque pesquisou nas fontes oficiais), cole o inteiro teor e peça que a IA use **só** esse material, indicando o trecho de cada citação. O capítulo 6 mostra esse fluxo.

> [!DICA] No simulador [Caça à citação](#/lab/citacoes), marque as citações de uma peça fictícia que você conferiria antes de protocolar e veja quais eram inventadas.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Por que um modelo de linguagem inventa julgados?
- porque tem acesso a uma base de julgados desatualizada
+ porque gera o texto mais provável e conhece bem o formato de uma citação
- porque foi programado para enganar
- só quando a internet está desligada
> Formato plausível não é existência.

? Perguntar à própria IA se o julgado existe:
- é suficiente, se ela responder com o link
+ não vale como conferência: é preciso abrir a fonte oficial
- resolve o problema se perguntar duas vezes
- é exigido pela OAB
> Ela pode confirmar o que inventou.

? Onde conferir a redação vigente de um artigo do Código Civil?
- em qualquer resumo da internet
+ no site do Planalto
- na resposta da IA
- no modelo de petição do escritório
> Fonte oficial, redação atual.

? Qual pedido reduz o risco de citações inventadas?
- "inclua jurisprudência recente para dar força"
+ "não cite julgados; marque [PESQUISAR PRECEDENTE] onde um precedente ajudaria"
- "cite só o STF, que é mais confiável"
- "use julgados com menos de um ano"
> Você pesquisa; a IA estrutura.

? Uma citação de súmula inexistente numa peça pode levar a:
- nada, porque foi um erro da ferramenta
+ multa por litigância de má-fé e apuração disciplinar
- anulação automática do processo
- prisão do advogado
> Já há casos assim nos tribunais.
```

## 5. Exercícios

**1.** Uma estagiária trouxe uma minuta com cinco julgados. Escreva o roteiro de conferência que você vai pedir a ela.

<details>
<summary>Ver solução</summary>

Para cada julgado: (1) localizar no site oficial do tribunal pelo número; (2) abrir o inteiro teor; (3) conferir se o trecho citado está lá, com as mesmas palavras; (4) conferir se a decisão realmente sustenta a tese (e não o contrário); (5) anotar o link e a data da consulta. O que não for encontrado sai da peça.

</details>

**2.** Reescreva o pedido: "Me dê 5 julgados do TST que reconheçam horas extras por trabalho externo controlado."

<details>
<summary>Ver solução</summary>

"Quero pesquisar no site do TST julgados sobre horas extras de trabalhador externo com jornada controlada. Sugira palavras-chave, combinações de busca, os artigos da CLT envolvidos e os pontos que devo procurar no inteiro teor. Não cite julgados nem números de processos."

</details>
