# Pilhas, baterias e corrosão

Uma pilha alcalina, a bateria do celular e a ferrugem de um portão são a mesma química: elétrons passando de uma substância para outra. Na pilha, essa passagem é forçada a ir por um fio, e a corrente faz trabalho. Na corrosão, ela acontece no próprio metal, sem utilidade. Entender os **potenciais de redução** permite prever a tensão de uma pilha e escolher como proteger uma estrutura de aço.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **identificar** oxidação, redução, agente oxidante e redutor;
> - **calcular** a tensão de uma pilha com a tabela de potenciais padrão;
> - **descrever** ânodo, cátodo, ponte salina e o sentido dos elétrons;
> - **analisar** corrosão e métodos de proteção usados na engenharia.

> [!DICA] **De volta à espiral.** No livro de Química Geral, o ferro deslocava o cobre de uma solução pela fila de reatividade. Aqui essa fila ganha números em volts.

> [!INTUIÇÃO] **Pense antes de ler.** Uma "pilha de limão" com uma moeda de cobre e um prego galvanizado acende uma lâmpada de LED? Guarde para a seção 3.

## 1. Oxirredução

> [!DEFINIÇÃO] **Oxidação** é perda de elétrons (o número de oxidação aumenta). **Redução** é ganho de elétrons (o número de oxidação diminui). As duas acontecem juntas: os elétrons perdidos por um são ganhos pelo outro. Quem se oxida é o **agente redutor**; quem se reduz é o **agente oxidante**.

$$\mathrm{Zn(s) + Cu^{2+}(aq) \to Zn^{2+}(aq) + Cu(s)}$$

O zinco perde 2 elétrons (oxida, é o redutor); o Cu²⁺ ganha 2 (reduz, é o oxidante).

## 2. A pilha de Daniell

Separando as duas metades da reação, os elétrons são obrigados a passar por um fio:

- **ânodo** (polo negativo): onde ocorre a **oxidação**. Zinco num sal de zinco: $\mathrm{Zn \to Zn^{2+} + 2e^-}$.
- **cátodo** (polo positivo): onde ocorre a **redução**. Cobre num sal de cobre: $\mathrm{Cu^{2+} + 2e^- \to Cu}$.
- **ponte salina**: tubo com solução de um sal (KCl, KNO₃) que deixa íons migrarem e mantém as soluções eletricamente neutras. Sem ela, a corrente para.

Os elétrons andam no fio do ânodo para o cátodo. A placa de zinco vai sendo consumida; a de cobre engorda.

## 3. Potenciais padrão de redução

Cada semirreação tem um **potencial padrão de redução** ($E^\circ$), medido em relação ao eletrodo padrão de hidrogênio (definido como 0,00 V), a 25 °C, com soluções 1 mol/L e gases a 1 bar.

| Semirreação | $E^\circ$ (V) |
|---|---|
| Li⁺ + e⁻ → Li | −3,04 |
| Mg²⁺ + 2e⁻ → Mg | −2,37 |
| Al³⁺ + 3e⁻ → Al | −1,66 |
| Zn²⁺ + 2e⁻ → Zn | −0,76 |
| Fe²⁺ + 2e⁻ → Fe | −0,44 |
| Ni²⁺ + 2e⁻ → Ni | −0,25 |
| Pb²⁺ + 2e⁻ → Pb | −0,13 |
| 2H⁺ + 2e⁻ → H₂ | 0,00 |
| Cu²⁺ + 2e⁻ → Cu | +0,34 |
| O₂ + 2H₂O + 4e⁻ → 4OH⁻ | +0,40 |
| Ag⁺ + e⁻ → Ag | +0,80 |
| Au³⁺ + 3e⁻ → Au | +1,50 |

Quanto **maior** o $E^\circ$, maior a tendência de **reduzir** (ganhar elétrons). Na pilha, o de maior $E^\circ$ é o cátodo:

$$E^\circ_\text{pilha} = E^\circ_\text{cátodo} - E^\circ_\text{ânodo}$$

> [!EXEMPLO] **Daniell.** $E^\circ = +0{,}34 - (-0{,}76) = 1{,}10$ V. Uma pilha de magnésio e prata daria $0{,}80 - (-2{,}37) = 3{,}17$ V.

> [!ATENÇÃO] Ao multiplicar uma semirreação para igualar os elétrons, **não** se multiplica o $E^\circ$: ele é uma propriedade intensiva, como a temperatura.

Resposta do "Pense antes de ler": uma única célula zinco/cobre dá menos de 1,1 V (bem menos com a resistência interna do limão), e a corrente é minúscula. Um LED comum precisa de uns 2 V: é preciso ligar dois ou três limões **em série**. O limão é só o eletrólito; a energia vem do zinco que se oxida.

