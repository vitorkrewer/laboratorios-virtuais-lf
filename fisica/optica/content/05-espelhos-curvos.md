# Espelhos côncavos e convexos

O espelho de maquiagem aumenta o rosto; o espelho redondo da saída de garagem mostra a rua inteira, mas tudo pequeno; a parte de dentro de uma colher mostra você de cabeça para baixo. São espelhos curvos, e uma única regra, a lei da reflexão do capítulo 2, explica todos eles. Agora entram as primeiras contas.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **traçar** os raios principais e localizar a imagem de um espelho curvo;
> - **usar** a equação $\frac{1}{f} = \frac{1}{p} + \frac{1}{p'}$ e o aumento;
> - **escolher** o tipo de espelho certo para cada aplicação.

> [!DICA] **De volta à espiral.** No capítulo 2, cada raio refletia com ângulo igual ao de incidência num espelho plano. Num espelho curvo, a normal muda de ponto a ponto, e os raios paralelos deixam de sair paralelos.

> [!INTUIÇÃO] **Pense antes de ler.** Olhe-se nas costas de uma colher (lado convexo) e depois por dentro (lado côncavo), aproximando-a do olho. Em qual dos lados a imagem às vezes fica de cabeça para baixo e às vezes não? Guarde para a seção 4.

## 1. Côncavo e convexo

Um espelho esférico é um pedaço de esfera espelhado.

- **Côncavo:** espelhado por dentro, como o interior de uma colher. Junta a luz.
- **Convexo:** espelhado por fora, como as costas da colher. Espalha a luz.

Elementos importantes, todos sobre o **eixo principal** (a linha que passa pelo centro do espelho):

- **C**, o centro de curvatura (centro da esfera); a distância até o espelho é o raio $R$;
- **F**, o **foco**, no meio do caminho entre C e o espelho;
- a **distância focal** $f = R/2$.

> [!DEFINIÇÃO] Num espelho **côncavo**, raios que chegam paralelos ao eixo refletem e **passam pelo foco**. Num espelho **convexo**, raios paralelos refletem **como se viessem do foco**, que fica atrás do espelho.

> [!EXEMPLO] Antenas parabólicas, faróis de carro e fornos solares usam espelhos côncavos (em forma de parábola, que funciona melhor longe do eixo). No farol, a lâmpada fica no foco e os raios saem paralelos; na antena, as ondas paralelas do satélite se juntam no receptor, no foco.

## 2. Os raios principais

Para achar a imagem de um ponto do objeto, basta desenhar dois raios fáceis e ver onde se cruzam:

1. **Paralelo ao eixo** → reflete passando pelo foco (côncavo) ou parecendo vir dele (convexo).
2. **Pelo foco** (ou mirando o foco, no convexo) → reflete paralelo ao eixo.
3. **Pelo centro de curvatura C** → volta pelo mesmo caminho (bate perpendicular ao espelho).
4. **No vértice** (centro do espelho) → reflete simétrico em relação ao eixo.

Se os raios refletidos **se cruzam de verdade**, a imagem é **real** (dá para projetar numa tela). Se só os **prolongamentos** se cruzam, atrás do espelho, a imagem é **virtual**.

> [!DICA] No simulador [Espelhos](#/lab/espelhos), escolha "côncavo", ligue "raios principais" e arraste o objeto do longe para perto. Repare no momento em que a imagem passa de real e invertida para virtual e direita.

## 3. A equação dos espelhos

As posições obedecem a uma equação simples. Chamando $p$ a distância do objeto ao espelho e $p'$ a distância da imagem:

$$\frac{1}{f} = \frac{1}{p} + \frac{1}{p'}$$

e o **aumento** (quantas vezes a imagem é maior que o objeto) é

$$A = -\frac{p'}{p}$$

> [!DEFINIÇÃO] **Convenção de sinais:** $f > 0$ para côncavo e $f < 0$ para convexo; $p' > 0$ quer dizer imagem real (na frente do espelho), $p' < 0$ imagem virtual (atrás). $A < 0$ quer dizer imagem invertida; $A > 0$, direita.

> [!EXEMPLO] Espelho côncavo de $f = 10$ cm, objeto a $p = 30$ cm:
> $$\frac{1}{p'} = \frac{1}{10} - \frac{1}{30} = \frac{2}{30} \Rightarrow p' = 15 \text{ cm}$$
> $A = -15/30 = -0{,}5$: imagem **real, invertida, com metade do tamanho**.

> [!EXEMPLO] O mesmo espelho, objeto a $p = 5$ cm (dentro do foco):
> $$\frac{1}{p'} = \frac{1}{10} - \frac{1}{5} = -\frac{1}{10} \Rightarrow p' = -10 \text{ cm}$$
> $A = -(-10)/5 = +2$: imagem **virtual, direita, duas vezes maior**. É o espelho de maquiagem.

## 4. O resumo do côncavo

| Objeto | Imagem |
|---|---|
| muito longe | real, invertida, pequena, no foco |
| além de C | real, invertida, menor, entre F e C |
| em C | real, invertida, do mesmo tamanho, em C |
| entre C e F | real, invertida, maior, além de C |
| no foco | não se forma (raios saem paralelos) |
| entre F e o espelho | **virtual, direita, maior** |

O **convexo** é mais simples: para qualquer posição do objeto, a imagem é **virtual, direita e menor**, e fica entre o espelho e o foco.

Resposta do "Pense antes de ler": nas costas da colher (convexo), você sempre se vê direito e pequeno. Por dentro (côncavo), de longe você se vê invertido; ao aproximar muito a colher do olho, para dentro da distância focal (que numa colher é de poucos centímetros), a imagem vira direita e ampliada, mas fica tão perto que é difícil focar.

## 5. Para que serve cada um

- **Côncavo:** espelho de maquiagem e de dentista (aumento com o objeto perto), faróis, lanternas, fornos solares, telescópios refletores (capítulo 9).
- **Convexo:** retrovisor externo de carro e moto, espelho de garagem, de loja e de ônibus: mostra um campo de visão bem maior, à custa de imagens menores.

> [!ATENÇÃO] Retrovisores convexos costumam trazer o aviso de que os objetos estão mais perto do que parecem. A imagem menor engana o cérebro, que a interpreta como mais distante.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um espelho esférico tem raio de curvatura de 40 cm. Sua distância focal é:
- 40 cm
+ 20 cm
- 80 cm
- 10 cm
> f = R/2.

? Num espelho côncavo, um raio que chega paralelo ao eixo:
+ reflete passando pelo foco
- volta pelo mesmo caminho
- reflete paralelo ao eixo
- não reflete
> É a definição do foco.

? Espelho côncavo de f = 20 cm e objeto a 60 cm. A imagem fica a:
- 15 cm
+ 30 cm
- 40 cm
- 60 cm
> 1/p' = 1/20 − 1/60 = 2/60, p' = 30 cm.

? A imagem num espelho convexo é sempre:
- real e invertida
+ virtual, direita e menor
- virtual e maior
- do mesmo tamanho
> Por isso ele amplia o campo de visão.

? Para um espelho de maquiagem que amplia o rosto, usa-se:
+ côncavo, com o rosto entre o foco e o espelho
- convexo
- côncavo, com o rosto além do centro de curvatura
- plano
> Dentro do foco, o côncavo dá imagem virtual, direita e maior.
```

## 6. Exercícios

**1.** Um espelho de maquiagem tem $f = 25$ cm. Uma pessoa põe o rosto a 15 cm dele. Onde fica a imagem e qual o aumento?

<details>
<summary>Ver solução</summary>

$1/p' = 1/25 - 1/15 = (3-5)/75 = -2/75$, então $p' = -37{,}5$ cm (virtual, atrás do espelho). $A = 37{,}5/15 = $ **2,5 vezes**, direita.

</details>

**2.** Um retrovisor convexo tem $f = -50$ cm. Um carro está a 10 m (1 000 cm). Onde fica a imagem e qual o aumento?

<details>
<summary>Ver solução</summary>

$1/p' = -1/50 - 1/1000 = -21/1000$, $p' \approx -47{,}6$ cm. $A = 47{,}6/1000 \approx 0{,}048$: a imagem é virtual, direita e cerca de **20 vezes menor**, quase no foco.

</details>

**3.** Em que posição deve ficar a lâmpada de uma lanterna com refletor côncavo para que o feixe saia paralelo? E para que o feixe convirja num ponto a 1 m, com $f = 2$ cm?

<details>
<summary>Ver solução</summary>

Para feixe paralelo, **no foco** (a 2 cm). Para convergir a $p' = 100$ cm: $1/p = 1/2 - 1/100 = 49/100$, $p \approx 2{,}04$ cm, um pouco além do foco.

</details>
