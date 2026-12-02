# A constante de equilíbrio

Le Chatelier diz para que lado um equilíbrio se desloca, mas não diz **quanto**. Para projetar um reator, prever se um sal vai precipitar num efluente ou saber quanto CO₂ o oceano consegue absorver, é preciso um número: a constante de equilíbrio, que resume onde a reação "prefere" parar.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **escrever** a expressão de $K_c$ e de $K_p$ de uma reação;
> - **interpretar** o valor de $K$ (muito ou pouco produto);
> - **usar** o quociente $Q$ para prever o sentido da reação;
> - **calcular** concentrações de equilíbrio com uma tabela.

> [!DICA] **De volta à espiral.** No capítulo 3, o equilíbrio era dinâmico e Le Chatelier dava o sentido do deslocamento. Agora vem o número.

> [!INTUIÇÃO] **Pense antes de ler.** Se uma reação tem constante de equilíbrio $10^{30}$, ela vai praticamente até o fim ou quase não acontece? Guarde para a seção 2.

## 1. A expressão de K

> [!DEFINIÇÃO] Para $a\,\mathrm{A} + b\,\mathrm{B} \rightleftharpoons c\,\mathrm{C} + d\,\mathrm{D}$, no equilíbrio:
> $K_c = \dfrac{[\mathrm{C}]^c\,[\mathrm{D}]^d}{[\mathrm{A}]^a\,[\mathrm{B}]^b}$
> com concentrações em mol/L. Produtos em cima, reagentes embaixo, cada um elevado ao seu coeficiente.

- **Sólidos e líquidos puros** (e a água, quando é o solvente) **não entram** na expressão: sua "concentração" não muda.
- Para gases, pode-se usar pressões parciais: $K_p$. Os dois se relacionam por $K_p = K_c\,(RT)^{\Delta n}$, com $\Delta n$ = mols de gás dos produtos menos os dos reagentes.
- $K$ depende **só da temperatura**. Mudar concentrações ou pressão desloca o equilíbrio, mas não muda $K$.

> [!EXEMPLO] $\mathrm{N_2 + 3\,H_2 \rightleftharpoons 2\,NH_3}$: $K_c = \dfrac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}]\,[\mathrm{H_2}]^3}$. E para $\mathrm{CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)}$: $K_p = p_{\mathrm{CO_2}}$, só o gás.

## 2. O que o valor diz

| $K$ | No equilíbrio há... |
|---|---|
| muito maior que 1 (por exemplo, $10^{10}$) | quase só produtos: a reação "vai até o fim" |
| perto de 1 | quantidades comparáveis |
| muito menor que 1 (por exemplo, $10^{-10}$) | quase só reagentes: a reação quase não acontece |

Resposta do "Pense antes de ler": com $K = 10^{30}$, praticamente tudo vira produto. Mas $K$ não diz nada sobre **velocidade**: a mistura de hidrogênio e oxigênio tem $K$ enorme para formar água e pode ficar anos sem reagir, até uma faísca.

## 3. O quociente Q: para onde vai?

Fora do equilíbrio, calcula-se a mesma expressão com as concentrações do momento: é o **quociente de reação**, $Q$.

- $Q < K$: há reagente "demais"; a reação anda para os **produtos**.
- $Q > K$: há produto "demais"; anda para os **reagentes**.
- $Q = K$: está em equilíbrio.

É a versão numérica de Le Chatelier: acrescentar reagente diminui $Q$, que fica menor que $K$, e a reação anda para a direita.

## 4. Calculando o equilíbrio: a tabela

> [!EXEMPLO] **Hidrogênio e iodo.** $\mathrm{H_2 + I_2 \rightleftharpoons 2\,HI}$, com $K_c = 50$ a cerca de 450 °C. Começa com 1,00 mol/L de H₂ e 1,00 mol/L de I₂.

