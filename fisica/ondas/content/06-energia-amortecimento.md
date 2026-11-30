# Energia, amortecimento e oscilação forçada

Um pêndulo é um vaivém de energia: no alto, toda ela está guardada na altura; embaixo, toda está no movimento. Este capítulo acompanha essa troca, mostra como o atrito a esgota e volta à ressonância, agora com números.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** a velocidade máxima de um oscilador pela conservação da energia;
> - **relacionar** a energia de uma oscilação com o quadrado da amplitude;
> - **interpretar** uma curva de ressonância e o efeito do amortecimento.

> [!DICA] **De volta à espiral.** No livro de Mecânica você viu que a energia cinética e a potencial se trocam sem se perder quando não há atrito. No capítulo 4 deste livro, viu que empurrões no ritmo certo fazem a amplitude crescer. Agora as duas ideias se juntam.

> [!INTUIÇÃO] **Pense antes de ler.** Para dobrar a amplitude de uma mola oscilando, é preciso dar a ela o dobro de energia? Guarde seu palpite para a seção 2.

## 1. A troca de energia no pêndulo e na mola

| Posição | Velocidade | Energia de movimento | Energia guardada |
|---|---|---|---|
| extremo | zero | zero | máxima |
| meio do caminho | média | metade | metade |
| equilíbrio | máxima | máxima | zero |

No pêndulo, a energia guardada é a **potencial gravitacional** ($m\,g\,h$). Na mola, é a **potencial elástica**:

$$E_\text{el} = \frac{k\,x^2}{2}$$

Sem atrito, a soma fica constante. No extremo, tudo é energia guardada; no equilíbrio, tudo é energia cinética. Isso dá a velocidade máxima.

> [!EXEMPLO] Um pêndulo é solto de 20 cm acima do ponto mais baixo. Embaixo, $m\,g\,h = m\,v^2/2$, então $v = \sqrt{2\,g\,h} = \sqrt{2 \times 9{,}8 \times 0{,}2} \approx 2{,}0$ m/s, qualquer que seja a massa.

## 2. Energia e amplitude

Resposta do "Pense antes de ler": não. A energia total de uma mola oscilando é a do extremo, $k\,A^2/2$. Ela cresce com o **quadrado** da amplitude: o dobro de amplitude exige **quatro vezes** mais energia; o triplo, nove vezes.

$$E = \frac{k\,A^2}{2} \qquad\Rightarrow\qquad E \propto A^2$$

Essa regra vale para todas as ondas também, como veremos no som (capítulo 9): a energia que uma onda carrega cresce com o quadrado da amplitude.

## 3. Amortecimento

Na vida real, atrito e resistência do ar tiram um pouco de energia a cada oscilação. A amplitude diminui; o período quase não muda.

| Amortecimento | O que acontece | Exemplo |
|---|---|---|
| **fraco** | oscila muitas vezes, cada vez menos | sino, diapasão, corda de violão |
| **forte** | oscila poucas vezes e para | balanço com a criança arrastando o pé |
| **crítico** | volta ao equilíbrio o mais rápido possível, sem passar dele | amortecedor de carro novo, porta com mola hidráulica |

> [!EXEMPLO] O amortecedor do carro existe para matar a oscilação da mola da suspensão. Com amortecedor gasto, o carro "quica" várias vezes depois de um buraco, e os pneus perdem contato com o chão.

## 4. Oscilação forçada e a curva de ressonância

Quando uma força periódica (um motor, um passo, o vento) age sobre um oscilador, depois de um tempo ele passa a oscilar **no ritmo da força**, não no seu ritmo natural. A amplitude, porém, depende de quão perto os dois ritmos estão.

Se desenharmos a amplitude final contra a frequência da força, aparece a **curva de ressonância**:

- longe da frequência natural, a amplitude é pequena;
- perto dela, a amplitude sobe num **pico**;
- quanto menor o amortecimento, mais alto e mais estreito o pico.

> [!DICA] No simulador [Ressonância](#/lab/ressonancia), escolha o modo motor e use "Varrer ritmos" com pouco atrito; depois repita com muito atrito e compare as duas curvas. Ligue "mostrar números" para ver a curva teórica tracejada.

> [!ATENÇÃO] Na ressonância, a energia que entra a cada ciclo é igual à que o atrito tira. Se o amortecimento fosse zero, a amplitude cresceria sem limite, até algo quebrar ou o oscilador deixar de ser "simples" (o balanço dar a volta, a mola deformar).

## 5. Fator de qualidade

Engenheiros resumem o amortecimento num número, o **fator de qualidade** $Q$: aproximadamente o número de oscilações que o objeto faz antes de a energia cair bastante, multiplicado por $\pi$. Um $Q$ alto significa pico de ressonância alto e estreito.

| Oscilador | $Q$ aproximado |
|---|---|
| amortecedor de carro | menos de 1 |
| corda de violão | algumas centenas a milhares |
| diapasão | alguns milhares |
| cristal de quartzo de relógio | dezenas de milhares ou mais |

O $Q$ altíssimo do quartzo é o que faz um relógio barato errar só alguns segundos por mês.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Num pêndulo sem atrito, onde a velocidade é máxima?
- nos extremos
+ no ponto mais baixo
- no meio do caminho
- é sempre a mesma
> Ali toda a energia é cinética.

? Para triplicar a amplitude de uma mola, a energia precisa ser multiplicada por:
- 3
- 6
+ 9
- 27
> E ∝ A².

? O amortecimento faz principalmente:
+ a amplitude diminuir
- o período dobrar
- a frequência natural sumir
- a massa diminuir
> O ritmo quase não muda.

? O amortecedor de um carro serve para:
- aumentar a ressonância
+ parar rapidamente a oscilação da mola da suspensão
- deixar o carro mais leve
- aumentar a velocidade
> Amortecimento perto do crítico.

? Com menos amortecimento, o pico da curva de ressonância fica:
+ mais alto e mais estreito
- mais baixo e mais largo
- igual
- deslocado para o dobro da frequência
> Menos energia perdida por ciclo.
```

## 6. Exercícios

**1.** Uma mola de $k = 100$ N/m oscila com amplitude de 10 cm. Qual é a energia total? Qual a velocidade máxima de um bloco de 1 kg?

<details>
<summary>Ver solução</summary>

$E = 100 \times 0{,}1^2 / 2 = 0{,}5$ J. No equilíbrio, $m\,v^2/2 = 0{,}5$, então $v = 1$ m/s.

</details>

**2.** Um balanço é solto de 1,25 m acima do ponto mais baixo. Com que velocidade passa embaixo, sem atrito?

<details>
<summary>Ver solução</summary>

$v = \sqrt{2 \times 9{,}8 \times 1{,}25} = \sqrt{24{,}5} \approx 4{,}9$ m/s.

</details>

**3.** Por que uma passarela de pedestres pode precisar de amortecedores, mesmo sendo forte o bastante para o peso das pessoas?

<details>
<summary>Ver solução</summary>

Resistir ao peso é uma questão de força estática. O risco é dinâmico: passos periódicos perto da frequência natural da passarela causam ressonância, e a amplitude pode crescer até ficar desconfortável ou perigosa. Os amortecedores baixam e alargam o pico de ressonância.

</details>
