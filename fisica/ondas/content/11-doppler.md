# Efeito Doppler e estrondo sônico

A sirene da ambulância soa aguda enquanto ela se aproxima e, no instante em que passa, o tom despenca. A sirene não mudou: mudou o espaçamento entre as cristas que chegam ao seu ouvido. Esse é o **efeito Doppler**, usado em radares de trânsito, exames de ultrassom e na medida da expansão do Universo.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **explicar** com o desenho das frentes de onda por que o som muda de tom;
> - **calcular** a frequência ouvida quando a fonte se aproxima ou se afasta;
> - **analisar** o cone de Mach e o estrondo sônico.

> [!DICA] **De volta à espiral.** No capítulo 7 você viu que a velocidade da onda é do meio e a frequência é da fonte. Aqui a fonte se move, e a frequência que **chega** muda.

> [!INTUIÇÃO] **Pense antes de ler.** Um avião supersônico passa sobre você. Você ouve o estrondo uma única vez, no instante em que ele "rompe a barreira do som"? Guarde para a seção 4.

## 1. O desenho das cristas

Uma fonte parada emite cristas que se espalham em círculos com o mesmo centro, igualmente espaçadas. Se a fonte anda, cada crista sai de um ponto um pouco mais à frente. As cristas ficam **apertadas** à frente da fonte e **espaçadas** atrás.

- Quem está **à frente** recebe cristas mais próximas: comprimento de onda menor, **frequência maior**, som mais agudo.
- Quem está **atrás** recebe cristas mais espaçadas: **frequência menor**, som mais grave.

> [!DICA] No simulador [Doppler](#/lab/doppler), passe a ambulância com o som ligado e ouça o tom cair. Olhe os círculos: à frente da fonte, juntos; atrás, separados.

> [!ATENÇÃO] O volume aumentar quando a ambulância chega perto é outro efeito (a distância). O efeito Doppler é a mudança de **altura**: o som é agudo durante toda a aproximação e grave durante todo o afastamento; a troca acontece na passagem.

## 2. A fórmula para fonte em movimento

Para uma fonte de frequência $f$ que se move com velocidade $v_f$, num meio onde a onda anda com velocidade $v$, um observador parado na linha do movimento ouve

$$f' = f\,\frac{v}{v - v_f}\ \ \text{(aproximando)} \qquad f' = f\,\frac{v}{v + v_f}\ \ \text{(afastando)}$$

> [!EXEMPLO] Ambulância a 30 m/s (108 km/h) com sirene de 700 Hz, no ar ($v = 343$ m/s). Aproximando: $f' = 700 \times 343/313 \approx 767$ Hz. Afastando: $700 \times 343/373 \approx 644$ Hz. A queda na passagem é de uns 120 Hz, cerca de três semitons.

Quando é o **observador** que se move (você no carro passando por uma sirene parada), a fórmula é um pouco diferente, $f' = f\,(v \pm v_o)/v$, mas o efeito é o mesmo: aproximando, mais agudo.

## 3. Doppler a serviço

| Aplicação | O que se mede |
|---|---|
| **radar de trânsito** | micro-ondas refletidas no carro voltam com frequência alterada; a diferença dá a velocidade |
| **ultrassom Doppler** | o sangue em movimento muda a frequência do ultrassom; o médico vê a velocidade e o sentido do fluxo |
| **radar meteorológico** | o movimento das gotas mostra ventos e a rotação de tempestades |
| **astronomia** | a luz de galáxias que se afastam chega com comprimento de onda maior (desvio para o vermelho) |

> [!DICA] **Ponte com Cosmologia.** O desvio para o vermelho das galáxias distantes foi a pista da expansão do Universo. Veja [A expansão do Universo](../cosmologia/#/teoria/expansao). A rigor, para galáxias muito distantes, o desvio vem da expansão do próprio espaço, e não de um Doppler comum.

## 4. Mais rápido que a onda: o cone de Mach

Se a fonte anda **mais depressa** que a onda, ela ultrapassa as próprias cristas. As cristas se acumulam numa superfície em forma de cone, com a fonte na ponta: a **onda de choque**. A razão entre a velocidade da fonte e a da onda é o **número de Mach**; o ângulo do cone obedece a

$$\text{sen}\,\alpha = \frac{v}{v_f} = \frac{1}{\text{Mach}}$$

Resposta do "Pense antes de ler": não. O avião supersônico arrasta o cone com ele **o tempo todo** enquanto voa acima da velocidade do som. O estrondo é ouvido por cada pessoa no instante em que o cone passa por ela. Quem está mais adiante no caminho ouve depois.

> [!EXEMPLO] O rastro em V de um barco é um "cone de Mach" na água: o barco anda mais depressa que as ondas que produz. O estalo de um chicote é um pequeno estrondo sônico: a ponta passa da velocidade do som.

> [!DICA] No simulador, escolha o avião e leve a velocidade além de 100%: as cristas se juntam no cone rosa.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma sirene se aproxima de você. O som que você ouve é:
+ mais agudo que o emitido
- mais grave que o emitido
- igual ao emitido
- mais rápido que 343 m/s
> As cristas chegam mais juntas.

? O que muda no efeito Doppler, para quem está parado?
- a velocidade do som no ar
+ a frequência recebida
- a frequência emitida pela fonte
- o meio de propagação
> A fonte emite sempre o mesmo.

? Um radar de trânsito mede a velocidade de um carro usando:
- o tempo de ida e volta do sinal
+ a mudança de frequência da onda refletida
- a intensidade do sinal
- a cor do carro
> Doppler de micro-ondas.

? O estrondo sônico de um avião supersônico é ouvido:
- só no instante em que ele passa a velocidade do som
+ por cada pessoa quando o cone de choque passa por ela
- só pelo piloto
- nunca, porque o avião é mais rápido que o som
> O cone acompanha o avião.

? O rastro em V de um barco existe porque:
+ o barco anda mais rápido que as ondas que produz
- a água é muito rasa
- o motor gira em V
- o vento sopra de lado
> É o cone de Mach na água.
```

## 5. Exercícios

**1.** Um trem apita a 500 Hz e se aproxima a 40 m/s. Que frequência ouve alguém parado na plataforma? E depois que o trem passa?

<details>
<summary>Ver solução</summary>

Aproximando: $500 \times 343/303 \approx 566$ Hz. Afastando: $500 \times 343/383 \approx 448$ Hz.

</details>

**2.** Um avião voa a Mach 2. Qual o meio-ângulo do cone de Mach?

<details>
<summary>Ver solução</summary>

$\text{sen}\,\alpha = 1/2$, então $\alpha = 30°$.

</details>

**3.** Por que um morcego que voa na direção de um inseto precisa "corrigir" a frequência que ouve no eco?

<details>
<summary>Ver solução</summary>

Há Doppler duas vezes: o morcego se aproxima do inseto (o inseto recebe frequência maior) e o eco volta para um morcego que se aproxima (frequência maior de novo). O eco chega mais agudo. Morcegos usam essa diferença para saber se o inseto está se aproximando ou fugindo, e alguns até baixam o próprio grito para o eco cair na faixa em que ouvem melhor.

</details>
