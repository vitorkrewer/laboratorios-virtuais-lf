# pH em números: ácidos fortes e fracos

Uma solução de ácido clorídrico 0,1 mol/L tem pH 1. Uma de ácido acético na mesma concentração tem pH perto de 2,9: cem vezes menos H⁺. A diferença está na **força** do ácido, e não na concentração. Saber calcular o pH de ácidos e bases fracas explica por que o vinagre se come e o ácido muriático não, por que uma aspirina é absorvida no estômago e por que o pH da piscina decide se o cloro funciona.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** pH e pOH de ácidos e bases fortes;
> - **usar** $K_a$, $K_b$ e pKa para calcular o pH de ácidos e bases fracos;
> - **prever** o pH de soluções de sais;
> - **relacionar** pKa e pH à forma ionizada de fármacos e do ácido hipocloroso.

> [!DICA] **De volta à espiral.** No capítulo 4, $\mathrm{pH} = -\log[\mathrm{H^+}]$. No capítulo 7, a constante de equilíbrio. Um ácido fraco é só um equilíbrio com uma constante pequena.

> [!INTUIÇÃO] **Pense antes de ler.** Diluir um ácido forte 10 vezes sobe o pH em 1 unidade. Diluir um ácido fraco 10 vezes sobe o pH em quanto? Guarde para a seção 3.

## 1. O produto iônico da água

$$K_w = [\mathrm{H^+}]\,[\mathrm{OH^-}] = 1{,}0 \times 10^{-14} \quad (25\ °\text{C})$$

Daí: $\mathrm{pOH} = -\log[\mathrm{OH^-}]$ e $\mathrm{pH} + \mathrm{pOH} = 14$ (a 25 °C).

> [!ATENÇÃO] $K_w$ muda com a temperatura. A 37 °C, $K_w \approx 2{,}4 \times 10^{-14}$ e a neutralidade fica em pH perto de 6,8. "Neutro" quer dizer $[\mathrm{H^+}] = [\mathrm{OH^-}]$, e não necessariamente pH 7.

## 2. Ácidos e bases fortes

Ionizam-se totalmente: a concentração de H⁺ (ou OH⁻) vem direto da concentração do ácido (ou base).

> [!EXEMPLO] HCl 0,010 mol/L: $[\mathrm{H^+}] = 0{,}010$, pH = 2. NaOH 0,010 mol/L: $[\mathrm{OH^-}] = 0{,}010$, pOH = 2, pH = 12.

## 3. Ácidos fracos: Ka

> [!DEFINIÇÃO] Para um ácido fraco $\mathrm{HA \rightleftharpoons H^+ + A^-}$, a **constante de acidez** é $K_a = \dfrac{[\mathrm{H^+}]\,[\mathrm{A^-}]}{[\mathrm{HA}]}$, e $\mathrm{p}K_a = -\log K_a$. Quanto **menor** o pKa, mais forte o ácido.

| Ácido | pKa (25 °C) |
|---|---|
| fluorídrico (HF) | 3,17 |
| ácido acetilsalicílico | cerca de 3,5 |
| fórmico | 3,75 |
| acético | 4,76 |
| carbônico (1ª ionização) | 6,35 |
| hipocloroso (HOCl) | 7,5 |
| amônio (NH₄⁺) | 9,25 |

Para um ácido fraco de concentração $C$, se ele se ioniza pouco, vale a aproximação:

$$[\mathrm{H^+}] \approx \sqrt{K_a\,C}$$

> [!EXEMPLO] **Ácido acético 0,10 mol/L** ($K_a = 1{,}75 \times 10^{-5}$): $[\mathrm{H^+}] \approx \sqrt{1{,}75 \times 10^{-6}} = 1{,}3 \times 10^{-3}$; pH ≈ 2,9. **Grau de ionização**: $\alpha = 1{,}3 \times 10^{-3}/0{,}10 = 1{,}3\%$. Só 1 em cada 76 moléculas está ionizada.

Resposta do "Pense antes de ler": pela fórmula, $[\mathrm{H^+}]$ cai com a **raiz** de $C$; dividindo $C$ por 10, $[\mathrm{H^+}]$ cai $\sqrt{10} \approx 3{,}2$ vezes, e o pH sobe só **0,5**. Ao diluir, o ácido fraco se ioniza mais (Le Chatelier) e compensa parte da diluição.

## 4. Bases fracas e sais

