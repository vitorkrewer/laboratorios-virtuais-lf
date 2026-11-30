# Primeira lei: energia, calor e trabalho

Encha o pneu da bicicleta com a bomba de mão e toque no cano dela: está quente, e você não usou fogo nenhum. Solte o gás de um spray por alguns segundos e a lata fica gelada. A **primeira lei da termodinâmica** explica os dois casos: é a conservação da energia, contando calor e trabalho.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **aplicar** a primeira lei, $\Delta U = Q - W$, com os sinais certos;
> - **calcular** o trabalho de um gás a pressão constante;
> - **explicar** por que um gás esquenta ao ser comprimido depressa e esfria ao se expandir.

> [!DICA] **De volta à espiral.** No livro de Mecânica, a energia se conservava ao se transformar entre cinética e potencial. No capítulo 1 deste livro, calor era energia em trânsito. Aqui calor e trabalho entram na mesma conta.

> [!INTUIÇÃO] **Pense antes de ler.** Dá para esquentar um gás sem dar calor a ele? Guarde para a seção 3.

## 1. Duas formas de mudar a energia de um gás

A **energia interna** $U$ de um gás é a soma das energias de agitação das partículas. Num gás ideal, ela depende só da temperatura. Há dois jeitos de mudá-la:

- **calor** $Q$: energia que entra por diferença de temperatura (uma chama, um banho quente);
- **trabalho** $W$: energia trocada por uma força que desloca alguma coisa (o gás empurrando um pistão, ou o pistão empurrando o gás).

> [!DEFINIÇÃO] **Primeira lei da termodinâmica**:
> $$\Delta U = Q - W$$
> A variação da energia interna é o calor **recebido** menos o trabalho **realizado pelo gás**.

| Sinal | Significado |
|---|---|
| $Q > 0$ | o gás recebe calor |
| $Q < 0$ | o gás cede calor |
| $W > 0$ | o gás se expande e empurra (realiza trabalho) |
| $W < 0$ | o gás é comprimido (recebe trabalho) |

> [!EXEMPLO] Um gás recebe 500 J de calor e, ao se expandir, empurra o pistão realizando 200 J de trabalho. Então $\Delta U = 500 - 200 = 300$ J: a energia interna sobe 300 J e o gás esquenta.

## 2. Trabalho de um gás

Se o gás empurra um pistão com pressão constante $p$ e o volume aumenta $\Delta V$:

$$W = p\,\Delta V$$

Quando a pressão varia, o trabalho é a **área sob a curva** no gráfico de pressão contra volume. Essa ideia de área vai ser a chave do capítulo 10, sobre motores.

> [!EXEMPLO] Um gás a 200 000 Pa se expande de 1 litro para 3 litros: $W = 200\,000 \times 0{,}002 = 400$ J.

## 3. Processos importantes

| Processo | O que fica constante | Consequência |
|---|---|---|
| **isotérmico** | temperatura | $\Delta U = 0$, então $Q = W$: todo calor que entra sai como trabalho |
| **isocórico** (volume constante) | volume | $W = 0$, então $\Delta U = Q$: todo calor vira agitação |
| **isobárico** | pressão | parte do calor vira trabalho, parte vira agitação |
| **adiabático** | não troca calor ($Q = 0$) | $\Delta U = -W$: comprimir esquenta, expandir esfria |

Resposta do "Pense antes de ler": sim. No processo **adiabático**, comprimir o gás depressa (sem tempo para trocar calor) faz trabalho sobre ele, e $\Delta U = -W > 0$: a temperatura sobe sem chama nenhuma.

> [!INTUIÇÃO] Pelas partículas: um pistão que avança é como uma raquete indo ao encontro da bola. Cada partícula que bate nele volta **mais rápida**. Um pistão que recua é uma raquete fugindo da bola: as partículas voltam mais lentas, e o gás esfria.

> [!DICA] No simulador [Gás no pistão](#/lab/gas), escolha "isolado" e empurre o pistão: a temperatura do gás sobe. Puxe de volta: esfria. Com a chama ligada, a mesma compressão não muda a temperatura (isotérmico): o calor gerado sai pela parede.

## 4. Na vida real

- **Bomba de bicicleta**: a compressão rápida esquenta o ar, e o cano esquenta junto.
- **Motor a diesel**: comprime o ar tanto e tão depressa que ele passa de 500 °C; o diesel injetado pega fogo sozinho, sem vela.
- **Spray e gás de isqueiro**: o gás que sai se expande e esfria (e o líquido que evapora dentro da lata também tira calor).
- **Nuvens**: o ar úmido que sobe encontra pressão menor, se expande e esfria; o vapor condensa em gotinhas.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na primeira lei ΔU = Q − W, W positivo significa que:
+ o gás se expandiu e realizou trabalho
- o gás foi comprimido
- o gás recebeu calor
- a temperatura subiu
> Convenção: trabalho realizado pelo gás.

? Um gás recebe 300 J de calor e realiza 300 J de trabalho. A energia interna:
- aumenta 600 J
+ não muda
- diminui 300 J
- aumenta 300 J
> Caso isotérmico.

? Num processo adiabático, o gás:
- mantém a temperatura
+ não troca calor com o exterior
- mantém o volume
- mantém a pressão
> Q = 0.

? Por que a bomba de bicicleta esquenta?
- atrito com o ar de fora
+ a compressão rápida faz trabalho sobre o ar, que esquenta
- o ar de dentro já estava quente
- o metal produz calor
> Compressão adiabática.

? Um gás a 100 000 Pa expande de 2 L para 5 L a pressão constante. O trabalho é:
+ 300 J
- 500 J
- 3 J
- 300 000 J
> W = 100 000 × 0,003.
```

## 5. Exercícios

**1.** Um gás cede 150 J de calor enquanto é comprimido com 400 J de trabalho. Qual a variação da energia interna?

<details>
<summary>Ver solução</summary>

$Q = -150$ J (cede) e $W = -400$ J (é comprimido). $\Delta U = -150 - (-400) = +250$ J. A energia interna sobe: o gás esquenta.

</details>

**2.** Num cilindro, 0,1 mol de gás é aquecido a volume constante de 300 K a 400 K. Para um gás de moléculas simples como o hélio, $\Delta U = \frac{3}{2} n R \Delta T$. Quanto calor foi necessário?

<details>
<summary>Ver solução</summary>

Volume constante: $W = 0$, $Q = \Delta U = 1{,}5 \times 0{,}1 \times 8{,}31 \times 100 \approx 125$ J.

</details>

**3.** Explique por que o ar que sobe numa montanha esfria, mesmo sem perder calor para nada.

<details>
<summary>Ver solução</summary>

A pressão diminui com a altitude, então o ar que sobe se expande. Ao se expandir, realiza trabalho sobre o ar em volta ($W > 0$). Sem troca de calor ($Q = 0$), $\Delta U = -W < 0$: a energia interna cai e o ar esfria. É a razão de o topo das montanhas ser frio e de nuvens se formarem quando o ar sobe.

</details>
