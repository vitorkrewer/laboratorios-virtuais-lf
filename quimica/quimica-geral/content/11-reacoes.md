# Reações químicas e balanceamento

Numa reação química, nenhum átomo é criado nem destruído: eles só trocam de parceiros. Lavoisier mostrou isso pesando tudo, inclusive os gases, em frascos fechados. A equação química é a contabilidade dessa troca, e balancear é fazer a conta fechar.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **ler** uma equação química com estados físicos e coeficientes;
> - **balancear** equações por tentativas, com método;
> - **classificar** reações em síntese, decomposição, simples troca, dupla troca e combustão;
> - **prever** se um metal desloca outro, pela fila de reatividade, e explicar a corrosão.

> [!DICA] **De volta à espiral.** No capítulo 1, transformação química era "formar substâncias novas". No capítulo 10, escrevemos neutralizações. Agora contamos os átomos.

> [!INTUIÇÃO] **Pense antes de ler.** Um prego de ferro mergulhado numa solução azul de sulfato de cobre fica coberto de uma camada avermelhada e a solução perde o azul. O que aconteceu? Guarde para a seção 4.

## 1. Lendo uma equação

$$\mathrm{CH_4(g) + 2\,O_2(g) \to CO_2(g) + 2\,H_2O(l)}$$

- À esquerda, os **reagentes**; à direita, os **produtos**.
- Os **coeficientes** (o 2 na frente do O₂) dizem quantas moléculas, ou quantos mols, participam.
- Os **índices** (o 4 em CH₄) fazem parte da fórmula e **nunca** se mudam ao balancear: mudar o índice muda a substância.
- Os **estados**: (s) sólido, (l) líquido, (g) gás, (aq) dissolvido em água.

## 2. Balanceamento por tentativas

> [!DEFINIÇÃO] Uma equação está **balanceada** quando cada elemento tem o mesmo número de átomos dos dois lados (e, se houver íons, a mesma carga total).

Um método que funciona na maioria dos casos:

1. Comece pelo elemento que aparece em **uma só substância** de cada lado e tem os maiores índices (em geral, um metal ou o carbono).
2. Deixe **hidrogênio e oxigênio** para o fim; o oxigênio por último, se aparecer sozinho (O₂).
3. Se precisar de fração, multiplique tudo pelo denominador no fim.
4. Confira elemento por elemento.

> [!EXEMPLO] **Combustão do propano** (gás de cozinha): $\mathrm{C_3H_8 + O_2 \to CO_2 + H_2O}$.
> Carbono: 3 à esquerda → $3\,\mathrm{CO_2}$. Hidrogênio: 8 → $4\,\mathrm{H_2O}$. Oxigênio à direita: $3 \times 2 + 4 \times 1 = 10$ → $5\,\mathrm{O_2}$. Resultado: $\mathrm{C_3H_8 + 5\,O_2 \to 3\,CO_2 + 4\,H_2O}$.

> [!EXEMPLO] **Com fração: combustão do etano.** $\mathrm{C_2H_6 + O_2 \to CO_2 + H_2O}$. C: $2\,\mathrm{CO_2}$; H: $3\,\mathrm{H_2O}$; O à direita: $4 + 3 = 7$ → $\tfrac{7}{2}\,\mathrm{O_2}$. Multiplicando por 2: $\mathrm{2\,C_2H_6 + 7\,O_2 \to 4\,CO_2 + 6\,H_2O}$.

## 3. Tipos de reação

| Tipo | Esquema | Exemplo |
|---|---|---|
| síntese | A + B → AB | $\mathrm{CaO + H_2O \to Ca(OH)_2}$ (cal) |
| decomposição | AB → A + B | $\mathrm{CaCO_3 \to CaO + CO_2}$ (forno de cal); $\mathrm{2\,H_2O_2 \to 2\,H_2O + O_2}$ (água oxigenada no machucado) |
| simples troca | A + BC → AC + B | $\mathrm{Zn + 2\,HCl \to ZnCl_2 + H_2}$ |
| dupla troca | AB + CD → AD + CB | $\mathrm{AgNO_3 + NaCl \to AgCl(s) + NaNO_3}$ |
| combustão | combustível + O₂ → CO₂ + H₂O | queima do etanol, da gasolina, da glicose nas células |

