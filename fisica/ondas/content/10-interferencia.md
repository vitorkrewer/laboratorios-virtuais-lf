# Interferência e batimentos

Duas pedras jogadas juntas num lago criam um padrão de faixas: em algumas a água sacode o dobro, em outras fica quase parada. Duas ondas podem se **somar** ou se **apagar**. Essa ideia explica fones que cancelam ruído, cores de bolhas de sabão e o jeito como músicos afinam instrumentos.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **analisar** um padrão de interferência e explicar onde ficam os máximos e os mínimos;
> - **calcular** as direções de máximo de duas fontes com $d\,\text{sen}\,\theta = m\,\lambda$;
> - **explicar** batimentos e cancelamento ativo de ruído.

> [!DICA] **De volta à espiral.** No capítulo 8, a onda que ia e a que voltava se somavam formando nós e ventres. Aqui a soma acontece no espaço aberto, entre ondas de duas fontes.

> [!INTUIÇÃO] **Pense antes de ler.** Dois alto-falantes iguais tocam a mesma nota. Andando pela sala, você vai ouvir sempre o dobro do volume de um alto-falante só? Guarde para a seção 3.

## 1. Superposição

> [!DEFINIÇÃO] **Princípio da superposição**: quando duas ondas passam pelo mesmo ponto, o deslocamento ali é a **soma** dos deslocamentos de cada uma. Depois do encontro, cada onda segue como se a outra nunca tivesse existido.

- **Interferência construtiva**: crista com crista (ou vale com vale). A amplitude se soma.
- **Interferência destrutiva**: crista com vale. Se as amplitudes forem iguais, o resultado é zero naquele ponto.

> [!ATENÇÃO] A energia não some na interferência destrutiva. Ela é **redistribuída**: o que falta nas faixas escuras aparece a mais nas claras.

## 2. Diferença de caminho

Dois alto-falantes (ou duas pedras) vibrando juntos emitem cristas ao mesmo tempo. Num ponto qualquer, o que importa é a **diferença** entre as distâncias até cada fonte:

| Diferença de caminho | Resultado |
|---|---|
| $0, \lambda, 2\lambda, \ldots$ (número inteiro de $\lambda$) | construtiva: as cristas chegam juntas |
| $\lambda/2, 3\lambda/2, \ldots$ (meio-inteiro) | destrutiva: crista chega com vale |

Longe das fontes, separadas por $d$, as direções de máximo formam ângulos $\theta$ com a linha do meio dados por

$$d\,\text{sen}\,\theta = m\,\lambda, \qquad m = 0, \pm 1, \pm 2, \ldots$$

Mais distância entre as fontes ou comprimento de onda menor: mais faixas, mais juntas.

> [!DICA] No simulador [Cuba de ondas](#/lab/cuba), afaste as fontes e conte as faixas paradas. Ligue "mostrar números" para ver as direções de máximo tracejadas e "agitação média" para ver o padrão sem o movimento.

## 3. Interferência com som

Resposta do "Pense antes de ler": não. Em alguns lugares da sala o som de um alto-falante chega com crista e o do outro com vale, e você ouve **menos**; em outros, ouve mais. Numa sala real, as reflexões nas paredes embaralham o padrão, mas em ambientes abertos e com tons puros dá para notar pontos "surdos".

> [!EXEMPLO] **Fones com cancelamento ativo de ruído.** Um microfone no fone capta o ruído de fora (motor do avião, ar-condicionado), e o circuito produz a onda **invertida**, com vale onde o ruído tem crista. Somadas, elas se anulam dentro do ouvido. Funciona melhor com sons graves e contínuos, cujas ondas longas são fáceis de acompanhar.

## 4. Batimentos

Duas notas de frequências **quase iguais** tocadas juntas ficam ora em sintonia, ora desencontradas. O volume pulsa: forte, fraco, forte, fraco. Esses pulsos são os **batimentos**, e acontecem na frequência

$$f_\text{bat} = \lvert f_1 - f_2 \rvert$$

> [!EXEMPLO] Uma corda a 440 Hz e um diapasão a 443 Hz: o som pulsa 3 vezes por segundo. O músico gira a tarraxa até os pulsos ficarem lentos e sumirem: aí as frequências são iguais. Afinadores de piano trabalham assim.

> [!DICA] No simulador [Som](#/lab/som), ligue "segunda nota" e ouça: com diferença de 1 Hz o som pulsa uma vez por segundo; com 8 Hz, fica um "tremido" rápido.

## 5. Interferência com luz

A luz também é onda, e interfere. As cores numa bolha de sabão ou numa mancha de óleo no asfalto molhado vêm da luz refletida nas duas faces de uma película finíssima: para cada espessura, algumas cores saem em interferência construtiva e outras em destrutiva. Revestimentos antirreflexo em óculos usam o mesmo truque ao contrário.

> [!DICA] **Ponte com Física Moderna.** O experimento da dupla fenda com luz, e depois com elétrons um de cada vez, é a porta de entrada da física quântica. Veja o capítulo de [dualidade](../moderna/#/teoria/dualidade) e o simulador de dupla fenda.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Crista encontrando vale de mesma amplitude resulta em:
- uma crista dupla
+ deslocamento zero naquele ponto
- um vale duplo
- uma onda mais rápida
> Interferência destrutiva.

? Num ponto, as distâncias às duas fontes diferem de 2λ. Ali a interferência é:
+ construtiva
- destrutiva
- metade construtiva
- impossível de saber
> Número inteiro de comprimentos de onda.

? Aumentando a distância entre as fontes, as faixas de máximo ficam:
- mais separadas
+ mais juntas (e mais numerosas)
- iguais
- desaparecem
> d sen θ = m λ.

? Notas de 256 Hz e 260 Hz tocadas juntas produzem batimentos de:
- 516 Hz
- 258 Hz
+ 4 Hz
- 2 Hz
> |f₁ − f₂|.

? Fones com cancelamento ativo funcionam porque:
- bloqueiam o som com espuma grossa
+ emitem uma onda invertida que interfere destrutivamente com o ruído
- aumentam o volume da música
- refletem o som de volta
> Superposição com vale onde há crista.
```

## 6. Exercícios

**1.** Duas fontes na água estão a 6 cm uma da outra e produzem ondas de 1,5 cm. Quantas direções de máximo existem (contando a central)?

<details>
<summary>Ver solução</summary>

$\text{sen}\,\theta = m\lambda/d = m/4$ precisa ficar abaixo de 1: $m = 0, \pm1, \pm2, \pm3$. São **7** direções.

</details>

**2.** Você está a 3,0 m de um alto-falante e a 3,5 m de outro, iguais e em sintonia, tocando 343 Hz. Ouve reforço ou cancelamento?

<details>
<summary>Ver solução</summary>

$\lambda = 343/343 = 1$ m. Diferença de caminho: 0,5 m = $\lambda/2$. **Cancelamento** (interferência destrutiva).

</details>

**3.** Ao afinar, um violonista ouve 2 batimentos por segundo entre sua corda e um diapasão de 440 Hz. Ao esticar um pouco a corda, os batimentos ficam mais rápidos. A corda estava a 438 Hz ou a 442 Hz?

<details>
<summary>Ver solução</summary>

Esticar aumenta a frequência da corda. Se os batimentos aumentaram, a corda se afastou de 440 Hz subindo, então já estava **acima**: 442 Hz. Ele deve afrouxar.

</details>
