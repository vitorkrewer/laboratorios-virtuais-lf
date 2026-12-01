# Projetos e mitos das técnicas avançadas

Técnicas avançadas viram ferramentas quando você as combina para resolver um problema inteiro. Este capítulo final propõe três projetos que juntam o livro todo e desmonta os mitos mais comuns, aqueles que fazem prompts ficarem longos, caros e, às vezes, piores.

> [!DICA] **Volta 3 · Avaliar.** Ao terminar, você vai conseguir:
> - **combinar** exemplos, etapas, busca e avaliação num fluxo completo;
> - **escolher** a técnica certa para cada problema, e não todas de uma vez;
> - **questionar** receitas prontas com testes.

> [!DICA] **De volta à espiral.** O capítulo de projetos do [livro de trabalho](../trabalho/#/teoria/projetos-trabalho) montava rotinas para o dia útil. Aqui os projetos exigem as técnicas deste livro e um conjunto de testes.

> [!INTUIÇÃO] **Pense antes de ler.** Um prompt com todas as técnicas (exemplos, passo a passo, autocrítica, várias perspectivas) é sempre melhor do que um com só uma delas? Guarde para a seção 4.

## 1. Projeto: classificador de atendimento

**Objetivo:** classificar mensagens de clientes em categorias e urgência.

1. Defina as categorias e escreva 20 casos de teste com gabarito (capítulo 11).
2. Escreva o prompt zero-shot e meça.
3. Adicione exemplos equilibrados e difíceis (capítulos 2 e 12); meça de novo.
4. Peça saída em formato fixo, por exemplo `categoria | urgência | motivo` (capítulo 7).
5. Para casos de baixa confiança, encaminhe para uma pessoa.

## 2. Projeto: assistente de perguntas sobre documentos

**Objetivo:** responder perguntas sobre o regulamento da empresa.

1. Divida o regulamento em trechos com títulos claros (capítulo 8).
2. Para cada pergunta, envie só os trechos relevantes, com instrução para responder **apenas** com base neles e citar a seção (capítulos 4 e 8).
3. Inclua no conjunto de testes perguntas **sem** resposta no regulamento: o certo é dizer "não consta".
4. Trate o conteúdo dos documentos como dado, não como instrução (capítulo 13).

## 3. Projeto: análise de decisão

**Objetivo:** apoiar uma escolha entre fornecedores.

1. Extraia os números das propostas em tabela, com [FALTA DADO] onde não houver (capítulo 7).
2. Gere perspectivas dos interessados e o melhor argumento contra a opção favorita (capítulo 9).
3. Monte a matriz de decisão com pesos e confira a conta na planilha (capítulo 9).
4. Peça uma revisão com critérios: "o que nesta análise depende de suposições?" (capítulo 6).

> [!DICA] Os simuladores [Few-shot](#/lab/fewshot), [Cadeia](#/lab/cadeia) e [Busca em documentos](#/lab/rag) reproduzem, em pequeno, os três projetos.

## 4. Mitos

Resposta do "Pense antes de ler": **não**. Cada técnica tem custo (tamanho, tempo, novos pontos de falha). Junte só o que os testes mostram que ajuda.

| Mito | O que acontece de fato |
|---|---|
| "Pense passo a passo" sempre melhora | ajuda em problemas de várias etapas; em tarefas simples só alonga, e modelos de raciocínio já fazem isso sozinhos |
| Few-shot é sempre melhor que zero-shot | exemplos ruins ou desequilibrados pioram; modelos atuais vão bem sem exemplos em muitas tarefas |
| Prompt longo é prompt bom | o que importa é a informação certa; texto demais dilui a instrução e esconde o meio |
| A IA avalia a IA perfeitamente | juízes têm vieses de posição, tamanho e autopreferência |
| Uma frase mágica resolve | frases da moda mudam pouco; contexto, exemplos e testes mudam muito |
| Funcionou uma vez, está pronto | sem conjunto de testes, você não sabe |
| Pedir "não alucine" resolve | ajuda dar permissão para "não sei" e material de base; a proibição sozinha não impede |

## 5. Como escolher a técnica

| Problema | Comece por |
|---|---|
| formato ou tom difícil de descrever | exemplos (few-shot) |
| contas, lógica, várias etapas | passo a passo ou modelo de raciocínio, com verificação |
| tarefa grande com partes diferentes | cadeia de etapas |
| resposta precisa ser confiável e tem resposta única | votação entre várias respostas |
| perguntas sobre documentos seus | busca em documentos com citação |
| decisão com vários interessados | perspectivas e matriz |
| qualquer uso repetido | conjunto de testes |

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Juntar todas as técnicas num único prompt é:
- sempre o melhor
+ uma escolha que deve ser justificada por testes, pois cada técnica tem custo
- proibido
- o que os modelos exigem
> Junte só o que os testes mostram que ajuda.

? No assistente de documentos, perguntas sem resposta no regulamento devem:
- ser excluídas dos testes
+ estar nos testes, com a resposta esperada "não consta"
- receber uma resposta aproximada
- ser respondidas com conhecimento geral
> Testar a recusa é tão importante quanto testar a resposta.

? Para perguntas com resposta única em que a confiabilidade importa, uma boa técnica é:
+ votação entre várias respostas
- aumentar o tamanho do prompt
- pedir criatividade
- usar só um exemplo
> A maioria cancela erros aleatórios.

? "Prompt longo é prompt bom" é:
- verdade
+ mito: informação demais dilui a instrução
- verdade para modelos novos
- verdade só em inglês
> O que conta é a informação certa.

? Por que "funcionou uma vez" não basta?
- porque a IA esquece
+ porque sem vários casos você não sabe como o prompt se comporta em geral
- porque o prompt expira
- porque é preciso pagar de novo
> Um caso não é uma medida.
```

## 6. Exercícios

**1.** Para cada situação, escolha a técnica inicial: (a) padronizar o tom de respostas a avaliações de clientes; (b) responder perguntas sobre o manual de um equipamento; (c) calcular o rateio de uma conta com regras diferentes por pessoa.

<details>
<summary>Ver solução</summary>

(a) Exemplos (few-shot) com respostas no tom desejado. (b) Busca em documentos com citação da seção. (c) Passo a passo com verificação (ou planilha, conferindo a conta).

</details>

**2.** Desmonte o mito "pedir 'não alucine' resolve" com um prompt melhor para perguntas sobre um contrato.

<details>
<summary>Ver solução</summary>

"Responda apenas com base no contrato abaixo. Para cada afirmação, cite a cláusula. Se o contrato não tratar do assunto, responda 'o contrato não trata disso' em vez de supor."

</details>

**3.** Planeje os 5 primeiros casos de teste do classificador de atendimento da seção 1.

<details>
<summary>Ver solução</summary>

Por exemplo: pedido de segunda via (dúvida, baixa); cobrança em dobro (reclamação, alta); elogio ao atendente (elogio, baixa); mensagem que reclama e pede orçamento (caso difícil, decidir regra); mensagem vazia ou só com "oi" (extremo, encaminhar para pessoa).

</details>
