# Termoquímica: entalpia e lei de Hess

Quanto calor sai de um quilo de gás natural? Quanta energia o corpo tira de uma colher de açúcar? Quanto custa, em energia, produzir uma tonelada de cal? A termoquímica responde com números, e quase nunca é preciso medir tudo: com uma tabela de entalpias de formação e a lei de Hess, calcula-se o calor de reações que nunca foram feitas num calorímetro.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **escrever** equações termoquímicas e usar o $\Delta H$ proporcional às quantidades;
> - **calcular** $\Delta H$ a partir de entalpias de formação;
> - **aplicar** a lei de Hess combinando equações;
> - **estimar** $\Delta H$ por energias de ligação e comparar combustíveis.

> [!DICA] **De volta à espiral.** No capítulo 1, $\Delta H < 0$ era exotérmico e a energia vinha de formar ligações mais fortes. Agora damos valores.

> [!INTUIÇÃO] **Pense antes de ler.** É impossível queimar carbono formando **só** monóxido de carbono, sem nada de CO₂. Como, então, sabemos o $\Delta H$ dessa reação? Guarde para a seção 3.

## 1. Equação termoquímica

$$\mathrm{CH_4(g) + 2\,O_2(g) \to CO_2(g) + 2\,H_2O(l)} \qquad \Delta H = -890\ \text{kJ}$$

- O $\Delta H$ vale para os **coeficientes escritos**, em mols: 890 kJ por mol de metano.
- Dobrando a equação, dobra o $\Delta H$. Invertendo, troca o sinal.
- Os **estados** importam: formar água **líquida** libera mais que formar vapor (a condensação libera 44 kJ/mol).

## 2. Entalpia de formação

> [!DEFINIÇÃO] **Entalpia padrão de formação** ($\Delta H_f^\circ$) é o $\Delta H$ para formar 1 mol de uma substância a partir de seus elementos na forma mais estável, a 25 °C e 1 bar. Por definição, para elementos na forma mais estável (O₂, C grafite, H₂, Fe...), $\Delta H_f^\circ = 0$.

| Substância | $\Delta H_f^\circ$ (kJ/mol) |
|---|---|
| H₂O(l) | −285,8 |
| H₂O(g) | −241,8 |
| CO₂(g) | −393,5 |
| CO(g) | −110,5 |
| CH₄(g) | −74,8 |
| C₂H₅OH(l) | −277,7 |
| NH₃(g) | −46,1 |
| CaCO₃(s) | −1 206,9 |
| CaO(s) | −635,1 |
| Fe₂O₃(s) | −824,2 |
| Al₂O₃(s) | −1 675,7 |

Com a tabela:

$$\Delta H^\circ = \sum n\,\Delta H_f^\circ(\text{produtos}) - \sum n\,\Delta H_f^\circ(\text{reagentes})$$

> [!EXEMPLO] **Combustão do etanol.** $\mathrm{C_2H_5OH(l) + 3\,O_2 \to 2\,CO_2 + 3\,H_2O(l)}$.
> Produtos: $2(-393{,}5) + 3(-285{,}8) = -1\,644{,}4$. Reagentes: $-277{,}7 + 0$.
> $\Delta H = -1\,644{,}4 - (-277{,}7) = -1\,366{,}7$ kJ/mol, ou $1\,367/46{,}07 = 29{,}7$ kJ/g.

> [!EXEMPLO] **Forno de cal.** $\mathrm{CaCO_3 \to CaO + CO_2}$: $\Delta H = (-635{,}1 - 393{,}5) - (-1\,206{,}9) = +178{,}3$ kJ/mol. Endotérmica: por tonelada de calcário, cerca de $10^4$ mol × 178 kJ ≈ 1,8 GJ, só para a reação, sem contar o aquecimento do forno.

## 3. Lei de Hess

> [!DEFINIÇÃO] **Lei de Hess**: o $\Delta H$ de uma reação depende só dos estados inicial e final, e não do caminho. Se uma reação pode ser escrita como soma de outras, seu $\Delta H$ é a soma dos $\Delta H$ delas.

Resposta do "Pense antes de ler": combinando duas reações que **podem** ser medidas.

$$\mathrm{C + O_2 \to CO_2} \qquad \Delta H_1 = -393{,}5\ \text{kJ}$$

$$\mathrm{CO + \tfrac{1}{2}\,O_2 \to CO_2} \qquad \Delta H_2 = -283{,}0\ \text{kJ}$$

