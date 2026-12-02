# Cálculos na indústria e no ambiente

Uma estação de tratamento de água precisa saber quantos quilos de coagulante e de cloro gastar por hora. Uma fábrica precisa saber quanta cal neutraliza o efluente ácido antes de lançá-lo no rio, e quanto poluente lança por dia. Um inventário de emissões precisa converter litros de combustível em toneladas de CO₂. São as contas dos capítulos anteriores com uma unidade nova: **o tempo**.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **calcular** carga poluente a partir de concentração e vazão;
> - **dimensionar** a quantidade de reagente para tratar água e efluentes;
> - **estimar** emissões de CO₂ de combustíveis pela estequiometria;
> - **avaliar** resultados com ordem de grandeza e unidades.

> [!DICA] **De volta à espiral.** Concentração (capítulo 8), estequiometria (capítulo 6), limitante e pureza (capítulo 7). Aqui elas se multiplicam por uma vazão.

> [!INTUIÇÃO] **Pense antes de ler.** Um efluente com 300 mg/L de matéria orgânica parece pouco. Se a vazão é de 200 m³ por dia, quantos quilos saem por dia? Guarde para a seção 1.

## 1. Carga = concentração × vazão

> [!DEFINIÇÃO] **Carga** (ou carga poluente) é a massa de uma substância que passa por unidade de tempo: $\text{carga} = C \times Q$, com $C$ a concentração e $Q$ a **vazão** (volume por tempo).

O truque de unidades: **1 mg/L = 1 g/m³**. Assim, mg/L vezes m³/dia dá g/dia.

Resposta do "Pense antes de ler": $300\ \text{g/m}^3 \times 200\ \text{m}^3\text{/dia} = 60\,000$ g/dia = **60 kg/dia**.

> [!EXEMPLO] **Equivalente populacional.** No Brasil, costuma-se adotar que cada pessoa gera cerca de 54 g de DBO (matéria orgânica medida pela demanda bioquímica de oxigênio) por dia no esgoto. A carga de 60 kg/dia do exemplo equivale ao esgoto de $60\,000/54 \approx 1\,100$ pessoas. É uma forma de comunicar o impacto de uma indústria.

## 2. Reagentes numa estação de tratamento de água

As doses são dadas em mg/L de água tratada; o consumo vem da vazão.

> [!EXEMPLO] **Coagulante e cloro.** Uma ETA trata 1 000 m³/h. A dose de sulfato de alumínio é 30 mg/L e a de cloro, 2 mg/L.
> Sulfato de alumínio: $30\ \text{g/m}^3 \times 1\,000\ \text{m}^3\text{/h} = 30$ kg/h, cerca de 720 kg por dia.
> Cloro: 2 kg/h. Se o cloro vem como solução de hipoclorito de sódio com 100 g/L de cloro ativo: $2\,000\ \text{g/h} \div 100\ \text{g/L} = 20$ L/h.

A norma de potabilidade exige no mínimo 0,2 mg/L de cloro residual livre em toda a rede, para que a água continue protegida até a torneira: a dose aplicada é maior que isso porque parte do cloro é consumida por matéria orgânica e no caminho.

## 3. Neutralizar um efluente

> [!EXEMPLO] **Efluente ácido com cal.** Um tanque tem 100 m³ de efluente com ácido sulfúrico 0,0050 mol/L (pH perto de 2). Quanto hidróxido de cálcio é preciso para neutralizar?
> $\mathrm{H_2SO_4 + Ca(OH)_2 \to CaSO_4 + 2\,H_2O}$ (1 : 1).
> Mols de ácido: $0{,}0050\ \text{mol/L} \times 100\,000\ \text{L} = 500$ mol. Mols de cal: 500. Massa: $500 \times 74{,}1 = 37$ kg de Ca(OH)₂ puro.
> Se a cal hidratada comercial tem 90% de pureza: $37/0{,}90 \approx 41$ kg.

Na prática, a dosagem é feita aos poucos, com medição contínua de pH, porque o efluente real tem outros ácidos e bases. O cálculo dá a ordem de grandeza para comprar o reagente e dimensionar o tanque.

A referência federal para lançamento de efluentes é a Resolução CONAMA nº 430/2011, que entre outros parâmetros exige pH entre 5 e 9 e temperatura inferior a 40 °C. Essa resolução está em processo de revisão no CONAMA; confira sempre a norma vigente e as exigências do órgão ambiental do seu estado, que podem ser mais restritivas.

## 4. Emissões de CO₂

