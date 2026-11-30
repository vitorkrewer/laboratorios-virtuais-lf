# Corrente alternada, transformadores e a rede

A energia da sua tomada pode ter sido gerada numa usina a mais de mil quilômetros. No caminho, a tensão sobe para centenas de milhares de volts e depois desce até 127 V ou 220 V. Este capítulo mostra por que a rede é de corrente alternada, como o transformador muda a tensão e por que transmitir em alta tensão economiza tanta energia.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **descrever** a corrente alternada e o significado de 60 Hz e de "127 V";
> - **calcular** a tensão de saída de um transformador;
> - **analisar** por que as perdas na transmissão caem com o quadrado da tensão.

> [!DICA] **De volta à espiral.** No capítulo 10, o gerador produzia uma tensão senoidal, e só fluxo variando induzia tensão. O transformador é uma aplicação direta dessas duas ideias.

> [!INTUIÇÃO] **Pense antes de ler.** Para levar a mesma potência por um fio longo, é melhor usar tensão alta com corrente baixa, ou tensão baixa com corrente alta? Quanto se ganha? Guarde para a seção 3.

## 1. Corrente alternada

Na **corrente contínua** (pilhas, baterias), a corrente vai sempre no mesmo sentido. Na **alternada** (tomada), ela vai e volta, seguindo a senoide produzida pelos geradores.

- No Brasil, a frequência é **60 Hz**: 60 idas e voltas por segundo.
- "127 V" é o **valor eficaz**: a tensão contínua que produziria o mesmo aquecimento numa resistência. O pico da senoide é maior: $127 \times \sqrt{2} \approx 180$ V. Em 220 V, o pico é de uns 311 V.

> [!EXEMPLO] Uma lâmpada incandescente ligada em corrente alternada apaga e acende 120 vezes por segundo (duas vezes por ciclo), mas o filamento quente não tem tempo de esfriar e o olho não percebe.

## 2. O transformador

Dois enrolamentos de fio em volta do mesmo núcleo de ferro: o **primário**, ligado à fonte, e o **secundário**, ligado à carga. A corrente alternada no primário cria um fluxo magnético que varia sem parar; esse fluxo passa pelo núcleo e atravessa o secundário, onde induz tensão (lei de Faraday).

$$\frac{U_2}{U_1} = \frac{N_2}{N_1}$$

- Secundário com **menos** voltas: tensão menor (**abaixador**).
- Secundário com **mais** voltas: tensão maior (**elevador**).
- Num transformador ideal, a potência que entra é a que sai: $U_1 i_1 = U_2 i_2$. Se a tensão cai, a corrente sobe na mesma proporção.

> [!EXEMPLO] Um carregador antigo, de transformador, converte 127 V em 12 V: a razão de voltas é $12/127$, por exemplo 1 270 voltas no primário e 120 no secundário.

> [!ATENÇÃO] Transformador só funciona com corrente **alternada**. Com corrente contínua, o fluxo no núcleo fica constante e nada é induzido no secundário. Essa foi a principal razão de a rede elétrica ser alternada.

> [!DICA] No simulador [Indução](#/lab/inducao), modo "transformador", mude as voltas e veja a tensão do secundário. Depois troque a tomada pela bateria.

## 3. Por que transmitir em alta tensão

Os cabos de transmissão têm resistência. A potência perdida em forma de calor num cabo é

$$P_\text{perdida} = R\,i^2$$

Resposta do "Pense antes de ler": tensão **alta**. Para transmitir a mesma potência $P = U\,i$, multiplicar a tensão por 10 divide a corrente por 10, e a perda (que depende do **quadrado** da corrente) cai **100 vezes**.

> [!EXEMPLO] Transmitir 100 MW por linhas com 10 Ω de resistência:
> - a 13 800 V: $i \approx 7\,250$ A, perda $\approx 525$ MW. Impossível: perderia mais do que transmite.
> - a 500 000 V: $i = 200$ A, perda $= 0{,}4$ MW, só 0,4%.

## 4. O caminho da energia

| Etapa | Tensão típica no Brasil |
|---|---|
| saída do gerador da usina | 13,8 a 25 kV |
| transformador elevador na usina | 230, 345, 500, 765 kV (linhas de transmissão) |
| subestações de distribuição | 13,8 ou 34,5 kV (ruas) |
| transformador do poste | 127/220 V ou 220/380 V (casas) |

O Brasil tem um sistema interligado: linhas de transmissão ligam usinas e cidades de quase todo o país, e a energia de uma hidrelétrica na Amazônia pode chegar a São Paulo. Para distâncias muito longas, algumas linhas usam corrente **contínua** em altíssima tensão, convertida de volta para alternada no destino.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A frequência da rede elétrica brasileira é:
- 50 Hz
+ 60 Hz
- 127 Hz
- 220 Hz
> 60 ciclos por segundo.

? Um transformador com 1 000 voltas no primário e 100 no secundário, ligado em 220 V, fornece:
+ 22 V
- 2 200 V
- 220 V
- 2,2 V
> U₂ = U₁ × N₂/N₁.

? Por que um transformador não funciona com bateria?
- a bateria tem tensão baixa
+ a corrente contínua não faz o fluxo variar, e sem variação não há indução
- o ferro não conduz corrente contínua
- funciona sim, igualmente
> Faraday exige variação.

? Multiplicando a tensão de transmissão por 10 (mesma potência), a perda nos cabos:
- cai 10 vezes
+ cai 100 vezes
- aumenta 10 vezes
- não muda
> P = R i² e a corrente cai 10 vezes.

? "127 V" na tomada indica:
- o valor máximo da tensão
+ o valor eficaz; o pico é cerca de 180 V
- o valor mínimo
- a corrente da tomada
> Pico = eficaz × √2.
```

## 5. Exercícios

**1.** Um transformador abaixa 13 800 V para 220 V. Qual a razão entre as voltas do primário e do secundário?

<details>
<summary>Ver solução</summary>

$N_1/N_2 = 13\,800/220 \approx 63$. O primário tem cerca de 63 vezes mais voltas.

</details>

**2.** Um carregador de transformador entrega 12 V e 2 A. Supondo transformador ideal, qual a corrente no primário, em 127 V?

<details>
<summary>Ver solução</summary>

Potência: $12 \times 2 = 24$ W. No primário: $24/127 \approx 0{,}19$ A.

</details>

**3.** Analise: por que as linhas de transmissão de longa distância ficam em torres altas e com fios muito afastados?

<details>
<summary>Ver solução</summary>

Com centenas de milhares de volts, o ar perto dos fios pode conduzir (faíscas, arcos) se algo chegar perto. A altura e o afastamento evitam descargas entre os fios, para as torres e para o chão, e mantêm pessoas e objetos a uma distância segura.

</details>
