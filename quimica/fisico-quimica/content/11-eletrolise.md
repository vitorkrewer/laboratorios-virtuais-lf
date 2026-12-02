# Eletrólise e as leis de Faraday

O alumínio era mais caro que o ouro no século XIX, porque não havia como separá-lo do minério. Hoje está em toda lata, graças à eletrólise. O cloro que desinfeta a água, a soda cáustica, o cobre puro dos fios, o cromado das peças e o hidrogênio "verde" também saem de cubas eletrolíticas. Na pilha, uma reação espontânea produz corrente; na eletrólise, uma corrente força uma reação não espontânea.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **distinguir** pilha de eletrólise e identificar ânodo e cátodo em cada uma;
> - **prever** os produtos da eletrólise ígnea e de algumas eletrólises aquosas;
> - **aplicar** as leis de Faraday para calcular massa, volume, corrente ou tempo;
> - **analisar** processos industriais e o custo energético da eletrólise.

> [!DICA] **De volta à espiral.** No capítulo 10, os potenciais diziam quem se reduz espontaneamente. Na eletrólise, a fonte externa empurra os elétrons no sentido contrário. E as contas são estequiometria (livro de Cálculos), com elétrons como reagente.

> [!INTUIÇÃO] **Pense antes de ler.** Para depositar o dobro de prata numa peça, basta dobrar a corrente? Guarde para a seção 3.

## 1. Pilha × eletrólise

| | Pilha | Eletrólise |
|---|---|---|
| reação | espontânea | forçada por fonte externa |
| energia | química → elétrica | elétrica → química |
| ânodo | oxidação, polo **negativo** | oxidação, polo **positivo** |
| cátodo | redução, polo **positivo** | redução, polo **negativo** |

Nos dois casos: **ânodo = oxidação, cátodo = redução**. O que muda é o sinal dos polos.

## 2. Eletrólise ígnea e aquosa

**Ígnea** (sal fundido, sem água): os íons do próprio sal reagem.

$$\text{NaCl fundido:} \quad \text{cátodo } \mathrm{Na^+ + e^- \to Na} \qquad \text{ânodo } \mathrm{2Cl^- \to Cl_2 + 2e^-}$$

É como se produz sódio metálico. O **alumínio** é obtido pela eletrólise da alumina (Al₂O₃) dissolvida em criolita fundida, perto de 950 °C (processo Hall-Héroult). O consumo é da ordem de 13 a 15 kWh por kg de alumínio. Reciclar uma lata gasta só cerca de 5% dessa energia, o que explica por que o Brasil recicla quase todas as latas de alumínio.

**Aquosa**: a água também pode reagir, e compete com os íons.

- No **cátodo**: íons de metais pouco reativos (Cu²⁺, Ag⁺, Ni²⁺, Zn²⁺) se depositam; com íons de metais muito reativos (Na⁺, K⁺, Ca²⁺, Al³⁺), quem reduz é a água, liberando **H₂**.
- No **ânodo**: cloreto, brometo e iodeto concentrados oxidam a halogênio; com sulfato ou nitrato, oxida-se a água, liberando **O₂**.

> [!EXEMPLO] **Cloro-soda.** A eletrólise da salmoura (NaCl em água) produz **cloro** no ânodo, **hidrogênio** no cátodo e deixa **hidróxido de sódio** na solução: $\mathrm{2\,NaCl + 2\,H_2O \to Cl_2 + H_2 + 2\,NaOH}$. Três produtos industriais de uma vez.

> [!EXEMPLO] **Hidrogênio verde.** Eletrolisar água com eletricidade de fontes renováveis produz H₂ sem emitir CO₂ no processo. Na prática, gastam-se cerca de 50 a 55 kWh por kg de hidrogênio; por isso o custo da eletricidade decide a viabilidade.

## 3. As leis de Faraday

A quantidade de substância formada é proporcional à **carga** que passou: $Q = I \times t$ (coulombs = ampères × segundos). Um mol de elétrons carrega a **constante de Faraday**, $F = 96\,485$ C/mol.

$$n_{e^-} = \frac{I\,t}{F} \qquad m = \frac{M\,I\,t}{n\,F}$$

