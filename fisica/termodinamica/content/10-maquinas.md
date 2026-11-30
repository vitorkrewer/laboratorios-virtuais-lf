# Máquinas térmicas e o motor do carro

A Revolução Industrial começou com uma pergunta prática: como transformar o calor do carvão em movimento? A resposta, a **máquina térmica**, move carros, navios, usinas e aviões até hoje. E traz junto uma descoberta incômoda: nenhuma máquina transforma todo o calor em trabalho.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **analisar** um ciclo no diagrama pressão × volume e identificar o trabalho como a área interna;
> - **calcular** o rendimento de uma máquina e compará-lo com o limite de Carnot;
> - **explicar** por que toda máquina térmica precisa jogar calor fora.

> [!DICA] **De volta à espiral.** No capítulo 8, você viu que trabalho de um gás é área sob a curva no gráfico p × V e aprendeu os processos isotérmico, adiabático e isocórico. Um motor é uma sequência desses processos que se repete.

> [!INTUIÇÃO] **Pense antes de ler.** Se um motor de carro não tivesse atrito nenhum, ele poderia transformar 100% da energia da gasolina em movimento? Guarde para a seção 3.

## 1. O que é uma máquina térmica

> [!DEFINIÇÃO] **Máquina térmica** é um dispositivo que, num **ciclo** repetido, recebe calor $Q_q$ de uma fonte quente, transforma parte dele em trabalho $W$ e rejeita o resto, $Q_f$, para uma fonte fria.

Como o gás volta ao estado inicial ao fim de cada ciclo, sua energia interna também volta: $\Delta U = 0$. Pela primeira lei:

$$W = Q_q - Q_f$$

O **rendimento** é a fração do calor recebido que vira trabalho:

$$\eta = \frac{W}{Q_q} = 1 - \frac{Q_f}{Q_q}$$

## 2. O ciclo do motor a gasolina

O motor de quatro tempos segue, de forma idealizada, o **ciclo Otto**:

| Trecho | O que acontece no motor | Processo ideal |
|---|---|---|
| compressão | o pistão sobe e comprime a mistura de ar e gasolina | adiabático: esquenta |
| explosão | a vela solta a faísca, a mistura queima num instante | volume constante: calor entra |
| expansão | os gases quentes empurram o pistão para baixo | adiabático: o gás realiza trabalho e esfria |
| escapamento | os gases saem e entra mistura nova | volume constante (ideal): calor sai |

No diagrama p × V, o ciclo é uma curva fechada. A **área dentro dela** é o trabalho útil de cada volta: na expansão, o gás quente empurra com mais pressão do que o pistão precisou para comprimi-lo.

O rendimento ideal do ciclo Otto depende só da **taxa de compressão** $r$ (quantas vezes o volume diminui):

$$\eta_\text{Otto} = 1 - \frac{1}{r^{\,0{,}4}}$$

| Taxa de compressão | Rendimento ideal |
|---|---|
| 6 : 1 | 51% |
| 9 : 1 | 58% |
| 12 : 1 | 63% |

Motores reais ficam bem abaixo disso, com 25% a 40%, por causa de atrito, perdas de calor pelas paredes e combustão incompleta.

> [!DICA] No simulador [Motor](#/lab/motor), aumente a taxa de compressão e veja a área do ciclo e o rendimento crescerem. As barras mostram para onde vai a energia de cada volta.

## 3. O limite de Carnot

Em 1824, o engenheiro francês Sadi Carnot mostrou que existe um teto para qualquer máquina térmica, que depende **só das temperaturas** das fontes (em kelvin):

$$\eta_\text{máx} = 1 - \frac{T_f}{T_q}$$

Resposta do "Pense antes de ler": não. Mesmo sem nenhum atrito, uma máquina térmica precisa jogar parte do calor na fonte fria. Para chegar a 100%, a fonte fria teria de estar no zero absoluto, o que é impossível. Essa é uma das formas da **segunda lei da termodinâmica**:

> [!DEFINIÇÃO] **Segunda lei (forma de Kelvin)**: é impossível uma máquina que, operando em ciclo, transforme **integralmente** em trabalho o calor retirado de uma única fonte.

> [!EXEMPLO] Uma usina a vapor com caldeira a 550 °C (823 K) e condensador a 30 °C (303 K): $\eta_\text{máx} = 1 - 303/823 \approx 63\%$. Usinas reais chegam a 40% a 45%. O calor restante vai para rios, mar ou as grandes torres de resfriamento.

## 4. Por que motores esquentam

Se o rendimento é 30%, os outros 70% da energia do combustível saem como calor: pelo escapamento e pelo radiador. Num carro que usa 30 kW para andar na estrada, uns 70 kW viram calor. É por isso que o motor precisa de sistema de arrefecimento, e por isso o aquecedor do carro "não gasta gasolina": aproveita esse calor que iria fora.

> [!ATENÇÃO] Motores elétricos não são máquinas térmicas: transformam energia elétrica em movimento diretamente e chegam a 90% de rendimento. Mas se a eletricidade vier de uma usina térmica, o limite de Carnot aparece lá na usina.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Num ciclo completo, a variação da energia interna do gás é:
+ zero
- igual ao calor recebido
- igual ao trabalho
- negativa
> O gás volta ao estado inicial.

? Uma máquina recebe 1 000 J e rejeita 700 J por ciclo. O rendimento é:
- 70%
+ 30%
- 43%
- 100%
> W = 300 J; η = 300/1 000.

? No diagrama p × V, o trabalho de um ciclo é:
- a altura do ciclo
+ a área dentro da curva fechada
- o volume máximo
- a pressão média
> Área interna.

? O rendimento máximo de uma máquina entre 600 K e 300 K é:
- 100%
+ 50%
- 200%
- 30%
> 1 − 300/600.

? Por que nenhuma máquina térmica tem 100% de rendimento?
- por causa do atrito apenas
+ porque precisa rejeitar calor para uma fonte fria (segunda lei)
- porque o combustível é ruim
- porque a energia não se conserva
> Mesmo sem atrito há o limite de Carnot.
```

## 5. Exercícios

**1.** Um motor ideal tem taxa de compressão 10 : 1. Qual seu rendimento ideal? Se ele recebe 2 000 J por ciclo, quanto trabalho realiza?

<details>
<summary>Ver solução</summary>

$\eta = 1 - 1/10^{0{,}4} = 1 - 1/2{,}51 \approx 0{,}60$. Trabalho: $0{,}60 \times 2\,000 = 1\,200$ J; os outros 800 J são rejeitados.

</details>

**2.** Um inventor diz ter uma máquina que opera entre 400 K e 300 K com 35% de rendimento. Avalie.

<details>
<summary>Ver solução</summary>

O limite de Carnot é $1 - 300/400 = 25\%$. Um rendimento de 35% violaria a segunda lei: a alegação é falsa.

</details>

**3.** Por que aumentar a temperatura de combustão melhora o rendimento máximo, mas os engenheiros não podem aumentá-la à vontade?

<details>
<summary>Ver solução</summary>

Com $T_q$ maior, $T_f/T_q$ diminui e o limite de Carnot sobe. Mas os materiais do motor (metais, vedações) têm limite de temperatura, e combustões muito quentes geram mais poluentes, como óxidos de nitrogênio.

</details>
