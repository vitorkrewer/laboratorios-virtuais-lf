# Terremotos, sonar e ultrassom

Ninguém nunca foi ao centro da Terra, e mesmo assim sabemos que ele tem um núcleo externo líquido e um interno sólido. Médicos veem um bebê no útero sem cirurgia. Navios desenham o fundo do mar. Em todos esses casos, a ferramenta é a mesma: mandar ondas e **interpretar os ecos e os atrasos**.

> [!DICA] **Volta 3 · Analisar e avaliar.** Ao terminar, você vai conseguir:
> - **analisar** sismogramas para estimar a distância de um terremoto;
> - **explicar** como as ondas sísmicas revelaram o interior da Terra;
> - **avaliar** por que se usa ultrassom, e não som audível, em exames e no sonar.

> [!DICA] **De volta à espiral.** Este capítulo usa quase tudo: ondas longitudinais e transversais (capítulo 2), $v = \lambda f$ (capítulo 7), eco (capítulo 12), difração (capítulo 12) e Doppler (capítulo 11).

> [!INTUIÇÃO] **Pense antes de ler.** Ondas transversais precisam que o meio "resista a ser torcido". Que tipo de material deixaria passar uma onda longitudinal, mas bloquearia uma transversal? Guarde para a seção 2.

## 1. As ondas de um terremoto

Um terremoto libera energia de uma vez numa falha geológica. Dali partem ondas de vários tipos:

| Onda | Tipo | Velocidade típica na crosta | Atravessa |
|---|---|---|---|
| **P** (primária) | longitudinal: comprime e estica a rocha | cerca de 6 km/s | sólidos e líquidos |
| **S** (secundária) | transversal: sacode a rocha para os lados | cerca de 3,5 km/s | só sólidos |
| **de superfície** | rolam pela superfície, como ondas no mar | mais lentas | ficam perto da superfície |

As ondas P chegam primeiro, as S depois, e as de superfície, mais lentas, costumam causar a maior destruição.

> [!EXEMPLO] **Distância ao epicentro.** Um sismógrafo registra a onda P e, 20 s depois, a onda S. A cada quilômetro, a S atrasa $1/3{,}5 - 1/6 \approx 0{,}12$ s em relação à P. Então a distância é $20/0{,}12 \approx 170$ km. Com três estações, cada uma com sua distância, os círculos se cruzam num único ponto: o epicentro.

> [!DICA] Sistemas de alerta de terremoto, como os do Japão e do México, detectam as ondas P perto do epicentro e mandam um aviso pela rede elétrica e de celular, que anda quase na velocidade da luz. Quem está longe ganha alguns segundos, às vezes dezenas, antes de as ondas S e de superfície chegarem.

## 2. Raio X da Terra com ondas sísmicas

Resposta do "Pense antes de ler": um **líquido**. Líquidos se deixam comprimir pouco (passam ondas P), mas não resistem a ser torcidos (não passam ondas S).

No começo do século XX, sismólogos notaram uma enorme "zona de sombra": do outro lado do planeta, a mais de uns 104° do terremoto, **as ondas S nunca chegam**. Em 1926, o geofísico britânico Harold Jeffreys concluiu que a Terra tem um **núcleo externo líquido**. As ondas P também mudam de rumo ao entrar no núcleo (refração), criando sua própria zona de sombra. Em 1936, a sismóloga dinamarquesa **Inge Lehmann** percebeu ondas P fracas chegando dentro dessa sombra e explicou: elas tinham refletido num **núcleo interno sólido**.

| Camada | Profundidade aproximada | Estado |
|---|---|---|
| crosta | até 5–70 km | sólida |
| manto | até 2 900 km | sólido (flui muito lentamente em milhões de anos) |
| núcleo externo | 2 900 a 5 150 km | líquido (ferro e níquel) |
| núcleo interno | 5 150 a 6 371 km | sólido |

## 3. Sonar e ecolocalização

