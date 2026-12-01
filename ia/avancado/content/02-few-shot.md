# Exemplos bem escolhidos (few-shot)

No livro [IA no dia a dia](../dia-a-dia/#/teoria/exemplos), um exemplo bastava para mostrar estilo. Para tarefas repetitivas, como classificar mensagens, extrair dados ou padronizar textos, exemplos são a técnica mais poderosa que existe. E a mais fácil de usar mal: exemplos parecidos demais, desequilibrados ou mal formatados ensinam o padrão errado. Este capítulo mostra como escolhê-los.

> [!DICA] **Volta 1 · Entender e aplicar.** Ao terminar, você vai conseguir:
> - **escolher** exemplos variados que cubram os casos difíceis;
> - **reconhecer** vieses de maioria e de ordem causados por exemplos;
> - **padronizar** o formato dos exemplos para padronizar a saída.

> [!DICA] **De volta à espiral.** No capítulo 1, exemplos eram uma forma de mudar o contexto. Aqui você vê que eles mudam também o que **não** deveriam: o equilíbrio entre as respostas possíveis.

> [!INTUIÇÃO] **Pense antes de ler.** Mais exemplos sempre melhoram a resposta? Guarde para a seção 3.

## 1. O formato dos exemplos é o formato da saída

```bom
Classifique a mensagem do cliente como Elogio, Reclamação ou Dúvida. Responda só com a categoria.

Mensagem: Chegou antes do prazo e muito bem embalado!
Categoria: Elogio

Mensagem: Vocês entregam em Manaus?
Categoria: Dúvida

Mensagem: Ótimo, mais uma vez o pedido veio errado. Parabéns.
Categoria: Reclamação

Mensagem: [nova mensagem]
Categoria:
```

Sem exemplos, a saída varia ("Isso é um elogio", "Categoria: Reclamação", "dúvida"). Com exemplos num formato fixo, a continuação mais provável segue exatamente esse formato, o que facilita colar o resultado numa planilha.

## 2. Exemplos que ensinam os casos difíceis

Os casos fáceis o modelo já acerta. Exemplos valem mais quando **mostram o padrão que ele erra**:

- **ironia** ("Ótimo, mais uma vez veio errado. Parabéns." → Reclamação);
- **mensagens mistas** ("Adorei, mas como troco a cor?" → Dúvida, porque a pessoa quer uma ação);
- **fronteiras** entre categorias parecidas, com a regra explícita.

> [!DICA] No simulador [Exemplos](#/lab/fewshot), inclua só o exemplo e4 (ironia) e veja dois casos de teste passarem a acertar. Depois inclua o e5 (mensagem mista).

## 3. Exemplos também enviesam

Resposta do "Pense antes de ler": **não**. Pesquisas sobre exemplos em prompts encontraram vieses consistentes:

- **viés de maioria:** se a maioria dos exemplos tem a mesma resposta, os casos ambíguos tendem a ir para ela;
- **viés de recência:** a resposta do último exemplo tende a "puxar" a próxima;
- **viés de formato:** palavras ou estruturas que aparecem muito nos exemplos tendem a aparecer na saída, mesmo quando não cabem.

> [!DICA] No simulador, clique em "só reclamações": a ironia melhora, mas os dois casos ambíguos viram reclamação. Clique em "variados" e compare.

## 4. Regras práticas

1. **Varie** os exemplos: assuntos, tamanhos e jeitos de escrever diferentes.
2. **Equilibre** as respostas: em classificação, mais ou menos o mesmo número de exemplos de cada categoria.
3. **Cubra os casos difíceis**, um exemplo para cada tipo de armadilha conhecida.
4. **Embaralhe** a ordem, para a última resposta não ser sempre a mesma.
5. **Mantenha o formato idêntico** em todos os exemplos.
6. **Não use exemplos dos seus casos de teste**: senão você mede memória, não acerto (capítulo 11).
7. **Comece com 2 a 5 exemplos** e aumente só se os testes mostrarem ganho.

> [!ATENÇÃO] Exemplos com dados reais de clientes ou colegas são dados pessoais. Troque por exemplos fictícios com o mesmo padrão (veja [dados da empresa](../trabalho/#/teoria/dados-empresa)).

## 5. Exemplos com explicação

Para tarefas em que a regra importa, mostre a **justificativa** junto da resposta:

```bom
Mensagem: Adorei o produto, mas como faço para trocar a cor?
Raciocínio: há elogio, mas a pessoa pede uma ação (trocar a cor).
Categoria: Dúvida
```

A justificativa ensina o critério, e não só a resposta. O custo é um prompt mais longo; use quando os testes mostrarem que vale a pena.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Sem exemplos, a saída de uma classificação costuma:
+ variar de formato a cada resposta
- vir sempre só com a categoria
- vir em inglês
- ficar vazia
> Exemplos num formato fixo padronizam a saída.

? Os exemplos mais valiosos são os que mostram:
- casos fáceis, que o modelo já acerta
+ os padrões que o modelo costuma errar, como ironia
- textos muito longos
- só uma categoria
> Ensine a armadilha, não o óbvio.

? Com 4 exemplos todos classificados como Reclamação, os casos ambíguos tendem a:
- ficar sem resposta
+ virar Reclamação também
- virar Elogio
- ser ignorados
> É o viés de maioria.

? Por que não usar seus casos de teste como exemplos?
- porque deixam o prompt curto
+ porque aí você mede memória, não acerto
- porque é proibido
- porque o modelo não lê exemplos
> Exemplos e testes devem ser separados.

? Exemplos com "Raciocínio:" antes da resposta servem para:
- deixar o prompt mais curto
+ ensinar o critério, e não só a resposta
- esconder a resposta
- traduzir a mensagem
> Útil quando a regra importa.
```

## 6. Exercícios

**1.** Você quer classificar pedidos de suporte em "Senha", "Pagamento" e "Outro". Escreva três exemplos equilibrados, incluindo um caso difícil.

<details>
<summary>Ver solução</summary>

"Não consigo entrar, diz que o código expirou." → Senha. "Fui cobrado duas vezes este mês." → Pagamento. "Mudei de cartão e agora não consigo entrar." → Senha (caso difícil: fala de cartão, mas o problema é acesso).

</details>

**2.** Num prompt de resumo de notícias, todos os seus exemplos têm 3 tópicos. O que tende a acontecer com notícias que só têm um fato importante?

<details>
<summary>Ver solução</summary>

O modelo tende a produzir 3 tópicos mesmo assim, inventando ou repetindo para completar o formato (viés de formato). Inclua um exemplo com 1 tópico e a regra "use de 1 a 3 tópicos, conforme o necessário".

</details>

**3.** Por que embaralhar a ordem dos exemplos?

<details>
<summary>Ver solução</summary>

Para reduzir o viés de recência: se o último exemplo for sempre da mesma categoria, os casos ambíguos tendem a seguir essa categoria.

</details>
