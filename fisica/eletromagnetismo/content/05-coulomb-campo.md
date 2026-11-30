# Lei de Coulomb e campo elétrico

No capítulo 1, cargas iguais se repeliam e opostas se atraíam. Agora vamos medir **quanto**. A lei que dá esse número, descoberta por Charles Coulomb em 1785 com uma balança de torção, tem a mesma forma da gravitação de Newton. E leva a uma ideia nova e poderosa: o **campo elétrico**.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** a força entre duas cargas com a lei de Coulomb;
> - **calcular** e desenhar o campo elétrico de cargas pontuais;
> - **explicar** a gaiola de Faraday e por que o carro protege contra raios.

> [!DICA] **De volta à espiral.** No capítulo 1, a regra era só "atrai ou repele". No livro de Astronomia, a gravitação caía com o quadrado da distância. A força elétrica faz o mesmo.

> [!INTUIÇÃO] **Pense antes de ler.** Se a distância entre duas cargas triplica, a força entre elas fica três vezes menor? Guarde para a seção 1.

## 1. A lei de Coulomb

$$F = k\,\frac{\lvert q_1\rvert\,\lvert q_2\rvert}{d^2}$$

| Símbolo | O que é | Unidade |
|---|---|---|
| $F$ | intensidade da força em cada carga | N |
| $q_1, q_2$ | as cargas | coulomb (C) |
| $d$ | distância entre elas | m |
| $k$ | constante, $8{,}99 \times 10^9$ | N·m²/C² |

A carga de um elétron é $-1{,}6 \times 10^{-19}$ C. Um coulomb é uma carga enorme: em eletricidade estática, lidamos com microcoulombs (µC, milionésimos).

Resposta do "Pense antes de ler": não. A força cai com o **quadrado** da distância: triplicando a distância, ela fica **nove vezes** menor.

> [!EXEMPLO] Duas cargas de 2 µC, uma positiva e uma negativa, a 50 cm: $F = 8{,}99\times10^9 \times (2\times10^{-6})^2/0{,}5^2 \approx 0{,}14$ N, de atração. É o peso de uns 15 gramas.

> [!DICA] No simulador [Cargas e campo](#/lab/campo), no modo "duas cargas e a força", ligue "mostrar números", dobre a distância e confira que a força cai para um quarto. Repare que as duas setas têm sempre o mesmo tamanho: ação e reação.

## 2. Comparando com a gravidade

| | Gravitação | Força elétrica |
|---|---|---|
| fórmula | $G\,m_1 m_2/d^2$ | $k\,q_1 q_2/d^2$ |
| sentido | só atração | atração ou repulsão |
| intensidade entre próton e elétron | minúscula | cerca de $10^{39}$ vezes maior |

A gravidade domina em escala astronômica só porque os corpos grandes são quase perfeitamente neutros: as forças elétricas de cargas positivas e negativas se cancelam. Dentro dos átomos, nas moléculas, no atrito e no "empurrão" de uma mão sobre a mesa, quem manda é a força elétrica.

## 3. O campo elétrico

Em vez de pensar que uma carga "puxa à distância" outra, Faraday propôs que cada carga cria em volta de si um **campo**, e que é o campo, no lugar onde a outra carga está, que age sobre ela.

> [!DEFINIÇÃO] **Campo elétrico** num ponto é a força por unidade de carga que uma pequena carga positiva de teste sentiria ali:
> $$\vec E = \frac{\vec F}{q}$$
> Mede-se em N/C (ou V/m). Para uma carga pontual $Q$: $E = k\,\lvert Q\rvert/d^2$, apontando para fora se $Q$ é positiva e para dentro se é negativa.

Com várias cargas, os campos de cada uma se **somam** como vetores.

**Linhas de campo** ajudam a visualizar:
- saem das cargas positivas e chegam às negativas;
- nunca se cruzam;
- onde estão mais juntas, o campo é mais intenso.

> [!DICA] No simulador, modo "campo elétrico", monte um dipolo (+ e −) e ligue as linhas de campo. Solte a carga de prova perto da positiva e veja-a seguir o campo.

## 4. Gaiola de Faraday

Num condutor em equilíbrio, as cargas se espalham pela superfície externa de modo que o campo **dentro** dele fica zero. Isso vale também para uma caixa ou rede metálica oca: o interior fica protegido de campos elétricos externos.

> [!EXEMPLO] **Carro e avião atingidos por raio.** A carroceria metálica conduz a descarga por fora até o chão (ou de volta ao ar, no avião), e quem está dentro fica protegido. O motivo é a gaiola de Faraday, e não os pneus de borracha. Pela mesma razão, o celular perde o sinal dentro de elevadores metálicos.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Dobrando a distância entre duas cargas, a força fica:
- duas vezes menor
+ quatro vezes menor
- duas vezes maior
- igual
> Inverso do quadrado.

? Dobrando uma das cargas, com a mesma distância, a força:
+ dobra
- quadruplica
- cai pela metade
- não muda
> F é proporcional a cada carga.

? O campo elétrico de uma carga positiva aponta:
+ para fora dela
- para dentro dela
- em círculos em volta dela
- sempre para cima
> Para onde seria empurrada uma carga de teste positiva.

? Linhas de campo elétrico:
- saem das negativas e chegam às positivas
+ saem das positivas e chegam às negativas
- podem se cruzar
- só existem em metais
> E nunca se cruzam.

? Dentro de um carro atingido por um raio, as pessoas ficam protegidas principalmente:
- pelos pneus de borracha
+ pela carroceria metálica, que funciona como gaiola de Faraday
- pelos vidros
- pelo ar-condicionado
> O campo dentro do condutor fechado é nulo.
```

## 5. Exercícios

**1.** Qual a força entre duas cargas de 5 µC, ambas positivas, a 10 cm?

<details>
<summary>Ver solução</summary>

$F = 8{,}99\times10^9 \times 25\times10^{-12}/0{,}01 \approx 22{,}5$ N, de repulsão. É o peso de mais de 2 kg: cargas de alguns microcoulombs já fazem forças grandes de perto.

</details>

**2.** Qual o campo elétrico a 30 cm de uma carga de 3 µC?

<details>
<summary>Ver solução</summary>

$E = 8{,}99\times10^9 \times 3\times10^{-6}/0{,}09 \approx 3{,}0\times10^5$ N/C, apontando para fora da carga.

</details>

**3.** Duas cargas se atraem com 0,8 N. Se a distância cair pela metade e uma das cargas dobrar, qual a nova força?

<details>
<summary>Ver solução</summary>

Metade da distância multiplica por 4; carga dobrada multiplica por 2. Nova força: $0{,}8 \times 8 = 6{,}4$ N.

</details>
