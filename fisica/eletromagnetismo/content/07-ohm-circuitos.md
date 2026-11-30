# Lei de Ohm, série e paralelo

No capítulo 2, a analogia da água dizia que mais tensão empurra mais corrente e mais resistência a freia. Georg Ohm transformou isso numa lei simples em 1827. Com ela e duas regras de soma, dá para calcular a corrente em qualquer ponto de um circuito de lâmpadas, de chuveiros ou de LEDs.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **aplicar** a lei de Ohm, $U = R\,i$;
> - **calcular** a resistência equivalente em série e em paralelo;
> - **analisar** por que as instalações de casa usam ligação em paralelo.

> [!DICA] **De volta à espiral.** No capítulo 2, você viu em palavras que em série tudo apaga junto e em paralelo cada aparelho tem seu caminho. Aqui esses comportamentos ganham números.

> [!INTUIÇÃO] **Pense antes de ler.** Três lâmpadas iguais, ligadas a uma mesma bateria. Elas brilham mais em série ou em paralelo? Quanto mais? Guarde para a seção 4.

## 1. A lei de Ohm

$$U = R\,i$$

| Símbolo | O que é | Unidade |
|---|---|---|
| $U$ | tensão nos terminais do componente | volt (V) |
| $R$ | resistência | ohm (Ω) |
| $i$ | corrente que atravessa o componente | ampère (A) |

> [!EXEMPLO] Uma resistência de 20 Ω ligada em 6 V: $i = 6/20 = 0{,}3$ A.

Componentes que obedecem a essa relação com $R$ constante se chamam **ôhmicos**. Muitos não obedecem: o filamento de uma lâmpada incandescente aumenta de resistência ao esquentar, e um LED quase não conduz abaixo de uma certa tensão.

A resistência de um fio depende do material, cresce com o comprimento e diminui com a espessura. Por isso o chuveiro de alta potência exige fio mais grosso.

## 2. Em série

Num único caminho, a **mesma corrente** atravessa todos os componentes, e as tensões se somam:

$$R_\text{eq} = R_1 + R_2 + R_3 + \ldots$$

> [!EXEMPLO] Três lâmpadas de 10 Ω em série numa bateria de 6 V: $R_\text{eq} = 30$ Ω, $i = 0{,}2$ A, e cada lâmpada fica com $10 \times 0{,}2 = 2$ V.

## 3. Em paralelo

Cada componente fica ligado diretamente aos dois polos: **todos recebem a mesma tensão**, e as correntes se somam:

$$\frac{1}{R_\text{eq}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \ldots$$

A resistência equivalente fica **menor** que a menor das resistências: cada ramo novo é mais um caminho aberto para a corrente.

> [!EXEMPLO] Três lâmpadas de 10 Ω em paralelo em 6 V: cada uma recebe 6 V e $i = 0{,}6$ A; total 1,8 A; $R_\text{eq} = 10/3 \approx 3{,}3$ Ω.

## 4. Série contra paralelo

Resposta do "Pense antes de ler": em **paralelo**. A potência numa lâmpada é $U^2/R$ (capítulo 8). Em paralelo, cada lâmpada recebe 6 V; em série, só 2 V. Com um terço da tensão, a potência cai para **um nono**: as lâmpadas em série brilham muito menos.

| | Série | Paralelo |
|---|---|---|
| corrente | a mesma em todos | se divide entre os ramos |
| tensão | se divide | a mesma em todos |
| se um desliga | todos apagam | os outros continuam |
| resistência equivalente | soma: aumenta | diminui a cada ramo |

> [!DICA] No simulador [Circuitos](#/lab/circuito), monte os dois casos com 6 V e compare os números de cada lâmpada. Mude a resistência da lâmpada do meio: em série, ela muda o brilho de todas; em paralelo, só o dela.

## 5. Por que a casa é em paralelo

Na casa, todos os aparelhos precisam da mesma tensão (127 V ou 220 V) e precisam funcionar de forma independente. Só a ligação em paralelo garante isso. O preço: cada aparelho ligado acrescenta corrente no fio principal. Aparelhos demais ao mesmo tempo, num mesmo circuito, puxam corrente demais, esquentam os fios e desarmam o disjuntor.

> [!ATENÇÃO] O "benjamim" ou a régua com muitos aparelhos de alta potência (aquecedor, ferro, micro-ondas) somam as correntes num único fio e numa única tomada. É uma causa comum de superaquecimento e incêndio.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma resistência de 50 Ω ligada em 10 V é atravessada por:
- 500 A
+ 0,2 A
- 5 A
- 60 A
> i = U/R.

? Duas resistências de 20 Ω em série equivalem a:
- 10 Ω
+ 40 Ω
- 20 Ω
- 400 Ω
> Em série, somam.

? Duas resistências de 20 Ω em paralelo equivalem a:
+ 10 Ω
- 40 Ω
- 20 Ω
- 0 Ω
> 1/R = 1/20 + 1/20.

? Em paralelo, todos os componentes recebem:
- a mesma corrente
+ a mesma tensão
- a mesma potência sempre
- nenhuma tensão
> Ligados diretamente aos dois polos.

? Ligar mais um aparelho em paralelo na casa faz a corrente total:
+ aumentar
- diminuir
- ficar igual
- cair a zero
> Mais um caminho, mais corrente.
```

## 6. Exercícios

**1.** Uma lâmpada de 6 Ω e outra de 12 Ω são ligadas em série numa bateria de 9 V. Qual a corrente e a tensão em cada uma?

<details>
<summary>Ver solução</summary>

$R_\text{eq} = 18$ Ω, $i = 0{,}5$ A. Tensões: $6 \times 0{,}5 = 3$ V e $12 \times 0{,}5 = 6$ V (somam 9 V).

</details>

**2.** As mesmas lâmpadas em paralelo, em 9 V: qual a corrente em cada uma e a total?

<details>
<summary>Ver solução</summary>

$9/6 = 1{,}5$ A e $9/12 = 0{,}75$ A. Total 2,25 A. $R_\text{eq} = 9/2{,}25 = 4$ Ω.

</details>

**3.** Um LED vermelho precisa de 2 V e 20 mA. Que resistor colocar em série para ligá-lo numa bateria de 9 V?

<details>
<summary>Ver solução</summary>

O resistor precisa ficar com $9 - 2 = 7$ V com 0,02 A: $R = 7/0{,}02 = 350$ Ω. Usa-se o valor comercial mais próximo acima, 390 Ω.

</details>