Invertendo a segunda e somando com a primeira, o CO₂ se cancela:

$$\mathrm{C + \tfrac{1}{2}\,O_2 \to CO} \qquad \Delta H = -393{,}5 + 283{,}0 = -110{,}5\ \text{kJ}$$

A tabela de entalpias de formação, na verdade, é uma aplicação da lei de Hess: cada reação é imaginada passando pelos elementos.

## 4. Energias de ligação: uma estimativa

Quando falta a tabela, estima-se pela energia média das ligações (kJ/mol): H–H 436, Cl–Cl 242, H–Cl 431, O=O 498, O–H 463, C–H 413, C=O (no CO₂) 799.

$$\Delta H \approx \sum E(\text{ligações quebradas}) - \sum E(\text{ligações formadas})$$

> [!EXEMPLO] $\mathrm{H_2 + Cl_2 \to 2\,HCl}$: quebra $436 + 242 = 678$; forma $2 \times 431 = 862$. $\Delta H \approx 678 - 862 = -184$ kJ. O valor medido é −184,6 kJ: excelente aqui. Em moléculas maiores o erro pode chegar a dezenas de kJ, porque as energias são médias.

## 5. Comparando combustíveis

| Combustível | $\Delta H_\text{comb}$ (kJ/mol) | kJ/g | Observação |
|---|---|---|---|
| hidrogênio | −286 | 142 | o maior por grama; produz só água |
| metano | −890 | 55,5 | gás natural; menos CO₂ por energia que o carvão |
| octano (gasolina) | −5 471 | 47,9 | líquido denso em energia |
| etanol | −1 367 | 29,7 | renovável; molécula já parcialmente oxidada |
| glicose | −2 803 | 15,6 | o "combustível" das células |

Por **litro**, a gasolina libera cerca de 34 MJ e o etanol cerca de 23 MJ, perto de 70% da gasolina. O hidrogênio tem muita energia por **massa**, mas pouca por **volume**: armazená-lo exige alta pressão ou temperaturas muito baixas.

> [!DICA] No simulador [Diagrama de energia e entalpia](#/lab/entalpia), o modo "lei de Hess" mostra o caminho direto e o caminho em duas etapas para o CO, e o modo "combustíveis" compara kJ por grama e por mol.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Invertendo uma equação termoquímica, o ΔH:
- não muda
+ troca de sinal
- dobra
- vira zero
> Ida e volta têm a mesma energia, com sinais opostos.

? O ΔH°f do O₂(g) é:
+ zero
- −286 kJ/mol
- +498 kJ/mol
- −393,5 kJ/mol
> Elemento na forma mais estável.

? A lei de Hess diz que o ΔH depende:
- do caminho
+ só dos estados inicial e final
- do catalisador
- da velocidade
> Como a diferença de altitude entre dois pontos.

? Formar 2 mols de água líquida a partir de H₂ e O₂ libera:
- 285,8 kJ
+ 571,6 kJ
- 241,8 kJ
- 142 kJ
> 2 × 285,8.

? Por litro, o etanol libera cerca de que fração da energia da gasolina?
- 30%
- 50%
+ 70%
- 100%
> Daí a regra prática dos 70% no posto.
```

## 6. Exercícios

**1.** Calcule o $\Delta H$ da combustão do metano com a tabela, formando água líquida.

<details>
<summary>Ver solução</summary>

$[-393{,}5 + 2(-285{,}8)] - [-74{,}8] = -965{,}1 + 74{,}8 = -890{,}3$ kJ/mol.

</details>

**2.** Na reação de termita, $\mathrm{2\,Al + Fe_2O_3 \to Al_2O_3 + 2\,Fe}$, calcule o $\Delta H$. Para que ela é usada?

<details>
<summary>Ver solução</summary>

$-1\,675{,}7 - (-824{,}2) = -851{,}5$ kJ. Libera tanto calor que o ferro sai líquido: é usada para soldar trilhos de trem.

</details>

**3.** Dados: $\mathrm{S + O_2 \to SO_2}$, $\Delta H = -297$ kJ; $\mathrm{2\,SO_2 + O_2 \to 2\,SO_3}$, $\Delta H = -198$ kJ. Calcule o $\Delta H$ de $\mathrm{S + \tfrac{3}{2}\,O_2 \to SO_3}$.

<details>
<summary>Ver solução</summary>

Primeira equação + metade da segunda: $-297 + (-99) = -396$ kJ.

</details>
