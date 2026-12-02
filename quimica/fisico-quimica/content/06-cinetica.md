# Cinética: leis de velocidade e meia-vida

Por que a bula diz "tomar de 8 em 8 horas"? Por quanto tempo um isótopo usado num exame de imagem continua emitindo radiação? Em quanto tempo um poluente se degrada num rio? As três perguntas têm a mesma matemática: a **lei de velocidade** e, em muitos casos, a **meia-vida** de uma reação de primeira ordem.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **escrever** e interpretar uma lei de velocidade e a ordem de reação;
> - **aplicar** a meia-vida de primeira ordem a fármacos, radioisótopos e poluentes;
> - **usar** a equação de Arrhenius para o efeito da temperatura.

> [!DICA] **De volta à espiral.** No capítulo 2, concentração e temperatura aceleravam as reações. Aqui esse "acelerar" vira uma equação.

> [!INTUIÇÃO] **Pense antes de ler.** Uma substância tem meia-vida de 6 horas. Depois de 12 horas, quanto resta: zero ou um quarto? Guarde para a seção 3.

## 1. Lei de velocidade

> [!DEFINIÇÃO] A **lei de velocidade** relaciona a velocidade com as concentrações: para $\mathrm{A + B \to}$ produtos, $v = k\,[\mathrm{A}]^m\,[\mathrm{B}]^n$. A constante $k$ depende da temperatura; os expoentes $m$ e $n$ são as **ordens** em relação a cada reagente, e $m + n$ é a ordem global.

> [!ATENÇÃO] As ordens são determinadas por **experimento**, e não pelos coeficientes da equação balanceada (exceto em etapas elementares). Uma reação $\mathrm{2\,A \to B}$ pode ser de primeira ordem.

Para descobrir a ordem, varia-se uma concentração e mede-se a velocidade: se dobrar $[\mathrm{A}]$ dobra $v$, a ordem é 1; se quadruplica, é 2; se não muda, é 0.

## 2. Ordem zero, um e dois

| Ordem | Lei | Como a concentração cai | Exemplo |
|---|---|---|---|
| 0 | $v = k$ | em linha reta: a mesma quantidade por hora | eliminação do álcool pelo fígado (enzima saturada) |
| 1 | $v = k\,[\mathrm{A}]$ | exponencial: a mesma **fração** por hora | eliminação da maioria dos fármacos; decaimento radioativo |
| 2 | $v = k\,[\mathrm{A}]^2$ | cai depressa no começo e devagar depois | $\mathrm{2\,NO_2 \to 2\,NO + O_2}$ |

> [!EXEMPLO] **Álcool no sangue.** Como a enzima que o metaboliza fica saturada, o fígado elimina uma quantidade quase constante por hora (ordem zero). Por isso beber o dobro leva mais ou menos o dobro do tempo para eliminar, e café ou banho frio não aceleram nada.

## 3. Primeira ordem e meia-vida

Na primeira ordem, a concentração cai exponencialmente:

$$[\mathrm{A}] = [\mathrm{A}]_0\,e^{-kt}$$

> [!DEFINIÇÃO] **Meia-vida** ($t_{1/2}$) é o tempo para a concentração cair à metade. Na primeira ordem ela é **constante**, não depende de quanto há: $t_{1/2} = \dfrac{\ln 2}{k} \approx \dfrac{0{,}693}{k}$.

Resposta do "Pense antes de ler": **um quarto**. Em 6 h cai à metade; nas 6 h seguintes, à metade da metade. Depois de $n$ meias-vidas, resta $(1/2)^n$.

| Meias-vidas | Fração que resta |
|---|---|
| 1 | 50% |
| 2 | 25% |
| 3 | 12,5% |
| 4 | 6,25% |
| 5 | cerca de 3% |

> [!EXEMPLO] **Radioisótopos na medicina.** O tecnécio-99m, o mais usado em cintilografias, tem meia-vida de cerca de 6 horas: em um dia restam uns 6%, e a radiação para o paciente cai depressa. O iodo-131, usado no tratamento da tireoide, tem meia-vida de cerca de 8 dias; por isso há orientações de cuidados por alguns dias depois da dose.

> [!EXEMPLO] **Por que a bula fala em intervalo.** Para um fármaco eliminado em primeira ordem, a meia-vida ajuda a definir o **intervalo** entre doses e o tempo até a concentração ficar estável no sangue (em geral, depois de 4 a 5 meias-vidas de uso regular). Esses parâmetros são estudados na farmacocinética; o esquema de cada medicamento é definido pela prescrição e pela bula, não por conta própria.

## 4. Temperatura: a equação de Arrhenius

$$k = A\,e^{-E_a/RT}$$

$E_a$ é a energia de ativação, $R = 8{,}314$ J/(mol·K) e $T$ a temperatura em kelvin. O fator exponencial é a fração de colisões com energia suficiente. Comparando duas temperaturas:

$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$

> [!EXEMPLO] **A regra dos 10 °C justificada.** Com $E_a = 53$ kJ/mol, de 25 °C (298 K) para 35 °C (308 K): $\ln(k_2/k_1) = (53\,000/8{,}314) \times (1/298 - 1/308) = 0{,}69$. Então $k_2/k_1 = e^{0{,}69} \approx 2$: a velocidade dobra. Com $E_a$ maior, o efeito da temperatura é ainda maior.

Um **catalisador** diminui $E_a$; como $E_a$ está no expoente, uma redução moderada multiplica $k$ por muitas vezes.

> [!DICA] No simulador [Colisões, velocidade e meia-vida](#/lab/colisoes), o modo "curvas" desenha a concentração contra o tempo para ordens 0, 1 e 2, marca as meias-vidas e usa Arrhenius para mostrar o efeito da temperatura.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Dobrar [A] quadruplica a velocidade. A ordem em A é:
- 0
- 1
+ 2
- 4
> 2² = 4.

? Na primeira ordem, a meia-vida:
+ não depende da concentração inicial
- dobra a cada meia-vida
- é zero
- depende da massa molar
> t½ = ln 2 / k.

? Depois de 3 meias-vidas, resta:
- 33%
- 25%
+ 12,5%
- 3%
> (1/2)³.

? As ordens de reação são obtidas:
- dos coeficientes da equação
+ por experimento
- da massa molar
- do ΔH
> Exceto em etapas elementares.

? Na equação de Arrhenius, aumentar a energia de ativação:
- aumenta k
+ diminui k
- não muda k
- muda o ΔH
> Ea está no expoente negativo.
```

## 5. Exercícios

**1.** Uma reação de primeira ordem tem $k = 0{,}0231$ por minuto. Qual a meia-vida?

<details>
<summary>Ver solução</summary>

$t_{1/2} = 0{,}693/0{,}0231 = 30$ minutos.

</details>

**2.** Uma amostra de tecnécio-99m ($t_{1/2}$ = 6 h) tem atividade de 800 MBq às 8h. Qual a atividade às 20h?

<details>
<summary>Ver solução</summary>

12 h = 2 meias-vidas: $800/4 = 200$ MBq.

</details>

**3.** Um poluente se degrada num lago em primeira ordem, com meia-vida de 20 dias. Quanto tempo até cair a menos de 10% do inicial?

<details>
<summary>Ver solução</summary>

$(1/2)^n < 0{,}1$ → $n > \log 0{,}1/\log 0{,}5 = 3{,}32$ meias-vidas, cerca de **66 dias**.

</details>
