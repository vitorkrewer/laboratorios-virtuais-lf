# Isolamento térmico em números

Uma parede deixa escapar calor no inverno e entrar no verão. Quanto? E quanto se economiza com uma camada de isopor? Este capítulo transforma a condução do capítulo 3 numa conta que engenheiros e arquitetos usam para escolher materiais e calcular o tamanho do ar-condicionado.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** o fluxo de calor por condução através de uma camada;
> - **somar** resistências térmicas de várias camadas;
> - **estimar** o efeito do isolamento na conta de energia.

> [!DICA] **De volta à espiral.** No capítulo 3, você viu que metais conduzem bem e que ar parado, lã e isopor isolam. Aqui cada material ganha um número.

> [!INTUIÇÃO] **Pense antes de ler.** Uma parede de tijolo de 14 cm recebe uma camada de 5 cm de isopor. O calor que atravessa cai pela metade, para um terço ou menos ainda? Guarde para a seção 3.

## 1. A lei da condução

O calor que atravessa uma camada a cada segundo (a **potência** térmica, em watts) é

$$P = \frac{k\,A\,\Delta T}{e}$$

| Símbolo | O que é | Unidade |
|---|---|---|
| $k$ | **condutividade térmica** do material | W/(m·K) |
| $A$ | área da camada | m² |
| $\Delta T$ | diferença de temperatura entre as faces | K ou °C |
| $e$ | espessura | m |

Mais área, mais diferença de temperatura e menos espessura: mais calor passa.

| Material | $k$ (W/m·K) |
|---|---|
| cobre | 400 |
| aço | 16 a 50 |
| concreto | 1,4 |
| vidro | 1,0 |
| tijolo | 0,7 |
| madeira | 0,15 |
| lã de rocha | 0,04 |
| isopor | 0,035 |
| ar parado | 0,026 |

> [!EXEMPLO] Uma janela de vidro de 1 m², com 4 mm de espessura e 10 °C de diferença entre as faces do vidro: $P = 1 \times 1 \times 10/0{,}004 = 2\,500$ W. Na prática, o valor real é bem menor, porque as finas camadas de ar paradas junto ao vidro, dos dois lados, também isolam (seção 2).

## 2. Resistência térmica: as camadas somam

É mais fácil pensar em **resistência térmica** por metro quadrado:

$$R = \frac{e}{k} \qquad P = \frac{A\,\Delta T}{R_\text{total}}$$

Camadas em sequência (tijolo + isopor + reboco) **somam** suas resistências, como resistores elétricos em série. A camada de ar parado junto às superfícies também conta: normas de construção usam cerca de 0,13 m²·K/W do lado de dentro e 0,04 do lado de fora.

> [!EXEMPLO] **A janela de novo.** Vidro: $R = 0{,}004/1 = 0{,}004$. Ar junto às faces: $0{,}13 + 0{,}04 = 0{,}17$. Total: 0,174. Com 10 °C de diferença **entre o ar de dentro e o de fora**: $P = 1 \times 10/0{,}174 \approx 57$ W. Quem mais isola numa janela simples é o ar parado, não o vidro. Vidros duplos prendem uma camada de ar a mais e cortam a perda pela metade.

## 3. O efeito do isolante

Parede de 10 m² de tijolo de 14 cm, dentro a 22 °C, fora a 5 °C:
- tijolo: $R = 0{,}14/0{,}7 = 0{,}20$; com o ar das faces, $R_\text{total} = 0{,}37$;
- $P = 10 \times 17/0{,}37 \approx 460$ W.

Acrescentando 5 cm de isopor: $R_\text{isopor} = 0{,}05/0{,}035 \approx 1{,}43$; $R_\text{total} = 1{,}80$:
- $P = 10 \times 17/1{,}80 \approx 94$ W.

Resposta do "Pense antes de ler": o calor cai para **cerca de um quinto**. Uma camada fininha de um material muito isolante vale mais que muito tijolo.

> [!DICA] No simulador [Condução e isolamento](#/lab/conducao), modo "parede de uma casa", refaça a conta e veja o perfil de temperatura: a queda maior acontece dentro do isolante.

## 4. Na conta de energia

Mantidos 460 W saindo o tempo todo, num mês são $460 \times 24 \times 30/1000 \approx 330$ kWh, que o aquecedor precisa repor. Com o isopor, uns 68 kWh. Em climas quentes, a conta é a mesma ao contrário: o isolamento reduz o calor que entra e o trabalho do ar-condicionado.

> [!ATENÇÃO] Paredes são só parte da história. Telhados recebem muito sol e perdem muito calor à noite; frestas em portas e janelas deixam o ar inteiro escapar por convecção. Em casas brasileiras, isolar o telhado e sombrear janelas costuma render mais que isolar paredes.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Dobrando a espessura de uma parede (mesmo material), o calor que a atravessa:
- dobra
+ cai pela metade
- não muda
- cai para um quarto
> P é inversamente proporcional a e.

? A resistência térmica de duas camadas em sequência é:
+ a soma das resistências
- o produto das resistências
- a maior das duas
- a média das duas
> Como resistores em série.

? Qual material isola melhor por centímetro?
- tijolo
- concreto
+ isopor
- vidro
> Menor condutividade.

? Numa janela de vidro simples, quem mais isola é:
- o vidro
+ o ar parado junto às faces do vidro
- a moldura
- a cortina, sempre
> O vidro de 4 mm tem resistência minúscula.

? Uma parede perde 400 W com 20 °C de diferença. Com 10 °C de diferença, perde:
- 400 W
+ 200 W
- 800 W
- 100 W
> P é proporcional a ΔT.
```

## 5. Exercícios

**1.** Uma caixa de isopor tem 1,2 m² de superfície e paredes de 3 cm. Dentro, gelo a 0 °C; fora, 30 °C. Quanto calor entra por segundo? Quanto gelo derrete por hora?

<details>
<summary>Ver solução</summary>

$P = 0{,}035 \times 1{,}2 \times 30/0{,}03 = 42$ W. Em uma hora: $42 \times 3\,600 \approx 151\,000$ J. Gelo derretido: $151\,000/334\,000 \approx 0{,}45$ kg.

</details>

**2.** Qual espessura de madeira isola tanto quanto 2 cm de isopor?

<details>
<summary>Ver solução</summary>

Mesma resistência: $e_m/0{,}15 = 0{,}02/0{,}035$, então $e_m \approx 8{,}6$ cm.

</details>

**3.** Uma panela de alumínio tem fundo de 4 mm e 0,03 m². Para passar 1 500 W de calor, qual diferença de temperatura precisa existir entre as faces do fundo? ($k = 237$ W/m·K.)

<details>
<summary>Ver solução</summary>

$\Delta T = P\,e/(k\,A) = 1\,500 \times 0{,}004/(237 \times 0{,}03) \approx 0{,}8$ °C. O alumínio conduz tão bem que as duas faces ficam praticamente na mesma temperatura.

</details>
