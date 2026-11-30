# Calor latente e curvas de aquecimento

No capítulo 4 a temperatura parava enquanto o gelo derretia e enquanto a água fervia. Agora vamos medir quanta energia se "esconde" nesses patamares e desenhar a curva completa, do gelo ao vapor.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** o calor de uma mudança de estado com $Q = m\,L$;
> - **construir** e interpretar a curva de aquecimento da água;
> - **resolver** problemas que combinam calor sensível e latente.

> [!DICA] **De volta à espiral.** No capítulo 4 você viu, em palavras, que o calor latente desmancha ligações sem mudar a temperatura. No capítulo 5, aprendeu $Q = m\,c\,\Delta T$. Aqui as duas ideias se juntam.

> [!INTUIÇÃO] **Pense antes de ler.** No mesmo fogo, o que demora mais: levar 1 kg de água de 0 °C a 100 °C, ou ferver toda essa água depois que ela chega a 100 °C? Quantas vezes mais? Guarde para a seção 2.

## 1. A fórmula do calor latente

$$Q = m\,L$$

$L$ é o **calor latente** da mudança de estado: a energia por quilograma.

| Mudança (água) | Calor latente |
|---|---|
| fusão do gelo (0 °C) | $L_f = 334\,000$ J/kg |
| vaporização da água (100 °C) | $L_v = 2\,256\,000$ J/kg |

No caminho inverso (solidificação, condensação), o mesmo valor é **liberado**.

> [!EXEMPLO] Derreter 500 g de gelo a 0 °C: $Q = 0{,}5 \times 334\,000 = 167\,000$ J. A mesma energia aqueceria esses 500 g de água de 0 °C a 80 °C.

## 2. A curva de aquecimento

Vamos levar 1 kg de gelo de −20 °C a vapor a 120 °C, fornecendo energia num ritmo constante:

| Trecho | O que acontece | Energia (1 kg) |
|---|---|---|
| 1 | gelo esquenta de −20 °C a 0 °C | $1 \times 2\,100 \times 20 = 42$ kJ |
| 2 | gelo derrete a 0 °C | $1 \times 334\,000 = 334$ kJ |
| 3 | água esquenta de 0 °C a 100 °C | $1 \times 4\,186 \times 100 \approx 419$ kJ |
| 4 | água ferve a 100 °C | $1 \times 2\,256\,000 \approx 2\,256$ kJ |
| 5 | vapor esquenta de 100 °C a 120 °C | $1 \times 2\,010 \times 20 \approx 40$ kJ |

Resposta do "Pense antes de ler": ferver toda a água gasta uns **5,4 vezes** mais energia que levá-la de 0 °C a 100 °C ($2\,256/419$). Num fogão de 1 500 W bem aproveitado, esquentar leva uns 5 minutos; evaporar tudo, uns 25.

No gráfico de temperatura contra tempo, os trechos 2 e 4 são **planos**, e o 4 é de longe o mais comprido. As inclinações dos trechos 1, 3 e 5 dependem do calor específico: o trecho da água líquida é o menos inclinado, porque a água tem o maior $c$.

> [!DICA] No simulador [Aquecimento e misturas](#/lab/aquecimento), ligue "mostrar números" e compare a duração prevista dos patamares com a do gráfico. Dobre a massa: tudo dobra de duração.

## 3. Problemas com gelo

Quando há gelo numa mistura, primeiro é preciso saber se ele derrete todo.

> [!EXEMPLO] **Gelo no refrigerante.** 200 g de refrigerante (trate como água) a 25 °C recebem 50 g de gelo a 0 °C. O gelo derrete todo?
> - Calor para derreter o gelo: $0{,}05 \times 334\,000 = 16\,700$ J.
> - Calor que o refrigerante pode dar até chegar a 0 °C: $0{,}2 \times 4\,186 \times 25 = 20\,930$ J.
> Sobra energia: o gelo derrete todo. A temperatura final sai do balanço completo:
> $$0{,}2 \times 4\,186 \times (25 - T_f) = 16\,700 + 0{,}05 \times 4\,186 \times T_f$$
> $$T_f \approx 4{,}0\ \text{°C}$$

> [!ATENÇÃO] O passo mais esquecido: o gelo derretido vira água a 0 °C e **ainda precisa esquentar** até a temperatura final. Por isso aparece o termo $0{,}05 \times 4\,186 \times T_f$.

## 4. Por que o suor funciona tão bem

Evaporar 1 g de suor tira uns 2 400 J do corpo (o calor latente perto de 35 °C é um pouco maior que a 100 °C). Uma pessoa que sua 1 litro numa hora de exercício perde por evaporação cerca de 2 400 kJ, ou 670 W de resfriamento, quando o suor evapora de fato. Em ar muito úmido o suor escorre sem evaporar, e esse resfriamento quase desaparece: é por isso que o calor úmido é mais perigoso.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Quanto calor é necessário para derreter 2 kg de gelo a 0 °C?
- 334 kJ
+ 668 kJ
- 167 kJ
- 2 256 kJ
> Q = 2 × 334 000.

? Na curva de aquecimento da água, o patamar mais longo é:
- o da fusão
+ o da ebulição
- o do gelo esquentando
- os dois patamares duram igual
> L de vaporização é quase 7 vezes o de fusão.

? Num patamar da curva de aquecimento, o calor recebido serve para:
- aumentar a temperatura
+ mudar o estado, sem mudar a temperatura
- diminuir a massa
- nada
> Calor latente.

? Num problema de mistura com gelo, o passo mais esquecido é:
- converter gramas em quilogramas
+ aquecer a água que veio do gelo derretido até a temperatura final
- somar 273
- multiplicar por L duas vezes
> O gelo vira água a 0 °C.

? O calor úmido é mais perigoso porque:
+ o suor evapora pouco e o corpo perde a principal forma de se resfriar
- o ar úmido é mais quente
- a água do ar entra na pele
- a umidade aumenta o calor específico do corpo
> Sem evaporação, não há calor latente saindo.
```

## 5. Exercícios

**1.** Quanto tempo uma chaleira de 2 000 W leva para evaporar 0,5 kg de água que já está fervendo? (Suponha que toda a energia vá para a água.)

<details>
<summary>Ver solução</summary>

$Q = 0{,}5 \times 2\,256\,000 = 1\,128\,000$ J. Tempo: $1\,128\,000/2\,000 = 564$ s, cerca de 9,4 minutos.

</details>

**2.** Quanta energia é preciso para transformar 1 kg de gelo a −10 °C em água a 30 °C?

<details>
<summary>Ver solução</summary>

Gelo de −10 a 0: $2\,100 \times 10 = 21$ kJ. Fusão: 334 kJ. Água de 0 a 30: $4\,186 \times 30 \approx 126$ kJ. Total: cerca de **481 kJ**.

</details>

**3.** Por que uma queimadura com 10 g de vapor a 100 °C é muito pior que com 10 g de água a 100 °C?

<details>
<summary>Ver solução</summary>

Ao encostar na pele, o vapor condensa e libera $0{,}01 \times 2\,256\,000 \approx 22\,600$ J antes mesmo de começar a esfriar. A água a 100 °C esfriando até 37 °C libera só $0{,}01 \times 4\,186 \times 63 \approx 2\,600$ J. O vapor entrega quase 10 vezes mais energia à pele.

</details>
