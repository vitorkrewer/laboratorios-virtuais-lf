# Polarização da luz

Ponha óculos escuros polarizados e olhe a tela do celular; gire a cabeça: em certo ângulo, a tela escurece. Olhe para um lago: o brilho da superfície some e aparece o fundo. Os dois efeitos vêm de uma propriedade da luz que interferência e difração não mostram: a **direção** em que ela vibra.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **explicar** a polarização como prova de que a luz é onda transversal;
> - **calcular** a luz que atravessa polarizadores com a lei de Malus;
> - **analisar** óculos polarizados, telas LCD e cinema 3D.

> [!DICA] **De volta à espiral.** No capítulo 10, a interferência mostrou que a luz é onda. Mas o som também é onda e interfere. A polarização separa os dois: só ondas **transversais**, como numa corda, podem ser polarizadas. No livro de Eletromagnetismo, a luz apareceu como [onda eletromagnética](../eletromagnetismo/#/teoria/ondas-em), com campo elétrico vibrando perpendicular ao caminho.

> [!INTUIÇÃO] **Pense antes de ler.** Dois filtros polarizadores cruzados a 90° bloqueiam toda a luz. Você coloca um terceiro filtro **entre** eles, a 45°. Passa mais luz, menos luz, ou continua escuro? Guarde para a seção 3.

## 1. Vibrar de lado

Numa corda, você pode sacudir a ponta para cima e para baixo, ou para os lados, ou em qualquer direção inclinada: a onda é **transversal**, vibra perpendicular ao caminho. A luz é assim: o campo elétrico oscila perpendicular à direção em que ela anda.

> [!DEFINIÇÃO] Luz **polarizada linearmente** vibra sempre na mesma direção. Luz **não polarizada** (do Sol, de lâmpadas) é uma mistura de vibrações em todas as direções transversais, que mudam o tempo todo.

Uma onda longitudinal, como o som no ar, vibra ao longo do caminho, e não há "direção de lado" para escolher. Por isso o som não pode ser polarizado.

## 2. Filtros polarizadores

Um **polarizador** é uma folha de plástico com moléculas longas alinhadas. Ele tem um **eixo de transmissão**: deixa passar a componente da vibração paralela a esse eixo e absorve a perpendicular.

- Luz não polarizada atravessando um polarizador perde **metade** da intensidade e sai polarizada na direção do eixo.
- Luz já polarizada atravessando um segundo filtro (o **analisador**) passa conforme o ângulo $\theta$ entre a polarização e o eixo do filtro.

> [!DEFINIÇÃO] **Lei de Malus:**
> $$I = I_0\,\cos^2\theta$$
> Com $\theta = 0$, passa tudo; com $\theta = 90°$, nada; com $\theta = 45°$, metade.

> [!EXEMPLO] Luz não polarizada de intensidade $I_0$ atravessa dois filtros a 60° um do outro. Após o primeiro: $I_0/2$. Após o segundo: $\frac{I_0}{2}\cos^2 60° = \frac{I_0}{2}\times\frac{1}{4} = \frac{I_0}{8}$, ou 12,5%.

> [!DICA] No simulador [Polarização](#/lab/polarizacao), gire o último filtro de 0° a 90° e veja a onda depois dele encolher. As barras mostram quanta luz resta depois de cada filtro.

## 3. O paradoxo dos três filtros

Resposta do "Pense antes de ler": **passa mais luz**. Entre filtros cruzados (0° e 90°), nada passa. Colocando um filtro a 45° no meio:

- após o 1º: $I_0/2$, polarizada a 0°;
- após o do meio: $\frac{I_0}{2}\cos^2 45° = I_0/4$, agora polarizada a 45°;
- após o último: $\frac{I_0}{4}\cos^2 45° = I_0/8$.

Sai 12,5% da luz, onde antes não saía nada. O filtro do meio não "deixa passar" algo extra: ele **muda a direção** da polarização, e a luz a 45° tem componente na direção do último filtro.

> [!DICA] No simulador, ligue "filtro do meio" com os filtros das pontas cruzados. Mova o do meio e descubra o ângulo que maximiza a luz final.

## 4. Reflexo e óculos polarizados

A luz refletida por superfícies como água, vidro e asfalto molhado fica **parcialmente polarizada**, com mais vibração **paralela à superfície**, isto é, horizontal no caso de um lago ou de uma estrada.

> [!DEFINIÇÃO] **Ângulo de Brewster:** num certo ângulo de incidência, a luz refletida fica totalmente polarizada paralela à superfície:
> $$\tan\theta_B = \frac{n_2}{n_1}$$
> Para luz do ar refletindo na água, cerca de 53°; no vidro, cerca de 56°.

Óculos de sol **polarizados** têm eixo de transmissão **vertical**. Eles bloqueiam a vibração horizontal do reflexo e deixam passar boa parte do resto. Por isso cortam o brilho de lagos, neve e para-brisas, e pescadores enxergam o fundo do rio.

> [!DICA] No modo "reflexo e óculos" do simulador, ligue os óculos e procure o ângulo em que o brilho some. O gráfico mostra as duas componentes: a que vibra no plano do raio chega a zero exatamente no ângulo de Brewster.

> [!ATENÇÃO] Óculos polarizados podem deixar escuras algumas telas de celular, de painel de carro ou de caixa eletrônico, que emitem luz polarizada. Isso é esperado, não defeito.

## 5. Telas, cinema e natureza

- **Telas LCD:** cada pixel fica entre dois polarizadores cruzados. Uma camada de cristal líquido, controlada por tensão elétrica, gira ou não a polarização da luz de fundo. Girando, a luz atravessa; sem girar, fica bloqueada. Telas OLED produzem a própria luz e funcionam de outro jeito.
- **Cinema 3D:** o projetor mostra duas imagens ao mesmo tempo, com polarizações diferentes (nas salas atuais, polarização circular, em que a vibração gira); cada lente dos óculos deixa passar só uma delas, e cada olho vê uma imagem.
- **Céu:** a luz azul espalhada pelo ar (capítulo 13) é parcialmente polarizada, mais forte a 90° do Sol. Abelhas e algumas aves enxergam essa polarização e a usam como bússola.
- **Tensões em plásticos:** entre dois polarizadores, réguas e caixas de plástico transparente mostram faixas coloridas onde há tensão interna. Engenheiros usam isso para estudar onde peças vão quebrar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A polarização mostra que a luz é uma onda:
- longitudinal
+ transversal
- mecânica
- sonora
> Só ondas transversais têm direção de vibração para escolher.

? Luz não polarizada atravessa um polarizador. Sai:
+ metade da intensidade, polarizada
- toda a intensidade
- nada
- um quarto da intensidade
> Cada direção de vibração contribui com cos², e a média é 1/2.

? Luz polarizada atravessa um filtro a 30° da sua polarização. A fração que passa é:
- 1/2
+ 3/4
- 1/4
- 0,87
> cos² 30° = 0,75.

? Óculos de sol polarizados reduzem o brilho de um lago porque:
- escurecem todas as cores igualmente
+ bloqueiam a vibração horizontal, predominante na luz refletida
- refletem a luz do lago
- filtram o infravermelho
> O reflexo é polarizado paralelo à superfície.

? Entre dois filtros cruzados, um terceiro filtro a 45°:
- mantém tudo escuro
+ faz passar 1/8 da luz original
- deixa passar toda a luz
- bloqueia ainda mais
> Ele gira a polarização para 45°.
```

## 6. Exercícios

**1.** Três filtros: o 1º a 0°, o 2º a 30° e o 3º a 90°. Que fração da luz não polarizada original sai?

<details>
<summary>Ver solução</summary>

$\frac{1}{2}\times\cos^2 30°\times\cos^2 60° = 0{,}5\times0{,}75\times0{,}25 \approx$ **0,094**, uns 9%.

</details>

**2.** Qual o ângulo de Brewster para luz refletindo num diamante ($n = 2{,}42$)?

<details>
<summary>Ver solução</summary>

$\tan\theta_B = 2{,}42$, $\theta_B \approx$ **67,5°**.

</details>

**3.** Como você testaria, numa loja, se uns óculos de sol são realmente polarizados?

<details>
<summary>Ver solução</summary>

Olhe uma tela de celular (LCD) ou um reflexo numa vitrine e gire os óculos: se a tela escurece num ângulo ou o reflexo some e volta, eles são polarizados. Outra forma: sobreponha duas lentes de dois óculos iguais e gire uma delas; a 90°, devem ficar quase pretas.

</details>
