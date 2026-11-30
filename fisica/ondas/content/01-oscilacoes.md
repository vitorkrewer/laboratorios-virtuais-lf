# O que oscila?

Um balanço, o pêndulo de um relógio, uma corda de violão, o coração, a maré: muita coisa no mundo **vai e volta**. Este capítulo não tem contas. A meta é reconhecer uma oscilação, entender por que ela acontece e aprender as três palavras que a descrevem.

> [!DICA] **Volta 1 · Lembrar e entender.** Ao terminar, você vai conseguir:
> - **reconhecer** oscilações no dia a dia e apontar a posição de equilíbrio;
> - **explicar** por que um corpo oscila, usando a ideia de força restauradora e inércia;
> - **diferenciar** período, frequência e amplitude.

> [!INTUIÇÃO] **Pense antes de ler.** Dois pêndulos do mesmo comprimento, um com uma bola de ferro e outro com uma bola de plástico, são soltos da mesma altura. Qual vai e volta mais depressa? Guarde seu palpite: a resposta está na seção 4.

## 1. Equilíbrio e o "puxão de volta"

Toda oscilação tem uma **posição de equilíbrio**: o lugar onde o corpo ficaria parado se ninguém mexesse nele. O balanço parado fica embaixo, na vertical; a mola parada fica com o tamanho natural.

> [!DEFINIÇÃO] **Força restauradora** é uma força que sempre aponta **de volta para o equilíbrio**. Quanto mais o corpo se afasta, maior ela fica.

Puxe o balanço para trás e solte. A gravidade o puxa de volta para baixo. Ao chegar ao ponto mais baixo, ele **não para**: está rápido, e pela inércia (livro de Mecânica) continua andando e sobe do outro lado. Lá, a força restauradora o freia e o traz de volta. E assim por diante.

> [!INTUIÇÃO] Oscilar é uma disputa entre duas tendências: a **força restauradora** quer levar o corpo ao equilíbrio, e a **inércia** faz o corpo passar direto por ele. Sem força restauradora, nada volta. Sem inércia, o corpo pararia no equilíbrio, como uma porta com amortecedor.

## 2. Três palavras para descrever qualquer oscilação

| Palavra | O que é | Como medir | Exemplo |
|---|---|---|---|
| **Amplitude** | o maior afastamento do equilíbrio | régua ou transferidor | o balanço sobe até 30° |
| **Período** | o tempo de **uma ida e volta completa** | cronômetro | 2 segundos |
| **Frequência** | quantas idas e voltas acontecem **por segundo** | contar e dividir pelo tempo | 0,5 por segundo |

A frequência se mede em **hertz** (Hz): 1 Hz é uma oscilação por segundo. Período e frequência são duas formas de dizer a mesma coisa: se uma ida e volta leva 2 s, cabe meia oscilação em cada segundo.

> [!EXEMPLO] O coração em repouso bate cerca de 70 vezes por minuto, pouco mais de 1 vez por segundo: frequência perto de 1,2 Hz e período perto de 0,9 s. A corda lá de um violão vibra 110 vezes por segundo (110 Hz). Um cristal de quartzo de relógio, 32 768 vezes por segundo.

> [!ATENÇÃO] Uma ida e volta **completa** é sair de um extremo, ir até o outro e **voltar** ao primeiro. Contar só a ida é o erro mais comum ao cronometrar um pêndulo: dá metade do período.

## 3. O gráfico de uma oscilação

Se marcarmos a posição do corpo a cada instante e desenharmos um gráfico (posição na vertical, tempo na horizontal), aparece uma curva em ondas, que sobe e desce sempre igual. A altura da curva é a amplitude; a distância entre dois picos é o período.

Essa curva tem nome: **senoide**, a mesma do seno do livro de Funções. Ela vai aparecer o livro inteiro, no som, nas cordas e na luz.

