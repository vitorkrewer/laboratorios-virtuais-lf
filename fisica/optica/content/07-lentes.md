# Lentes e a equação das lentes

Uma lupa queima papel ao sol, aumenta letras miúdas e, olhando por ela uma janela distante, mostra a paisagem de cabeça para baixo. Três comportamentos diferentes da mesma peça de vidro. Este capítulo mostra que todos saem da refração do capítulo 6 e de uma equação que você já conhece dos espelhos.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **distinguir** lentes convergentes e divergentes pelo formato;
> - **traçar** os raios principais e **calcular** a imagem com $\frac{1}{f} = \frac{1}{p} + \frac{1}{p'}$;
> - **converter** distância focal em dioptrias, a unidade do "grau".

> [!DICA] **De volta à espiral.** No capítulo 5, o espelho côncavo juntava a luz por reflexão. A lente faz o mesmo por refração, nas duas faces. A equação é a mesma; muda só o lado em que a imagem real aparece.

> [!INTUIÇÃO] **Pense antes de ler.** Se você tampar metade de uma lente com um papel, a imagem projetada na parede perde metade? Guarde para a seção 3.

## 1. Convergentes e divergentes

Uma lente é um pedaço de material transparente com faces curvas. Cada raio refrata ao entrar e ao sair, e o formato decide para onde vão os raios.

- **Convergente** (mais grossa no meio que nas bordas): raios paralelos saem juntando-se num ponto, o **foco** $F'$. Exemplos: lupa, lente de óculos para hipermetropia, objetiva de câmera.
- **Divergente** (mais fina no meio): raios paralelos saem espalhados, como se viessem de um foco **virtual** do mesmo lado de onde a luz chega. Exemplo: lente de óculos para miopia.

> [!ATENÇÃO] Isso vale para lentes de vidro ou plástico no ar. Uma lente "convergente" mergulhada num líquido de índice maior que o dela passa a divergir. O que importa é a diferença de índice.

Toda lente tem dois focos, um de cada lado, à mesma distância $f$ do centro óptico. A **distância focal** é positiva para convergentes e negativa para divergentes.

## 2. Raios principais

Como nos espelhos, três raios fáceis bastam:

1. **Paralelo ao eixo** → sai passando por $F'$ (convergente) ou parecendo vir de $F$ (divergente).
2. **Pelo centro óptico** → atravessa sem desviar (numa lente fina).
3. **Pelo foco do lado do objeto** (ou mirando o foco do outro lado, na divergente) → sai paralelo ao eixo.

> [!DICA] No simulador [Lentes e olho](#/lab/lentes), modo "lente", veja os três raios coloridos. Com a convergente, aproxime o objeto até menos que a distância focal: os raios saem abrindo e só os prolongamentos tracejados se cruzam. É a lupa.

## 3. A equação das lentes

Com $p$ a distância do objeto à lente e $p'$ a da imagem:

$$\frac{1}{f} = \frac{1}{p} + \frac{1}{p'} \qquad A = -\frac{p'}{p}$$

> [!DEFINIÇÃO] **Sinais nas lentes:** $p' > 0$ é imagem **real**, do **outro lado** da lente (onde a luz chega de fato); $p' < 0$ é imagem **virtual**, do mesmo lado do objeto. $f > 0$ para convergentes e $f < 0$ para divergentes. $A < 0$: invertida; $A > 0$: direita.

> [!EXEMPLO] Lente convergente de $f = 10$ cm, objeto a 25 cm:
> $$\frac{1}{p'} = \frac{1}{10} - \frac{1}{25} = \frac{3}{50} \Rightarrow p' \approx 16{,}7 \text{ cm}$$
> $A = -16{,}7/25 \approx -0{,}67$: **real, invertida, menor**. É o caso de uma câmera fotografando algo próximo.

> [!EXEMPLO] A mesma lente, objeto a 6 cm (dentro do foco):
> $$\frac{1}{p'} = \frac{1}{10} - \frac{1}{6} = -\frac{1}{15} \Rightarrow p' = -15 \text{ cm}$$
> $A = 15/6 = +2{,}5$: **virtual, direita, 2,5 vezes maior**. É a lupa.

> [!EXEMPLO] Divergente de $f = -10$ cm, objeto a 20 cm: $1/p' = -1/10 - 1/20 = -3/20$, $p' \approx -6{,}7$ cm, $A \approx +0{,}33$. A divergente sempre dá imagem **virtual, direita e menor**, como o espelho convexo.

Resposta do "Pense antes de ler": **não**. Cada ponto do objeto manda raios para a lente inteira, e qualquer pedaço dela leva esses raios ao mesmo ponto da imagem. Tampar metade da lente deixa a imagem inteira, só **mais escura** (chega metade da luz).

## 4. Dioptria: o "grau"

Quanto mais curta a distância focal, mais a lente desvia a luz. Os oftalmologistas usam a **vergência** (ou potência):

$$V = \frac{1}{f} \quad (f \text{ em metros, } V \text{ em dioptrias, D})$$

> [!EXEMPLO] Uma lupa de $f = 10$ cm $= 0{,}1$ m tem $V = +10$ D. Óculos de "−2 graus" são uma lente divergente de $V = -2$ D, ou seja, $f = -0{,}5$ m.

Lentes encostadas somam as vergências: duas lentes de +2 D juntas equivalem a uma de +4 D. Isso será útil no capítulo 8, em que o olho e os óculos formam um sistema.

## 5. Resumo da convergente

| Objeto | Imagem |
|---|---|
| muito longe | real, invertida, pequena, no foco (queimar papel ao sol) |
| além de $2f$ | real, invertida, menor (câmera, olho) |
| em $2f$ | real, invertida, do mesmo tamanho, em $2f$ |
| entre $f$ e $2f$ | real, invertida, maior (projetor) |
| no foco | não se forma (feixe paralelo) |
| dentro do foco | virtual, direita, maior (lupa) |

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma lente de vidro mais grossa no centro do que nas bordas, no ar, é:
+ convergente
- divergente
- plana
- depende da cor da luz
> Raios paralelos saem juntando-se no foco.

? Um raio que passa pelo centro óptico de uma lente fina:
- sai paralelo ao eixo
- passa pelo foco
+ atravessa sem desviar
- é refletido
> As faces são quase paralelas ali.

? Lente convergente de f = 20 cm, objeto a 30 cm. A imagem fica a:
- 12 cm
+ 60 cm
- 10 cm
- 50 cm
> 1/p' = 1/20 − 1/30 = 1/60.

? Uma lente de distância focal 25 cm tem vergência de:
- 25 D
- 0,25 D
+ 4 D
- 0,4 D
> V = 1/0,25 m.

? Tampando metade de uma lente que projeta uma imagem, a imagem:
- perde metade
+ fica inteira, porém mais escura
- some
- fica invertida
> Qualquer parte da lente forma a imagem toda.
```

## 6. Exercícios

**1.** Um projetor tem uma lente de $f = 10$ cm e a tela está a 3 m. A que distância da lente deve ficar o slide e qual o aumento?

<details>
<summary>Ver solução</summary>

$1/p = 1/10 - 1/300 = 29/300$, $p \approx 10{,}34$ cm. $A = -300/10{,}34 \approx -29$: imagem 29 vezes maior e **invertida**, por isso o slide entra de cabeça para baixo.

</details>

**2.** Uma lupa de +8 D é usada para ler uma letra a 10 cm dela. Onde fica a imagem e quantas vezes ela aumenta?

<details>
<summary>Ver solução</summary>

$f = 1/8 = 0{,}125$ m = 12,5 cm. $1/p' = 1/12{,}5 - 1/10 = -0{,}02$, $p' = -50$ cm. $A = 50/10 =$ **5 vezes**, virtual e direita.

</details>

**3.** Duas lentes finas encostadas, uma de +5 D e outra de −2 D. Qual a distância focal do conjunto?

<details>
<summary>Ver solução</summary>

$V = 5 - 2 = +3$ D, $f = 1/3 \approx$ **33 cm**, convergente.

</details>
