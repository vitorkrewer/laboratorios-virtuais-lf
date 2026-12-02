# Direito do consumidor e Juizado Especial

Ações de consumo são uma das maiores fatias do contencioso cível: negativação indevida, cobrança abusiva, produto com defeito, serviço mal prestado, voo cancelado. Muitas tramitam no **Juizado Especial Cível**, com regras próprias. A IA ajuda muito a organizar provas e fatos dessas ações, que costumam ter muitos documentos pequenos (prints, protocolos, faturas).

> [!DICA] **Parte 2 · Consumidor.** Ao terminar, você vai conseguir:
> - **aplicar** as regras centrais do CDC para vício, fato do produto e cobrança indevida;
> - **escolher** entre Juizado Especial e procedimento comum;
> - **organizar** provas de consumo com a IA;
> - **redigir** a inicial e a contestação do fornecedor.

> [!INTUIÇÃO] **Pense antes de ler.** O consumidor comprou uma geladeira que parou em 40 dias. Ainda dá tempo de reclamar do vício? Guarde para a seção 1.

## 1. As regras que mais aparecem

| Tema | Regra do CDC |
|---|---|
| inversão do ônus da prova | direito básico do consumidor, quando o juiz entender verossímil a alegação ou o consumidor hipossuficiente (art. 6º, VIII) |
| defeito do serviço | o fornecedor responde **independentemente de culpa** (art. 14) |
| vício do produto | o fornecedor tem até 30 dias para sanar; não sanado, o consumidor escolhe substituição, restituição do valor ou abatimento do preço (art. 18) |
| prazo para reclamar de vício aparente | **30 dias** para bens não duráveis e **90 dias** para duráveis (art. 26) |
| danos por fato do produto ou do serviço | prescrição em **5 anos** (art. 27) |
| cobrança indevida paga | repetição do indébito **em dobro**, salvo engano justificável (art. 42, parágrafo único) |
| cadastros de inadimplentes | o consumidor deve ser comunicado por escrito da abertura do cadastro (art. 43, § 2º) |

Resposta do "Pense antes de ler": **sim**. A geladeira é bem durável: o prazo para reclamar do vício aparente é de 90 dias (art. 26, II), contados da entrega. Para vício oculto, o prazo começa quando o defeito aparece (art. 26, § 3º).

## 2. Juizado Especial ou procedimento comum

| Ponto | Juizado Especial Cível (Lei nº 9.099/1995) |
|---|---|
| valor | causas até **40 salários mínimos** (art. 3º, I) |
| advogado | dispensável nas causas até **20 salários mínimos** (art. 9º); obrigatório no recurso |
| quem pode ser autor | pessoas físicas capazes e, entre outras, microempresas e empresas de pequeno porte (art. 8º, § 1º) |
| prova | sem perícia complexa: casos que exigem perícia técnica costumam ir para a justiça comum |
| recurso contra a sentença | **recurso inominado**, em 10 dias (art. 42), para a Turma Recursal |
| prazos | em dias úteis |

## 3. Antes do processo

Muitos conflitos se resolvem pela plataforma **consumidor.gov.br** ou pelo Procon. Além de resolver, o registro da tentativa serve como prova da resistência do fornecedor. A IA ajuda a escrever reclamações claras, com fatos, protocolos e o pedido objetivo.

## 4. Organizar provas com a IA

Ações de consumo têm muitas provas pequenas. Peça uma **tabela de provas**: data, documento (print, fatura, protocolo, e-mail), o que prova e qual pedido sustenta. O que não tiver prova, a IA marca [SEM PROVA], para você decidir se mantém o pedido.

```prompt
Organize as provas abaixo (anonimizadas) numa tabela: data, tipo de documento, o que ele prova, qual pedido sustenta.
Ao final, liste os fatos da narrativa do cliente que ainda estão [SEM PROVA].
Fatos:
"""
[cole a narrativa e a lista de documentos]
"""
```

## 5. Inicial e defesa

Na **inicial**, ligue cada pedido (declaração de inexistência do débito, exclusão do cadastro, repetição em dobro, dano moral) a fatos e provas, peça a inversão do ônus da prova quando cabível e justifique a urgência se houver pedido liminar. Na **contestação do fornecedor**, enfrente a existência da relação, a regularidade da cobrança ou do serviço, as excludentes de responsabilidade (como culpa exclusiva do consumidor ou de terceiro, art. 14, § 3º) e a extensão do dano.

> [!ATENÇÃO] Em dano moral por negativação, a existência de outras inscrições legítimas e preexistentes pode afastar a indenização, segundo entendimento sumulado do STJ. Pesquise o entendimento atual e o caso concreto antes de pedir ou contestar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O prazo para reclamar de vício aparente em bem durável é de:
- 30 dias
+ 90 dias
- 5 anos
- 1 ano
> Art. 26, II.

? A responsabilidade do fornecedor de serviços por defeitos é:
+ independente de culpa
- só com dolo
- só com culpa grave
- inexistente
> Art. 14.

? No Juizado Especial Cível, o advogado é dispensável nas causas até:
- 40 salários mínimos
+ 20 salários mínimos
- 60 salários mínimos
- qualquer valor
> Art. 9º da Lei nº 9.099/1995.

? O recurso contra a sentença do Juizado Especial Cível é:
- apelação, em 15 dias
+ recurso inominado, em 10 dias
- agravo, em 15 dias
- recurso ordinário, em 8 dias
> Art. 42 da Lei nº 9.099/1995.

? O consumidor que pagou cobrança indevida tem direito, salvo engano justificável, a:
- devolução simples
+ devolução em dobro do que pagou em excesso
- só dano moral
- nada
> Art. 42, parágrafo único.
```

## 6. Exercícios

**1.** Uma consumidora teve o nome negativado por dívida de um cartão que nunca contratou. Liste os pedidos possíveis.

<details>
<summary>Ver solução</summary>

Declaração de inexistência do débito; exclusão da inscrição (com pedido de tutela de urgência, se houver prejuízo atual, como crédito negado); indenização por dano moral, com valor pretendido; inversão do ônus da prova (art. 6º, VIII), já que cabe ao fornecedor provar a contratação. Verificar se há outras inscrições anteriores e legítimas.

</details>

**2.** Juizado ou procedimento comum? Defeito numa caminhonete de R$ 280 mil, com necessidade de perícia mecânica.

<details>
<summary>Ver solução</summary>

Procedimento comum: o valor supera 40 salários mínimos e o caso exige perícia técnica, o que não combina com o rito simplificado do Juizado.

</details>
