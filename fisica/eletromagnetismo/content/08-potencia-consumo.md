# Potência elétrica e conta de luz

Um chuveiro de 220 V puxa menos corrente que um de 127 V com a mesma potência. A conta de luz cobra energia, não potência. E escolher o fio errado para o chuveiro pode causar um incêndio. Este capítulo junta as fórmulas de potência com as decisões práticas de uma casa.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** a potência com $P = U\,i$ e suas variações;
> - **calcular** o consumo em kWh e estimar a conta;
> - **dimensionar** a corrente de um aparelho para escolher fio e disjuntor.

> [!DICA] **De volta à espiral.** No capítulo 4, você viu que potência é energia por segundo e consumo é potência vezes tempo. No capítulo 7, aprendeu $U = R\,i$. Aqui as duas ideias se juntam.

> [!INTUIÇÃO] **Pense antes de ler.** Trocar o chuveiro de 127 V por um de 220 V, com a mesma potência, economiza energia? Guarde para a seção 2.

## 1. As fórmulas da potência

$$P = U\,i$$

Combinando com $U = R\,i$:

$$P = R\,i^2 = \frac{U^2}{R}$$

> [!EXEMPLO] Uma lâmpada incandescente antiga de 60 W em 127 V puxa $i = 60/127 \approx 0{,}47$ A e tem resistência (acesa) de $127^2/60 \approx 270$ Ω.

> [!EXEMPLO] **O chuveiro.** A chave "inverno/verão" escolhe entre dois pedaços de resistência. Pela fórmula $P = U^2/R$, com a mesma tensão, a resistência **menor** dá mais potência. No "inverno", a corrente passa por um trecho mais curto do fio de resistência.

## 2. 127 V ou 220 V

Para a mesma potência, $i = P/U$: com tensão maior, a corrente é **menor**.

| Chuveiro de 5 500 W | Corrente |
|---|---|
| em 127 V | 43 A |
| em 220 V | 25 A |

Resposta do "Pense antes de ler": não economiza energia. A potência é a mesma, e o consumo em kWh também. O que muda é a **corrente**: menor em 220 V, o que permite fios mais finos e esquenta menos a instalação.

## 3. Consumo e conta

$$E = P\,\Delta t \qquad (\text{em kWh: potência em kW vezes horas})$$

> [!EXEMPLO] Uma casa com chuveiro de 5,5 kW (30 min por dia), geladeira (cerca de 1,5 kWh por dia), TV de 100 W (5 h por dia) e 8 lâmpadas LED de 10 W (5 h por dia):
> - chuveiro: $5{,}5 \times 0{,}5 \times 30 = 82{,}5$ kWh
> - geladeira: $1{,}5 \times 30 = 45$ kWh
> - TV: $0{,}1 \times 5 \times 30 = 15$ kWh
> - lâmpadas: $0{,}08 \times 5 \times 30 = 12$ kWh
>
> Total: cerca de 155 kWh por mês. A tarifa varia por região, bandeira tarifária e impostos; com um valor de exemplo de R$ 0,90 por kWh, uns R$ 140.

> [!DICA] No simulador [Circuitos](#/lab/circuito), modo "a casa e o disjuntor", ligue "mostrar números" e confira a corrente e o consumo de cada combinação de aparelhos.

## 4. Dimensionando fio e disjuntor

Fios esquentam com a corrente ($P = R\,i^2$ dentro do próprio fio). Cada bitola aguenta uma corrente máxima, e o disjuntor deve desarmar **antes** disso.

| Bitola do fio de cobre | Corrente máxima típica (fio em eletroduto embutido, um circuito) |
|---|---|
| 1,5 mm² | cerca de 17 A (iluminação) |
| 2,5 mm² | cerca de 24 A (tomadas) |
| 4 mm² | cerca de 32 A |
| 6 mm² | cerca de 41 A |
| 10 mm² | cerca de 57 A |

Os valores exatos dependem do tipo de instalação e estão na norma NBR 5410; projetos devem ser feitos ou revisados por um eletricista qualificado.

> [!EXEMPLO] O chuveiro de 5 500 W em 220 V (25 A) pede fio de 4 mm² e disjuntor de 32 A, num circuito só para ele. Em 127 V (43 A), fio de 10 mm² e disjuntor de 50 A.

> [!ATENÇÃO] Trocar um disjuntor que "desarma toda hora" por um maior, sem trocar o fio, é perigoso: o fio passa a aguentar menos que o disjuntor permite, esquenta e pode pegar fogo.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um aparelho de 220 V puxa 5 A. Sua potência é:
- 44 W
+ 1 100 W
- 225 W
- 4 400 W
> P = U i.

? Para a mesma potência, um aparelho de 220 V puxa, em relação a um de 127 V:
- mais corrente
+ menos corrente
- a mesma corrente
- corrente zero
> i = P/U.

? Um aquecedor de 2 kW ligado 3 horas consome:
- 2 kWh
+ 6 kWh
- 600 kWh
- 0,67 kWh
> E = P × t.

? Com a mesma tensão, a posição "inverno" do chuveiro usa:
+ uma resistência menor
- uma resistência maior
- a mesma resistência
- nenhuma resistência
> P = U²/R.

? Por que é perigoso trocar o disjuntor por um maior sem trocar o fio?
- o disjuntor maior gasta mais energia
+ o fio pode passar a carregar mais corrente do que aguenta e superaquecer
- a tensão da casa aumenta
- o disjuntor maior desarma mais vezes
> O disjuntor existe para proteger o fio.
```

## 5. Exercícios

**1.** Um ferro de passar de 1 000 W é usado 4 horas por semana. Quanto consome por mês (4 semanas)?

<details>
<summary>Ver solução</summary>

$1 \text{ kW} \times 16 \text{ h} = 16$ kWh por mês.

</details>

**2.** Qual a resistência de um chuveiro de 4 400 W feito para 220 V?

<details>
<summary>Ver solução</summary>

$R = U^2/P = 48\,400/4\,400 = 11$ Ω. Corrente: $220/11 = 20$ A.

</details>

**3.** O que acontece se esse chuveiro de 220 V for ligado, por engano, em 127 V?

<details>
<summary>Ver solução</summary>

Com a mesma resistência de 11 Ω: $P = 127^2/11 \approx 1\,470$ W, só um terço da potência. A água sai quase fria. (O erro contrário, um chuveiro de 127 V ligado em 220 V, daria uns três vezes a potência e queimaria a resistência.)

</details>
