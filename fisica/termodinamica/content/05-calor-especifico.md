# Calor sensível e calor específico

Por que a areia da praia queima o pé ao meio-dia e a água do mar continua fresca? Por que o recheio da torta sai do forno pelando e a massa nem tanto? Cada material precisa de uma quantidade diferente de energia para esquentar o mesmo tanto. Este capítulo dá número a essa ideia.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** o calor necessário para mudar a temperatura de um corpo, com $Q = m\,c\,\Delta T$;
> - **comparar** materiais pelo calor específico;
> - **prever** a temperatura final de uma mistura.

> [!DICA] **De volta à espiral.** No capítulo 1, você viu que a piscina e o copo a 25 °C têm a mesma temperatura, mas energias muito diferentes. Aqui essa diferença vira uma fórmula.

> [!INTUIÇÃO] **Pense antes de ler.** Você aquece 1 kg de água e 1 kg de ferro no mesmo fogo, pelo mesmo tempo. Qual fica mais quente? Quantas vezes? Guarde para a seção 2.

## 1. A fórmula do calor sensível

O calor que muda a temperatura (sem mudar de estado) se chama **calor sensível**, porque o termômetro "sente". Ele depende de três coisas:

$$Q = m\,c\,\Delta T$$

| Símbolo | O que é | Unidade |
|---|---|---|
| $Q$ | calor recebido (positivo) ou cedido (negativo) | joule (J) |
| $m$ | massa | kg |
| $c$ | **calor específico** do material | J/(kg·°C) |
| $\Delta T$ | variação de temperatura, final menos inicial | °C (ou K) |

> [!DEFINIÇÃO] **Calor específico** $c$ é a energia necessária para elevar em 1 °C a temperatura de 1 kg de um material.

> [!EXEMPLO] Esquentar 2 kg de água de 20 °C a 100 °C: $Q = 2 \times 4\,186 \times 80 \approx 670\,000$ J, ou 670 kJ.

> [!ATENÇÃO] Uma unidade antiga ainda aparece em rótulos de alimentos: a **caloria**, energia para aquecer 1 g de água em 1 °C. Vale 4,186 J. A "caloria" dos rótulos é, na verdade, a quilocaloria (kcal): 1 000 calorias.

## 2. A água é campeã

| Material | Calor específico (J/kg·°C) |
|---|---|
| água | 4 186 |
| gelo | 2 100 |
| óleo de cozinha | cerca de 2 000 |
| ar (à pressão constante) | 1 005 |
| alumínio | 900 |
| areia, vidro | cerca de 800 |
| ferro | 450 |
| cobre | 385 |

Resposta do "Pense antes de ler": com a mesma energia, o ferro sobe de temperatura cerca de **9 vezes** mais que a água ($4\,186/450 \approx 9{,}3$).

O calor específico altíssimo da água tem consequências enormes:
- **clima**: o mar esquenta e esfria devagar; cidades litorâneas têm menos variação de temperatura que as do interior;
- **corpo humano**: com uns 60% de água, nossa temperatura não dispara quando fazemos esforço;
- **motores**: a água do radiador carrega muito calor por quilograma;
- **cozinha**: o recheio molhado da torta guarda muito mais calor que a massa seca.

## 3. Misturas e equilíbrio

Quando um corpo quente e um frio se encontram num recipiente isolado, o calor que um perde é o que o outro ganha:

$$Q_\text{perdido pelo quente} = Q_\text{ganho pelo frio}$$

$$m_1\,c_1\,(T_1 - T_f) = m_2\,c_2\,(T_f - T_2)$$

Isolando a temperatura final:

$$T_f = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}$$

É uma **média ponderada** das temperaturas, com pesos $m\,c$: quem tem mais massa e mais calor específico "puxa" a temperatura final para perto da sua.

> [!EXEMPLO] 1 kg de ferro a 200 °C mergulhado em 2 kg de água a 20 °C: $T_f = \dfrac{1 \times 450 \times 200 + 2 \times 4\,186 \times 20}{450 + 8\,372} \approx 29$ °C. O ferro quentíssimo esquentou a água só 9 °C.

> [!DICA] No simulador [Aquecimento e misturas](#/lab/aquecimento), no modo "misturar quente e frio", repita o exemplo e depois troque o ferro por alumínio com a mesma massa. Preveja antes: a água vai esquentar mais ou menos?

## 4. Capacidade térmica

Às vezes interessa o objeto inteiro, não o material. A **capacidade térmica** $C = m\,c$ é a energia para aquecer o objeto todo em 1 °C. Uma piscina tem capacidade térmica enorme; uma colher, minúscula. Por isso a colher esquenta num instante e a piscina leva dias.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Quanto calor é preciso para aquecer 1 kg de água em 10 °C?
- 4 186 J
+ 41 860 J
- 418,6 J
- 10 J
> Q = 1 × 4 186 × 10.

? Com a mesma energia, quem esquenta mais: 1 kg de cobre ou 1 kg de água?
+ o cobre
- a água
- igual
- depende da cor
> c do cobre é cerca de 11 vezes menor.

? Cidades à beira-mar têm menos diferença de temperatura entre dia e noite porque:
- venta mais
+ a água do mar tem calor específico alto e muda de temperatura devagar
- o sal esquenta o ar
- há menos sol
> O mar funciona como amortecedor térmico.

? Misturando 1 kg de água a 80 °C com 1 kg de água a 20 °C, a temperatura final é:
- 60 °C
+ 50 °C
- 100 °C
- 40 °C
> Massas e c iguais: média simples.

? Uma "caloria" de rótulo de alimento (kcal) equivale a cerca de:
- 4,2 J
- 420 J
+ 4 186 J
- 1 J
> 1 kcal = 1 000 cal = 4 186 J.
```

## 5. Exercícios

**1.** Um ferro de passar de 1,2 kg (feito de alumínio) vai de 25 °C a 200 °C. Quanto calor recebeu?

<details>
<summary>Ver solução</summary>

$Q = 1{,}2 \times 900 \times 175 = 189\,000$ J, ou 189 kJ.

</details>

**2.** Um chuveiro de 5 500 W aquece água que entra a 20 °C. Se 3 litros passam por minuto, até que temperatura a água chega (supondo que toda a energia vá para a água)?

<details>
<summary>Ver solução</summary>

Em 1 minuto: $Q = 5\,500 \times 60 = 330\,000$ J. $\Delta T = Q/(m\,c) = 330\,000/(3 \times 4\,186) \approx 26$ °C. A água sai a cerca de **46 °C**. Com mais vazão, sai menos quente.

</details>

**3.** Você mistura 300 g de café a 90 °C com 100 g de leite a 5 °C (trate os dois como água). Qual a temperatura final?

<details>
<summary>Ver solução</summary>

$T_f = (0{,}3 \times 90 + 0{,}1 \times 5)/0{,}4 = (27 + 0{,}5)/0{,}4 \approx 69$ °C.

</details>
