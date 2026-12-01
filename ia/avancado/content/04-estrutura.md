# Estrutura: seções, marcações e ordem

Um prompt de três linhas não precisa de estrutura. Um prompt com instruções, regras, exemplos, um documento de dez páginas e a pergunta precisa, e muito. Sem estrutura, o modelo pode tratar um trecho do documento como instrução, esquecer uma regra no meio do texto ou responder a uma pergunta que não era a sua. Este capítulo mostra como organizar prompts longos.

> [!DICA] **Volta 1 · Entender e aplicar.** Ao terminar, você vai conseguir:
> - **organizar** prompts longos em seções com papéis claros;
> - **usar** marcações para separar instruções, material e exemplos;
> - **escolher** a ordem: material longo antes, pergunta e instruções finais depois.

> [!DICA] **De volta à espiral.** No livro do trabalho, [delimitadores](../trabalho/#/teoria/documentos-longos) separavam o documento das instruções. Aqui a ideia se estende para todas as partes de um prompt.

> [!INTUIÇÃO] **Pense antes de ler.** Num prompt com um relatório de 30 páginas, é melhor colocar a pergunta antes ou depois do relatório? Guarde para a seção 3.

## 1. As partes de um prompt longo

| Parte | Função | Exemplo |
|---|---|---|
| papel e objetivo | quem o modelo é nesta tarefa e para quê | "Você é revisor de contratos de aluguel para inquilinos." |
| contexto | informações sobre a situação | "O inquilino é estudante e assina sozinho." |
| material | documentos, dados, transcrições | o contrato |
| regras | o que fazer e o que evitar | "Cite a cláusula; não dê parecer jurídico." |
| exemplos | o padrão de saída | um item de lista já pronto |
| formato | como entregar | "Tabela: cláusula, risco, pergunta a fazer." |
| tarefa final | o pedido em si | "Liste as cláusulas que merecem atenção." |

## 2. Marcações

Marcações tornam visível onde cada parte começa e termina. Três estilos comuns:

```prompt
<contrato>
[texto do contrato]
</contrato>

<regras>
- Cite o número da cláusula em cada item.
- Se algo não estiver no contrato, diga "não consta".
</regras>

Tarefa: com base no contrato, liste as cláusulas que um inquilino deveria discutir antes de assinar.
```

- **marcações no estilo de etiquetas** (`<contrato>` … `</contrato>`): muito claras, fáceis de referenciar ("com base no texto em contrato");
- **títulos** (`## Regras`, `## Material`): bons para prompts que pessoas vão ler e editar;
- **aspas triplas ou traços**: suficientes para um único bloco de material.

O estilo importa menos que a **consistência**: escolha um e use em todo o prompt.

## 3. A ordem importa

Resposta do "Pense antes de ler": **em geral, depois**. Com textos longos, os modelos tendem a dar mais atenção ao **começo** e ao **fim** do contexto do que ao meio, um efeito estudado como "perdido no meio" (*lost in the middle*). Por isso:

- coloque o **material longo primeiro**;
- a **pergunta e as instruções finais no fim**, logo antes de o modelo começar a responder;
- se houver uma regra crítica, **repita-a** perto do fim ("lembre: cite a cláusula em cada item").

> [!DICA] No simulador [Busca](#/lab/rag), veja como o prompt é montado: instruções, trechos marcados com `<trecho>` e a pergunta no final.

## 4. Instruções positivas e específicas

Dentro das regras, prefira dizer **o que fazer** em vez de só o que não fazer:

| Em vez de | Escreva |
|---|---|
| não seja prolixo | use no máximo 5 itens, uma linha cada |
| não invente | use só o contrato; se não constar, escreva "não consta" |
| não use jargão | explique termos jurídicos entre parênteses |

E diga **por quê** quando a regra não é óbvia: "não use tabelas, porque o texto vai para um aplicativo de mensagem que não as exibe". A razão ajuda o modelo a aplicar a regra em casos que você não previu.

## 5. Instruções de sistema

Muitos serviços permitem **instruções de sistema** (ou personalizadas): um texto fixo que vale para toda a conversa ou para um assistente personalizado. É o lugar do papel, das regras permanentes e do formato padrão. O material e a pergunta vão nas mensagens. No livro para programadores, essa separação aparece na API.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Marcações como <contrato> e </contrato> servem para:
+ mostrar onde cada parte do prompt começa e termina
- deixar o prompt mais bonito
- programar o modelo
- esconder o contrato
> O modelo não confunde material com instrução.

? Com um documento muito longo, a pergunta deve ficar, em geral:
- no começo, antes do documento
+ no fim, depois do documento
- no meio do documento
- em outra conversa
> Modelos atendem mais ao começo e ao fim.

? "Perdido no meio" (lost in the middle) se refere a:
- prompts sem título
+ informações no meio de contextos longos receberem menos atenção
- modelos que se perdem na internet
- respostas pela metade
> Repita regras críticas perto do fim.

? Qual instrução é mais útil?
- não seja prolixo
+ use no máximo 5 itens, uma linha cada
- não escreva demais, por favor
- seja breve e não longo
> Diga o que fazer, com números.

? Explicar o porquê de uma regra ajuda porque:
- deixa o prompt mais longo
+ permite ao modelo aplicar a regra em casos não previstos
- é obrigatório
- substitui os exemplos
> A razão generaliza melhor que a ordem solta.
```

## 6. Exercícios

**1.** Reorganize em seções com marcações: "Resuma isso focando em prazos, sem inventar, em tabela [cola 20 páginas de edital] e diga o que precisa entregar."

<details>
<summary>Ver solução</summary>

`<edital>` [texto] `</edital>` / `<regras>` use só o edital; se algo não constar, escreva "não consta"; cite a seção `</regras>` / `<formato>` tabela: o que entregar, prazo, seção `</formato>` / Tarefa: liste o que precisa ser entregue e os prazos.

</details>

**2.** Reescreva de forma positiva e específica: "Não use linguagem difícil e não faça textos enormes."

<details>
<summary>Ver solução</summary>

"Escreva para alguém do 9º ano: frases curtas, termos técnicos explicados entre parênteses, no máximo 150 palavras."

</details>

**3.** Por que repetir uma regra crítica perto do fim de um prompt longo?

<details>
<summary>Ver solução</summary>

Porque informações no meio de contextos longos tendem a receber menos atenção. Repetir a regra perto da tarefa final aumenta a chance de ela ser seguida.

</details>
