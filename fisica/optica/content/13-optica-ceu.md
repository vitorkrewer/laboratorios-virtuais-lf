# Lasers, fibras e a óptica do céu

Este capítulo junta tudo o que veio antes para analisar fenômenos e tecnologias do dia a dia: por que o céu é azul e o pôr do sol vermelho, de onde vêm os halos em volta do Sol, como um laser é diferente de uma lanterna e como a luz carrega a internet. No fim, avaliamos riscos reais: lasers apontados para olhos e aviões.

> [!DICA] **Volta 3 · Analisar e avaliar.** Ao terminar, você vai conseguir:
> - **analisar** a cor do céu, das nuvens e do pôr do sol pelo espalhamento da luz;
> - **explicar** o que torna a luz do laser especial;
> - **avaliar** riscos e usos seguros de lasers.

> [!DICA] **De volta à espiral.** No capítulo 3, gotas de chuva separavam cores por refração. No capítulo 10, a coerência explicava franjas. No capítulo 6, a reflexão total prendia a luz numa fibra. Aqui essas peças se juntam fora do laboratório.

> [!INTUIÇÃO] **Pense antes de ler.** Se o ar espalha mais a luz de comprimento de onda curto, e o violeta é mais curto que o azul, por que o céu não é violeta? Guarde para a seção 1.

## 1. Por que o céu é azul

As moléculas do ar (nitrogênio e oxigênio) são muito menores que o comprimento de onda da luz. Quando a luz do Sol passa por elas, uma pequena parte é **espalhada** para todos os lados. Esse espalhamento por partículas minúsculas, chamado **espalhamento de Rayleigh**, depende muito da cor:

$$\text{espalhamento} \propto \frac{1}{\lambda^4}$$

> [!EXEMPLO] Comparando azul-violeta (400 nm) com vermelho (700 nm): $(700/400)^4 \approx 9{,}4$. A luz de 400 nm é espalhada cerca de 9 vezes mais.

Olhando para qualquer ponto do céu longe do Sol, você vê luz que foi espalhada pelo ar até você, rica em comprimentos de onda curtos: o céu parece **azul**. Sem atmosfera, como na Lua, o céu é preto mesmo de dia.

Resposta do "Pense antes de ler": há três motivos juntos. O Sol emite menos violeta que azul; parte do violeta é absorvida no alto da atmosfera; e o olho é bem menos sensível ao violeta. A mistura espalhada estimula os cones (capítulo 4) de um jeito que o cérebro interpreta como azul-claro.

### Pôr do sol e nuvens

- **Pôr do sol vermelho:** perto do horizonte, a luz do Sol atravessa muito mais ar até chegar a você. O azul vai sendo espalhado para os lados pelo caminho, e o que sobra no feixe direto é amarelo, laranja e vermelho. Poeira e fumaça reforçam o efeito.
- **Lua vermelha no eclipse:** a única luz que chega à Lua dentro da sombra da Terra passou rasante pela atmosfera, que a desviou por refração e tirou o azul: é a luz de todos os pores do sol da Terra ao mesmo tempo.
- **Nuvens brancas:** gotas de água são muito maiores que as moléculas e espalham todas as cores quase por igual. O resultado é branco, ou cinza quando a nuvem é tão grossa que pouca luz a atravessa.

## 2. Halos, arco-íris e outros fenômenos

- **Halo de 22°:** um anel em volta do Sol ou da Lua, quando há nuvens altas e finas de cristais de gelo. Os cristais são prismas hexagonais, e a luz que passa por duas faces alternadas sai desviada de no mínimo 22°, acumulando-se nesse ângulo. O anel é avermelhado por dentro.
- **Arco-íris:** já visto no capítulo 3, a cerca de 42° do ponto oposto ao Sol.
- **Céu polarizado:** a luz espalhada a 90° do Sol é fortemente polarizada (capítulo 12). Fotógrafos usam filtros polarizadores para escurecer o céu e destacar nuvens.
- **Miragens e estrelas cintilando:** camadas de ar com temperaturas diferentes refratam a luz de forma variável. Estrelas, que são pontos, cintilam; planetas, que são discos pequenos, cintilam menos.

## 3. O laser

A palavra é uma sigla em inglês para "amplificação de luz por emissão estimulada de radiação". Num laser, átomos ou moléculas são excitados e, ao serem atingidos por um fóton, emitem outro fóton **idêntico**, na mesma direção, cor e fase. Espelhos nas pontas fazem a luz ir e voltar, multiplicando o efeito.

| | Lâmpada comum | Laser |
|---|---|---|
| Cores | muitas | praticamente uma só |
| Direção | todas | um feixe estreito, que quase não abre |
| Fase (coerência) | desordenada | organizada |
| Concentração de energia | baixa | altíssima |

