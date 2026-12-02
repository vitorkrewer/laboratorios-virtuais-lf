# Estequiometria: de mols a gramas e litros

Quanto gás carbônico sai de um tanque de gasolina? Quanto calcário é preciso para neutralizar um efluente ácido? Quanto oxigênio uma pessoa consome para queimar a glicose de uma refeição? Todas essas perguntas têm a mesma estrutura: sabe-se a quantidade de uma substância e quer-se a de outra, ligada a ela por uma reação. O nome desse cálculo é **estequiometria**.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **aplicar** o roteiro massa → mol → mol → massa;
> - **calcular** volumes de gases nas condições do enunciado;
> - **resolver** problemas com número de partículas;
> - **conferir** o resultado pela conservação da massa.

> [!DICA] **De volta à espiral.** No capítulo 4, a equação era uma receita em mols. No capítulo 5, a massa molar ligava mols e gramas. Aqui as duas ideias se juntam num único roteiro.

> [!INTUIÇÃO] **Pense antes de ler.** Queimar 1 kg de carbono produz mais ou menos que 1 kg de gás carbônico? Guarde para a seção 3.

## 1. O roteiro

> [!DEFINIÇÃO] **Estequiometria** é o cálculo das quantidades de reagentes e produtos a partir da equação balanceada.

1. **Balanceie** a equação.
2. Converta o dado para **mols** ($n = m/M$, ou $n = V/V_m$ para gás, ou $n = N/N_A$).
3. Use a **proporção dos coeficientes** para achar os mols da substância pedida.
4. Converta os mols para a **unidade pedida** (gramas, litros, partículas).

O passo 3 é o único que depende da reação. Os passos 2 e 4 são sempre os mesmos.

## 2. Massa a massa

> [!EXEMPLO] **Ferro do alto-forno.** $\mathrm{Fe_2O_3 + 3\,CO \to 2\,Fe + 3\,CO_2}$. Quanto ferro se obtém de 1,00 t de hematita pura?
> Passo 2: $M(\mathrm{Fe_2O_3}) = 159{,}7$ g/mol; 1,00 t $= 1{,}00 \times 10^6$ g; $n = 10^6/159{,}7 = 6\,262$ mol.
> Passo 3: proporção 1 : 2, então $n(\mathrm{Fe}) = 12\,524$ mol.
> Passo 4: $m = 12\,524 \times 55{,}85 = 6{,}99 \times 10^5$ g, cerca de **0,70 t** de ferro.

Atalho com a mesma lógica: a hematita tem 70% de ferro em massa (capítulo 5). As duas contas precisam bater.

## 3. Massa a volume de gás

Resposta do "Pense antes de ler": **mais**. $\mathrm{C + O_2 \to CO_2}$: cada 12 g de carbono viram 44 g de CO₂, porque o oxigênio do ar entra no produto. 1 kg de carbono produz $1 \times 44/12 \approx$ **3,7 kg** de CO₂.

> [!EXEMPLO] **Volume de CO₂.** Esses 3,7 kg de CO₂ são $1\,000/12 = 83{,}3$ mol. A 25 °C e 1 atm ($V_m = 24{,}5$ L/mol): $83{,}3 \times 24{,}5 \approx 2\,040$ L, cerca de **2 m³** de gás.

> [!EXEMPLO] **Gasolina.** Representando a gasolina pelo octano: $\mathrm{2\,C_8H_{18} + 25\,O_2 \to 16\,CO_2 + 18\,H_2O}$. Cada 228 g de octano (2 mol) produzem 704 g de CO₂ (16 mol): **3,1 kg de CO₂ por kg** de combustível. Um litro de gasolina pura (cerca de 0,74 kg) gera uns 2,3 kg de CO₂. A gasolina vendida no Brasil tem etanol anidro misturado, e a conta muda um pouco.

## 4. Com partículas

