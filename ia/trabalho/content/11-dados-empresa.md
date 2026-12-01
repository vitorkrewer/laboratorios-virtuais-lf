# Dados da empresa, sigilo e LGPD

A pergunta certa não é "posso usar IA no trabalho?", e sim "**com esta informação, nesta ferramenta, posso?**". Um texto público pode ir quase para qualquer lugar; uma planilha de salários, para quase nenhum. Este capítulo abre a terceira volta com o tema que mais preocupa as empresas: para onde vão os dados.

> [!DICA] **Volta 3 · Analisar e avaliar.** Ao terminar, você vai conseguir:
> - **diferenciar** ferramentas pessoais de ferramentas contratadas pela empresa;
> - **classificar** informações pelo nível de sigilo;
> - **explicar** o que a LGPD tem a ver com colar dados de clientes e colegas numa IA.

> [!DICA] **De volta à espiral.** No livro anterior, você aprendeu a [não colar seus dados pessoais](../dia-a-dia/#/teoria/privacidade). No trabalho, os dados quase nunca são seus: são da empresa, dos clientes e dos colegas.

> [!INTUIÇÃO] **Pense antes de ler.** Se você apagar a conversa depois, tudo bem colar a planilha de clientes num assistente pessoal? Guarde para a seção 2.

## 1. Ferramenta pessoal ou corporativa

| | Conta pessoal (gratuita ou paga individual) | Ferramenta contratada pela empresa |
|---|---|---|
| uso dos dados para treinar | depende das configurações e do plano | em geral, contratos corporativos não usam os dados para treino |
| quem controla o acesso | você | a empresa (contas, permissões, auditoria) |
| contrato de sigilo | termos de uso padrão | contrato negociado, com cláusulas de proteção de dados |
| se você sair da empresa | o histórico fica na sua conta | o histórico fica com a empresa |

As regras exatas mudam de serviço para serviço e de contrato para contrato; quem sabe as da sua empresa é a área de TI, segurança ou jurídico.

## 2. Apagar não resolve

Resposta do "Pense antes de ler": **não**. Apagar a conversa pode não apagar cópias guardadas pelo serviço por um tempo, não desfaz uso em treinamento que já tenha ocorrido e, principalmente, não muda o fato de que dados de clientes saíram para um lugar não autorizado. Sem a política permitir, **não cole**.

## 3. Classificar a informação

Muitas empresas usam níveis de classificação. Um esquema simples:

| Nível | Exemplos | Com IA |
|---|---|---|
| público | site, materiais publicados, comunicados oficiais | qualquer ferramenta permitida |
| interno | processos, relatórios internos, atas de rotina | ferramenta aprovada |
| confidencial | contratos, propostas, estratégia, código-fonte | ferramenta aprovada, com cuidado e só o necessário |
| restrito | salários, dados de saúde, demissões não anunciadas, senhas, dados pessoais em massa | em geral, nenhuma IA, a não ser que a política permita explicitamente |

> [!DICA] No simulador [Pode colar?](#/lab/sigilo), classifique dez informações comuns do trabalho e confira o raciocínio de cada uma.

## 4. LGPD em uma página

A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) se aplica ao tratamento de **dados pessoais**: informações que identificam ou podem identificar uma pessoa, como nome, CPF, e-mail, telefone e endereço. Colar dados de clientes ou colegas numa IA é uma forma de **tratamento**, e por isso precisa de:

- uma **base legal** (por exemplo, execução de contrato ou interesse legítimo) e uma **finalidade** clara;
- **necessidade**: usar só os dados indispensáveis para a tarefa;
- **segurança**: ferramentas e contratos que protejam os dados.

**Dados sensíveis** (saúde, religião, opinião política, origem racial ou étnica, vida sexual, dados genéticos ou biométricos, filiação sindical) têm proteção ainda maior. A fiscalização é da Autoridade Nacional de Proteção de Dados (ANPD).

> [!ATENÇÃO] Este capítulo não é orientação jurídica. Na dúvida, consulte o encarregado de dados (DPO) ou o jurídico da empresa.

**Na prática:** anonimize. Troque nomes por [CLIENTE 1], tire CPFs e telefones, use totais em vez de linhas individuais. Muitas tarefas funcionam igual sem os dados pessoais.

## 5. IA paralela

Quando a empresa não oferece uma ferramenta nem uma política, as pessoas usam suas contas pessoais por conta própria. Isso tem nome: **IA paralela** (em inglês, *shadow AI*). Proibir sem oferecer alternativa costuma só esconder o uso. O caminho que funciona: uma ferramenta aprovada, uma política curta e clara, e treinamento (capítulo 14).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A pergunta certa sobre IA no trabalho é:
- posso usar IA?
+ com esta informação, nesta ferramenta, posso?
- qual IA é a mais inteligente?
- a IA é gratuita?
> Depende do dado e da ferramenta.

? Apagar a conversa depois de colar dados de clientes num assistente pessoal:
- resolve o problema
+ não resolve: os dados já saíram para um lugar não autorizado
- é exigido pela LGPD
- impede qualquer cópia
> Sem a política permitir, não cole.

? Pela LGPD, dado pessoal é:
- só o CPF
+ qualquer informação que identifique ou possa identificar uma pessoa
- só dados de saúde
- só dados de clientes estrangeiros
> Nome, e-mail, telefone, endereço, CPF...

? Uma planilha com salários e nomes da equipe é, em geral, informação:
- pública
- interna
+ restrita
- irrelevante
> Dados pessoais e sigilosos.

? IA paralela (shadow AI) é:
- uma IA que funciona sem internet
+ o uso de ferramentas não autorizadas pelos funcionários, por conta própria
- uma IA de reserva
- um tipo de vírus
> Surge quando não há ferramenta nem política.
```

## 6. Exercícios

**1.** Classifique (público, interno, confidencial, restrito): (a) cardápio do refeitório; (b) proposta comercial para um cliente; (c) laudos médicos de funcionários; (d) manual de procedimentos internos.

<details>
<summary>Ver solução</summary>

(a) Interno (ou público, se divulgado). (b) Confidencial. (c) Restrito: dados de saúde são sensíveis. (d) Interno.

</details>

**2.** Reescreva o pedido para preservar os dados: "Analise as reclamações destes 30 clientes (nome, CPF, telefone, texto) e diga os principais problemas."

<details>
<summary>Ver solução</summary>

Tirar nome, CPF e telefone e manter só o texto, numerado: "Abaixo estão 30 reclamações anônimas, numeradas. Agrupe por tipo de problema, ordene por frequência e cite os números das reclamações de cada grupo." E usar a ferramenta aprovada.

</details>

**3.** Sua empresa não tem política de IA. Cite três perguntas para levar à sua liderança.

<details>
<summary>Ver solução</summary>

Quais ferramentas podemos usar? Que tipos de informação podem ou não ser colados? Quem revisa o que é produzido com IA antes de ir para clientes? (Outras: se há treinamento previsto e a quem perguntar em caso de dúvida.)

</details>
