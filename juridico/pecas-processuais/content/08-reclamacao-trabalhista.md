# Reclamação trabalhista

A reclamação trabalhista é mais simples na forma do que a inicial cível, mas tem uma exigência que muda tudo desde a Reforma Trabalhista: **o pedido precisa ter valor**. Somam-se a isso a escolha do rito, a prescrição e as regras de gratuidade e honorários. A IA ajuda a organizar a narrativa e a montar a tabela de pedidos; os valores você calcula.

> [!DICA] **Parte 3 · Processo do trabalho.** Ao terminar, você vai conseguir:
> - **aplicar** os requisitos do art. 840 da CLT;
> - **escolher** entre rito ordinário e sumaríssimo;
> - **verificar** a prescrição;
> - **montar** a tabela de pedidos com valores estimados.

> [!INTUIÇÃO] **Pense antes de ler.** O pedido de horas extras foi feito "em valor a apurar em liquidação". O que pode acontecer com ele? Guarde para a seção 1.

## 1. Requisitos (CLT, art. 840, § 1º)

Sendo escrita, a reclamação deve conter:

- a designação do **juízo**;
- a **qualificação** das partes;
- a **breve exposição dos fatos** de que resulte o dissídio;
- o **pedido**, que deverá ser **certo, determinado e com indicação de seu valor**;
- data e assinatura do reclamante ou de seu representante.

Resposta do "Pense antes de ler": os pedidos que não atenderem a essas exigências serão **julgados extintos sem resolução do mérito** (art. 840, § 3º). Na prática, o TST admite que o valor seja **estimado** (Instrução Normativa nº 41/2018): o importante é indicar um valor coerente com os fatos e mostrar o critério.

## 2. Rito

| Rito | Quando |
|---|---|
| **sumaríssimo** | causas cujo valor não exceda **40 salários mínimos** (art. 852-A), exceto aquelas em que é parte a administração pública direta, autárquica e fundacional; pedido certo e determinado, com valor (art. 852-B) |
| **ordinário** | as demais |

O rito influencia o número de testemunhas, os prazos de julgamento e o cabimento de recurso de revista.

## 3. Prescrição

Créditos trabalhistas prescrevem em **5 anos**, até o limite de **2 anos após a extinção do contrato** (Constituição, art. 7º, XXIX; CLT, art. 11). Na prática:

- ajuizada a ação dentro de 2 anos da saída, podem ser cobrados os últimos 5 anos contados do **ajuizamento**;
- depois de 2 anos da saída, a pretensão está prescrita.

## 4. Gratuidade e honorários

- **justiça gratuita**: pode ser concedida a quem recebe salário igual ou inferior a **40% do limite máximo dos benefícios do Regime Geral de Previdência Social**, ou a quem comprovar insuficiência de recursos (art. 790, §§ 3º e 4º);
- **honorários de sucumbência**: entre **5% e 15%** (art. 791-A), devidos também pelo reclamante nos pedidos em que perder. O STF julgou inconstitucional parte do § 4º do art. 791-A (ADI 5766), que tratava da cobrança do beneficiário da justiça gratuita; confira o alcance atual antes de orientar o cliente.

Pedidos inflados aumentam o risco de honorários sobre o que for julgado improcedente. Peça o que os fatos e as provas sustentam.

## 5. Tabela de pedidos

```prompt
Com base nos fatos abaixo (anonimizados), monte a tabela de pedidos de uma reclamação trabalhista: pedido, fundamento legal (artigo da CLT ou da Constituição, marcando [VERIFICAR] os que não tiver certeza), fatos e provas que o sustentam, e a FÓRMULA de cálculo estimado (ex.: horas extras = horas por semana × semanas × valor da hora × adicional). Deixe a coluna de valor em branco: vou calcular na planilha.
Indique também o período não prescrito, considerando a data de saída e a data prevista para o ajuizamento.
Não cite súmulas nem julgados.
"""
[fatos: função, salário, jornada, datas de admissão e saída, o que não foi pago]
"""
```

> [!DICA] No simulador [Checklist da inicial](#/lab/checklist), confira os requisitos da reclamação trabalhista e da inicial cível lado a lado.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Pelo art. 840, § 1º, da CLT, o pedido deve ser:
- genérico, a apurar em liquidação
+ certo, determinado e com indicação de seu valor
- só certo
- feito oralmente
> Desde a Reforma de 2017.

? O pedido sem indicação de valor pode ser:
+ julgado extinto sem resolução do mérito
- presumido no valor máximo
- julgado procedente de ofício
- convertido em dano moral
> Art. 840, § 3º.

? O rito sumaríssimo abrange causas de valor até:
- 20 salários mínimos
+ 40 salários mínimos
- 60 salários mínimos
- 2 salários mínimos
> Art. 852-A.

? Um empregado saiu da empresa há 1 ano e 6 meses. Até quando pode ajuizar e quanto pode cobrar?
- prazo encerrado
+ tem até 2 anos da saída e cobra os 5 anos anteriores ao ajuizamento
- pode cobrar todo o contrato, sem limite
- só os últimos 2 anos
> Art. 7º, XXIX, da Constituição.

? Os honorários de sucumbência na Justiça do Trabalho são fixados entre:
- 10% e 20%
+ 5% e 15%
- 1% e 5%
- não existem
> Art. 791-A.
```

## 6. Exercícios

**1.** Um empregado trabalhou de 2019 a março de 2026 e vai ajuizar a ação em dezembro de 2026. Qual período pode ser cobrado?

<details>
<summary>Ver solução</summary>

A ação está dentro de 2 anos da saída (março de 2026). Podem ser cobrados os créditos dos 5 anos anteriores ao ajuizamento: de dezembro de 2021 em diante. O que é anterior está prescrito.

</details>

**2.** Escreva a fórmula estimada para 1 hora extra por dia, 22 dias por mês, por 12 meses, com hora de R$ 20 e adicional de 50%.

<details>
<summary>Ver solução</summary>

1 h × 22 dias × 12 meses × R$ 20 × 1,5 = R$ 7.920 (sem reflexos). Faça a conta numa planilha e acrescente os reflexos pedidos, se houver fundamento.

</details>
