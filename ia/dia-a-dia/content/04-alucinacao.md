# Quando a IA inventa

Um advogado entrega ao juiz uma petição com decisões de tribunais que nunca existiram. Um estudante cita um livro que nenhuma biblioteca tem. Um viajante chega a um restaurante que fechou há anos. Em todos os casos, a fonte foi uma resposta de IA bem escrita, confiante e errada. Esse fenômeno tem nome: **alucinação**.

> [!DICA] **Volta 1 · Lembrar e entender.** Ao terminar, você vai conseguir:
> - **definir** alucinação e explicar por que ela acontece;
> - **reconhecer** os tipos de informação mais sujeitos a invenção;
> - **aplicar** hábitos simples de conferência.

> [!DICA] **De volta à espiral.** No capítulo 1, a IA gerava a continuação **mais provável**, não a **verdadeira**. Na maioria das vezes as duas coincidem. Quando não coincidem, nasce uma alucinação.

> [!INTUIÇÃO] **Pense antes de ler.** Se a IA dá uma referência com autor, ano, editora e número de página, isso a torna mais confiável ou não muda nada? Guarde para a seção 2.

## 1. Por que a IA inventa

O modelo aprendeu como textos **costumam ser**. Ele sabe que uma resposta sobre um livro costuma ter autor, ano e um trecho; que uma explicação científica costuma ter números; que uma recomendação costuma ter links. Quando não tem a informação certa, ele ainda assim produz algo **com o formato certo**, porque é isso que "parece" a continuação provável.

> [!DEFINIÇÃO] **Alucinação** é uma resposta da IA que soa plausível e confiante, mas é falsa ou não tem base: datas erradas, pessoas, livros, leis ou links que não existem, citações que ninguém disse.

Não é mentira no sentido humano: o modelo não "sabe" que está errado. E esse é justamente o perigo. Não há tremor na voz nem aviso: o erro vem no mesmo tom do acerto.

> [!DICA] No simulador [Próxima palavra](#/lab/temperatura), escolha "A capital da Austrália é…" e gere várias frases com temperatura alta. "Sydney" aparece com frequência: é a cidade mais citada em textos sobre a Austrália, mas a capital é Camberra.

## 2. Precisão não é prova

Resposta do "Pense antes de ler": **não muda nada**, e pode até ser um sinal de alerta. Detalhes como "2011, p. 47" fazem a referência **parecer** verdadeira, e é exatamente esse formato que a IA aprendeu a imitar. Uma referência só é confiável depois que você a encontra num lugar confiável.

## 3. Os suspeitos de sempre

| Tipo de informação | Por que é arriscada | Como conferir |
|---|---|---|
| datas e números | um dígito trocado "soa" igual | fonte oficial ou duas fontes independentes |
| nomes de pessoas e cargos | mudam com o tempo; nomes parecidos se misturam | site oficial da instituição |
| livros, artigos, citações | a IA imita o formato de referências | catálogo de biblioteca, livraria, busca pelo título exato |
| links | endereços inventados parecem reais | não clique sem conferir; procure o site pelo nome |
| leis, regras, prazos | mudam e variam de lugar para lugar | site do órgão oficial |
| fatos recentes | podem ser posteriores ao que o modelo aprendeu | notícias de veículos confiáveis |
| saúde e remédios | erro custa caro | profissional de saúde e bula |

> [!DICA] No simulador [Invenções](#/lab/alucinacao), leia a resposta sobre Dom Casmurro e marque os trechos que você acha inventados antes de conferir. Depois tente a rodada difícil, de livros sobre hábitos.

## 4. Hábitos que protegem

1. **Peça a fonte, mas confira a fonte.** Pedir "de onde vem essa informação?" ajuda, porém a fonte também pode ser inventada.
2. **Use a busca quando o assunto é fato.** Muitos assistentes têm busca na web que mostra os links usados. Abra os links e veja se eles dizem o que a resposta diz.
3. **Dê o material.** Em vez de "o que diz o regulamento do meu condomínio?", cole o regulamento e pergunte "segundo este texto, ...". A IA erra muito menos quando trabalha sobre um texto que você forneceu.
4. **Autorize a dúvida.** Escreva "se não tiver certeza, diga que não sabe". Isso não elimina invenções, mas reduz.
5. **Pergunte de novo, de outro jeito.** Respostas que mudam a cada pergunta indicam que o modelo não tem base firme.

```bom
Segundo o texto abaixo, qual é o prazo para pedir a troca de um produto com defeito? Responda só com base no texto e, se a informação não estiver nele, diga "o texto não informa".

[cole aqui o texto]
```

> [!ATENÇÃO] Uma resposta errada pode ter partes certas. Não descarte tudo nem aceite tudo: confira as partes de que você vai depender.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Alucinação de IA é:
- um defeito na tela
+ uma resposta plausível e confiante que é falsa ou sem base
- quando a IA se recusa a responder
- uma resposta em outro idioma
> Ela vem no mesmo tom das respostas certas.

? A IA inventa porque:
- quer enganar
+ gera o texto com o formato mais provável, mesmo sem a informação certa
- foi programada para mentir
- está sem internet
> Ela imita o formato de respostas, inclusive de referências.

? Uma referência com autor, ano e página:
- é sempre verdadeira
+ só merece confiança depois de encontrada numa fonte confiável
- é falsa sempre
- dispensa conferência se estiver em português
> Detalhes precisos fazem parecer real, mas não provam.

? Qual destas reduz bastante o risco de invenção?
+ colar o texto original e pedir a resposta com base nele
- pedir a resposta em letras maiúsculas
- elogiar a IA antes
- pedir uma resposta mais longa
> Trabalhar sobre o material fornecido reduz invenções.

? A IA dá um link para baixar um documento. O mais seguro é:
- clicar logo
- confiar se o link termina em .br
+ procurar o site oficial pelo nome e conferir lá
- compartilhar com amigos
> Links podem ser inventados ou levar a golpes.
```

## 5. Exercícios

**1.** Liste três informações numa resposta sobre "a história da sua cidade" que você conferiria antes de usar num trabalho escolar.

<details>
<summary>Ver solução</summary>

Datas de fundação e de eventos, nomes de fundadores ou personagens, números de população. Também qualquer citação entre aspas e qualquer livro indicado.

</details>

**2.** Reescreva "o que diz a lei sobre devolução de compras pela internet?" num pedido que reduza o risco de invenção.

<details>
<summary>Ver solução</summary>

Por exemplo: "Explique em linguagem simples o direito de arrependimento em compras pela internet no Brasil. Diga em qual lei ele está e em qual artigo, para eu conferir no site oficial, e avise se não tiver certeza de algum detalhe." Depois, conferir o artigo no site oficial da legislação.

</details>

**3.** Por que perguntar a mesma coisa duas vezes pode revelar uma alucinação?

<details>
<summary>Ver solução</summary>

Quando o modelo tem base firme, as respostas tendem a concordar. Quando está "chutando", o sorteio leva a respostas diferentes. Discordância é um sinal para conferir.

</details>