com $n$ o número de elétrons por íon (2 para Cu²⁺, 1 para Ag⁺, 3 para Al³⁺) e $M$ a massa molar.

Resposta do "Pense antes de ler": sim, se o tempo for o mesmo. A massa depende da **carga** $I \times t$: dobrar a corrente ou dobrar o tempo dá o dobro de prata. (Na prática, corrente alta demais deixa o depósito áspero e mal aderido; a galvanoplastia usa densidades de corrente controladas.)

> [!EXEMPLO] **Niquelação.** Corrente de 2,0 A por 30 min num banho de Ni²⁺. $Q = 2{,}0 \times 1\,800 = 3\,600$ C; $n_{e^-} = 3\,600/96\,485 = 0{,}0373$ mol; Ni: $0{,}0373/2 = 0{,}0187$ mol; massa = $0{,}0187 \times 58{,}69 = 1{,}10$ g.

> [!EXEMPLO] **Produção de alumínio.** Quantas horas uma cuba com 300 000 A leva para produzir 1 t de alumínio (100% de eficiência)? $n(\mathrm{Al}) = 10^6/26{,}98 = 37\,064$ mol; elétrons: $3 \times 37\,064 = 111\,192$ mol; $Q = 1{,}07 \times 10^{10}$ C; $t = Q/I = 35\,800$ s, cerca de **10 horas**.

## 4. Eficiência e energia

Nem toda a corrente produz o que se quer: parte vai para reações paralelas (como liberar H₂ junto com o metal). A **eficiência de corrente** é a massa real dividida pela calculada por Faraday. A **energia** consumida é $E = Q \times V$ (coulombs × volts = joules): a tensão aplicada precisa superar a "tensão da pilha ao contrário" mais perdas, e é ela que pesa na conta de luz da indústria.

> [!DICA] No simulador [Pilhas e eletrólise](#/lab/pilha), o modo "eletrólise" escolhe o metal, a corrente e o tempo, e calcula a massa depositada e a carga. Compare prata, cobre e alumínio com a mesma corrente.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na eletrólise, o cátodo é:
+ o polo negativo, onde ocorre redução
- o polo positivo, onde ocorre redução
- o polo negativo, onde ocorre oxidação
- o polo positivo, onde ocorre oxidação
> Redução sempre no cátodo.

? A eletrólise da salmoura produz:
- sódio metálico
+ cloro, hidrogênio e soda cáustica
- só oxigênio
- sal fundido
> Processo cloro-soda.

? A constante de Faraday é a carga de:
+ 1 mol de elétrons
- 1 elétron
- 1 ampère
- 1 mol de prótons
> 96 485 C.

? Para depositar 1 mol de cobre (Cu²⁺) é preciso:
- 1 mol de elétrons
+ 2 mols de elétrons
- 0,5 mol de elétrons
- 3 mols de elétrons
> Cu²⁺ + 2e⁻ → Cu.

? Reciclar alumínio é tão vantajoso porque:
- o alumínio reciclado é mais forte
+ evita a eletrólise, que consome muita energia
- a lata é feita de ouro
- não precisa derreter
> Cerca de 5% da energia.
```

## 5. Exercícios

**1.** Que massa de prata se deposita com 0,50 A durante 1 hora?

<details>
<summary>Ver solução</summary>

$Q = 1\,800$ C; $n = 1\,800/96\,485 = 0{,}0187$ mol de e⁻ = mol de Ag; $m = 0{,}0187 \times 107{,}9 = 2{,}01$ g.

</details>

**2.** Quanto tempo leva para produzir 1,0 kg de hidrogênio com 1 000 A, 100% de eficiência?

<details>
<summary>Ver solução</summary>

$n(\mathrm{H_2}) = 1\,000/2{,}016 = 496$ mol; elétrons: 992 mol; $Q = 9{,}57 \times 10^7$ C; $t = 95\,700$ s ≈ **26,6 h**.

</details>

**3.** Na eletrólise de uma solução de sulfato de cobre com eletrodos inertes, o que se forma em cada eletrodo?

<details>
<summary>Ver solução</summary>

Cátodo: cobre metálico (Cu²⁺ se reduz mais facilmente que a água). Ânodo: oxigênio (o sulfato não se oxida; quem oxida é a água), e a solução fica ácida.

</details>
