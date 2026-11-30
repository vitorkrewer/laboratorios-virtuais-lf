# Corrente gera campo: eletroímãs e motores

Em 1820, durante uma aula, o dinamarquês Hans Christian Ørsted notou que a agulha de uma bússola se mexia quando ele ligava uma corrente num fio próximo. Eletricidade e magnetismo, até então assuntos separados, estavam ligados. Dessa descoberta vieram o eletroímã, o alto-falante e o motor elétrico.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **descrever** o campo magnético de um fio e de uma bobina;
> - **aplicar** a força magnética sobre um fio com corrente;
> - **explicar** o funcionamento de um motor elétrico de corrente contínua.

> [!DICA] **De volta à espiral.** No capítulo 3, o campo magnético vinha dos ímãs. Aqui você vê que qualquer corrente elétrica também cria campo magnético. Na verdade, o magnetismo dos ímãs também vem de cargas em movimento, dentro dos átomos.

> [!INTUIÇÃO] **Pense antes de ler.** Um motor elétrico gira continuamente num só sentido. Se a força magnética sobre a espira sempre empurrasse do mesmo jeito, ela daria meia volta e pararia. O que impede isso? Guarde para a seção 4.

## 1. O campo de um fio

Uma corrente num fio reto cria um campo magnético em **círculos** em volta do fio. O sentido é dado pela **regra da mão direita**: com o polegar no sentido da corrente, os dedos dobrados mostram o sentido do campo.

A intensidade cai com a distância:

$$B = \frac{\mu_0\,i}{2\pi\,r}, \qquad \mu_0 = 4\pi\times10^{-7}\ \text{T·m/A}$$

O campo magnético se mede em **tesla** (T). O campo da Terra é de uns 50 microteslas (µT); um ímã de geladeira, uns 5 militeslas na superfície; um aparelho de ressonância magnética, 1,5 a 3 T.

> [!EXEMPLO] A 1 cm de um fio com 10 A: $B = 2\times10^{-7}\times10/0{,}01 = 200$ µT, quatro vezes o campo da Terra. Por isso a bússola de Ørsted se mexeu.

> [!DICA] No simulador [Ímãs](#/lab/ima), modo "corrente num fio", inverta a corrente e veja as bússolas darem meia volta.

## 2. Bobinas e eletroímãs

Enrolando o fio numa bobina (solenoide), os campos de cada volta se somam, e dentro dela o campo fica forte e quase uniforme, como o de um ímã em barra. Com um **núcleo de ferro** dentro, o campo fica centenas de vezes maior: é o **eletroímã**.

| Para aumentar o campo | Por quê |
|---|---|
| mais corrente | campo proporcional à corrente |
| mais voltas por centímetro | cada volta soma seu campo |
| núcleo de ferro | o ferro se magnetiza e reforça o campo |

A vantagem sobre o ímã comum: **liga e desliga**. Guindastes de ferro-velho, fechaduras elétricas, campainhas, relés e os alto-falantes usam eletroímãs.

## 3. Força sobre um fio com corrente

Um fio com corrente dentro de um campo magnético sofre uma força. Para o fio perpendicular ao campo:

$$F = B\,i\,L$$

com $L$ o comprimento do fio dentro do campo. A força é perpendicular ao fio e ao campo. Inverter a corrente ou o campo inverte a força.

> [!EXEMPLO] **Alto-falante.** Uma bobina leve, presa ao cone, fica no campo de um ímã. A corrente da música varia, a força sobre a bobina varia no mesmo ritmo, e o cone empurra o ar, criando som.

## 4. O motor elétrico

Uma espira (um laço de fio) com corrente dentro de um campo magnético: os dois lados têm correntes em sentidos opostos e sofrem forças opostas. O resultado é um **giro** (torque).

Resposta do "Pense antes de ler": o **comutador**. Depois de meia volta, os lados trocam de posição, e as forças passariam a girar a espira para trás; ela ficaria oscilando e pararia. O comutador é um anel partido ao meio, preso ao eixo, que encosta em duas escovas: a cada meia volta, ele **inverte o sentido da corrente** na espira, e o giro continua sempre no mesmo sentido.

> [!DICA] No simulador, modo "motor elétrico", desligue o comutador e veja a espira só balançar. Ligue de novo: ela gira. Aumente a corrente e veja a rotação subir.

Motores reais têm muitas espiras e vários ímãs (ou eletroímãs) para girar suave e forte. Motores de corrente alternada e os motores sem escovas dos carros elétricos e drones trocam o sentido do campo eletronicamente, sem comutador mecânico, mas a ideia é a mesma.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O campo magnético em volta de um fio reto com corrente tem a forma de:
- linhas retas saindo do fio
+ círculos em volta do fio
- uma espiral
- não existe campo
> Descoberta de Ørsted.

? Para tornar um eletroímã mais forte, NÃO adianta:
- aumentar a corrente
- aumentar o número de voltas
- colocar um núcleo de ferro
+ trocar o fio de cobre por um de mesma resistência e outra cor
> Corrente, voltas e núcleo é que contam.

? Um fio com 2 A, 0,5 m dentro de um campo de 0,1 T (perpendicular) sofre força de:
+ 0,1 N
- 1 N
- 10 N
- 0,01 N
> F = B i L.

? O comutador de um motor de corrente contínua:
- aumenta a tensão
+ inverte a corrente na espira a cada meia volta
- liga o motor à terra
- prende o eixo
> Mantém o giro num só sentido.

? Num alto-falante, o cone vibra porque:
- o ímã vibra sozinho
+ a corrente variável numa bobina sofre força variável no campo de um ímã
- o ar empurra o cone
- o som sai do fio
> Força magnética sobre a bobina.
```

## 5. Exercícios

**1.** Qual o campo magnético a 5 cm de um fio com 20 A?

<details>
<summary>Ver solução</summary>

$B = 2\times10^{-7}\times20/0{,}05 = 8\times10^{-5}$ T = 80 µT, quase o dobro do campo da Terra.

</details>

**2.** Num motor, cada lado da espira mede 4 cm, a corrente é 3 A e o campo, 0,5 T. Qual a força em cada lado?

<details>
<summary>Ver solução</summary>

$F = 0{,}5 \times 3 \times 0{,}04 = 0{,}06$ N. Com 100 voltas de fio, 6 N em cada lado.

</details>

**3.** Por que um eletroímã de ferro-velho é mais útil que um ímã permanente gigante?

<details>
<summary>Ver solução</summary>

Porque pode ser desligado. O guindaste levanta a sucata com a corrente ligada e a solta onde quiser cortando a corrente. Um ímã permanente não soltaria a carga.

</details>
