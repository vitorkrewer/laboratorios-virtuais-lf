# Medidas, unidades e notação científica

Na química, a maior parte dos erros de cálculo não é de química: é de unidade. Um miligrama confundido com micrograma é um erro de mil vezes. Antes do mol e das concentrações, vale dominar as ferramentas que todos os outros capítulos usam: prefixos, conversões, notação científica e o número certo de algarismos.

> [!DICA] **Volta 1 · Entender.** Ao terminar, você vai conseguir:
> - **converter** entre kg, g, mg e µg, e entre L, mL e µL, sem decorar tabelas;
> - **escrever** e operar números em notação científica;
> - **expressar** um resultado com algarismos significativos coerentes com a medida;
> - **reconhecer** os erros de unidade mais perigosos.

> [!INTUIÇÃO] **Pense antes de ler.** Um rótulo diz 500 mg por comprimido; outro diz 0,5 g. É a mesma quantidade? E 500 µg? Guarde para a seção 2.

## 1. Grandezas e o Sistema Internacional

| Grandeza | Unidade SI | Na química do dia a dia |
|---|---|---|
| massa | quilograma (kg) | grama (g), miligrama (mg) |
| volume | metro cúbico (m³) | litro (L), mililitro (mL) |
| quantidade de matéria | mol | mol, milimol (mmol) |
| temperatura | kelvin (K) | grau Celsius (°C) |
| pressão | pascal (Pa) | atmosfera (atm), bar |

Relações úteis: $1\ \text{L} = 1\ \text{dm}^3 = 1\,000\ \text{mL}$; $1\ \text{mL} = 1\ \text{cm}^3$; $1\ \text{m}^3 = 1\,000\ \text{L}$; $T(\text{K}) = T(°\text{C}) + 273{,}15$.

## 2. Prefixos: o segredo é o fator

| Prefixo | Símbolo | Fator |
|---|---|---|
| quilo | k | $10^3$ |
| (nenhum) | — | 1 |
| mili | m | $10^{-3}$ |
| micro | µ | $10^{-6}$ |
| nano | n | $10^{-9}$ |

Para converter, troque o prefixo pelo fator. **2,5 mg** = $2{,}5 \times 10^{-3}$ g = 0,0025 g. **0,25 L** = $0{,}25 \times 10^3$ mL = 250 mL.

Resposta do "Pense antes de ler": 500 mg e 0,5 g são iguais ($500 \times 10^{-3} = 0{,}5$). Já 500 µg = 0,5 mg: **mil vezes menos**.

> [!ATENÇÃO] Em prescrições e rótulos, µg às vezes é escrito "mcg" para evitar confusão com mg, porque o "µ" manuscrito pode parecer um "m". Na farmácia, um erro de mg por µg é um erro de mil vezes na dose.

> [!EXEMPLO] **Conversão em cadeia.** Quantos mg há em 0,002 kg? $0{,}002\ \text{kg} = 2\ \text{g} = 2\,000\ \text{mg}$. Converta sempre passando pela unidade base (g ou L), um passo de cada vez.

## 3. Notação científica

Números muito grandes ou muito pequenos são escritos como $a \times 10^n$, com $1 \le a < 10$.

| Número | Notação científica |
|---|---|
| 602 200 000 000 000 000 000 000 | $6{,}022 \times 10^{23}$ |
| 0,000 001 | $1 \times 10^{-6}$ |
| 0,0072 | $7{,}2 \times 10^{-3}$ |

Regras de conta: na **multiplicação** somam-se os expoentes, na **divisão** subtraem-se:

$$(3 \times 10^{4}) \times (2 \times 10^{-6}) = 6 \times 10^{-2}$$

$$\frac{6 \times 10^{23}}{2 \times 10^{3}} = 3 \times 10^{20}$$

## 4. Algarismos significativos

Toda medida tem incerteza. Uma balança que mostra 12,35 g garante os dois primeiros decimais; escrever 12,350000 inventaria uma precisão que ela não tem.

- Contam como significativos todos os dígitos **certos** mais o primeiro **duvidoso**.
- Zeros à esquerda **não** contam (0,0072 tem 2 significativos); zeros entre dígitos e no fim, depois da vírgula, **contam** (1,050 tem 4).
- **Multiplicação e divisão**: o resultado tem o número de significativos da medida **menos precisa**.
- **Soma e subtração**: o resultado tem o número de **casas decimais** da medida com menos casas.

> [!EXEMPLO] **Densidade.** Uma amostra de 12,35 g ocupa 4,1 mL. $d = 12{,}35/4{,}1 = 3{,}0121...$; como 4,1 tem 2 significativos, escreva **3,0 g/mL**.

> [!DICA] Na dúvida, guarde todos os dígitos durante as contas e arredonde **só no fim**. Arredondar no meio acumula erro.

## 5. Precisão e exatidão

**Exatidão** é estar perto do valor verdadeiro; **precisão** é repetir valores próximos entre si. Uma balança descalibrada pode ser muito precisa (sempre 10,52 g) e pouco exata (o valor real é 10,00 g). Por isso os laboratórios calibram instrumentos com padrões e fazem medidas em triplicata.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? 750 mL equivalem a:
- 7,5 L
+ 0,75 L
- 0,075 L
- 75 L
> Divida por 1 000.

? 1 mg é igual a:
- 1 000 g
- 0,1 g
+ 1 000 µg
- 10 µg
> Mili é 10⁻³; micro é 10⁻⁶.

? (4 × 10⁵) × (2 × 10⁻²) =
+ 8 × 10³
- 8 × 10⁻¹⁰
- 6 × 10³
- 8 × 10⁷
> Multiplica 4 × 2 e soma os expoentes 5 + (−2).

? Quantos algarismos significativos tem 0,00460?
- 2
+ 3
- 5
- 6
> Zeros à esquerda não contam; o zero final, depois da vírgula, conta.

? Uma balança marca sempre 10,52 g para uma massa padrão de 10,00 g. Ela é:
- exata e imprecisa
+ precisa, mas pouco exata
- exata e precisa
- imprecisa e inexata
> Repete bem, mas longe do valor verdadeiro.
```

## 6. Exercícios

**1.** Converta: (a) 3,2 g em mg; (b) 450 µL em mL; (c) 0,08 kg em g.

<details>
<summary>Ver solução</summary>

(a) 3 200 mg; (b) 0,450 mL; (c) 80 g.

</details>

**2.** Calcule em notação científica: $(1{,}5 \times 10^{-3}) \times (4 \times 10^{8})$.

<details>
<summary>Ver solução</summary>

$1{,}5 \times 4 = 6$; expoentes $-3 + 8 = 5$: $6 \times 10^5$.

</details>

**3.** Somam-se 12,1 g e 0,365 g. Como escrever o resultado?

<details>
<summary>Ver solução</summary>

$12{,}465$; a medida com menos casas tem 1 decimal: **12,5 g**.

</details>
