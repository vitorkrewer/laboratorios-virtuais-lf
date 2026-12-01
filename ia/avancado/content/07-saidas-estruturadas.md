# Saídas estruturadas

Quando a resposta da IA vai ser lida por uma pessoa, texto corrido funciona. Quando vai ser **colada numa planilha**, **comparada** com outras ou **usada pela próxima etapa** de uma cadeia, ela precisa de estrutura: campos fixos, valores padronizados, nada de comentários extras. Este capítulo mostra como pedir saídas que encaixam onde você precisa.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **definir** campos, tipos e valores permitidos de uma saída;
> - **pedir** tabelas, CSV e JSON sem texto extra;
> - **tratar** campos ausentes sem que a IA invente valores.

> [!DICA] **De volta à espiral.** No capítulo 5, a saída de uma etapa virava a entrada da próxima, e para isso precisava de formato previsível. No capítulo 2, os exemplos fixavam o formato. Aqui as duas ideias se juntam.

> [!INTUIÇÃO] **Pense antes de ler.** Você pede uma tabela com "data de nascimento" de 50 currículos, e um deles não informa a data. O que a IA tende a fazer? Guarde para a seção 3.

## 1. Defina os campos

Uma saída estruturada começa por uma **especificação**: o nome de cada campo, o tipo de valor e o que é permitido.

| Campo | Tipo | Valores permitidos |
|---|---|---|
| pedido | texto | número do pedido como aparece na mensagem |
| categoria | lista fechada | atraso, defeito, cobrança, outro |
| urgente | sim/não | sim, não |
| valor | número | em reais, com ponto decimal, ou vazio |
| resumo | texto | até 15 palavras |

Listas fechadas evitam que a mesma coisa apareça com nomes diferentes ("atraso", "Atrasado", "entrega atrasada"), o que estraga qualquer contagem.

## 2. Formatos comuns

- **Tabela**: boa para ler e copiar para planilhas. Peça "uma linha por item, sem linhas de total".
- **CSV** (valores separados por vírgula ou ponto e vírgula): cola direto numa planilha. Diga o separador e peça "sem texto antes ou depois".
- **JSON**: formato de dados usado por programas. Mesmo sem programar, é útil para padronizar registros e para quem vai importar os dados em outro sistema.

```prompt
Para cada mensagem abaixo, devolva uma linha de CSV com os campos: pedido;categoria;urgente;valor;resumo
- categoria: apenas atraso, defeito, cobranca ou outro
- urgente: sim ou nao
- valor: número com ponto decimal; deixe vazio se não houver valor
- resumo: até 15 palavras
Não escreva nada além das linhas de CSV, começando pela linha de cabeçalho.

<mensagens>
[mensagens numeradas]
</mensagens>
```

```resposta
pedido;categoria;urgente;valor;resumo
4521;atraso;sim;;Pedido de cadeiras atrasado, evento no dia 24
889;cobranca;nao;129.90;Cobrança em duplicidade na fatura de março
```

## 3. Campos ausentes

Resposta do "Pense antes de ler": muitas vezes, **inventa uma data plausível**, porque a tabela "pede" um valor em cada célula. Regras para evitar isso:

- diga explicitamente **o que usar quando faltar**: vazio, "não informado" ou `null` no JSON;
- peça um campo extra de **observação** para casos estranhos;
- confira por amostragem as linhas com campos que você sabe que costumam faltar.

> [!ATENÇÃO] Uma tabela bem formatada parece confiável. Formato não é conteúdo: confira os valores, sobretudo números e datas.

## 4. Exemplos e validação

- **Um exemplo completo** de saída (capítulo 2) fixa o formato melhor que qualquer descrição.
- **Conte as linhas**: se entraram 50 mensagens, devem sair 50 linhas. Modelos às vezes pulam ou juntam itens em listas longas.
- **Valide os valores**: na planilha, um filtro na coluna "categoria" mostra na hora se apareceu algo fora da lista.
- **Divida listas longas** em blocos de 20 a 50 itens.

> [!DICA] No simulador [Cadeia](#/lab/cadeia), a etapa 1 devolve uma tabela com campos fixos (avaliação, problemas, elogios). É ela que torna a contagem da etapa 2 possível e conferível.

## 5. Saídas estruturadas garantidas

Alguns serviços e APIs oferecem modos de **saída estruturada**, em que o modelo é obrigado a seguir um esquema de campos definido. Isso garante o **formato**, não a **correção** dos valores. O uso pela API aparece no livro para programadores.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Por que usar listas fechadas de valores, como "atraso, defeito, cobrança, outro"?
+ para a mesma coisa não aparecer com nomes diferentes e a contagem funcionar
- para o texto ficar mais bonito
- porque o modelo não entende listas abertas
- para economizar tokens apenas
> "Atraso" e "Atrasado" estragam a contagem.

? Para colar o resultado direto numa planilha, o formato mais prático é:
- texto corrido
+ CSV com separador definido e sem texto extra
- um poema
- uma lista com emojis
> Diga o separador e peça só as linhas.

? Quando um campo não aparece no material, você deve pedir que a IA:
- invente um valor plausível
+ deixe vazio ou escreva "não informado"
- apague a linha
- use a média
> Sem essa regra, ela tende a preencher.

? Entraram 50 mensagens e saíram 48 linhas. Isso indica que:
- está tudo certo
+ a IA pulou ou juntou itens: confira
- a planilha está errada
- duas mensagens eram iguais, com certeza
> Conte as linhas.

? Modos de saída estruturada garantem:
- que os valores estão corretos
+ que o formato segue o esquema, não que os valores estejam certos
- que nada foi inventado
- que a resposta é curta
> Formato não é conteúdo.
```

## 6. Exercícios

**1.** Especifique os campos para extrair, de currículos, nome do curso, instituição, ano de conclusão e se está em andamento.

<details>
<summary>Ver solução</summary>

curso (texto, como escrito); instituicao (texto); ano_conclusao (número de 4 dígitos ou vazio); em_andamento (sim, nao ou nao_informado). Regra: não deduza o ano de conclusão a partir do ano de início.

</details>

**2.** Escreva a regra para o campo "valor" quando a mensagem diz "uns trezentos reais".

<details>
<summary>Ver solução</summary>

Por exemplo: "valor: só números exatos que aparecem no texto; para valores aproximados ('uns trezentos'), deixe vazio e escreva o trecho no campo observacao".

</details>

**3.** Por que dividir uma lista de 500 itens em blocos?

<details>
<summary>Ver solução</summary>

Porque listas longas aumentam a chance de itens pulados, juntados ou com formato quebrado, e cada bloco fica fácil de conferir (contar linhas, filtrar valores) antes de juntar tudo.

</details>
