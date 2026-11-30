# Velocidade, comprimento de onda e frequência

Uma das fórmulas mais úteis da física cabe em três letras: $v = \lambda f$. Ela vale para ondas na corda, no mar, no ar e para a luz. Este capítulo mostra de onde ela vem e o que decide cada um dos três números.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **usar** $v = \lambda f$ para achar qualquer uma das três grandezas;
> - **identificar** o que determina a velocidade de uma onda (o meio) e o que determina a frequência (a fonte);
> - **calcular** comprimentos de onda de som, rádio e luz.

> [!DICA] **De volta à espiral.** No capítulo 2 você aprendeu crista, vale, comprimento de onda e frequência em palavras. Aqui eles se ligam numa fórmula.

> [!INTUIÇÃO] **Pense antes de ler.** Você sacode a ponta de uma corda mais depressa. A onda passa a andar mais rápido pela corda? Guarde o palpite para a seção 2.

## 1. De onde vem $v = \lambda f$

Em um período $T$, a fonte completa uma oscilação e a onda avança exatamente **um comprimento de onda** $\lambda$: a crista que saiu no início chegou aonde estava a crista seguinte. Velocidade é distância dividida por tempo:

$$v = \frac{\lambda}{T} = \lambda\,f$$

> [!EXEMPLO] Ondas do mar com cristas a 20 m umas das outras chegam à praia a cada 5 s ($f = 0{,}2$ Hz). Velocidade: $v = 20 \times 0{,}2 = 4$ m/s.

## 2. Quem manda em quê

Resposta do "Pense antes de ler": não. A velocidade da onda numa corda depende da **corda** (quão esticada e quão pesada ela é), não da mão. Sacudindo mais depressa, você aumenta a frequência; como $v$ fica igual, o comprimento de onda **diminui**.

| Grandeza | Quem decide | Exemplo |
|---|---|---|
| **velocidade** $v$ | o **meio** | som: ar, água ou aço; corda: tensão e espessura |
| **frequência** $f$ | a **fonte** | a mão, o alto-falante, a corda que vibra |
| **comprimento de onda** $\lambda$ | os dois juntos: $\lambda = v/f$ | — |

Numa corda, a velocidade é

$$v = \sqrt{\frac{T_\text{tensão}}{\mu}}$$

onde $\mu$ é a massa por metro da corda. Mais esticada: mais rápida. Mais grossa e pesada: mais lenta.

> [!ATENÇÃO] Quando uma onda passa de um meio para outro (do ar para a água, de uma corda fina para uma grossa), a **frequência não muda**: cada pedaço do novo meio é empurrado no mesmo ritmo. Mudam a velocidade e, com ela, o comprimento de onda.

> [!DICA] No simulador [Ondas numa corda](#/lab/corda), no modo onda contínua, dobre a frequência e meça o comprimento de onda na régua. Depois aumente a tensão sem mudar a frequência.

## 3. Comprimentos de onda do som

Com $v = 343$ m/s no ar:

| Som | Frequência | Comprimento de onda |
|---|---|---|
| mais grave audível | 20 Hz | 17 m |
| lá de afinação | 440 Hz | 78 cm |
| apito agudo | 4 000 Hz | 8,6 cm |
| mais agudo audível | 20 000 Hz | 1,7 cm |

Isso explica por que o grave atravessa paredes e contorna prédios (ondas de vários metros), enquanto o agudo é barrado com facilidade. O capítulo 12 volta a isso.

## 4. Ondas eletromagnéticas

No vácuo, todas as ondas eletromagnéticas andam à mesma velocidade, $c = 300\,000$ km/s ($3 \times 10^8$ m/s). Muda só a frequência, e com ela o comprimento de onda:

| Onda | Frequência típica | Comprimento de onda |
|---|---|---|
| rádio AM | 1 MHz | 300 m |
| rádio FM | 100 MHz | 3 m |
| Wi-Fi, micro-ondas | 2,4 GHz | 12,5 cm |
| luz verde | 560 THz | 540 nm |
| raios X | $10^{18}$ Hz | 0,3 nm |

> [!EXEMPLO] O forno de micro-ondas usa 2,45 GHz: $\lambda = 3 \times 10^8 / 2{,}45 \times 10^9 \approx 12$ cm. Tire o prato giratório, aqueça uma barra de chocolate por alguns segundos e meça a distância entre os pontos derretidos: dá meio comprimento de onda, uns 6 cm (cuidado: é uma experiência que exige supervisão e pouco tempo de forno).

> [!DICA] **Ponte com Física Moderna.** A luz como onda e como partícula aparece no livro de Física Moderna, no capítulo sobre [dualidade onda-partícula](../moderna/#/teoria/dualidade).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma onda tem λ = 2 m e f = 3 Hz. Sua velocidade é:
- 1,5 m/s
+ 6 m/s
- 5 m/s
- 0,67 m/s
> v = λ f.

? Sacudindo uma corda com frequência maior, sem mudar a corda:
- a onda fica mais rápida
+ o comprimento de onda diminui
- o comprimento de onda aumenta
- nada muda
> A velocidade é a mesma.

? O que determina a velocidade de uma onda?
+ o meio por onde ela passa
- a frequência da fonte
- a amplitude
- o comprimento de onda
> Ar, água, corda esticada…

? Quando o som passa do ar para a água, o que NÃO muda?
- a velocidade
- o comprimento de onda
+ a frequência
- todos mudam
> A fonte continua no mesmo ritmo.

? Uma rádio FM de 100 MHz tem comprimento de onda de cerca de:
- 3 cm
+ 3 m
- 300 m
- 3 km
> 3×10⁸ ÷ 10⁸.
```

## 5. Exercícios

**1.** Qual o comprimento de onda de um som de 1 000 Hz no ar? E na água ($v = 1\,480$ m/s)?

<details>
<summary>Ver solução</summary>

No ar: $343/1000 \approx 0{,}34$ m. Na água: $1480/1000 = 1{,}48$ m. Mesma frequência, comprimento de onda 4,3 vezes maior.

</details>

**2.** Um morcego emite ultrassom de 50 kHz. Qual o comprimento de onda no ar? Que tamanho de inseto ele consegue "enxergar" com esse som?

<details>
<summary>Ver solução</summary>

$\lambda = 343/50\,000 \approx 7$ mm. Ondas só refletem bem em objetos de tamanho parecido ou maior que $\lambda$, então insetos de alguns milímetros ficam detectáveis. Por isso o morcego usa frequências tão altas.

</details>

**3.** Numa corda, uma onda de 4 Hz tem $\lambda = 0{,}5$ m. Se a tensão for quadruplicada, quais serão a nova velocidade e o novo comprimento de onda, mantendo 4 Hz?

<details>
<summary>Ver solução</summary>

Antes, $v = 0{,}5 \times 4 = 2$ m/s. Com tensão 4 vezes maior, $v$ dobra (raiz de 4): 4 m/s. Novo $\lambda = 4/4 = 1$ m.

</details>