O **sonar** manda pulsos de som na água e mede o tempo até o eco: $d = v\,t/2$, com o som a cerca de 1 480 m/s. Assim se mapeia o fundo do mar, se acham cardumes e navios afundados.

Morcegos e golfinhos fazem o mesmo, por **ecolocalização**: emitem estalos ou gritos de ultrassom e montam uma "imagem" do ambiente com os ecos. Usam frequências altas por causa da **difração**: só ondas com comprimento de onda menor que o alvo refletem bem nele. Um inseto de 5 mm pede ondas de poucos milímetros, isto é, dezenas de quilohertz no ar.

## 4. Ultrassom na medicina

O aparelho de ultrassom emite pulsos de 2 a 15 MHz por um cristal que vibra (o mesmo efeito do quartzo do relógio, ao contrário). Cada fronteira entre tecidos (gordura e músculo, líquido e osso) reflete parte do pulso. O aparelho mede o tempo de cada eco e monta a imagem, linha por linha, dezenas de vezes por segundo.

| Escolha | Motivo |
|---|---|
| **frequência alta** | comprimento de onda menor que 1 mm: enxerga detalhes pequenos (pouca difração) |
| **gel na pele** | sem gel, quase todo o ultrassom refletiria na camada de ar entre o aparelho e a pele |
| **frequência mais baixa para órgãos fundos** | frequências muito altas são absorvidas antes de chegar longe |

O **Doppler** do capítulo 11 aparece aqui também: o sangue em movimento muda a frequência do eco, e o aparelho pinta de vermelho e azul o fluxo que vai e que volta.

> [!ATENÇÃO] O ultrassom diagnóstico não usa radiação ionizante, como os raios X, e por isso é a primeira escolha na gravidez. Ainda assim, os profissionais usam a menor potência e o menor tempo necessários.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Num terremoto, qual onda chega primeiro ao sismógrafo?
+ a onda P
- a onda S
- a onda de superfície
- todas juntas
> A longitudinal é a mais rápida.

? A zona de sombra das ondas S revelou que:
- a Terra é oca
+ o núcleo externo é líquido
- o manto é gasoso
- a crosta é líquida
> Ondas transversais não passam por líquidos.

? Quem descobriu o núcleo interno sólido?
- Isaac Newton
- Galileu
+ Inge Lehmann
- Albert Einstein
> Em 1936, analisando ondas P fracas.

? Morcegos usam ultrassom porque:
- é mais silencioso para eles
+ ondas curtas refletem bem em objetos pequenos como insetos
- o som audível não anda no ar
- o ultrassom é mais lento
> Difração depende do tamanho comparado a λ.

? O gel usado no exame de ultrassom serve para:
- esfriar a pele
- conduzir eletricidade
+ evitar a camada de ar, que refletiria quase todo o ultrassom
- desinfetar o aparelho
> O ar entre o aparelho e a pele seria um espelho.
```

## 5. Exercícios

**1.** Um sismógrafo registra a onda S 40 s depois da P. A que distância, aproximadamente, foi o terremoto? (P: 6 km/s; S: 3,5 km/s.)

<details>
<summary>Ver solução</summary>

Atraso por quilômetro: $1/3{,}5 - 1/6 \approx 0{,}119$ s/km. Distância: $40/0{,}119 \approx 336$ km.

</details>

**2.** Um ultrassom de 5 MHz anda a 1 540 m/s no corpo. Qual seu comprimento de onda?

<details>
<summary>Ver solução</summary>

$\lambda = 1540/5\,000\,000 \approx 0{,}3$ mm. Detalhes de alguns décimos de milímetro ficam visíveis.

</details>

**3.** Avalie a frase: "Sabemos que o núcleo da Terra é líquido porque já perfuramos até lá."

<details>
<summary>Ver solução</summary>

Falsa. O poço mais profundo já feito (na Rússia) chegou a pouco mais de 12 km, menos de 0,2% do caminho até o centro. O núcleo externo líquido foi deduzido das ondas sísmicas: a sombra das ondas S e a refração das ondas P.

</details>
