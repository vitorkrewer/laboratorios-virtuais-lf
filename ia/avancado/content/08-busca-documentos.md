# Buscar em documentos (RAG) sem programar

Muitos assistentes permitem criar **projetos** ou **bases de conhecimento**: você envia dezenas de documentos (manuais, políticas, contratos) e faz perguntas sobre eles. Por trás, quase sempre há uma técnica chamada **RAG**: antes de responder, o sistema busca os trechos mais relevantes e só esses vão para o prompt. Entender como isso funciona explica por que essas ferramentas às vezes "não acham" o que está lá.

> [!DICA] **Volta 2 · Aplicar e analisar.** Ao terminar, você vai conseguir:
> - **explicar** as duas etapas do RAG: busca e geração;
> - **diagnosticar** se um erro veio da busca ou da geração;
> - **escrever** perguntas e organizar documentos para buscar melhor.

> [!DICA] **De volta à espiral.** No capítulo 1, vimos que o que o modelo não sabe precisa ser **dado** no contexto. O RAG é a forma automática de fazer isso quando os documentos são muitos para colar inteiros.

> [!INTUIÇÃO] **Pense antes de ler.** O manual do condomínio diz "horário de silêncio: das 23h às 9h no fim de semana". Você pergunta "até que horas posso fazer barulho no sábado?". O sistema encontra o trecho? Guarde para a seção 3.

## 1. As duas etapas

> [!DEFINIÇÃO] **RAG** (*retrieval-augmented generation*, geração aumentada por recuperação): (1) a pergunta é usada para **buscar** os trechos mais relevantes numa base de documentos; (2) esses trechos são colocados no prompt e o modelo **gera** a resposta a partir deles.

Para buscar, os documentos são divididos em **trechos** (de algumas frases a algumas páginas). Cada trecho recebe uma medida de relevância em relação à pergunta, e os mais relevantes (os *k* primeiros) vão para o prompt.

## 2. Dois lugares para errar

| Onde errou | Sintoma | O que fazer |
|---|---|---|
| **busca** | o trecho certo não foi recuperado; a resposta diz "não encontrei" ou usa um trecho parecido e errado | reformular a pergunta com as palavras do documento; recuperar mais trechos; organizar melhor os documentos |
| **geração** | o trecho certo estava lá, mas a resposta distorceu ou completou com o que "costuma ser" | exigir resposta só com os trechos, com citação; autorizar "não encontrei" |

> [!DICA] No simulador [Busca](#/lab/rag), a relevância é calculada de verdade, contando as palavras da pergunta em cada trecho. O ranking mostra a posição do trecho certo (marcado em verde à esquerda) e diz onde a resposta errou.

## 3. Palavras diferentes, mesmo assunto

Resposta do "Pense antes de ler": **depende do tipo de busca**. Uma busca por **palavras** procura "barulho", "horas" e "sábado", e o trecho certo fala em "silêncio" e "fim de semana". Ele pode nem aparecer entre os primeiros, enquanto o trecho de **obras** (que tem "barulho") e o de **mudanças** (que tem "horas" e "sábado") sobem no ranking.

Buscas **por significado** (com *embeddings*, representações numéricas do sentido do texto) aproximam "barulho" de "silêncio" e resolvem muitos desses casos, mas também erram, sobretudo com siglas, nomes próprios e números. Muitos sistemas combinam os dois tipos.

**Perguntas que buscam melhor:**

- use as **palavras do documento** quando souber ("horário de silêncio" em vez de "até que horas posso fazer barulho");
- seja **específico** ("multa por atraso na entrega", não "e se atrasar?");
- faça **uma pergunta por vez**.

## 4. Documentos que buscam melhor

- **Títulos e seções claras**: cada trecho deve fazer sentido sozinho ("Mudanças: devem ser agendadas..." em vez de "Elas devem ser agendadas...").
- **Uma versão por documento**: versões antigas e novas juntas geram respostas contraditórias.
- **Texto, não imagem**: PDFs escaneados sem texto reconhecido não são encontrados.
- **Tabelas com cabeçalho repetido** ou convertidas em texto: tabelas partidas em trechos perdem o sentido.

## 5. Quantos trechos recuperar

Recuperar **poucos** trechos arrisca deixar o certo de fora; recuperar **muitos** enche o contexto de material irrelevante (e o modelo pode se apoiar no trecho errado ou "perder" o certo no meio). Nas ferramentas prontas, você geralmente não escolhe esse número, mas pode compensar com perguntas mais específicas.

> [!ATENÇÃO] "Respondi com base nos seus documentos" não garante que a resposta está nos documentos. Peça o trecho e o nome do arquivo, e confira (veja [documentos longos](../trabalho/#/teoria/documentos-longos)).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? As duas etapas do RAG são:
+ buscar os trechos relevantes e gerar a resposta a partir deles
- traduzir e resumir
- treinar e testar
- perguntar e votar
> Recuperação e geração.

? A resposta usou um trecho parecido, mas errado. O erro veio principalmente:
+ da busca, que não trouxe o trecho certo
- do formato
- da internet
- do idioma
> O trecho certo ficou de fora.

? Uma busca por palavras não encontra "silêncio" quando você pergunta sobre "barulho" porque:
- o documento está errado
+ procura as palavras da pergunta, não o significado
- o modelo é pequeno
- a pergunta é longa
> Busca por significado aproxima sinônimos.

? Para os documentos serem bem encontrados, cada trecho deve:
- começar com "ele" ou "ela"
+ fazer sentido sozinho, com o assunto explícito
- ser uma imagem
- ter várias versões
> Trechos são lidos fora do documento original.

? "Respondi com base nos seus documentos" garante que a resposta está neles?
- sim
+ não: peça o trecho e o arquivo e confira
- sim, se for PDF
- sim, em projetos pagos
> A geração ainda pode completar sem base.
```

## 6. Exercícios

**1.** Reescreva para buscar melhor num manual de RH: "posso tirar uns dias no fim do ano?"

<details>
<summary>Ver solução</summary>

Por exemplo: "Quais são as regras de férias coletivas e de agendamento de férias em dezembro?" Usa os termos prováveis do documento ("férias", "férias coletivas") e é específico.

</details>

**2.** A resposta diz "não encontrei", mas você sabe que a informação está no manual, numa tabela. Cite duas causas prováveis.

<details>
<summary>Ver solução</summary>

A tabela pode estar como imagem (sem texto reconhecido) ou ter sido partida em trechos sem cabeçalho, que perdem o sentido. Também pode ser vocabulário diferente entre a pergunta e a tabela.

</details>

**3.** Por que manter versões antigas e novas de uma política na mesma base é um problema?

<details>
<summary>Ver solução</summary>

A busca pode recuperar o trecho da versão antiga, ou trechos das duas, e a resposta fica errada ou contraditória. Mantenha só a versão vigente, ou marque claramente a data de validade em cada uma.

</details>
