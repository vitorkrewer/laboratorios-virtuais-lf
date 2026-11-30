# Entropia e a flecha do tempo

Um vídeo de um copo caindo e se espatifando, passado ao contrário, é obviamente falso: cacos não pulam do chão e se juntam num copo. Mas cada colisão entre moléculas obedece às leis de Newton, que funcionam igual para a frente e para trás. De onde vem, então, a diferença entre passado e futuro? A resposta tem nome: **entropia**.

> [!DICA] **Volta 3 · Analisar e avaliar.** Ao terminar, você vai conseguir:
> - **explicar** entropia como contagem de arranjos microscópicos;
> - **analisar** por que certos processos só acontecem num sentido;
> - **avaliar** afirmações comuns sobre entropia, como "entropia é bagunça".

> [!DICA] **De volta à espiral.** No capítulo 10, a segunda lei dizia que nenhuma máquina transforma todo o calor em trabalho. No capítulo 1, que o calor vai do quente para o frio. Aqui as duas frases ganham a mesma explicação.

> [!INTUIÇÃO] **Pense antes de ler.** Dentro de uma caixa, metade do ar está do lado esquerdo e metade do direito. É **proibido** por alguma lei que, por um instante, todo o ar vá para o lado esquerdo? Guarde para a seção 2.

## 1. Contando arranjos

Jogue 4 moedas. Há 16 resultados possíveis (cada moeda, cara ou coroa). Quantos dão cada número de caras?

| Caras | Arranjos | Exemplo |
|---|---|---|
| 0 | 1 | KKKK |
| 1 | 4 | CKKK, KCKK… |
| 2 | **6** | CCKK, CKCK… |
| 3 | 4 | |
| 4 | 1 | CCCC |

O resultado "metade cara" tem mais arranjos. Com 100 moedas, a diferença fica gigantesca: "todas cara" tem **1** arranjo; "50 caras" tem cerca de $10^{29}$.

> [!DEFINIÇÃO] **Microestado** é uma descrição completa (cada moeda, cada molécula). **Macroestado** é o que medimos (quantas caras, temperatura, pressão). A **entropia** mede quantos microestados combinam com um macroestado:
> $$S = k\,\ln \Omega$$
> em que $\Omega$ é o número de arranjos e $k = 1{,}38 \times 10^{-23}$ J/K é a constante de Boltzmann.

Essa fórmula está gravada no túmulo de Ludwig Boltzmann, em Viena.

