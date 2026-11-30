# Gases ideais: pressão, volume e temperatura

Um pneu calibrado de manhã sai com pressão maior depois de rodar ao sol. Um balão murcha no congelador. Um desodorante em spray avisa: "não expor a temperaturas acima de 50 °C". Os gases obedecem a uma lei simples que liga três grandezas, e ela pode ser entendida pelas partículas batendo nas paredes.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **explicar** a pressão de um gás pelas colisões das partículas;
> - **aplicar** a equação $p\,V = n\,R\,T$ e suas formas para um gás que muda de estado;
> - **justificar** o uso do kelvin e o significado do zero absoluto.

> [!DICA] **De volta à espiral.** No capítulo 1, temperatura era agitação média; no capítulo 2, gases dilatavam muito. Aqui as duas ideias viram uma única lei.

> [!INTUIÇÃO] **Pense antes de ler.** Um gás a 20 °C é aquecido até 40 °C, sem mudar o volume. A pressão dobra? Guarde para a seção 3.

## 1. O que é pressão

> [!DEFINIÇÃO] **Pressão** é força dividida pela área: $p = F/A$. Num gás, ela vem das **batidas** das partículas nas paredes do recipiente.

Bilhões de batidas por segundo, em cada centímetro quadrado, somam uma força constante. Três coisas aumentam a pressão:

| Mudança | Efeito nas batidas |
|---|---|
| mais partículas | mais batidas por segundo |
| partículas mais rápidas (temperatura maior) | batidas mais fortes **e** mais frequentes |
| menos volume | as partículas chegam às paredes mais vezes |

A pressão do ar ao nível do mar é de cerca de **101 000 Pa** (1 atm): o peso de uma coluna de ar de dezenas de quilômetros sobre cada metro quadrado, o equivalente a umas 10 toneladas por metro quadrado. Não sentimos porque o ar empurra igualmente por todos os lados, e o corpo empurra de volta.

## 2. A lei dos gases ideais

$$p\,V = n\,R\,T$$

| Símbolo | O que é | Unidade |
|---|---|---|
| $p$ | pressão | Pa |
| $V$ | volume | m³ |
| $n$ | quantidade de gás | mol |
| $R$ | constante dos gases, 8,31 | J/(mol·K) |
| $T$ | temperatura **absoluta** | K |

Um **mol** é um "pacote" de $6{,}02 \times 10^{23}$ partículas. Um mol de qualquer gás, a 0 °C e 1 atm, ocupa uns 22,4 litros.

> [!ATENÇÃO] Na lei dos gases, a temperatura é **sempre em kelvin**. Usar Celsius dá resultados absurdos: a 0 °C, a pressão daria zero.

## 3. Mesma quantidade de gás, estados diferentes

Se o gás não escapa, $n$ e $R$ ficam constantes e

$$\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$$

Casos particulares:
- **temperatura constante** (lei de Boyle): $p\,V$ constante; metade do volume, o dobro da pressão;
- **volume constante**: $p/T$ constante;
- **pressão constante**: $V/T$ constante.

Resposta do "Pense antes de ler": não. Em kelvin, a temperatura passa de 293 K para 313 K, um aumento de uns **7%**. A pressão sobe 7%, e não 100%.

> [!EXEMPLO] **Pneu ao sol.** Calibrado com 220 kPa (pressão absoluta, contando a do ar) a 20 °C. Depois de rodar, o ar dentro está a 50 °C. Volume quase igual: $p_2 = 220 \times 323/293 \approx 243$ kPa. Por isso se calibra o pneu frio.

> [!DICA] No simulador [Gás no pistão](#/lab/gas), com a chama controlando a temperatura, empurre o pistão até metade do volume e veja a pressão dobrar. Marque pontos no gráfico em vários volumes: eles caem sobre a curva $p \propto 1/V$.

## 4. O zero absoluto

Se a pressão de um gás a volume constante é medida em várias temperaturas, os pontos caem numa reta. Prolongando a reta até a pressão zero, ela corta o eixo em **−273,15 °C**, qualquer que seja o gás. Nessa temperatura as partículas teriam a menor agitação possível e não empurrariam mais as paredes.

Kelvin percebeu que esse era o verdadeiro zero de temperatura e criou a escala absoluta: $T_\text{K} = T_\text{°C} + 273{,}15$.

> [!ATENÇÃO] O zero absoluto não pode ser atingido, só aproximado. Laboratórios já chegaram a bilionésimos de kelvin acima dele. Nessas temperaturas surgem fenômenos quânticos estranhos, assunto do livro de Física Moderna.

## 5. Quando um gás deixa de ser "ideal"

A lei funciona bem para gases rarefeitos e não muito frios: ar, oxigênio, hélio no dia a dia. Ela falha quando o gás está muito comprimido (as partículas ocupam espaço) ou perto de virar líquido (as partículas se atraem). O gás de cozinha no botijão, por exemplo, está quase todo **líquido** sob pressão.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A pressão de um gás vem:
- do peso do gás
+ das batidas das partículas nas paredes
- da cor do recipiente
- do calor específico
> Bilhões de colisões por segundo.

? Mantendo a temperatura, o volume de um gás cai pela metade. A pressão:
- cai pela metade
+ dobra
- fica igual
- quadruplica
> Lei de Boyle: p V constante.

? Um gás vai de 27 °C a 327 °C a volume constante. A pressão:
+ dobra
- fica 12 vezes maior
- aumenta 300 Pa
- não muda
> 300 K para 600 K.

? Por que é preciso usar kelvin em p V = n R T?
- por tradição
+ porque a pressão é proporcional à temperatura absoluta, que começa no zero absoluto
- porque o Celsius é impreciso
- porque o kelvin é maior
> Em 0 °C ainda há agitação.

? O zero absoluto vale cerca de:
- 0 °C
- −100 °C
+ −273 °C
- −459 °C
> 0 K.
```

## 6. Exercícios

**1.** Quantos mols de ar há numa sala de 50 m³ a 27 °C e 101 000 Pa?

<details>
<summary>Ver solução</summary>

$n = pV/(RT) = 101\,000 \times 50/(8{,}31 \times 300) \approx 2\,030$ mol. Com uns 29 g por mol, são cerca de 59 kg de ar.

</details>

**2.** Uma bolha de ar sobe do fundo de um lago a 10 m de profundidade (pressão de 2 atm) até a superfície (1 atm), sem mudar de temperatura. O que acontece com o volume?

<details>
<summary>Ver solução</summary>

$p\,V$ constante: com a pressão caindo pela metade, o volume **dobra**. Por isso mergulhadores sobem soltando o ar devagar: o ar preso nos pulmões se expandiria.

</details>

**3.** Uma lata de spray a 20 °C tem pressão de 300 kPa. Que pressão terá dentro de um carro ao sol, a 60 °C?

<details>
<summary>Ver solução</summary>

$p_2 = 300 \times 333/293 \approx 341$ kPa. (Na lata real a pressão sobe mais, porque parte do conteúdo é líquido que vaporiza. Por isso os avisos de não expor ao calor.)

</details>