## 4. Baterias do dia a dia

| Tipo | Tensão por célula | Uso |
|---|---|---|
| alcalina (Zn/MnO₂) | 1,5 V | controles, brinquedos |
| chumbo-ácido | 2,0 V (6 células = 12 V) | partida de carros, nobreaks |
| íon-lítio | cerca de 3,6 a 3,7 V | celulares, notebooks, carros elétricos |

Nas baterias **recarregáveis**, a recarga força a reação no sentido contrário (é uma eletrólise, capítulo 11). Na de íon-lítio, íons Li⁺ vão e voltam entre um eletrodo de grafite e um óxido metálico; o alto potencial do lítio explica a tensão alta e a grande energia por massa.

> [!ATENÇÃO] Pilhas e baterias contêm metais e eletrólitos que não podem ir para o lixo comum. Devem ser levadas a pontos de coleta, conforme a política nacional de resíduos sólidos. Baterias de lítio danificadas podem pegar fogo.

## 5. Corrosão e proteção

A ferrugem é uma pilha em miniatura sobre o próprio aço: numa região o ferro **oxida** (ânodo), noutra o oxigênio dissolvido na água **reduz** (cátodo):

$$\mathrm{Fe \to Fe^{2+} + 2e^-} \qquad \mathrm{O_2 + 2H_2O + 4e^- \to 4OH^-}$$

Os íons se combinam e, com mais oxigênio, formam o óxido de ferro hidratado. Água salgada acelera tudo porque conduz melhor (maresia).

| Proteção | Princípio | Onde |
|---|---|---|
| tinta, verniz, plástico | barreira: tira água e oxigênio | estruturas em geral |
| galvanização (zinco) | barreira e **anodo de sacrifício**: o Zn ($-0{,}76$ V) oxida no lugar do Fe ($-0{,}44$ V) | telhas, parafusos, postes |
| anodos de sacrifício (Mg, Zn, Al) | metal mais reativo preso à estrutura | cascos de navios, tanques, tubulações enterradas |
| corrente impressa | fonte externa torna o aço o cátodo | oleodutos, píeres |
| aço inox | o cromo forma uma película de óxido que se regenera | cozinhas, indústria de alimentos e farmacêutica |

> [!EXEMPLO] **Lata de alimentos.** A folha de flandres é aço coberto de estanho ($-0{,}14$ V). Se a camada for riscada, o **ferro** é que oxida (é mais reativo que o estanho), e a corrosão fica até pior no risco. Já no aço galvanizado riscado, o zinco continua protegendo.

> [!DICA] No simulador [Pilhas e eletrólise](#/lab/pilha), escolha os dois metais e veja quem é ânodo, quem é cátodo, a tensão e o sentido dos elétrons. Troque o par para montar a pilha de maior tensão possível.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Oxidação é:
+ perda de elétrons
- ganho de elétrons
- ganho de prótons
- perda de nêutrons
> O número de oxidação aumenta.

? Numa pilha, o ânodo é o polo onde ocorre:
+ a oxidação
- a redução
- a ponte salina
- nada
> E é o polo negativo.

? A tensão padrão da pilha Zn/Cu é:
- 0,42 V
+ 1,10 V
- 0,34 V
- −1,10 V
> 0,34 − (−0,76).

? Para proteger um casco de aço, prende-se um bloco de:
- cobre
- prata
+ magnésio ou zinco
- ouro
> Metal mais reativo, que se corrói no lugar do ferro.

? Ao igualar elétrons multiplicando uma semirreação por 2, o E°:
- dobra
+ não muda
- cai pela metade
- troca de sinal
> É propriedade intensiva.
```

## 6. Exercícios

**1.** Monte a pilha níquel/prata: quem é o ânodo e qual a tensão padrão?

<details>
<summary>Ver solução</summary>

Ânodo: níquel ($-0{,}25$ V); cátodo: prata ($+0{,}80$ V). $E^\circ = 0{,}80 - (-0{,}25) = 1{,}05$ V.

</details>

**2.** Um encanamento de cobre foi ligado diretamente a um de ferro, em contato com água. O que acontece com o ferro perto da junção?

<details>
<summary>Ver solução</summary>

Forma-se uma pilha: o ferro, de menor potencial, vira ânodo e **corrói mais rápido**. É a corrosão galvânica; por isso se usam conexões isolantes entre metais diferentes.

</details>

**3.** Por que o alumínio, com $E^\circ = -1{,}66$ V, é usado em panelas e não "derrete" de corrosão?

<details>
<summary>Ver solução</summary>

Forma na hora uma camada fina, aderente e impermeável de Al₂O₃ (passivação) que isola o metal. Meios muito ácidos ou muito básicos, ou com muito cloreto, destroem essa camada.

</details>
