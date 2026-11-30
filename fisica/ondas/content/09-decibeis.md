# Intensidade e decibéis

O ouvido humano percebe desde um sussurro até a turbina de um avião: a segunda tem uma potência por metro quadrado **um trilhão de vezes maior** que o som mais fraco que ouvimos. Para lidar com números tão diferentes, usamos uma régua especial, a escala de **decibéis**. Este capítulo mostra como ela funciona e quais níveis machucam.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** a intensidade de um som a partir da potência e da distância;
> - **converter** razões de intensidade em decibéis e vice-versa;
> - **avaliar** riscos de exposição a sons fortes.

> [!DICA] **De volta à espiral.** No capítulo 3, volume era "amplitude maior". No capítulo 6, a energia crescia com o quadrado da amplitude. Aqui essas ideias viram uma escala de medida.

> [!INTUIÇÃO] **Pense antes de ler.** Um som de 80 dB é "o dobro" de um de 40 dB? Guarde seu palpite para a seção 3.

## 1. Intensidade

> [!DEFINIÇÃO] **Intensidade** $I$ de uma onda é a potência que atravessa cada metro quadrado perpendicular à direção da onda, em W/m².

Uma fonte que espalha potência $P$ igualmente em todas as direções distribui essa potência sobre uma esfera de área $4\pi r^2$:

$$I = \frac{P}{4\pi r^2}$$

Dobrando a distância, a área quadruplica e a intensidade cai para **um quarto**. É a mesma lei do inverso do quadrado do brilho das estrelas (livro de Astronomia) e da gravidade.

## 2. Por que uma escala logarítmica

| Som | Intensidade (W/m²) |
|---|---|
| limiar da audição | $10^{-12}$ |
| conversa | $10^{-6}$ |
| limiar da dor | cerca de $1$ a $10$ |

São 12 ou 13 potências de 10. Além disso, o ouvido percebe **razões**: passar de 1 para 2 violinos é tão notável quanto passar de 10 para 20. Uma escala que conta **quantas vezes multiplicamos por 10** combina com o ouvido.

> [!DEFINIÇÃO] **Nível sonoro** em decibéis:
> $$\beta = 10\,\log_{10}\frac{I}{I_0}, \qquad I_0 = 10^{-12}\ \text{W/m}^2$$
> Cada multiplicação da intensidade por 10 soma **10 dB**.

## 3. Lendo os decibéis

| Variação de intensidade | Variação no nível |
|---|---|
| × 2 | + 3 dB |
| × 10 | + 10 dB |
| × 100 | + 20 dB |
| × 1 000 000 | + 60 dB |

Resposta do "Pense antes de ler": não. De 40 para 80 dB são 40 dB a mais, isto é, a intensidade é multiplicada por $10^4 = 10\,000$. Para o ouvido, cada +10 dB soa mais ou menos como "duas vezes mais alto"; então 80 dB parecem uns 16 vezes mais altos que 40 dB.

> [!EXEMPLO] Uma pessoa falando dá 60 dB a 1 m. Dez pessoas falando no mesmo volume: intensidade 10 vezes maior, **70 dB**, e não 600 dB. Duas caixas de som iguais: +3 dB.

> [!DICA] **Ponte com Matemática.** A escala de decibéis usa o logaritmo decimal, do livro de [Funções](../../matematica/funcoes/). A magnitude das estrelas usa a mesma ideia, com outra convenção.

## 4. Os níveis do dia a dia

| Situação | Nível aproximado |
|---|---|
| respiração, folhas | 10 a 20 dB |
| biblioteca | 30 a 40 dB |
| conversa | 60 dB |
| trânsito pesado | 80 a 85 dB |
| liquidificador, secador | 85 a 95 dB |
| show, balada | 100 a 110 dB |
| fone no máximo | até cerca de 100 dB ou mais |
| sirene próxima, fogos | 120 a 130 dB |
| limiar da dor | 120 a 130 dB |

## 5. Quanto tempo é seguro

Entidades de saúde ocupacional recomendam limitar a exposição: a referência mais comum é **85 dB por até 8 horas por dia**, e a cada **3 dB a mais** o tempo seguro cai **pela metade**.

| Nível | Tempo máximo recomendado por dia |
|---|---|
| 85 dB | 8 h |
| 88 dB | 4 h |
| 94 dB | 1 h |
| 100 dB | 15 min |
| 106 dB | menos de 4 min |

> [!ATENÇÃO] Perda auditiva por ruído é **permanente** e costuma vir acompanhada de zumbido. Os sinais de alerta são ouvidos "abafados" ou zumbindo depois de um show. Use protetor em shows e máquinas, e mantenha o fone abaixo de 60% do volume máximo, com pausas.

> [!DICA] No simulador [Som](#/lab/som), aumente o volume e observe: a forma da onda é a mesma, só mais alta. Comece sempre com volume baixo.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Dobrando a distância até uma fonte pequena, a intensidade fica:
- igual
- metade
+ um quarto
- o dobro
> I ∝ 1/r².

? Um aumento de 10 dB significa intensidade:
- 2 vezes maior
+ 10 vezes maior
- 100 vezes maior
- 10 W/m² maior
> Cada ×10 soma 10 dB.

? Duas caixas de som iguais tocando juntas, comparadas com uma:
- dobram os decibéis
+ somam cerca de 3 dB
- somam 10 dB
- não mudam o nível
> log₁₀ 2 ≈ 0,3.

? Um som de 90 dB comparado a um de 60 dB tem intensidade:
- 1,5 vez maior
- 30 vezes maior
+ 1 000 vezes maior
- 3 vezes maior
> 30 dB = ×10³.

? Pela regra de 85 dB por 8 h com troca a cada 3 dB, a 91 dB o limite é:
- 8 h
- 4 h
+ 2 h
- 30 min
> 85 → 88 → 91: duas metades.
```

## 6. Exercícios

**1.** Qual o nível em dB de um som com $I = 10^{-5}$ W/m²?

<details>
<summary>Ver solução</summary>

$\beta = 10\log_{10}(10^{-5}/10^{-12}) = 10 \times 7 = 70$ dB.

</details>

**2.** Um alto-falante dá 100 dB a 1 m. Que nível chega a 10 m (sem paredes refletindo)?

<details>
<summary>Ver solução</summary>

Distância 10 vezes maior, intensidade 100 vezes menor: −20 dB. Cerca de **80 dB**.

</details>

**3.** Um trabalhador fica 2 h por dia perto de uma máquina de 94 dB. Está dentro do limite recomendado?

<details>
<summary>Ver solução</summary>

Não. A 94 dB o limite é de 1 h. Ele precisa de protetor auricular ou de reduzir o tempo pela metade.

</details>
