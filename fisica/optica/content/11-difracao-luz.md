# Difração, redes e o limite do que se vê

Você ouve uma conversa no corredor sem ver quem fala: o som contorna a porta, a luz não. Mas a luz também contorna obstáculos, só que em escala muito menor. Esse fenômeno, a **difração**, explica o arco-íris de um CD, permite descobrir de que são feitas as estrelas e impõe um limite ao que qualquer telescópio ou microscópio consegue enxergar.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **relacionar** o tamanho de uma abertura com o quanto a luz se espalha;
> - **usar** a equação da rede $d\,\text{sen}\,\theta = m\lambda$ para analisar espectros;
> - **calcular** o limite de resolução de um instrumento.

> [!DICA] **De volta à espiral.** No capítulo 1, a luz andava em linha reta "enquanto os obstáculos fossem bem maiores que o comprimento de onda". Agora chegamos à exceção. No livro de Oscilações e ondas, a [difração](../ondas/#/teoria/reflexao-difracao) já aparecia em ondas na água passando por uma fresta.

> [!INTUIÇÃO] **Pense antes de ler.** Se a luz passa por uma fenda e você estreita a fenda, a mancha de luz na parede fica mais estreita ou mais larga? Guarde para a seção 2.

## 1. Quando a linha reta falha

Uma onda que passa por uma abertura se espalha atrás dela. O quanto se espalha depende da razão entre o **comprimento de onda** e o **tamanho da abertura**:

- abertura muito maior que $\lambda$: espalhamento pequeno, quase raios retos;
- abertura comparável a $\lambda$: espalhamento grande.

O som tem comprimentos de onda de centímetros a metros, comparáveis a portas: contorna tudo. A luz visível tem uns 0,0005 mm: só se espalha visivelmente em frestas, fios e furos minúsculos.

## 2. Uma fenda

Numa fenda de largura $a$, cada pedaço da abertura emite ondas que interferem entre si. O resultado é uma **faixa central larga e brilhante** com faixas laterais bem mais fracas. Os primeiros pontos escuros ficam em

$$a\,\text{sen}\,\theta = \pm\lambda$$

e a largura da faixa central numa tela a distância $L$ é, aproximadamente,

$$w \approx \frac{2\,\lambda\,L}{a}$$

Resposta do "Pense antes de ler": estreitando a fenda, a faixa central fica **mais larga**. Quanto menor a abertura, mais a onda se espalha. Isso contraria a intuição dos raios e é uma das melhores provas de que a luz é onda.

> [!DICA] No simulador [Fendas](#/lab/fendas), modo "uma fenda", reduza a largura e veja a faixa central abrir. Ligue "mostrar números" para conferir a fórmula.

> [!EXEMPLO] Fenda de 0,1 mm, luz verde de 550 nm, tela a 1 m: $w \approx 2\times550\times10^{-9}\times1/10^{-4} = 0{,}011$ m, cerca de **1 cm**.

## 3. Redes de difração

Uma **rede** é uma placa com centenas ou milhares de fendas paralelas e igualmente espaçadas por $d$. As franjas da fenda dupla viram **pontos finos e muito brilhantes**, chamados ordens, separados por regiões escuras:

$$d\,\text{sen}\,\theta = m\,\lambda \qquad (m = 0, \pm1, \pm2, \ldots)$$

> [!EXEMPLO] Rede de 300 linhas por milímetro: $d = 1/300$ mm $\approx 3{,}33\ \mu$m. Para luz verde (550 nm), a 1ª ordem sai em $\text{sen}\,\theta = 0{,}55/3{,}33 = 0{,}165$, $\theta \approx 9{,}5°$. O vermelho (650 nm) sai a 11,2° e o violeta (420 nm) a 7,2°.

Com luz branca, cada ordem (menos a central) se abre num **espectro**, com o violeta mais perto do centro e o vermelho mais longe, ao contrário do prisma.

> [!DICA] No modo "rede de difração", ligue "luz branca" e aumente as linhas por milímetro: os espectros se afastam do centro e ficam mais abertos.

O **CD** é uma rede por reflexão: sua trilha espiral tem voltas a 1,6 µm umas das outras, cerca de 625 por milímetro. Por isso, inclinado sob uma lâmpada, ele mostra arcos coloridos. O DVD tem trilhas mais próximas (0,74 µm) e abre mais as cores.

### Espectroscopia

Uma rede separa a luz de uma fonte em suas cores com precisão de frações de nanômetro. Cada elemento químico, aquecido, emite um conjunto próprio de cores (linhas espectrais), como uma impressão digital. Comparando as linhas da luz de uma estrela com as de laboratório, sabemos de que ela é feita, sua temperatura e, pelo efeito Doppler, se se aproxima ou se afasta. Veja [o átomo e seus espectros](../moderna/#/teoria/atomo).

## 4. O limite da resolução

Até uma lente perfeita é uma abertura, e espalha a luz de cada ponto numa pequena mancha. Dois pontos muito próximos (duas estrelas, dois detalhes de uma célula) viram manchas que se sobrepõem e não se distinguem mais.

> [!DEFINIÇÃO] **Critério de Rayleigh:** um instrumento circular de diâmetro $D$ separa dois pontos se o ângulo entre eles for pelo menos
> $$\theta_{\min} \approx 1{,}22\,\frac{\lambda}{D} \quad (\text{em radianos})$$

| Instrumento | $D$ | $\theta_{\min}$ (luz de 550 nm) |
|---|---|---|
| olho (pupila de dia) | 3 mm | cerca de 0,8 minuto de arco |
| telescópio amador | 20 cm | cerca de 0,7 segundo de arco |
| telescópio espacial Hubble | 2,4 m | cerca de 0,06 segundo de arco |

Por isso telescópios maiores mostram mais detalhes, como antecipado no capítulo 9, e radiotelescópios, que captam ondas de centímetros, precisam ser enormes ou combinados em redes de antenas espalhadas pelo planeta.

> [!EXEMPLO] O olho com pupila de 3 mm separa dois faróis de carro (1,5 m de distância entre eles) até uns $1{,}5/(2{,}2\times10^{-4}) \approx 7$ km. Mais longe, eles parecem um farol só. Na prática, a turbulência do ar e a retina pioram um pouco esse número.

O mesmo limite vale para microscópios: com luz visível, não se separam detalhes menores que uns 0,2 µm, metade do comprimento de onda.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Ouvimos alguém atrás de uma porta, mas não o vemos, porque:
- o som é mais rápido que a luz
+ o comprimento de onda do som é comparável à porta, e o da luz é muito menor
- a luz não sofre difração
- o som atravessa paredes
> A difração é grande quando a abertura é comparável ao comprimento de onda.

? Ao estreitar uma fenda, a faixa central de difração:
- estreita
+ alarga
- não muda
- muda de cor
> w ≈ 2λL/a: a menor, w maior.

? Numa rede com luz branca, a cor que sai mais perto do centro em cada ordem é:
+ o violeta
- o vermelho
- o verde
- todas juntas
> sen θ = mλ/d: λ menor, ângulo menor.

? Um telescópio de abertura maior:
- aumenta mais, necessariamente
+ separa detalhes menores e coleta mais luz
- tem foco mais curto
- só funciona de dia
> θmin ≈ 1,22 λ/D.

? As cores vistas num CD vêm:
- de tinta na superfície
+ da difração na trilha finamente espaçada
- de refração no plástico apenas
- de fluorescência
> A trilha funciona como uma rede por reflexão.
```

## 5. Exercícios

**1.** Um laser de 650 nm passa por uma rede e a 1ª ordem aparece a 20° do centro. Quantas linhas por milímetro tem a rede?

<details>
<summary>Ver solução</summary>

$d = \lambda/\text{sen}\,20° = 650\times10^{-9}/0{,}342 \approx 1{,}9\times10^{-6}$ m. Linhas por mm: $1/0{,}0019 \approx$ **526**.

</details>

**2.** Com uma rede de 600 linhas/mm, existe 2ª ordem para luz vermelha de 700 nm?

<details>
<summary>Ver solução</summary>

$d = 1{,}67\ \mu$m. $\text{sen}\,\theta = 2\times0{,}7/1{,}67 = 0{,}84$: sim, a cerca de **57°**. A 3ª ordem pediria $\text{sen}\,\theta = 1{,}26$, impossível: não existe.

</details>

**3.** Qual o menor ângulo que um telescópio de 8 m separa em luz de 500 nm? Que distância isso representa na Lua (384 000 km)?

<details>
<summary>Ver solução</summary>

$\theta = 1{,}22\times500\times10^{-9}/8 \approx 7{,}6\times10^{-8}$ rad. Na Lua: $7{,}6\times10^{-8}\times3{,}84\times10^{8}$ m $\approx$ **29 m**. (Na prática a atmosfera piora isso, a não ser com óptica adaptativa.)

</details>