Essas propriedades explicam os usos: leitura de códigos de barras, medidas de distância (inclusive até a Lua, com refletores deixados por astronautas), cirurgias nos olhos, corte de metais, impressoras e, acima de tudo, comunicação. A ideia de que a luz vem em pacotes de energia, os fótons, é contada em [efeito fotoelétrico](../moderna/#/teoria/fotoeletrico).

## 4. A internet é feita de luz

Quase todo o tráfego de dados entre cidades e continentes viaja em **fibras ópticas** (capítulo 6), como pulsos de luz de laser no infravermelho próximo (por volta de 1 550 nm, onde o vidro é mais transparente). Ligar e desligar o laser bilhões de vezes por segundo codifica os bits. E mais: dezenas de lasers de cores ligeiramente diferentes podem dividir a mesma fibra sem se misturar, separados na chegada por redes de difração (capítulo 11). Uma única fibra carrega mais de um terabit por segundo.

## 5. Avaliar: segurança com lasers

Um laser concentra a luz num feixe estreito, e o olho, que é uma lente convergente (capítulo 8), concentra ainda mais esse feixe num ponto minúsculo da retina. Uma potência que parece pequena pode queimar a retina numa fração de segundo, sem dor.

> [!ATENÇÃO] Regras de segurança:
> - Nunca aponte um laser para os olhos de pessoas ou animais, nem para superfícies espelhadas.
> - Nunca aponte lasers para aviões, helicópteros ou motoristas: o clarão na cabine ofusca os pilotos num momento crítico do voo. Em muitos países, inclusive no Brasil, isso pode ser enquadrado como crime de expor aeronave a perigo.
> - Apontadores para aulas costumam ter menos de 5 mW, muitas vezes menos de 1 mW. Lasers vendidos pela internet como "apontadores" muitas vezes têm potência bem maior que a anunciada e, em potências altas, queimam a retina mesmo por reflexo.
> - Óculos escuros comuns **não** protegem de laser.

> [!EXEMPLO] Avalie: um vídeo mostra alguém estourando balões com um "apontador laser" comprado na internet. A pessoa diz que é seguro "porque é só luz". O argumento falha: se o feixe tem energia para aquecer e estourar a borracha, tem energia de sobra para lesar a retina, que é muito mais sensível e recebe o feixe concentrado ainda mais pelo cristalino.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O céu é azul porque:
- reflete o azul dos oceanos
+ o ar espalha muito mais os comprimentos de onda curtos
- o oxigênio é um gás azul
- o Sol emite principalmente azul
> Espalhamento de Rayleigh, proporcional a 1/λ⁴.

? No pôr do sol, o Sol fica avermelhado porque:
+ a luz atravessa muito ar e perde o azul pelo caminho
- ele esfria no fim do dia
- a Terra filtra o vermelho
- a luz refrata no oceano
> O feixe direto fica com o que não foi espalhado.

? Nuvens são brancas porque:
- são feitas de gelo branco
+ gotas grandes espalham todas as cores quase por igual
- refletem o chão
- absorvem o azul
> O espalhamento por partículas grandes depende pouco da cor.

? Uma característica da luz do laser é:
- ser sempre vermelha
+ ser praticamente de uma só cor, direcional e coerente
- não ter energia
- espalhar em todas as direções
> Os fótons emitidos por emissão estimulada são idênticos.

? Um laser forte é perigoso para a retina principalmente porque:
- é invisível
+ o próprio olho concentra o feixe num ponto minúsculo da retina
- tem raios X
- é mais rápido que a luz comum
> O cristalino focaliza o feixe paralelo num ponto.
```

## 6. Exercícios

**1.** Quantas vezes a luz de 450 nm é mais espalhada pelo ar do que a de 650 nm?

<details>
<summary>Ver solução</summary>

$(650/450)^4 = 1{,}444^4 \approx$ **4,4 vezes**.

</details>

**2.** Em Marte, a poeira fina e avermelhada no ar deixa o céu cor de caramelo de dia, mas o pôr do sol fica azulado. Use as ideias do capítulo para propor uma explicação.

<details>
<summary>Ver solução</summary>

A poeira marciana tem grãos de tamanho comparável ao comprimento de onda e absorve mais o azul; o que é espalhado em todas as direções fica avermelhado. Já o espalhamento dessas partículas favorece a luz azul na direção quase igual à do feixe, então perto do Sol poente aparece um brilho azulado. O ponto principal: o tamanho e o material das partículas mudam a cor do céu.

</details>

**3.** Um sinal leva quanto tempo para atravessar um cabo submarino de 6 000 km, com índice 1,47?

<details>
<summary>Ver solução</summary>

$v = 300\,000/1{,}47 \approx 204\,000$ km/s. $t = 6\,000/204\,000 \approx$ **0,029 s**, cerca de 30 milissegundos.

</details>