Dupla troca acontece quando um produto **sai da solução**: um sólido insolúvel (precipitado, como o AgCl branco), um gás ou água (a neutralização é uma dupla troca).

## 4. Fila de reatividade dos metais

Na simples troca, um metal mais reativo **desloca** o íon de um metal menos reativo da solução. Uma fila simplificada, do mais reativo para o menos:

$$\mathrm{K > Na > Ca > Mg > Al > Zn > Fe > Ni > Sn > Pb > (H) > Cu > Ag > Au}$$

Resposta do "Pense antes de ler": o ferro é mais reativo que o cobre. Ele cede elétrons aos íons Cu²⁺, que viram cobre metálico (a camada avermelhada), enquanto o ferro vai para a solução como Fe²⁺:

$$\mathrm{Fe(s) + CuSO_4(aq) \to FeSO_4(aq) + Cu(s)}$$

O contrário (cobre num sal de ferro) não acontece. Metais **acima do hidrogênio** na fila reagem com ácidos liberando H₂; cobre, prata e ouro não.

## 5. Corrosão: o ferro voltando a ser minério

A ferrugem é uma reação lenta do ferro com oxigênio e água, formando óxidos de ferro hidratados ($\mathrm{Fe_2O_3 \cdot x\,H_2O}$). Sal (maresia) acelera a reação, porque a água salgada conduz melhor. Proteções usadas na engenharia:

- **pintura** e revestimentos, que isolam o metal do ar e da água;
- **galvanização**: cobrir o aço com zinco, mais reativo, que se corrói no lugar do ferro;
- **metal de sacrifício**: blocos de zinco ou magnésio presos a cascos de navios e tubulações enterradas;
- **aço inox**: o cromo forma uma película fina de óxido que se refaz sozinha.

O porquê dessas proteções, com potenciais em volts, está no capítulo de eletroquímica da Físico-Química.

> [!DICA] No simulador [Balanceamento de equações](#/lab/balanceamento), escolha uma reação e ajuste os coeficientes. As barras mostram quantos átomos de cada elemento há em cada lado.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Ao balancear, o que nunca se pode mudar?
- os coeficientes
+ os índices das fórmulas
- a ordem dos reagentes
- os estados físicos
> Mudar índice muda a substância.

? Na equação balanceada N₂ + 3 H₂ → 2 NH₃, quantos átomos de H há em cada lado?
- 3
+ 6
- 2
- 9
> 3 × 2 = 6 e 2 × 3 = 6.

? CaCO₃ → CaO + CO₂ é uma reação de:
- síntese
+ decomposição
- simples troca
- dupla troca
> Uma substância vira duas.

? Um prego de ferro num sal de cobre fica cobreado porque:
+ o ferro é mais reativo e desloca o cobre
- o cobre é mais reativo
- o ferro se dissolve sem reagir
- é uma dupla troca
> Simples troca pela fila de reatividade.

? A galvanização protege o aço porque o zinco:
- é menos reativo que o ferro
+ é mais reativo e se corrói no lugar do ferro
- é mais duro
- é um não metal
> Metal de sacrifício.
```

## 6. Exercícios

**1.** Balanceie: $\mathrm{Al + O_2 \to Al_2O_3}$.

<details>
<summary>Ver solução</summary>

O: 2 e 3 → mínimo comum 6: $3\,\mathrm{O_2}$ e $2\,\mathrm{Al_2O_3}$. Al: 4. Resposta: $\mathrm{4\,Al + 3\,O_2 \to 2\,Al_2O_3}$.

</details>

**2.** Balanceie a respiração celular: $\mathrm{C_6H_{12}O_6 + O_2 \to CO_2 + H_2O}$.

<details>
<summary>Ver solução</summary>

C: $6\,\mathrm{CO_2}$; H: $6\,\mathrm{H_2O}$; O à direita: $12 + 6 = 18$, menos os 6 da glicose: 12 → $6\,\mathrm{O_2}$. $\mathrm{C_6H_{12}O_6 + 6\,O_2 \to 6\,CO_2 + 6\,H_2O}$.

</details>

**3.** A prata reage com ácido clorídrico liberando hidrogênio? E o magnésio?

<details>
<summary>Ver solução</summary>

Prata não (está abaixo do H na fila). Magnésio sim: $\mathrm{Mg + 2\,HCl \to MgCl_2 + H_2}$.

</details>