| | H₂ | I₂ | HI |
|---|---|---|---|
| início | 1,00 | 1,00 | 0 |
| reage / forma | $-x$ | $-x$ | $+2x$ |
| equilíbrio | $1 - x$ | $1 - x$ | $2x$ |

$$50 = \frac{(2x)^2}{(1-x)^2} \Rightarrow \frac{2x}{1-x} = \sqrt{50} = 7{,}07 \Rightarrow x = \frac{7{,}07}{9{,}07} = 0{,}78$$

No equilíbrio: [H₂] = [I₂] = 0,22 mol/L e [HI] = 1,56 mol/L. Conferindo: $1{,}56^2/0{,}22^2 \approx 50$.

## 5. Haber-Bosch: o compromisso

Para $\mathrm{N_2 + 3\,H_2 \rightleftharpoons 2\,NH_3}$ ($\Delta H = -92$ kJ), $K$ é grande a frio e diminui muito com a temperatura (a reação direta é exotérmica). Mas a frio a reação é lentíssima. As condições industriais são um **compromisso** entre $K$ (que pede temperatura baixa), velocidade (que pede temperatura alta e catalisador) e custo (pressão alta é cara):

- pressão de cerca de 150 a 300 atm (desloca para o lado com menos gás);
- temperatura por volta de 400 °C a 450 °C, com catalisador de ferro;
- retirada da amônia e reciclagem dos gases.

O resultado é um equilíbrio com só uns 15% de conversão por passagem, mas uma planta que aproveita quase todo o nitrogênio e hidrogênio.

> [!DICA] No simulador [Equilíbrio e Le Chatelier](#/lab/equilibrio), o painel calcula $Q$ e $K$ em tempo real a partir da contagem de partículas. Perturbe o sistema e veja $Q$ se afastar de $K$ e voltar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na expressão de K, sólidos puros:
- entram com expoente 1
+ não entram
- entram no numerador
- entram com concentração 1 mol/L
> Sua "concentração" não muda.

? K muito menor que 1 significa que, no equilíbrio, há:
- quase só produtos
+ quase só reagentes
- quantidades iguais
- reação muito rápida
> A reação quase não acontece.

? Se Q < K, a reação:
+ anda para os produtos
- anda para os reagentes
- está em equilíbrio
- para
> Falta produto para chegar ao equilíbrio.

? O valor de K muda quando se altera:
- a concentração de um reagente
- a pressão
+ a temperatura
- o catalisador
> K depende só da temperatura.

? Para 2 SO₂ + O₂ ⇌ 2 SO₃, Kc é:
+ [SO₃]² / ([SO₂]² [O₂])
- [SO₃] / ([SO₂] [O₂])
- [SO₂]² [O₂] / [SO₃]²
- 2[SO₃] / (2[SO₂] + [O₂])
> Coeficientes viram expoentes.
```

## 6. Exercícios

**1.** Escreva $K_c$ para $\mathrm{CO(g) + 2\,H_2(g) \rightleftharpoons CH_3OH(g)}$.

<details>
<summary>Ver solução</summary>

$K_c = \dfrac{[\mathrm{CH_3OH}]}{[\mathrm{CO}]\,[\mathrm{H_2}]^2}$.

</details>

**2.** Para $\mathrm{H_2 + I_2 \rightleftharpoons 2\,HI}$ ($K_c = 50$), uma mistura tem [H₂] = [I₂] = 0,10 e [HI] = 1,0 mol/L. Para onde ela anda?

<details>
<summary>Ver solução</summary>

$Q = 1{,}0^2/(0{,}10 \times 0{,}10) = 100 > 50$: anda para os **reagentes** (parte do HI se decompõe).

</details>

**3.** Em $\mathrm{N_2O_4 \rightleftharpoons 2\,NO_2}$, no equilíbrio, [N₂O₄] = 0,040 e [NO₂] = 0,013 mol/L. Calcule $K_c$.

<details>
<summary>Ver solução</summary>

$K_c = 0{,}013^2/0{,}040 = 4{,}2 \times 10^{-3}$.

</details>