> [!DICA] No simulador [Pêndulo e mola](#/lab/pendulo), solte o pêndulo e observe o gráfico de baixo: cada pico é o pêndulo no extremo direito.

## 4. O que muda o ritmo, e o que não muda

Conta a história que Galileu, ainda estudante, reparou num lustre da catedral de Pisa: balançando muito ou pouco, ele parecia levar sempre o mesmo tempo para ir e voltar (ele mediu usando a própria pulsação). Os experimentos mostram:

| Se você muda… | No pêndulo, o ritmo… | Na massa-mola, o ritmo… |
|---|---|---|
| a **massa** | **não muda** | fica mais lento com mais massa |
| o **comprimento do fio** | fica mais lento com fio mais longo | não se aplica |
| a **dureza da mola** | não se aplica | fica mais rápido com mola mais dura |
| a **amplitude** (se pequena) | praticamente não muda | não muda |
| o **planeta** (gravidade) | mais lento onde a gravidade é fraca | não muda |

Resposta do "Pense antes de ler": os dois pêndulos vão e voltam **no mesmo ritmo**. A bola mais pesada é mais puxada pela gravidade, mas também tem mais inércia, e os dois efeitos se cancelam, exatamente como na queda livre.

> [!INTUIÇÃO] Na mola é diferente porque a força restauradora vem da mola, e não da gravidade: ela não "sabe" quanta massa está puxando. Mais massa, mesma força, movimento mais lento.

> [!DICA] No simulador, ligue "comparar com massa 5×". No pêndulo, as duas curvas ficam uma em cima da outra; na mola, a mais pesada fica para trás.

## 5. Oscilações que morrem

Um balanço solto acaba parando: o atrito com o ar e no apoio transforma a energia do movimento em calor. Isso se chama **amortecimento**. A amplitude diminui aos poucos, mas o ritmo quase não muda, e é por isso que relógios de pêndulo funcionam: basta dar um empurrãozinho a cada oscilação para repor a energia perdida.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A força restauradora sempre aponta:
- no sentido do movimento
+ de volta para a posição de equilíbrio
- para cima
- para longe do equilíbrio
> É ela que faz o corpo voltar.

? Por que o pêndulo não para no ponto mais baixo?
- porque a gravidade some ali
+ porque está rápido e, por inércia, continua andando
- porque o fio empurra
- porque a amplitude aumenta
> No ponto mais baixo a velocidade é máxima.

? Um pêndulo faz 10 idas e voltas em 20 segundos. O período é:
- 10 s
+ 2 s
- 0,5 s
- 20 s
> 20 s divididos por 10 oscilações.

? Trocar a bola de um pêndulo por outra cinco vezes mais pesada (mesmo fio):
- deixa o ritmo 5 vezes mais lento
- deixa o ritmo 5 vezes mais rápido
+ não muda o ritmo
- faz o pêndulo parar
> Mais peso e mais inércia se compensam.

? Numa massa-mola, colocar mais massa:
+ deixa a oscilação mais lenta
- deixa a oscilação mais rápida
- não muda nada
- aumenta a amplitude
> A força vem da mola, que não depende da massa.
```

## 6. Para explicar com suas palavras

**1.** Explique a um amigo, sem fórmulas, por que um balanço oscila.

<details>
<summary>Ver solução</summary>

A gravidade sempre puxa o balanço de volta para baixo (força restauradora). Quando ele chega embaixo, está rápido e, por inércia, continua e sobe do outro lado, onde a gravidade o freia e o traz de volta. O vai e vem se repete até o atrito gastar a energia.

</details>

**2.** Você quer um relógio de pêndulo que ande mais devagar. Deve trocar a bola por uma mais pesada ou alongar o fio?

<details>
<summary>Ver solução</summary>

Alongar o fio. A massa não muda o ritmo do pêndulo; o comprimento sim: fio mais longo, período maior.

</details>

**3.** Cite três oscilações do seu corpo ou da sua casa e diga onde está o equilíbrio em cada uma.

<details>
<summary>Ver solução</summary>

Exemplos: o coração (volume de repouso do músculo), as cordas vocais (posição relaxada), a porta de vaivém (fechada no meio), a máquina de lavar centrifugando (eixo parado), a água num copo sacudido (superfície plana).

</details>
