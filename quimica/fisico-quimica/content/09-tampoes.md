# Tampões e o pH do sangue

Pingue uma gota de ácido clorídrico em água pura e o pH despenca de 7 para perto de 3. Pingue a mesma gota no sangue e o pH quase não se mexe. O sangue, a água de muitos lagos, os meios de cultura de células e muitas formulações farmacêuticas são **soluções tampão**: resistem a mudanças de pH. Sem tampões, uma refeição ou um exercício intenso já desregulariam o corpo.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **explicar** como um tampão neutraliza ácidos e bases acrescentados;
> - **calcular** o pH de um tampão com a equação de Henderson-Hasselbalch;
> - **escolher** um par ácido/base para uma faixa de pH;
> - **interpretar** o tampão bicarbonato do sangue e os desvios de acidose e alcalose.

> [!DICA] **De volta à espiral.** No capítulo 8, um ácido fraco ficava pouco ionizado e o pH dependia de pH − pKa. Um tampão é um ácido fraco **junto** com sua base conjugada, em quantidades comparáveis.

> [!INTUIÇÃO] **Pense antes de ler.** Um tampão aguenta qualquer quantidade de ácido? Guarde para a seção 3.

## 1. Como um tampão funciona

> [!DEFINIÇÃO] **Solução tampão** é uma mistura de um ácido fraco com sua base conjugada (ou de uma base fraca com seu ácido conjugado), em concentrações comparáveis. Exemplo: ácido acético + acetato de sódio.

- Se chega **ácido** (H⁺), a base do par o captura: $\mathrm{A^- + H^+ \to HA}$.
- Se chega **base** (OH⁻), o ácido do par a neutraliza: $\mathrm{HA + OH^- \to A^- + H_2O}$.

O H⁺ ou OH⁻ acrescentado é "trocado" por uma mudança pequena na proporção entre HA e A⁻, e o pH varia pouco.

## 2. Henderson-Hasselbalch

Rearranjando a expressão de $K_a$ e aplicando o logaritmo:

$$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}$$

- Com $[\mathrm{A^-}] = [\mathrm{HA}]$, $\mathrm{pH} = \mathrm{p}K_a$.
- A razão 10 : 1 dá pH = pKa + 1; a razão 1 : 10, pH = pKa − 1.
- A **faixa útil** de um tampão é, por convenção, pKa ± 1.

> [!EXEMPLO] **Tampão acetato.** 0,10 mol/L de ácido acético e 0,10 mol/L de acetato: pH = 4,76. Acrescenta-se HCl até 0,010 mol/L: o acetato cai para 0,09 e o ácido sobe para 0,11; pH = $4{,}76 + \log(0{,}09/0{,}11) = 4{,}67$. Uma queda de só 0,09. Na água pura, o mesmo ácido levaria o pH de 7 a 2.

Para escolher um tampão, procure um par com **pKa perto do pH desejado**: acetato para pH perto de 4,8; fosfato ($\mathrm{H_2PO_4^- / HPO_4^{2-}}$, pKa ≈ 7,2) para pH perto do fisiológico; amônio/amônia para pH perto de 9,3.

## 3. Capacidade do tampão

Resposta do "Pense antes de ler": não. Um tampão aguenta ácido até consumir quase toda a sua base (A⁻), e base até consumir quase todo o seu ácido (HA). Depois disso, o pH muda como numa solução comum. A **capacidade tamponante** é maior quando as concentrações são **altas** e quando $[\mathrm{A^-}] \approx [\mathrm{HA}]$.

## 4. O tampão do sangue

O principal tampão do plasma é o par **ácido carbônico / bicarbonato**, ligado ao CO₂ que respiramos:

$$\mathrm{CO_2 + H_2O \rightleftharpoons H_2CO_3 \rightleftharpoons H^+ + HCO_3^-}$$

Na fisiologia, usa-se uma forma de Henderson-Hasselbalch com o CO₂ dissolvido (pKa aparente 6,1 a 37 °C):

