# Documentos longos: pergunte ao texto

Contratos, editais, manuais, políticas internas, relatórios de cem páginas. Ler tudo leva horas; perguntar à IA leva segundos. O segredo está em fazer a IA responder **a partir do documento**, mostrar **de onde** tirou cada resposta e admitir quando o documento **não diz**. Este capítulo abre a segunda volta.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **delimitar** o documento no pedido, separando material de instruções;
> - **exigir** o trecho e a cláusula de cada resposta;
> - **tratar** perguntas que o documento não responde.

> [!DICA] **De volta à espiral.** No capítulo 4, um resumo podia distorcer ou inventar. Com perguntas a documentos, o risco é o mesmo, e a defesa é a que você já viu no livro anterior: [dar o material](../dia-a-dia/#/teoria/alucinacao) e pedir a fonte.

> [!INTUIÇÃO] **Pense antes de ler.** Você cola a política de reembolso da empresa e pergunta sobre lavanderia, que a política não cita. O que a IA tende a responder? Guarde para a seção 3.

## 1. Sem o documento, a resposta é genérica

Perguntar "qual o limite de alimentação em viagens?" sem colar a política faz a IA responder com o que **costuma** valer em empresas em geral. Pode até soar razoável, mas não é sobre a **sua** empresa. Para documentos internos, a IA só sabe o que você der a ela.

## 2. Delimitadores e instruções claras

Quando o pedido mistura instruções e um texto longo, a IA pode confundir os dois. **Delimitadores** marcam onde o material começa e termina:

```bom
Responda à pergunta usando SOMENTE a política entre as aspas triplas. Copie o trecho que justifica a resposta e diga o número da cláusula. Se a política não tratar do assunto, responda "O documento não trata disso" e não complete com o que costuma valer em outras empresas.

Pergunta: Fui de carro próprio e rodei 300 km. Quanto recebo?

"""
[política colada aqui]
"""
```

Aspas triplas, linhas de traços (`---`) ou marcações como `<documento>` e `</documento>` funcionam. O importante é ser consistente.

> [!DEFINIÇÃO] **Delimitadores** são marcas que separam o material (documento, transcrição, e-mail) das instruções. Eles também ajudam a proteger contra instruções escondidas dentro do material (injeção de prompt).

## 3. "O documento não trata disso"

Resposta do "Pense antes de ler": muitas vezes, **uma regra plausível e inventada**: "Em viagens com mais de 7 dias, a lavanderia é reembolsada até R$ 50". O modelo sabe que políticas costumam ter regras assim e completa a lacuna. Você só não cai nisso se:

1. **autorizar explicitamente** a resposta "o documento não trata disso";
2. **exigir o trecho** de origem: sem trecho, sem resposta;
3. **conferir** o trecho no documento (ele existe? diz isso mesmo?).

> [!DICA] No simulador [Documento](#/lab/documento), passe pelos três modos: pergunta solta, com o documento e documento + trecho. Compare principalmente as respostas sobre lavanderia e sobre o hotel.

## 4. Respostas vagas também são um problema

Nem todo erro é invenção. "Sim, desde que tenha autorização" é verdade, mas não diz **de quem**, **como** e **quando**. O trecho exato resolve: "só é reembolsada com autorização prévia, por escrito, do gestor". Peça a resposta **com as condições**.

## 5. Documentos muito longos

- **Pergunte por partes:** em vez de "resuma o edital", pergunte "quais são os documentos exigidos para inscrição?" e "quais os prazos?".
- **Diga onde procurar,** se souber: "no capítulo 4, que trata de penalidades".
- **Cuidado com tabelas e anexos:** a leitura de tabelas em PDF falha com frequência. Confira os números na tabela original.
- **Arquivos escaneados** (fotos de páginas) passam por reconhecimento de texto, que troca letras e números.

> [!ATENÇÃO] Contratos, editais e documentos jurídicos: use a IA para **encontrar e entender**, não para **decidir**. Antes de assinar, contestar ou cumprir um prazo, leia a cláusula original e, se for o caso, consulte o jurídico.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Perguntar sobre a política interna sem colar o documento resulta em:
- a resposta certa sobre a sua empresa
+ uma resposta genérica sobre o que costuma valer em outras empresas
- nenhuma resposta
- a política inteira
> A IA só sabe o que você der a ela.

? Delimitadores servem para:
+ separar o material colado das instruções
- deixar o texto mais bonito
- traduzir o documento
- diminuir o número de palavras
> E ajudam contra instruções escondidas no material.

? A política não fala de lavanderia. A resposta desejável é:
- uma regra comum em outras empresas
+ "o documento não trata disso", com a sugestão de perguntar a quem sabe
- um valor aproximado
- sim, sempre
> Autorize explicitamente essa resposta.

? Exigir o trecho de origem ajuda porque:
- deixa a resposta mais longa
+ permite conferir em segundos se o documento diz aquilo
- impede qualquer erro
- dispensa ler o documento
> Sem trecho, sem resposta.

? Em PDFs com tabelas, você deve:
- confiar nos números extraídos
+ conferir os números na tabela original
- ignorar as tabelas
- pedir para a IA arredondar
> A leitura de tabelas falha com frequência.
```

## 6. Exercícios

**1.** Escreva o pedido para extrair de um edital os documentos exigidos e os prazos, com referência à seção.

<details>
<summary>Ver solução</summary>

"Usando só o edital entre as aspas triplas, liste numa tabela: documento exigido, prazo de entrega e número da seção. Se algum prazo não estiver no edital, escreva 'não informado'. Não acrescente exigências de outros editais."

</details>

**2.** A resposta veio com um trecho entre aspas que você não encontra no documento. O que isso indica?

<details>
<summary>Ver solução</summary>

Que o trecho pode ter sido inventado ou parafraseado como citação. A resposta não deve ser usada até você achar a passagem real no documento.

</details>

**3.** Por que perguntar por partes funciona melhor que "resuma este manual de 200 páginas"?

<details>
<summary>Ver solução</summary>

Porque cada pergunta foca num tipo de informação, a IA dá respostas mais específicas e você confere cada uma no ponto certo. Um resumo geral de 200 páginas inevitavelmente omite e simplifica.

</details>