Para uma base fraca, $K_b$, e $K_a \times K_b = K_w$ para um par conjugado (pKa + pKb = 14). A amônia ($\mathrm{p}K_b = 4{,}75$) 0,10 mol/L tem $[\mathrm{OH^-}] \approx \sqrt{1{,}8 \times 10^{-6}}$, pOH ≈ 2,9, pH ≈ 11,1.

**Sais** podem mudar o pH:

| Sal | Vem de | pH em água |
|---|---|---|
| NaCl | ácido forte + base forte | neutro |
| acetato de sódio | ácido fraco + base forte | **básico** (o acetato capta H⁺) |
| cloreto de amônio | ácido forte + base fraca | **ácido** (o NH₄⁺ doa H⁺) |
| bicarbonato de sódio | ácido fraco + base forte | levemente básico |

Por isso, na titulação do vinagre, a equivalência fica em pH básico (livro de Cálculos, capítulo 10).

## 5. Forma ionizada: fármacos e cloro

A fração ionizada depende de pH e pKa (detalhes no capítulo 9):

- quando **pH < pKa**, predomina a forma **não ionizada** (HA);
- quando **pH > pKa**, predomina a forma **ionizada** (A⁻);
- em **pH = pKa**, metade e metade.

> [!EXEMPLO] **Fármacos.** A forma não ionizada é mais lipossolúvel e atravessa membranas com mais facilidade. Um ácido fraco como o ácido acetilsalicílico (pKa ≈ 3,5) está pouco ionizado no estômago (pH perto de 2) e muito ionizado no intestino e no sangue. Essa ideia, a **hipótese da partição pelo pH**, ajuda a entender absorção e eliminação de fármacos. Na prática, o intestino absorve muito por ter área enorme.

> [!EXEMPLO] **Cloro na água.** O cloro na água forma ácido hipocloroso: $\mathrm{HOCl \rightleftharpoons H^+ + OCl^-}$, pKa ≈ 7,5. O HOCl é um desinfetante muito mais eficaz que o íon hipoclorito. Em pH 6,5, cerca de 90% está como HOCl; em pH 8,5, só uns 10%. Por isso piscinas e estações de tratamento controlam o pH: com pH alto, o cloro está lá, mas desinfeta mal.

> [!DICA] No simulador [pH, ácidos fracos e tampões](#/lab/ph), compare HCl e ácido acético na mesma concentração, dilua os dois e veja o pH e a fração ionizada. O modo "fração ionizada" mostra a curva de HA e A⁻ contra o pH.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A 25 °C, uma solução com pOH 3 tem pH:
- 3
+ 11
- 7
- 17
> pH + pOH = 14.

? Quanto menor o pKa, o ácido é:
+ mais forte
- mais fraco
- mais concentrado
- mais diluído
> Ka maior.

? O pH de uma solução de acetato de sódio é:
- ácido
- neutro
+ básico
- 0
> O acetato capta H⁺ da água.

? Em pH abaixo do pKa, um ácido fraco está principalmente:
+ na forma não ionizada (HA)
- na forma ionizada (A⁻)
- metade em cada forma
- decomposto
> O excesso de H⁺ desloca para HA.

? O cloro desinfeta melhor em pH mais baixo porque:
- o hipoclorito é mais forte
+ predomina o ácido hipocloroso, mais eficaz
- a água fica mais quente
- o cloro evapora
> pKa do HOCl ≈ 7,5.
```

## 6. Exercícios

**1.** Calcule o pH de HNO₃ 0,0050 mol/L.

<details>
<summary>Ver solução</summary>

Ácido forte: $[\mathrm{H^+}] = 5{,}0 \times 10^{-3}$; pH = $-\log(5{,}0 \times 10^{-3}) = 2{,}3$.

</details>

**2.** Estime o pH do ácido fórmico 0,10 mol/L ($K_a = 1{,}8 \times 10^{-4}$).

<details>
<summary>Ver solução</summary>

$[\mathrm{H^+}] \approx \sqrt{1{,}8 \times 10^{-5}} = 4{,}2 \times 10^{-3}$; pH ≈ 2,4.

</details>

**3.** Uma piscina está em pH 8,0. Que fração do cloro livre está como HOCl (pKa 7,5)?

<details>
<summary>Ver solução</summary>

$[\mathrm{OCl^-}]/[\mathrm{HOCl}] = 10^{8{,}0-7{,}5} = 10^{0{,}5} = 3{,}2$. Fração de HOCl: $1/(1 + 3{,}2) \approx 24\%$.

</details>