$$\mathrm{pH} = 6{,}1 + \log\frac{[\mathrm{HCO_3^-}]}{0{,}03 \times p\mathrm{CO_2}}$$

com $[\mathrm{HCO_3^-}]$ em mmol/L e $p\mathrm{CO_2}$ em mmHg. Valores típicos: bicarbonato 24 mmol/L, $p\mathrm{CO_2}$ 40 mmHg: $0{,}03 \times 40 = 1{,}2$; razão $24/1{,}2 = 20$; pH = $6{,}1 + \log 20 = 7{,}4$.

O que torna esse tampão tão eficiente é que o corpo **ajusta os dois lados**: os pulmões controlam o CO₂ (em minutos) e os rins controlam o bicarbonato (em horas a dias).

| Situação | O que muda | pH |
|---|---|---|
| acidose respiratória | CO₂ acumula (respiração insuficiente) | cai |
| alcalose respiratória | CO₂ cai (hiperventilação, grande altitude) | sobe |
| acidose metabólica | ácidos se acumulam e consomem bicarbonato (por exemplo, cetoacidose diabética) | cai |
| alcalose metabólica | perda de ácido (por exemplo, vômitos repetidos) | sobe |

> [!ATENÇÃO] Esta tabela é para entender a química. Interpretar exames de gasometria e tratar distúrbios ácido-base é trabalho de profissionais de saúde.

## 5. Tampões no ambiente

A **alcalinidade** da água, sobretudo bicarbonato e carbonato, funciona como tampão: lagos sobre rochas calcárias resistem à chuva ácida; lagos sobre granito, com pouca alcalinidade, acidificam rápido. Em estações de tratamento de esgoto, a alcalinidade sustenta a nitrificação, que consome bicarbonato; quando ela falta, adiciona-se cal ou bicarbonato.

> [!DICA] No simulador [pH, ácidos fracos e tampões](#/lab/ph), monte um tampão acetato e pingue ácido e base: compare com a água pura. O modo "sangue" mostra o pH em função do bicarbonato e do CO₂.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um tampão é formado por:
- ácido forte e base forte
+ ácido fraco e sua base conjugada
- água pura
- sal neutro
> Em quantidades comparáveis.

? Num tampão com [A⁻] = [HA], o pH é:
+ igual ao pKa
- 7
- pKa + 1
- 14 − pKa
> log 1 = 0.

? Para um tampão em pH perto de 7, o par mais adequado é:
- acetato (pKa 4,76)
+ fosfato (pKa 7,2)
- amônio (pKa 9,25)
- HCl/Cl⁻
> pKa perto do pH desejado.

? A capacidade de um tampão:
- é infinita
+ acaba quando um dos componentes se esgota
- não depende da concentração
- aumenta com a diluição
> Mais concentrado, mais capacidade.

? Hiperventilar elimina CO₂ e tende a causar:
- acidose respiratória
+ alcalose respiratória
- acidose metabólica
- nada
> Menos CO₂, menos H₂CO₃, pH sobe.
```

## 6. Exercícios

**1.** Qual o pH de um tampão com 0,20 mol/L de NH₃ e 0,10 mol/L de NH₄Cl (pKa do NH₄⁺ = 9,25)?

<details>
<summary>Ver solução</summary>

pH = $9{,}25 + \log(0{,}20/0{,}10) = 9{,}25 + 0{,}30 = 9{,}55$.

</details>

**2.** Que razão $[\mathrm{A^-}]/[\mathrm{HA}]$ de acetato/ácido acético é preciso para pH 5,76?

<details>
<summary>Ver solução</summary>

$5{,}76 = 4{,}76 + \log r$ → $r = 10$.

</details>

**3.** Uma pessoa tem bicarbonato 24 mmol/L e $p\mathrm{CO_2}$ 60 mmHg. Estime o pH.

<details>
<summary>Ver solução</summary>

$0{,}03 \times 60 = 1{,}8$; razão $24/1{,}8 = 13{,}3$; pH = $6{,}1 + 1{,}12 = 7{,}22$: acidose (respiratória, pelo CO₂ alto).

</details>
