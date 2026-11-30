# Indução eletromagnética e geradores

Se corrente gera campo magnético, campo magnético gera corrente? Michael Faraday passou anos tentando, até perceber, em 1831, o detalhe que faltava: o campo precisa **mudar**. Essa descoberta produz quase toda a eletricidade que usamos e está no carregador sem fio, no fogão de indução e no freio de montanhas-russas.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **analisar** quando surge tensão induzida e de que ela depende (lei de Faraday);
> - **prever** o sentido da corrente induzida (lei de Lenz);
> - **explicar** o gerador, o freio magnético e o carregador por indução.

> [!DICA] **De volta à espiral.** No capítulo 9, corrente criava campo magnético. Aqui o caminho é o contrário: campo magnético variando cria corrente. No livro de Termodinâmica, a energia se conservava; a lei de Lenz é essa conservação aparecendo no eletromagnetismo.

> [!INTUIÇÃO] **Pense antes de ler.** Você empurra um ímã para dentro de uma bobina ligada a uma lâmpada. A corrente induzida cria um ímã na bobina. Ele vai atrair o seu ímã para dentro (ajudando) ou repelir (dificultando)? Guarde para a seção 3.

## 1. Fluxo magnético

O que importa para a indução é **quanto campo atravessa** a bobina, o **fluxo magnético** $\Phi$: aproximadamente o campo vezes a área atravessada.

$$\Phi = B\,A\,\cos\theta$$

$\theta$ é o ângulo entre o campo e a perpendicular à espira. O fluxo muda se mudar o campo (aproximar ou afastar o ímã), a área ou o ângulo (girar a espira).

## 2. Lei de Faraday

> [!DEFINIÇÃO] **Lei de Faraday**: uma variação de fluxo magnético numa bobina induz uma tensão proporcional à **rapidez** dessa variação e ao número de voltas:
> $$\varepsilon = -N\,\frac{\Delta \Phi}{\Delta t}$$

- Ímã **parado** dentro da bobina: fluxo constante, **nenhuma tensão**.
- Ímã entrando: tensão num sentido. Saindo: no sentido oposto.
- Mais rápido: tensão maior. Mais voltas: tensão maior.

> [!DICA] No simulador [Indução](#/lab/inducao), arraste o ímã para dentro e para fora devagar e depois depressa. O gráfico de cima mostra o fluxo; o de baixo, a tensão: ela só aparece onde o fluxo está mudando, e é maior onde ele muda mais depressa (nas subidas e descidas mais inclinadas).

> [!EXEMPLO] Uma bobina de 200 voltas tem o fluxo passando de 0 a 0,002 Wb em 0,1 s: $\varepsilon = 200\times0{,}002/0{,}1 = 4$ V.

## 3. Lei de Lenz

Resposta do "Pense antes de ler": **repelir**. A corrente induzida cria um campo que **se opõe à variação** que a criou. Empurrando o norte do ímã para dentro, a bobina vira um norte daquele lado, empurrando de volta. Você precisa fazer força, e é essa força (trabalho) que vira a energia elétrica que acende a lâmpada.

> [!DEFINIÇÃO] **Lei de Lenz**: o sentido da corrente induzida é tal que seus efeitos se opõem à variação de fluxo que a produziu. É o que garante a conservação da energia: não existe energia elétrica de graça.

> [!EXEMPLO] **Freio magnético.** Um ímã caindo dentro de um tubo de cobre cai devagar: as correntes induzidas no tubo criam campos que freiam o ímã. Montanhas-russas e trens usam placas metálicas passando entre ímãs para frear sem contato e sem desgaste.

## 4. O gerador

Girar uma bobina dentro de um campo magnético muda continuamente o ângulo, e portanto o fluxo. A tensão induzida sobe, desce, troca de sinal e repete a cada volta: é uma **tensão alternada**, com a forma de uma senoide.

| Para mais tensão | Para mais frequência |
|---|---|
| girar mais rápido, mais voltas, ímãs mais fortes, bobina maior | girar mais rápido (ou usar mais pares de polos) |

Usinas hidrelétricas, térmicas, nucleares e eólicas usam geradores: o que muda é quem gira a turbina (água, vapor ou vento). Só os painéis solares produzem eletricidade sem girar nada.

> [!DICA] No simulador, modo "gerador", dobre a rotação: a tensão máxima e a frequência dobram.

## 5. Indução por toda parte

- **Carregador sem fio**: uma bobina na base recebe corrente alternada; o campo variável induz corrente numa bobina dentro do celular.
- **Fogão de indução**: o campo variável induz correntes no fundo da panela de ferro, que esquenta. O vidro do fogão não esquenta por si (só pelo contato com a panela).
- **Cartões por aproximação**: o leitor induz corrente na pequena bobina do cartão, que alimenta o chip.
- **Dínamo de bicicleta** e lanterna de manivela: geradores pequenos.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um ímã parado dentro de uma bobina:
- induz corrente constante
+ não induz tensão, porque o fluxo não muda
- induz corrente alternada
- queima a bobina
> Só a variação de fluxo induz.

? Mover o ímã mais depressa:
+ aumenta a tensão induzida
- diminui a tensão induzida
- não muda nada
- inverte sempre o sentido
> Proporcional à rapidez da variação.

? Pela lei de Lenz, a corrente induzida:
- ajuda o movimento do ímã
+ se opõe à variação que a criou
- não tem sentido definido
- sempre vai no sentido horário
> Garante a conservação da energia.

? Um gerador que gira uma bobina num campo magnético produz:
- corrente contínua
+ tensão alternada
- só calor
- campo elétrico constante
> O fluxo muda de sinal a cada meia volta.

? O fogão de indução esquenta a panela porque:
- tem uma resistência quente embaixo do vidro
+ o campo magnético variável induz correntes no fundo metálico da panela
- emite micro-ondas
- aquece o ar
> Correntes induzidas dissipam energia como calor.
```

## 6. Exercícios

**1.** Uma bobina de 50 voltas tem o fluxo variando de 0,01 Wb para 0,03 Wb em 0,2 s. Qual a tensão induzida?

<details>
<summary>Ver solução</summary>

$\varepsilon = 50 \times 0{,}02/0{,}2 = 5$ V.

</details>

**2.** Por que um ímã cai devagar dentro de um tubo de cobre, se o cobre não é atraído por ímãs?

<details>
<summary>Ver solução</summary>

Ao cair, o ímã muda o fluxo magnético nas paredes do tubo, que induzem correntes (correntes parasitas). Pela lei de Lenz, essas correntes criam campos que se opõem ao movimento: repelem o ímã por baixo e o puxam por cima. A energia da queda vira calor no tubo.

</details>

**3.** Uma lanterna de manivela fica mais difícil de girar quando a lâmpada está ligada. Explique.

<details>
<summary>Ver solução</summary>

Com a lâmpada ligada, o circuito está fechado e passa corrente induzida. Pela lei de Lenz, essa corrente cria uma força que se opõe ao giro. Com o circuito aberto, não há corrente e quase não há resistência. A força a mais que você faz é a energia que vira luz.

</details>