> [!DICA] No simulador [Entropia](#/lab/entropia), modo "contar arranjos", aumente o número de moedas e jogue 1 000 vezes. Os resultados se concentram cada vez mais em torno da metade.

## 2. A segunda lei como estatística

Resposta do "Pense antes de ler": nenhuma lei **proíbe**. Só que o macroestado "todo o ar à esquerda" corresponde a uma fração ridícula dos arranjos: com $N$ moléculas, a chance é $(1/2)^N$. Numa caixa com $10^{23}$ moléculas, isso é tão pequeno que nunca aconteceu nem vai acontecer em toda a idade do Universo.

> [!DEFINIÇÃO] **Segunda lei da termodinâmica (forma estatística)**: num sistema isolado, a entropia **não diminui**. Ela aumenta até o equilíbrio, que é o macroestado com o maior número de arranjos.
> $$\Delta S \ge 0$$

Não é uma lei que **impede** o improvável: é a constatação de que, com números astronômicos de partículas, o improvável vira impossível na prática.

> [!DICA] No simulador, modo "mistura", use 2 ou 3 partículas de cada cor: de vez em quando elas voltam a ficar separadas. Com 30 de cada, isso não acontece. "Inverter todas as velocidades" mostra que a volta é possível em princípio, mas qualquer erro minúsculo (aqui, os arredondamentos do computador) a destrói.

## 3. Por que o calor vai do quente para o frio

Quando um corpo quente e um frio trocam energia, há muito mais arranjos com a energia **espalhada** entre os dois do que concentrada num só. O calor indo do quente para o frio aumenta a entropia total; o contrário a diminuiria. Por isso:

$$\Delta S = \frac{Q}{T}$$

para calor $Q$ trocado à temperatura $T$. O mesmo calor $Q$ **sai** do quente (perde $Q/T_q$, pouco, porque $T_q$ é grande) e **entra** no frio (ganha $Q/T_f$, mais). Saldo positivo.

> [!EXEMPLO] 1 000 J passam de um corpo a 400 K para outro a 300 K. Variação de entropia: $-1\,000/400 + 1\,000/300 = -2{,}5 + 3{,}33 = +0{,}83$ J/K. Positiva: o processo acontece. Ao contrário, seria −0,83 J/K: não acontece sozinho.

## 4. Entropia não é só "bagunça"

"Entropia é desordem" é uma imagem útil, mas engana em alguns casos.

- Um quarto bagunçado não tem mais entropia termodinâmica que um arrumado: as posições das meias não mudam o número de arranjos das moléculas de forma relevante.
- Óleo e água se **separam** sozinhos, e a entropia total aumenta: as moléculas de água ganham mais arranjos longe do óleo.
- Seres vivos são muito organizados e diminuem a própria entropia, mas só porque jogam mais entropia no ambiente: calor, gás carbônico, resíduos. A Terra recebe luz solar concentrada e devolve ao espaço muito mais radiação infravermelha, espalhada. Esse saldo de entropia sustenta a vida.

A ideia mais segura é: **entropia mede de quantas maneiras microscópicas um estado pode acontecer**.

## 5. A flecha do tempo

As leis do movimento não distinguem passado de futuro. A segunda lei distingue: o futuro é o sentido em que a entropia cresce. Lembramos do passado e não do futuro, ovos quebram e não "desquebram", o café esfria e não esquenta sozinho, porque o Universo começou num estado de entropia muito baixa e vem caminhando para estados mais prováveis desde então.

> [!DICA] **Ponte com Cosmologia.** Por que o Universo começou com entropia tão baixa é uma das grandes perguntas em aberto. Veja [O Big Bang](../cosmologia/#/teoria/big-bang).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Com 4 moedas, o resultado com mais arranjos é:
- 0 caras
- 4 caras
+ 2 caras
- todos têm o mesmo número
> 6 arranjos.

? A entropia mede:
- a temperatura média
+ quantos arranjos microscópicos combinam com o estado observado
- a energia total
- a velocidade das partículas
> S = k ln Ω.

? Num sistema isolado, a entropia:
- sempre diminui
+ não diminui
- fica sempre constante
- vira energia
> Segunda lei.

? 500 J passam de 500 K para 250 K. A entropia total:
- diminui 1 J/K
+ aumenta 1 J/K
- não muda
- aumenta 3 J/K
> −500/500 + 500/250 = +1.

? Um ser vivo pode diminuir a própria entropia?
+ sim, desde que aumente mais a entropia do ambiente
- não, nunca
- sim, sem nenhuma condição
- só se estiver no zero absoluto
> O saldo total continua positivo.
```

## 6. Exercícios

**1.** Quantos arranjos tem o resultado "3 caras" com 6 moedas? E "6 caras"?

<details>
<summary>Ver solução</summary>

"3 caras": $\binom{6}{3} = 20$ arranjos. "6 caras": 1 arranjo. Num total de $2^6 = 64$.

</details>

**2.** Um cubo de gelo de 50 g derrete a 0 °C (273 K). Qual a variação de entropia do gelo?

<details>
<summary>Ver solução</summary>

$Q = 0{,}05 \times 334\,000 = 16\,700$ J. $\Delta S = 16\,700/273 \approx 61$ J/K. Positiva: a água líquida tem muito mais arranjos que o gelo.

</details>

**3.** Avalie a frase: "A geladeira viola a segunda lei, porque diminui a entropia dos alimentos."

<details>
<summary>Ver solução</summary>

Falsa. A entropia de dentro diminui, mas o condensador joga na cozinha o calor retirado mais o trabalho do compressor. A entropia que entra na cozinha é maior do que a que sai de dentro: a entropia total aumenta. A segunda lei vale para o sistema isolado inteiro.

</details>
