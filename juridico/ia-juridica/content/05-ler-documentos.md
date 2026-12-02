# Ler autos, contratos e documentos com IA

Ler é a parte mais demorada do trabalho jurídico e a mais fácil de acelerar. Resumo dos autos, linha do tempo, quadro de pedidos e decisões, cláusulas de risco: a IA faz uma primeira leitura em minutos. O cuidado é um só: **tudo o que ela disser precisa apontar para a página de onde saiu**.

> [!DICA] **Parte 2 · Na rotina.** Ao terminar, você vai conseguir:
> - **pedir** resumos e linhas do tempo com a página de cada informação;
> - **exigir** "não consta" em vez de dedução;
> - **organizar** documentos longos em partes;
> - **escolher** a ferramenta certa para muitos arquivos.

> [!DICA] **De volta à espiral.** No capítulo 3, você aprendeu a anonimizar. Tudo o que vai para a IA neste capítulo já está anonimizado ou numa ferramenta aprovada.

> [!INTUIÇÃO] **Pense antes de ler.** A IA resumiu 300 páginas e disse que "o réu foi citado em 12/03". Como você sabe se é verdade? Guarde para a seção 1.

## 1. Página ou não foi

Resposta do "Pense antes de ler": você só sabe se a IA indicar **onde** leu e você abrir a página. A regra de ouro da leitura com IA:

> Cada fato, data, valor e decisão vem com a peça e a página (ou o ID do documento no processo eletrônico). O que não estiver nos documentos vira [NÃO CONSTA].

Sem essa regra, a IA mistura o que leu com o que "costuma acontecer" e você não tem como separar.

## 2. Quatro produtos úteis

| Produto | Para quê | Estrutura pedida |
|---|---|---|
| **resumo dos autos** | entrar num caso novo | partes, pedidos, valores, decisões, fase atual, pendências |
| **linha do tempo** | audiência, recurso, cliente | data, fato, documento e página, observação |
| **quadro de pedidos e decisões** | sentença e recurso | cada pedido, o que foi decidido, fundamento, o que recorrer |
| **cláusulas de risco** | contratos | cláusula, risco, para quem, sugestão de redação |

## 3. Documentos longos

Assistentes têm limite de quanto texto conseguem considerar de uma vez, e a atenção cai no meio de documentos muito longos. Para processos grandes:

1. divida por **peças** (inicial, contestação, réplica, laudo, sentença);
2. peça um resumo **por peça**, com páginas;
3. junte os resumos e peça a visão geral a partir deles;
4. confira as informações que vão sustentar decisões suas.

Ferramentas que trabalham com **fontes** (como o NotebookLM) ou com **pastas** (como o Claude Desktop) ajudam muito aqui: você carrega os arquivos e as respostas vêm com o trecho de origem. A política do escritório decide se podem receber documentos de clientes.

## 4. Pedido de resumo dos autos

```prompt
Abaixo estão as peças principais de um processo, anonimizadas, com a numeração de páginas do processo eletrônico.

Faça o resumo para uso interno da equipe, com as seções:
1. partes e papéis;
2. pedidos e valores;
3. argumentos de cada lado;
4. decisões já proferidas (com o que cada uma decidiu);
5. fase atual e próximos atos;
6. prazos e pendências que aparecem nos documentos;
7. pontos de atenção.

Regras:
- Indique a peça e a página de cada informação.
- O que não estiver nos documentos, escreva [NÃO CONSTA]. Não deduza datas nem valores.
- Não opine sobre chances de êxito.

"""
[cole aqui as peças anonimizadas]
"""
```

> [!ATENÇÃO] Prazos que aparecerem no resumo **não** substituem o controle de prazos do escritório. O capítulo 8 explica por quê.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A regra de ouro da leitura de documentos com IA é:
- pedir resumos curtos
+ cada informação vem com a peça e a página de onde saiu
- usar sempre a mesma ferramenta
- colar tudo de uma vez
> Página ou não foi.

? Se a informação não estiver nos documentos, a IA deve:
- deduzir pelo contexto
+ escrever [NÃO CONSTA]
- buscar na internet
- usar o caso mais comum
> Nada de dedução.

? Para um processo de 1.500 páginas, o melhor caminho é:
- colar tudo de uma vez e pedir o resumo
+ resumir por peça, com páginas, e depois juntar os resumos
- pedir que a IA leia só o começo
- desistir da IA
> Partes menores, atenção maior.

? Um quadro de pedidos e decisões é mais útil para:
- a petição inicial
+ preparar o recurso contra a sentença
- a procuração
- o contrato de honorários
> Cada pedido, o que foi decidido e o que recorrer.

? Prazos que aparecem no resumo feito pela IA:
- substituem o controle de prazos
+ não substituem o controle de prazos do escritório
- são sempre corretos
- podem ser ignorados
> Prazo se conta e se controla fora da IA.
```

## 5. Exercícios

**1.** Escreva o pedido de linha do tempo para um contrato de locação com 6 aditivos.

<details>
<summary>Ver solução</summary>

"Monte a linha do tempo do contrato de locação e dos 6 aditivos abaixo: data, o que mudou (valor, prazo, garantia, partes), documento e cláusula de origem. Ao final, mostre a versão vigente de cada cláusula importante (valor, reajuste, prazo, garantia, multa). O que não estiver nos documentos, [NÃO CONSTA]."

</details>

**2.** A IA escreveu: "a perícia concluiu pela incapacidade total". Que pergunta você faz antes de usar a frase?

<details>
<summary>Ver solução</summary>

"Em que página do laudo está essa conclusão? Copie o trecho exato." E depois abra a página: laudos costumam distinguir incapacidade total e parcial, temporária e permanente, e a diferença muda o pedido.

</details>
