# Maxwell e as ondas eletromagnéticas

Em 1865, o escocês James Clerk Maxwell reuniu tudo o que se sabia de eletricidade e magnetismo em poucas equações. Ao resolvê-las, encontrou algo inesperado: ondas de campo elétrico e magnético que se propagam sozinhas, com uma velocidade que ele calculou a partir de medidas feitas com ímãs e capacitores. O número que saiu foi a **velocidade da luz**. A luz era uma onda eletromagnética.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **explicar** como campos elétricos e magnéticos variáveis se sustentam mutuamente;
> - **relacionar** frequência, comprimento de onda e energia ao longo do espectro;
> - **analisar** aplicações e riscos de cada faixa do espectro.

> [!DICA] **De volta à espiral.** No capítulo 9, corrente gerava campo magnético. No 10, campo magnético variável gerava campo elétrico. Maxwell completou o círculo. No livro de Oscilações e ondas, $v = \lambda f$ valia para qualquer onda; aqui vale com $v = c$.

> [!INTUIÇÃO] **Pense antes de ler.** Ondas de rádio, luz e raios X: qual é mais rápida no vácuo? Guarde para a seção 2.

## 1. O círculo que se fecha

Maxwell percebeu que faltava uma peça: assim como um campo magnético variável cria campo elétrico (Faraday), um **campo elétrico variável cria campo magnético**. Com as duas peças:

1. elétrons oscilando numa antena criam um campo elétrico variável;
2. esse campo elétrico variável cria um campo magnético variável;
3. que cria um campo elétrico variável um pouco mais adiante;
4. e assim por diante: a perturbação se afasta da antena por conta própria, sem precisar de meio.

Os campos elétrico e magnético da onda são **perpendiculares** entre si e à direção de propagação: a onda eletromagnética é **transversal**.

> [!DICA] No simulador [Onda eletromagnética](#/lab/ondaem), veja os elétrons subindo e descendo na antena, o campo elétrico (amarelo) e o magnético (azul) avançando, e os elétrons da antena receptora passando a balançar no mesmo ritmo.

## 2. A velocidade da luz calculada

Das equações de Maxwell sai a velocidade da onda:

$$c = \frac{1}{\sqrt{\mu_0\,\varepsilon_0}} \approx 3{,}00\times10^8\ \text{m/s}$$

$\mu_0$ e $\varepsilon_0$ são constantes medidas em laboratório com ímãs, correntes e capacitores. Que a combinação delas dê exatamente a velocidade da luz, medida antes por astrônomos e por experimentos com espelhos, foi uma das grandes surpresas da história da física.

Resposta do "Pense antes de ler": **todas têm a mesma velocidade** no vácuo, 300 000 km/s. O que muda é a frequência e, com ela, o comprimento de onda ($\lambda = c/f$). Em 1888, Heinrich Hertz produziu e detectou ondas de rádio em laboratório e confirmou a teoria.

## 3. O espectro eletromagnético

| Faixa | Frequência típica | Comprimento de onda | Usos e fontes |
|---|---|---|---|
| rádio (AM, FM, TV) | kHz a centenas de MHz | km a m | rádio, TV aberta |
| micro-ondas | GHz | cm a mm | celular, Wi-Fi, forno, radar, satélites |
| infravermelho | $10^{12}$ a $4\times10^{14}$ Hz | mm a 0,75 µm | calor, controle remoto, câmeras térmicas |
| luz visível | $4$ a $7{,}5\times10^{14}$ Hz | 750 a 400 nm | visão, fotossíntese |
| ultravioleta | até $10^{16}$ Hz | 400 a 10 nm | bronzeado, esterilização |
| raios X | $10^{16}$ a $10^{19}$ Hz | nm a pm | radiografia, tomografia |
| raios gama | acima de $10^{19}$ Hz | menos de pm | radioterapia, núcleos atômicos |

A luz visível é uma faixa estreita: de toda a régua, nossos olhos veem menos de uma oitava.

> [!EXEMPLO] Uma rádio FM em 100 MHz: $\lambda = 3\times10^8/10^8 = 3$ m. Por isso antenas de FM têm dezenas de centímetros a metros. O Wi-Fi em 2,4 GHz: $\lambda = 12{,}5$ cm, e as antenas dos roteadores são pequenas.

## 4. Energia e radiação ionizante

A luz também se comporta como pacotes de energia, os **fótons**, com energia proporcional à frequência: $E = h\,f$ (assunto do livro de Física Moderna). Por isso:

- ondas de rádio, micro-ondas, infravermelho e luz visível têm fótons de **pouca energia**: podem aquecer, mas não arrancam elétrons dos átomos;
- a partir do **ultravioleta**, os fótons têm energia para quebrar ligações químicas e, nos raios X e gama, para arrancar elétrons: é a **radiação ionizante**, que pode danificar o DNA.

> [!ATENÇÃO] A palavra "radiação" vale para todo o espectro, mas o risco não é o mesmo. Protetor solar contra UV, avental de chumbo nos raios X e limite de dose em radioterapia têm motivo. Já as ondas de celular e Wi-Fi não são ionizantes; os limites de exposição definidos pelas agências de saúde são baseados no aquecimento dos tecidos, e os aparelhos operam abaixo deles. O capítulo 13 volta a esse assunto.

> [!DICA] **Ponte com Física Moderna.** Veja [O efeito fotoelétrico](../moderna/#/teoria/fotoeletrico): a luz arranca elétrons de um metal só acima de uma certa frequência, não importa a intensidade.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A peça que Maxwell acrescentou foi:
- o ímã gera corrente
+ um campo elétrico variável gera campo magnético
- a carga elétrica se conserva
- o elétron tem carga negativa
> Isso fecha o ciclo e permite a onda.

? No vácuo, a mais rápida é:
- a onda de rádio
- a luz visível
- o raio X
+ todas têm a mesma velocidade
> c = 300 000 km/s.

? Uma onda eletromagnética de 1 GHz tem comprimento de onda de:
- 3 m
+ 30 cm
- 3 cm
- 300 m
> λ = c/f.

? Qual destas faixas é ionizante?
- rádio
- micro-ondas
- infravermelho
+ raios X
> Fótons com energia para arrancar elétrons.

? Quem produziu e detectou ondas de rádio em laboratório pela primeira vez, confirmando Maxwell?
+ Heinrich Hertz
- Michael Faraday
- Isaac Newton
- Hans Christian Ørsted
> Em 1888.
```

## 5. Exercícios

**1.** Qual o comprimento de onda de uma rádio AM em 1 000 kHz?

<details>
<summary>Ver solução</summary>

$\lambda = 3\times10^8/10^6 = 300$ m.

</details>

**2.** A luz vermelha tem $\lambda = 700$ nm. Qual a frequência?

<details>
<summary>Ver solução</summary>

$f = 3\times10^8/700\times10^{-9} \approx 4{,}3\times10^{14}$ Hz.

</details>

**3.** Um sinal de rádio vai da Terra até a Lua (384 000 km) e volta. Quanto tempo leva?

<details>
<summary>Ver solução</summary>

Ida e volta: 768 000 km. $t = 768\,000/300\,000 \approx 2{,}6$ s. Era o atraso nas conversas com os astronautas na Lua.

</details>
