# Diluição e mistura de soluções

Quase nenhum laboratório prepara cada solução do zero. Compra-se uma solução concentrada (a **solução estoque**) e dilui-se conforme a necessidade. Na microbiologia, diluições em série de 10 em 10 vezes permitem contar bactérias; na análise de água, curvas de calibração são feitas diluindo um padrão. A conta é simples; o cuidado está na vidraria.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **aplicar** $C_1V_1 = C_2V_2$ para preparar uma solução diluída;
> - **planejar** diluições em série e calcular o fator total;
> - **calcular** a concentração de misturas de soluções do mesmo soluto;
> - **escolher** a vidraria certa: pipeta volumétrica e balão volumétrico.

> [!DICA] **De volta à espiral.** No capítulo 3, diluir era "acrescentar solvente, mantendo o soluto". No capítulo 8, demos números à concentração. Juntando: a quantidade de soluto antes e depois é a mesma.

> [!INTUIÇÃO] **Pense antes de ler.** Você mistura 100 mL de suco concentrado com 900 mL de água. O suco final está quantas vezes mais diluído? Guarde para a seção 1.

## 1. A regra da diluição

Ao diluir, a quantidade de soluto **não muda**: $n_1 = n_2$. Como $n = C \times V$:

$$C_1\,V_1 = C_2\,V_2$$

Vale para qualquer unidade de concentração (mol/L, g/L, %), desde que seja a **mesma** dos dois lados. O volume $V_2$ é o volume **final** da solução diluída.

> [!DEFINIÇÃO] **Fator de diluição** é $V_2/V_1 = C_1/C_2$: quantas vezes a solução ficou mais diluída.

Resposta do "Pense antes de ler": o volume final é 1 000 mL; $1\,000/100 = 10$. O suco ficou **10 vezes** mais diluído (fator 10, ou "diluição 1 : 10").

> [!EXEMPLO] **Preparar 500 mL de HCl 0,10 mol/L a partir de HCl 2,0 mol/L.** $V_1 = C_2V_2/C_1 = 0{,}10 \times 500/2{,}0 = 25$ mL. Mede-se 25 mL do estoque com pipeta volumétrica, transfere-se para um balão de 500 mL já com um pouco de água e completa-se até a marca.

> [!ATENÇÃO] Ao diluir **ácidos concentrados**, coloque sempre o **ácido na água**, devagar, e nunca água no ácido. A dissolução libera muito calor; se a água cai no ácido, ela pode ferver na hora e espirrar ácido. Use óculos de proteção e capela.

## 2. A vidraria certa

| Vidraria | Para quê | Precisão |
|---|---|---|
| béquer | dissolver, misturar, aquecer | baixa (as marcas são aproximadas) |
| proveta | medir volumes sem grande precisão | média |
| pipeta volumétrica | transferir **um** volume exato (10,00 mL) | alta |
| pipeta graduada | volumes variados | média a alta |
| balão volumétrico | preparar volume **final** exato | alta |
| bureta | adicionar volume variável e medir (titulação) | alta |

Ler o volume com o olho na altura do **menisco** (a curva da superfície do líquido): a parte de baixo do menisco deve tocar a marca.

## 3. Diluições em série

Para diluir muito, faz-se em etapas. Três diluições de 1 : 10 seguidas dão um fator total de $10 \times 10 \times 10 = 1\,000$.

> [!EXEMPLO] **Contagem de bactérias.** Uma amostra de água é diluída em série: 1 mL em 9 mL de água estéril (1 : 10), depois 1 mL dessa em 9 mL (1 : 100), e assim até 1 : 10 000. Semeia-se 0,1 mL de cada tubo numa placa. Se a placa de 1 : 1 000 tem 45 colônias, a amostra original tinha $45 \times 1\,000/0{,}1 = 4{,}5 \times 10^5$ bactérias por mL.

> [!EXEMPLO] **Curva de calibração.** Um padrão de 1 000 mg/L de ferro é diluído para 10 mg/L (fator 100: 1 mL até 100 mL) e depois para 1, 2, 4 e 6 mg/L. Medindo a cor de cada padrão no espectrofotômetro, faz-se a reta usada para analisar amostras (Química Analítica).

## 4. Mistura de soluções do mesmo soluto

As quantidades de soluto se **somam**, e os volumes também (aproximadamente, para soluções diluídas):

$$C_f = \frac{C_1V_1 + C_2V_2}{V_1 + V_2}$$

> [!EXEMPLO] Misturam-se 200 mL de glicose 10% m/v com 300 mL de glicose 5% m/v. Glicose: $20 + 15 = 35$ g em 500 mL: **7% m/v**. O resultado fica sempre entre as duas concentrações, mais perto da que tem mais volume.

> [!ATENÇÃO] Na farmácia hospitalar, diluições de medicamentos seguem **protocolos** validados e são conferidas por dois profissionais. Os exemplos deste capítulo ensinam o cálculo, não substituem protocolos clínicos.

> [!DICA] No simulador [Diluição com pipeta e balão](#/lab/diluicao), escolha a solução estoque, o volume pipetado e o balão. Ele mostra a cor clareando, a concentração final e o fator de diluição. O modo "em série" encadeia diluições.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Ao diluir uma solução, o que fica constante?
- a concentração
- o volume
+ a quantidade de soluto
- a densidade
> n₁ = n₂.

? 10 mL de NaCl 1,0 mol/L diluídos até 100 mL dão:
+ 0,10 mol/L
- 1,0 mol/L
- 10 mol/L
- 0,01 mol/L
> Fator 10.

? Para medir um volume exato de 25,00 mL e transferir, usa-se:
- béquer
- proveta
+ pipeta volumétrica
- erlenmeyer
> Alta precisão para um volume fixo.

? Duas diluições seguidas de 1 : 10 e uma de 1 : 5 dão fator total de:
- 25
- 105
+ 500
- 50
> 10 × 10 × 5.

? Ao diluir ácido sulfúrico concentrado, deve-se:
+ adicionar o ácido à água, devagar
- adicionar a água ao ácido
- aquecer antes
- misturar de uma vez
> Evita fervura e espirros.
```

## 5. Exercícios

**1.** Que volume de álcool 96% v/v é preciso para preparar 1 L de álcool 70% v/v?

<details>
<summary>Ver solução</summary>

$V_1 = 70 \times 1\,000/96 \approx 729$ mL, completando até 1 L com água. (Na prática o volume final se contrai um pouco ao misturar álcool e água; por isso se completa até a marca, e não somando volumes.)

</details>

**2.** Uma solução estoque de NaOH 5,0 mol/L foi diluída 1 : 50. Qual a concentração final?

<details>
<summary>Ver solução</summary>

$5{,}0/50 = 0{,}10$ mol/L.

</details>

**3.** Misturam-se 100 mL de HCl 0,20 mol/L com 400 mL de HCl 0,050 mol/L. Concentração final?

<details>
<summary>Ver solução</summary>

Mols: $0{,}020 + 0{,}020 = 0{,}040$ mol em 0,500 L: **0,080 mol/L**.

</details>
