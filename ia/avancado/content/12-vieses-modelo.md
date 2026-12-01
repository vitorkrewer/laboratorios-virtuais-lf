# Vieses do próprio modelo

Já vimos que a IA inventa (alucinação) e tende a concordar com quem pergunta (bajulação). Há outros vieses, mais sutis, que aparecem justamente quando usamos as técnicas avançadas: a **ordem** dos exemplos e das opções muda a resposta, a **maioria** dos exemplos puxa a classificação, o **meio** de textos longos recebe menos atenção. Conhecer esses vieses ajuda a desenhar prompts e testes que não caiam neles.

> [!DICA] **Volta 3 · Avaliar.** Ao terminar, você vai conseguir:
> - **reconhecer** vieses de rótulo, de recência, de posição e de verbosidade;
> - **montar** exemplos e comparações que reduzem esses vieses;
> - **testar** se um viés está afetando o seu caso.

> [!DICA] **De volta à espiral.** No livro do dia a dia, a [bajulação](../dia-a-dia/#/teoria/avaliar) era um viés em favor do usuário. No capítulo 2, o simulador já mostrava a maioria dos exemplos virando o resultado. Agora damos nome a cada efeito.

> [!INTUIÇÃO] **Pense antes de ler.** Você pede "qual das duas respostas é melhor, A ou B?" e depois repete trocando a ordem. Se o modelo for imparcial, o que deveria acontecer? Guarde para a seção 3.

## 1. Viés de rótulo (maioria)

Se 4 de 5 exemplos de um prompt few-shot são "positivo", casos ambíguos tendem a sair "positivo". Pesquisas com modelos de linguagem documentaram esse efeito, junto com a preferência por rótulos que aparecem mais no treino.

No simulador [Few-shot](#/lab/fewshot), escolha três ou mais exemplos com o mesmo rótulo e veja os casos ambíguos virarem para ele.

**Como reduzir:** exemplos equilibrados entre as categorias; incluir exemplos difíceis de cada categoria; testar com casos ambíguos de propósito.

## 2. Viés de recência e de ordem

O último exemplo (ou a última instrução) tende a pesar mais. Em listas de opções, a posição também influencia a escolha.

**Como reduzir:** variar a ordem dos exemplos e rodar o teste de novo; colocar a instrução principal no fim, depois do material (capítulo 4); em escolhas entre opções, embaralhar e repetir.

> [!DEFINIÇÃO] **Viés de posição**: tendência a preferir uma opção pelo lugar em que aparece (primeira, última), e não pelo conteúdo.

## 3. Comparações justas

Resposta do "Pense antes de ler": a **escolha deveria ser a mesma resposta**, só que com a letra trocada. Quando o modelo escolhe "A" nas duas rodadas, ele está preferindo a posição, não o conteúdo.

Protocolo simples para comparar duas respostas:

1. Avalie na ordem A, B.
2. Avalie na ordem B, A.
3. Só conte como vitória quando as duas rodadas concordarem; se discordarem, é empate.

Prefira também **notas por critério** (rubrica do capítulo 11) a "qual é melhor": isso reduz a influência da ordem e do tamanho.

## 4. Verbosidade e autopreferência

- **Verbosidade:** respostas mais longas tendem a parecer mais completas para modelos (e para pessoas). Coloque limite de tamanho nos critérios ou penalize o que é desnecessário.
- **Autopreferência:** modelos tendem a avaliar melhor textos com o próprio estilo. Não confie em "a IA aprovou o texto da IA" sem conferência humana numa amostra.

## 5. Meio esquecido em textos longos

Pesquisas sobre contextos longos mostraram que informações no **meio** de um material extenso são usadas com menos precisão do que as do começo e do fim (o efeito ficou conhecido como "perdido no meio"). Modelos mais recentes melhoraram, mas o cuidado continua valendo.

**Como reduzir:** mandar só os trechos relevantes (é o que a busca do capítulo 8 faz); pedir citação do trecho usado; dividir documentos longos (capítulo 5).

> [!ATENÇÃO] Vieses sociais (de gênero, origem, idade) também aparecem nas respostas, porque vêm dos textos de treino. Em tarefas que afetam pessoas, como triagem de currículos ou análise de crédito, teste explicitamente trocando só o nome ou o gênero e veja se a resposta muda. Em muitos casos, o uso nem deveria ser automatizado.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Quatro de cinco exemplos são "positivo". O que tende a acontecer com casos ambíguos?
+ tendem a sair "positivo"
- tendem a sair "negativo"
- nada muda
- o modelo recusa
> É o viés de rótulo (maioria).

? Você compara A e B e depois B e A; o modelo escolhe "a primeira" nas duas. Isso indica:
- que as respostas são iguais
+ viés de posição
- que A é melhor
- que B é melhor
> Ele preferiu o lugar, não o conteúdo.

? Para comparar duas respostas de forma mais justa:
- pergunte uma vez só
+ avalie nas duas ordens e só conte vitória se as rodadas concordarem
- escolha sempre a mais longa
- peça ao modelo que avalie o próprio texto
> Trocar a ordem neutraliza a posição.

? "Perdido no meio" se refere a:
- respostas que param no meio
+ informações no meio de textos longos sendo usadas com menos precisão
- um tipo de alucinação de datas
- prompts com instrução no meio
> Mande só o relevante e peça citação.

? Como testar viés social numa triagem de currículos?
- perguntar ao modelo se ele tem viés
+ trocar só o nome ou o gênero e ver se a avaliação muda
- usar mais exemplos
- aumentar a temperatura
> Mude um atributo por vez e compare.
```

## 6. Exercícios

**1.** Você tem 6 exemplos para um classificador de três categorias: 4 "dúvida", 1 "reclamação", 1 "elogio". O que muda?

<details>
<summary>Ver solução</summary>

Equilibrar para 2 de cada (ou 3 de cada), escolhendo exemplos difíceis de cada categoria e intercalando a ordem. Depois, testar com casos ambíguos para conferir que "dúvida" não está sendo escolhida por padrão.

</details>

**2.** Escreva o pedido de comparação entre dois resumos usando o protocolo da seção 3.

<details>
<summary>Ver solução</summary>

Rodada 1: "Avalie RESUMO 1 e RESUMO 2 com a rubrica abaixo (0/1 por critério), citando o trecho que justifica." Rodada 2: o mesmo pedido, em outra conversa, com os resumos na ordem inversa. Vitória só quando o total for maior nas duas rodadas.

</details>

**3.** Por que pedir "cite o trecho usado" ajuda contra o efeito "perdido no meio"?

<details>
<summary>Ver solução</summary>

Porque obriga o modelo a ancorar a resposta num trecho específico, e permite que você confira rapidamente se o trecho existe e se veio da parte certa do documento. Se a informação estava no meio e não foi citada, você percebe a falha.

</details>