> [!EXEMPLO] **Moléculas de oxigênio na respiração.** $\mathrm{C_6H_{12}O_6 + 6\,O_2 \to 6\,CO_2 + 6\,H_2O}$. Para metabolizar 90 g de glicose ($0{,}50$ mol), consomem-se $3{,}0$ mol de O₂: $3{,}0 \times 6{,}022 \times 10^{23} = 1{,}8 \times 10^{24}$ moléculas, ou $3{,}0 \times 32 = 96$ g de oxigênio.

## 5. Conferindo pela massa

Some as massas dos reagentes e dos produtos calculados: precisam ser iguais (Lavoisier). No exemplo da glicose: $90 + 96 = 186$ g de reagentes; produtos: $6 \times 0{,}5 \times 44 = 132$ g de CO₂ e $6 \times 0{,}5 \times 18 = 54$ g de água, total 186 g. Fecha.

> [!ATENÇÃO] Os erros mais comuns: usar a proporção dos coeficientes **em gramas** (errado: é em mols); esquecer de balancear; usar 22,4 L/mol quando o enunciado diz 25 °C. Leia as condições.

> [!DICA] No simulador [Estequiometria e reagente limitante](#/lab/estequiometria), coloque os reagentes em gramas e confira cada passo do roteiro na tabela de resultados.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O passo central de todo cálculo estequiométrico é:
- converter para gramas
+ usar a proporção dos coeficientes em mols
- somar as massas molares
- dividir pelo volume
> O resto é conversão de unidades.

? Em N₂ + 3 H₂ → 2 NH₃, quantos mols de NH₃ saem de 6 mols de H₂?
- 2
+ 4
- 6
- 12
> 3 : 2 = 6 : 4.

? Quantos gramas de CO₂ (M = 44) saem de 2 mols de carbono queimados?
- 44 g
+ 88 g
- 24 g
- 22 g
> 1 mol de C dá 1 mol de CO₂.

? 2 mols de um gás a 25 °C e 1 atm ocupam cerca de:
- 22,4 L
- 44,8 L
+ 49 L
- 24,5 L
> 2 × 24,5 L.

? Queimar 12 g de carbono produz 44 g de CO₂ porque:
- a massa aumenta nas reações
+ o oxigênio consumido também entra no produto
- o carbono incha
- houve erro de medida
> 12 g de C + 32 g de O₂ = 44 g de CO₂.
```

## 6. Exercícios

**1.** Quantos gramas de O₂ são necessários para queimar 64 g de metano? $\mathrm{CH_4 + 2\,O_2 \to CO_2 + 2\,H_2O}$.

<details>
<summary>Ver solução</summary>

$n(\mathrm{CH_4}) = 64/16 = 4$ mol; $n(\mathrm{O_2}) = 8$ mol; $m = 8 \times 32 = 256$ g.

</details>

**2.** Na decomposição do calcário, $\mathrm{CaCO_3 \to CaO + CO_2}$, quanto CO₂ (em kg) sai de 1 t de calcário puro?

<details>
<summary>Ver solução</summary>

$M(\mathrm{CaCO_3}) = 100$; $M(\mathrm{CO_2}) = 44$. Proporção 1 : 1: $1\,000 \times 44/100 = 440$ kg. A indústria do cimento emite CO₂ também por essa reação, não só pela queima de combustível.

</details>

**3.** O airbag infla com nitrogênio de $\mathrm{2\,NaN_3 \to 2\,Na + 3\,N_2}$. Quantos gramas de azida de sódio (M = 65,0) produzem 60 L de N₂ a 25 °C e 1 atm?

<details>
<summary>Ver solução</summary>

$n(\mathrm{N_2}) = 60/24{,}5 = 2{,}45$ mol; $n(\mathrm{NaN_3}) = 2{,}45 \times 2/3 = 1{,}63$ mol; $m = 1{,}63 \times 65{,}0 \approx 106$ g.

</details>