A estequiometria da combustão dá o **fator de emissão**: kg de CO₂ por kg (ou por litro) de combustível.

| Combustível | Reação (simplificada) | kg de CO₂ por kg |
|---|---|---|
| carbono (carvão puro) | $\mathrm{C + O_2 \to CO_2}$ | 3,67 |
| metano (gás natural) | $\mathrm{CH_4 + 2\,O_2 \to CO_2 + 2\,H_2O}$ | 2,74 |
| octano (gasolina) | $\mathrm{2\,C_8H_{18} + 25\,O_2 \to 16\,CO_2 + 18\,H_2O}$ | 3,09 |
| etanol | $\mathrm{C_2H_6O + 3\,O_2 \to 2\,CO_2 + 3\,H_2O}$ | 1,91 |

> [!EXEMPLO] **Etanol por litro.** Densidade cerca de 0,79 kg/L: $0{,}79 \times 1{,}91 \approx 1{,}5$ kg de CO₂ por litro queimado. Nos inventários, o CO₂ da queima do etanol é tratado como **biogênico**: o carbono foi retirado da atmosfera pela cana pouco antes. Mas a produção (fertilizantes, diesel das máquinas, transporte) emite, e a comparação justa entre combustíveis considera o ciclo de vida inteiro.

O metano emite menos CO₂ por kg porque tem mais hidrogênio por carbono: parte da energia vem de formar água.

## 5. Rendimento de processos

> [!EXEMPLO] **Cal virgem.** Um forno recebe 10 t/dia de calcário com 95% de CaCO₃ e o processo aproveita 92%. Produção de CaO: $10 \times 0{,}95 \times 56{,}08/100{,}09 \times 0{,}92 \approx 4{,}9$ t/dia. E o CO₂ liberado pela reação (sem contar o combustível): $10 \times 0{,}95 \times 44{,}01/100{,}09 \times 0{,}92 \approx 3{,}8$ t/dia.

> [!DICA] Antes de entregar um resultado, confira a **ordem de grandeza**: uma ETA de cidade média gasta centenas de quilos de coagulante por dia, não gramas nem centenas de toneladas. E confira as **unidades** em cada linha.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? 1 mg/L é igual a:
- 1 kg/m³
+ 1 g/m³
- 1 mg/m³
- 1 g/L
> 1 m³ = 1 000 L.

? Um efluente com 50 mg/L de óleo e vazão de 100 m³/dia lança:
- 50 g/dia
+ 5 kg/dia
- 500 kg/dia
- 0,5 kg/dia
> 50 g/m³ × 100 m³/dia.

? Para neutralizar 2 mols de H₂SO₄ com Ca(OH)₂, são necessários:
- 1 mol de Ca(OH)₂
+ 2 mols de Ca(OH)₂
- 4 mols de Ca(OH)₂
- 0,5 mol de Ca(OH)₂
> Proporção 1 : 1.

? Por que o metano emite menos CO₂ por kg que o carvão?
+ tem muito hidrogênio, e parte da energia vem de formar água
- é um gás
- queima mais devagar
- não contém carbono
> Menos carbono por kg.

? Ao dimensionar reagentes para tratar efluentes reais, a dosagem é ajustada:
- só pelo cálculo, sem medir
+ com medição contínua, usando o cálculo como estimativa
- pela cor do efluente
- adicionando sempre o dobro
> O efluente real tem outros componentes.
```

## 6. Exercícios

**1.** Uma indústria lança 500 m³/dia de efluente com 0,8 mg/L de cromo. Qual a carga de cromo por ano (365 dias)?

<details>
<summary>Ver solução</summary>

$0{,}8 \times 500 = 400$ g/dia; $\times 365 = 146$ kg/ano.

</details>

**2.** Uma frota consome 10 000 L de diesel por mês. Representando o diesel por C₁₂H₂₆ (densidade 0,84 kg/L), estime o CO₂ emitido.

<details>
<summary>Ver solução</summary>

$\mathrm{2\,C_{12}H_{26} + 37\,O_2 \to 24\,CO_2 + 26\,H_2O}$. Fator: $24 \times 44{,}01/(2 \times 170{,}3) = 3{,}10$ kg CO₂/kg. Massa: 8 400 kg; CO₂: cerca de **26 t por mês**.

</details>

**3.** Uma ETA aplica 4 mg/L de cal hidratada para corrigir o pH de 2 000 m³/h. Quanto gasta por dia?

<details>
<summary>Ver solução</summary>

$4 \times 2\,000 = 8\,000$ g/h = 8 kg/h; $\times 24 = 192$ kg/dia.

</details>
