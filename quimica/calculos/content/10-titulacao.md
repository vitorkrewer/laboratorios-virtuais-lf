# Titulação: medir concentrações com uma bureta

O vinagre vendido no Brasil precisa ter acidez mínima de 4 g de ácido acético por 100 mL. Como o fiscal confere? Pega 10 mL do vinagre, coloca algumas gotas de indicador e vai pingando uma solução de hidróxido de sódio de concentração conhecida, até a cor mudar. Pelo volume gasto, calcula a acidez. Essa é a **titulação**, uma das técnicas mais antigas e mais usadas da química analítica.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **descrever** a montagem e o procedimento de uma titulação ácido-base;
> - **calcular** a concentração do titulado a partir do volume gasto;
> - **interpretar** a curva de titulação e o ponto de equivalência;
> - **escolher** o indicador adequado.

> [!DICA] **De volta à espiral.** No capítulo 6, a estequiometria ligava mols de reagentes. No capítulo 8, $n = c \times V$. A titulação usa as duas ideias para descobrir uma concentração desconhecida.

> [!INTUIÇÃO] **Pense antes de ler.** No ponto em que o indicador muda de cor ao titular vinagre com NaOH, o pH é exatamente 7? Guarde para a seção 4.

## 1. Montagem e vocabulário

- **Titulante**: a solução de concentração **conhecida**, na **bureta** (por exemplo, NaOH 0,100 mol/L).
- **Titulado** (ou analito): a amostra de concentração **desconhecida**, num **erlenmeyer**, com volume medido por pipeta.
- **Indicador**: substância que muda de cor perto do fim da reação.
- **Ponto de equivalência**: quando a quantidade de titulante adicionada é exatamente a necessária pela estequiometria.
- **Ponto final**: quando o indicador muda de cor. Um bom indicador faz o ponto final coincidir (quase) com o de equivalência.

## 2. O cálculo

Na equivalência, os mols reagem na proporção da equação. Para ácido e base que reagem 1 : 1:

$$c_\text{ácido}\,V_\text{ácido} = c_\text{base}\,V_\text{base}$$

> [!EXEMPLO] **Vinagre.** 10,00 mL de vinagre diluídos e titulados gastam 14,2 mL de NaOH 0,500 mol/L. $\mathrm{CH_3COOH + NaOH \to CH_3COONa + H_2O}$ (1 : 1).
> Mols de NaOH: $0{,}500 \times 0{,}0142 = 7{,}10 \times 10^{-3}$ mol = mols de ácido acético.
> Concentração: $7{,}10 \times 10^{-3}/0{,}01000 = 0{,}710$ mol/L.
> Em g/100 mL: $0{,}710 \times 60{,}05 = 42{,}6$ g/L = **4,26 g/100 mL**. Atende ao mínimo.

Se a proporção não é 1 : 1, usa-se a estequiometria. Para $\mathrm{H_2SO_4 + 2\,NaOH}$: $n_\text{NaOH} = 2\,n_\text{H₂SO₄}$.

## 3. A curva de titulação

Medindo o pH a cada adição (com um pHmetro), obtém-se uma curva em forma de "S":

- **No começo**, o pH sobe devagar: o ácido em excesso "segura" o pH.
- **Perto da equivalência**, o pH dá um **salto** brusco: poucas gotas mudam várias unidades de pH.
- **Depois**, o pH se estabiliza alto: a base está em excesso.

O ponto de equivalência fica no meio do salto. É por causa do salto que uma gota a mais faz o indicador mudar de vez.

## 4. Escolha do indicador

| Indicador | Faixa de viragem (pH) | Cores |
|---|---|---|
| alaranjado de metila | 3,1 a 4,4 | vermelho → amarelo |
| azul de bromotimol | 6,0 a 7,6 | amarelo → azul |
| fenolftaleína | 8,2 a 10,0 | incolor → rosa |

A regra: a faixa de viragem tem de cair **dentro do salto** da curva.

Resposta do "Pense antes de ler": não. No ponto de equivalência do vinagre (ácido **fraco**) com NaOH, a solução contém acetato de sódio, que deixa o meio levemente **básico**: pH perto de 8,7. Por isso o indicador certo é a **fenolftaleína**. Para ácido forte com base forte, a equivalência fica em pH 7 e o salto é tão grande que fenolftaleína e azul de bromotimol funcionam. O porquê do pH básico está no livro de Físico-Química (sais de ácido fraco).

## 5. Onde a titulação aparece

- **Controle de qualidade de alimentos**: acidez do vinagre, do leite (acidez Dornic) e do azeite.
- **Farmácia**: teor de princípio ativo de matérias-primas (muitas monografias da Farmacopeia usam titulação).
- **Ambiente**: alcalinidade e dureza da água; demanda química de oxigênio (DQO) por titulação de oxirredução.
- **Indústria**: concentração de banhos de galvanoplastia e de soluções de limpeza.

> [!DICA] No simulador [Titulação ácido-base](#/lab/titulacao), escolha o ácido, a concentração e o indicador. Abra a bureta, veja a cor mudar e a curva se formar. Compare HCl com ácido acético: o salto muda de lugar e de tamanho.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na titulação, a solução de concentração conhecida fica:
+ na bureta
- no erlenmeyer
- no béquer de descarte
- no indicador
> É o titulante.

? 20,0 mL de HCl foram titulados com 25,0 mL de NaOH 0,100 mol/L. A concentração do HCl é:
- 0,080 mol/L
+ 0,125 mol/L
- 0,100 mol/L
- 0,250 mol/L
> 0,100 × 25,0 / 20,0.

? O salto de pH na curva de titulação acontece:
- no início
+ perto do ponto de equivalência
- no fim
- nunca
> Poucas gotas mudam várias unidades.

? Para titular ácido acético com NaOH, o indicador mais adequado é:
- alaranjado de metila
+ fenolftaleína
- nenhum
- repolho roxo cru
> A equivalência fica em pH básico.

? Na titulação de H₂SO₄ com NaOH, a relação de mols é:
- 1 : 1
+ 1 mol de H₂SO₄ para 2 de NaOH
- 2 de H₂SO₄ para 1 de NaOH
- 1 : 3
> O ácido tem dois H⁺.
```

## 6. Exercícios

**1.** 25,0 mL de uma solução de NaOH são neutralizados por 18,4 mL de HCl 0,150 mol/L. Qual a concentração do NaOH?

<details>
<summary>Ver solução</summary>

$0{,}150 \times 18{,}4/25{,}0 = 0{,}110$ mol/L.

</details>

**2.** Um comprimido antiácido de Mg(OH)₂ foi dissolvido em excesso de HCl e o excesso titulado de volta. Por que fazer assim, e não titular o comprimido direto?

<details>
<summary>Ver solução</summary>

O hidróxido de magnésio é pouco solúvel e reage devagar; titulá-lo direto daria um ponto final impreciso. Com ácido em excesso, tudo reage; titula-se o ácido que sobrou (**retrotitulação**) e a diferença dá o quanto o comprimido neutralizou.

</details>

**3.** 10,00 mL de ácido sulfúrico gastaram 32,0 mL de NaOH 0,200 mol/L. Concentração do ácido?

<details>
<summary>Ver solução</summary>

$n_\text{NaOH} = 6{,}40 \times 10^{-3}$ mol; $n_\text{ácido} = 3{,}20 \times 10^{-3}$ mol; $c = 0{,}320$ mol/L.

</details>
