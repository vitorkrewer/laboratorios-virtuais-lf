# Pêndulo e mola em números

Na primeira volta você descobriu, sem contas, o que muda e o que não muda o ritmo de uma oscilação. Agora essas descobertas viram fórmulas curtas, que permitem **prever** o período antes de soltar o pêndulo.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **converter** entre período e frequência;
> - **calcular** o período de uma massa-mola e de um pêndulo simples;
> - **usar** o pêndulo para medir a gravidade.

> [!DICA] **De volta à espiral.** No capítulo 1 você viu que a massa não muda o ritmo do pêndulo, mas muda o da mola, e que fio mais longo deixa o pêndulo mais lento. As fórmulas deste capítulo dizem **quanto**.

> [!INTUIÇÃO] **Pense antes de ler.** Para um pêndulo levar o **dobro** do tempo em cada ida e volta, o fio precisa ficar duas vezes mais longo? Chute e confira na seção 4.

## 1. Período e frequência

O período $T$ é o tempo de uma oscilação completa; a frequência $f$, o número de oscilações por segundo. Um é o inverso do outro:

$$T = \frac{1}{f} \qquad f = \frac{1}{T}$$

> [!EXEMPLO] Um pêndulo faz 30 oscilações em 45 s. Então $T = 45/30 = 1{,}5$ s e $f = 1/1{,}5 \approx 0{,}67$ Hz.

> [!ATENÇÃO] Para medir o período com precisão, cronometre **várias** oscilações (10 ou 20) e divida. O erro de apertar o cronômetro, de uns 0,2 s, fica dividido por 10 ou 20.

## 2. Movimento harmônico simples

Quando a força restauradora é **proporcional ao afastamento** (o dobro de afastamento, o dobro de força), a oscilação tem um ritmo que não depende da amplitude e o gráfico da posição é uma senoide perfeita. Esse caso ideal se chama **movimento harmônico simples** (MHS).

> [!DEFINIÇÃO] **Lei de Hooke**: uma mola esticada ou comprimida de $x$ puxa de volta com força $F = -k\,x$. A constante $k$ (em N/m) é a **dureza** da mola; o sinal de menos diz que a força aponta para o lado oposto ao afastamento.

A posição num MHS segue

$$x(t) = A\cos\left(\frac{2\pi}{T}\,t\right)$$

em que $A$ é a amplitude. A função é a mesma do livro de Funções: o cosseno repete a cada $2\pi$, e o fator $2\pi/T$ faz isso acontecer a cada período.

## 3. Massa-mola

$$T = 2\pi\sqrt{\frac{m}{k}}$$

- Mais massa $m$: período maior (mais lento). Massa 4 vezes maior, período **2 vezes** maior, por causa da raiz.
- Mola mais dura (maior $k$): período menor (mais rápido).
- A gravidade **não aparece**: uma massa-mola oscila com o mesmo período na Terra, na Lua ou numa estação espacial.

> [!EXEMPLO] Massa de 0,5 kg numa mola de $k = 50$ N/m: $T = 2\pi\sqrt{0{,}5/50} = 2\pi \times 0{,}1 \approx 0{,}63$ s.

> [!EXEMPLO] Astronautas na Estação Espacial Internacional se "pesam" sentando numa cadeira presa a molas. Como não há peso para pôr na balança, o aparelho mede o período de oscilação e calcula a massa com $m = k\,T^2/(4\pi^2)$.

## 4. Pêndulo simples

Para ângulos pequenos (até uns 15°):

$$T = 2\pi\sqrt{\frac{L}{g}}$$

- $L$ é o comprimento do fio até o centro da bola; $g$, a aceleração da gravidade.
- A massa **não aparece**, como você viu na primeira volta.
- Resposta do "Pense antes de ler": para dobrar o período, o fio precisa ficar **4 vezes** mais longo, porque $L$ está dentro da raiz.

> [!EXEMPLO] Um fio de 1 m na Terra: $T = 2\pi\sqrt{1/9{,}8} \approx 2{,}0$ s. Cada ida (meia oscilação) leva 1 s. Por isso pêndulos de 1 m foram chamados de "pêndulos de segundos" e quase viraram a definição do metro, no século XVIII.

> [!ATENÇÃO] Em ângulos grandes, o período fica um pouco maior que a fórmula prevê: a 30°, cerca de 2% a mais; a 60°, uns 7%. O simulador usa a conta completa, por isso o período mostrado muda um pouco quando você aumenta muito a amplitude.

## 5. Medindo a gravidade com um pêndulo

Isolando $g$ na fórmula do pêndulo:

$$g = \frac{4\pi^2 L}{T^2}$$

Com um barbante, uma porca de parafuso e um cronômetro, dá para medir $g$ com erro de 1 ou 2%. Geólogos usaram pêndulos de precisão (e hoje usam instrumentos mais modernos) para achar variações minúsculas de $g$ que revelam minérios densos ou cavernas no subsolo.

> [!DICA] No simulador [Pêndulo e mola](#/lab/pendulo), escolha um comprimento, calcule o período e use "Cronometrar 10 idas e voltas" para conferir. Depois mude para a Lua e preveja o novo período antes de soltar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma mola vibra com frequência de 4 Hz. O período é:
- 4 s
+ 0,25 s
- 2 s
- 0,5 s
> T = 1/f.

? Numa massa-mola, a massa é multiplicada por 4. O período:
- fica 4 vezes maior
+ fica 2 vezes maior
- não muda
- fica 2 vezes menor
> A massa está dentro da raiz.

? Um pêndulo de 1 m na Terra tem período de cerca de:
- 1 s
+ 2 s
- 3,14 s
- 9,8 s
> 2π√(1/9,8) ≈ 2,0 s.

? O mesmo pêndulo levado à Lua (gravidade 6 vezes menor) terá período:
+ cerca de 2,4 vezes maior
- 6 vezes maior
- igual
- 6 vezes menor
> √6 ≈ 2,45.

? Qual oscilador tem o mesmo período na Terra e na Lua?
- o pêndulo
+ a massa-mola
- os dois
- nenhum
> Na fórmula da mola não há g.
```

## 6. Exercícios

**1.** Uma mola de $k = 200$ N/m tem um bloco de 2 kg. Qual o período e a frequência?

<details>
<summary>Ver solução</summary>

$T = 2\pi\sqrt{2/200} = 2\pi \times 0{,}1 \approx 0{,}63$ s. $f = 1/0{,}63 \approx 1{,}6$ Hz.

</details>

**2.** Que comprimento deve ter um pêndulo para ter período de 1 s na Terra?

<details>
<summary>Ver solução</summary>

$L = g\,T^2/(4\pi^2) = 9{,}8 \times 1/39{,}5 \approx 0{,}25$ m, ou seja, uns 25 cm.

</details>

**3.** Num experimento, um pêndulo de 0,80 m levou 17,9 s para 10 oscilações. Qual valor de $g$ esse experimento dá?

<details>
<summary>Ver solução</summary>

$T = 1{,}79$ s. $g = 4\pi^2 \times 0{,}80 / 1{,}79^2 = 31{,}6/3{,}20 \approx 9{,}9$ m/s², perto do valor esperado (9,8).

</details>

**4.** Um relógio de pêndulo atrasa no verão, quando o calor dilata a haste. Explique por quê.

<details>
<summary>Ver solução</summary>

A haste dilatada fica mais longa, $L$ aumenta e o período aumenta: cada "tique" demora um pouco mais, e o relógio conta menos segundos do que passaram. Relógios de precisão usavam hastes compensadas, feitas de metais que se dilatam de modos diferentes.

</details>
