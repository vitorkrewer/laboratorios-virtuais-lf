# Planilhas e números

"Qual o total de vendas da região Sul?" A IA responde na hora, com duas casas decimais e toda a segurança do mundo. E pode estar errada. Modelos de linguagem escrevem números como escrevem palavras: pela continuação provável, não por cálculo. Este capítulo mostra como dividir o trabalho: a IA escreve e explica a **fórmula**; a **planilha** faz a conta.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **pedir** fórmulas para a sua ferramenta, com explicação;
> - **usar** a IA para limpar e padronizar dados, conferindo por amostragem;
> - **distinguir** "conta de cabeça" de cálculo feito por código ou pela planilha.

> [!DICA] **De volta à espiral.** No livro anterior, vimos que a IA trabalha com [tokens](../dia-a-dia/#/teoria/por-dentro), e não com dígitos e letras. É por isso que contas longas falham: o número 1.265 pode ser um token ou vários, e somar dezenas deles "de cabeça" é exatamente o que um modelo de linguagem faz mal.

> [!INTUIÇÃO] **Pense antes de ler.** A IA acertou a soma de uma coluna com 10 linhas. Você pode confiar nela para a coluna inteira, de 2.000 linhas? Guarde para a seção 2.

## 1. Peça a fórmula, não o número

```bom
Uso Excel em português. As colunas são A (data), B (vendedor), C (região) e D (valor), da linha 2 à 1500. Escreva a fórmula para somar os valores da região Sul e explique cada parte. Não faça a conta.
```

```resposta
=SOMASE(C2:C1500;"Sul";D2:D1500)
- C2:C1500 é onde a fórmula procura a região;
- "Sul" é o critério;
- D2:D1500 são os valores somados quando a região é Sul.
```

Três detalhes que evitam dor de cabeça:

- **diga a ferramenta e o idioma**: no Excel em português, as funções têm nomes em português (SOMASE, CONT.SE, PROCV) e o separador é ponto e vírgula; em inglês, SUMIF, COUNTIF, VLOOKUP e vírgula. No Google Planilhas os nomes podem variar;
- **diga onde estão os dados** (colunas e linhas);
- **peça a explicação**, para você entender e adaptar depois.

> [!DICA] No simulador [Planilha](#/lab/planilha), passe pelas quatro perguntas e compare "pedindo o número" com "pedindo a fórmula". A tabela destaca as linhas que a fórmula usou.

## 2. Por que a conta de cabeça falha

Resposta do "Pense antes de ler": **não**. Acertar 10 linhas não diz nada sobre 2.000. Os erros típicos:

- **esquecer linhas** (a última, ou as que estão no meio de um texto longo);
- **misturar critérios** (incluir uma venda de fevereiro na média de março);
- **interpretar a regra** de um jeito diferente do seu ("acima de 1.000" inclui o 1.000?);
- **arredondar** no meio do caminho.

E o pior: o número errado vem com a mesma segurança do certo. Na fórmula, a regra fica escrita, e você confere.

> [!ATENÇÃO] Confira qualquer fórmula com um **caso que você sabe de cabeça**: filtre a planilha à mão para uma região pequena e veja se a fórmula dá o mesmo resultado.

## 3. Quando a IA executa código

Alguns assistentes têm um modo de **análise de dados** que roda código (em geral, Python) sobre o arquivo enviado e mostra o resultado. Isso é muito mais confiável que a conta de cabeça, porque o cálculo é feito por um programa. Mesmo assim:

- veja se o código leu **todas as linhas** e as **colunas certas**;
- confira um resultado por amostragem;
- e lembre que enviar o arquivo segue as regras de sigilo do capítulo 11.

Planilhas como Excel e Google Planilhas também vêm ganhando assistentes de IA embutidos, que criam fórmulas e tabelas dinâmicas dentro da própria planilha.

## 4. Limpar e padronizar dados

A IA é boa para padronizar textos bagunçados: nomes com maiúsculas e espaços aleatórios, datas em formatos diferentes, telefones escritos de vários jeitos. Mas tende a **preencher** e **copiar padrões**:

```bom
Padronize a tabela abaixo: nomes com só a primeira letra maiúscula, datas em DD/MM/AAAA, telefones como (11) 91234-5678. Não invente dados: se algo estiver ambíguo ou faltando, marque a célula e explique.
```

Duas armadilhas clássicas:

- **datas ambíguas:** 03/04/2026 é 3 de abril ou 4 de março? Depende da origem dos dados. Uma boa resposta **pergunta**;
- **padrões copiados:** um telefone ou um código "corrigido" para ficar igual ao da linha de cima.

Para tarefas simples, uma **fórmula** faz a limpeza sem risco de invenção: `=ARRUMAR(PRI.MAIÚSCULA(A2))` tira espaços e ajusta maiúsculas no Excel em português.

## 5. Explicar planilhas herdadas

Recebeu uma planilha cheia de fórmulas que ninguém entende? Cole a fórmula (sem dados sensíveis) e peça: "Explique o que esta fórmula faz, passo a passo, e aponte riscos, como intervalos que podem não incluir linhas novas."

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Para somar vendas por região numa planilha grande, o mais confiável é:
- pedir à IA o total
+ pedir a fórmula e deixar a planilha calcular
- estimar
- somar no celular
> A regra fica escrita e a conta é exata.

? Por que a IA erra contas longas "de cabeça"?
+ ela gera números como texto provável, não por cálculo
- ela não sabe matemática nenhuma
- as planilhas estão sempre erradas
- ela é programada para errar
> E trabalha com tokens, não com dígitos.

? No Excel em português, a função que soma com um critério é:
- SUMIF
+ SOMASE
- PROCV
- MÉDIA
> Diga a ferramenta e o idioma no pedido.

? A data 03/04/2026 numa base de dados de origem desconhecida:
- é sempre 3 de abril
- é sempre 4 de março
+ é ambígua: a limpeza deve marcar e perguntar
- deve ser apagada
> Depende do formato da origem.

? Um modo de análise que executa código:
- dispensa qualquer conferência
+ é mais confiável que a conta de cabeça, mas ainda pede conferência por amostragem
- é proibido
- só funciona com texto
> Veja se leu todas as linhas e colunas certas.
```

## 6. Exercícios

**1.** Escreva o pedido para contar quantos pedidos de cada status ("pago", "pendente", "cancelado") existem numa coluna E, da linha 2 à 800, no Excel em português.

<details>
<summary>Ver solução</summary>

"Uso Excel em português. Na coluna E, da linha 2 à 800, há o status de cada pedido: pago, pendente ou cancelado. Escreva uma fórmula de contagem para cada status e explique." Resposta esperada: `=CONT.SE(E2:E800;"pago")`, e o mesmo para os outros.

</details>

**2.** Como você conferiria uma fórmula que soma vendas por vendedor?

<details>
<summary>Ver solução</summary>

Filtre a planilha por um vendedor com poucas vendas, some à mão ou com a soma automática da seleção, e compare com o resultado da fórmula para esse vendedor.

</details>

**3.** Por que "padronize esta lista de 5.000 clientes" exige conferência por amostragem?

<details>
<summary>Ver solução</summary>

Porque a IA pode inventar ou copiar dados em algumas linhas, e é impossível revisar 5.000 à mão. Conferir uma amostra (por exemplo, 30 linhas sorteadas, incluindo casos estranhos) mostra se o processo é confiável.

</details>
