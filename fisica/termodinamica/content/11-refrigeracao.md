# Geladeira, ar-condicionado e bomba de calor

O calor só passa sozinho do quente para o frio. Mesmo assim, a geladeira tira calor do interior frio e joga na cozinha, mais quente. Ela não viola nenhuma lei: paga a passagem com trabalho. Este capítulo mostra como, e por que uma bomba de calor entrega mais calor do que a energia elétrica que consome.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **descrever** o ciclo de refrigeração como uma máquina térmica ao contrário;
> - **calcular** a eficiência (COP) de geladeiras e bombas de calor;
> - **analisar** por que a bomba de calor é a forma mais econômica de aquecer.

> [!DICA] **De volta à espiral.** No capítulo 10, a máquina recebia calor do quente, fazia trabalho e jogava calor no frio. Aqui o ciclo roda ao contrário. Do capítulo 4 vem a peça-chave: líquido que evapora tira calor.

> [!INTUIÇÃO] **Pense antes de ler.** Num dia quente, você deixa a porta da geladeira aberta para refrescar a cozinha. A cozinha esfria, esquenta ou fica igual? Guarde para a seção 4.

## 1. O ciclo de compressão de vapor

Dentro da geladeira circula um **fluido refrigerante** que evapora a temperatura bem baixa. O ciclo tem quatro peças:

| Peça | O que acontece | Efeito |
|---|---|---|
| **evaporador** (dentro, nas paredes do congelador) | o líquido frio a baixa pressão evapora | **tira calor** de dentro da geladeira |
| **compressor** (o motor que faz barulho, embaixo) | comprime o vapor | o vapor esquenta muito (como na bomba de bicicleta) |
| **condensador** (a grade preta atrás) | o vapor quente condensa em líquido | **joga calor** na cozinha |
| **válvula de expansão** (tubo fino) | o líquido passa para baixa pressão | esfria bruscamente e volta ao evaporador |

O calor entra no fluido no lado frio, porque o fluido está ainda mais frio; e sai no lado quente, porque o compressor deixou o fluido ainda mais quente. Em cada troca, o calor continua indo do quente para o frio. Quem "carrega" o calor morro acima é o trabalho do compressor.

## 2. A conta da energia

$$Q_q = Q_f + W$$

O calor jogado na cozinha é o calor tirado de dentro **mais** o trabalho do compressor.

> [!DEFINIÇÃO] **Coeficiente de desempenho (COP)**:
> - geladeira ou ar-condicionado: $\text{COP} = \dfrac{Q_f}{W}$ (calor retirado por unidade de energia gasta);
> - bomba de calor: $\text{COP} = \dfrac{Q_q}{W}$ (calor entregue por unidade de energia gasta).

O COP pode ser maior que 1, e normalmente é: o aparelho não cria energia, só **move** calor, e mover custa menos que produzir.

O limite ideal (Carnot) para a geladeira é

$$\text{COP}_\text{máx} = \frac{T_f}{T_q - T_f}$$

> [!EXEMPLO] Congelador a −18 °C (255 K), cozinha a 25 °C, mas o condensador precisa estar mais quente que a cozinha, perto de 37 °C (310 K): $\text{COP}_\text{máx} = 255/55 \approx 4{,}6$. Geladeiras reais ficam entre 1,5 e 3.

> [!DICA] No simulador [Motor](#/lab/motor), escolha "geladeira": o ciclo roda no sentido anti-horário, o trabalho entra e o calor sai do lado frio. Veja o COP.

## 3. Bomba de calor: aquecer movendo calor

Uma **bomba de calor** é um ar-condicionado ligado ao contrário: tira calor do ar de fora (mesmo frio) e entrega dentro de casa. Com COP de 3 a 4, cada 1 kWh de eletricidade entrega 3 a 4 kWh de calor. Um aquecedor elétrico de resistência entrega só 1 kWh.

| Aquecedor | Calor entregue por 1 kWh de eletricidade |
|---|---|
| resistência elétrica (chuveiro, aquecedor de óleo) | 1 kWh |
| bomba de calor | 3 a 4 kWh |

Por isso os aparelhos de ar-condicionado "quente e frio", que invertem o ciclo, aquecem gastando bem menos que um aquecedor comum, e aquecedores de piscina e de água com bomba de calor se espalham.

## 4. A porta da geladeira aberta

Resposta do "Pense antes de ler": a cozinha **esquenta**. A geladeira tira calor de dentro (que agora é a própria cozinha) e joga de volta na cozinha pela grade de trás, **somado** ao trabalho do compressor. No balanço, entra na cozinha a energia elétrica consumida, toda virando calor. O ar-condicionado funciona porque o condensador fica **do lado de fora**.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na geladeira, a parte que tira calor de dentro é:
+ o evaporador
- o condensador
- o compressor
- a lâmpada
> O refrigerante evapora e absorve calor.

? A grade preta atrás da geladeira é quente porque:
- o motor esquenta ela
+ joga na cozinha o calor tirado de dentro mais o trabalho do compressor
- recebe sol
- é feita de metal
> É o condensador.

? Uma geladeira tira 600 J de dentro gastando 200 J de trabalho. O COP é:
- 0,33
+ 3
- 4
- 800
> 600/200.

? Por que a bomba de calor aquece gastando menos energia que uma resistência?
- ela produz energia
+ ela move calor de fora para dentro em vez de produzi-lo
- a resistência perde energia
- ela usa gás
> COP maior que 1.

? Deixar a porta da geladeira aberta numa cozinha fechada:
- esfria a cozinha
+ esquenta a cozinha
- não muda nada
- congela a cozinha
> Toda a eletricidade vira calor ali dentro.
```

## 5. Exercícios

**1.** Um ar-condicionado retira 3 500 W de calor de uma sala consumindo 1 000 W. Qual o COP? Quanto calor sai pela unidade externa?

<details>
<summary>Ver solução</summary>

$\text{COP} = 3\,500/1\,000 = 3{,}5$. A unidade externa joga $3\,500 + 1\,000 = 4\,500$ W para fora.

</details>

**2.** Qual o COP máximo de uma bomba de calor que tira calor do ar a 5 °C e entrega a 35 °C?

<details>
<summary>Ver solução</summary>

$\text{COP}_\text{máx} = T_q/(T_q - T_f) = 308/30 \approx 10$. Aparelhos reais chegam a 3 ou 4, ainda bem acima de 1.

</details>

**3.** Por que a geladeira gasta mais energia se a grade de trás estiver encostada na parede e coberta de poeira?

<details>
<summary>Ver solução</summary>

O condensador precisa jogar calor no ar. Com pouca ventilação e poeira isolando, ele fica mais quente; o compressor precisa trabalhar com uma diferença de temperatura maior, e o COP cai.

</details>
