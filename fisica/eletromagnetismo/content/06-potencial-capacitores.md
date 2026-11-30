# Potencial elétrico e capacitores

O que significa, exatamente, uma pilha de 1,5 V? E como o flash de uma câmera solta um clarão tão forte com uma pilha tão fraca? A resposta passa pelo **potencial elétrico**, a energia por carga, e pelo **capacitor**, um "reservatório" de carga que enche devagar e esvazia de uma vez.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **interpretar** o volt como energia por unidade de carga;
> - **calcular** carga e energia num capacitor;
> - **analisar** a carga e descarga de um capacitor pelo tempo característico RC.

> [!DICA] **De volta à espiral.** No capítulo 2, tensão era o "empurrão" e a analogia era a diferença de altura da água. Aqui essa diferença de altura vira energia por carga, assim como no livro de Mecânica a altura virava energia potencial.

> [!INTUIÇÃO] **Pense antes de ler.** Ao ligar um capacitor descarregado numa bateria, a corrente começa forte e vai diminuindo até parar. Por que ela não fica constante? Guarde para a seção 3.

## 1. Potencial e tensão

Levar uma carga positiva para perto de outra carga positiva exige trabalho, como levantar uma pedra exige trabalho contra a gravidade. Essa energia fica guardada e volta quando a carga é solta.

> [!DEFINIÇÃO] **Diferença de potencial** (tensão) entre dois pontos é a energia que cada coulomb de carga ganha ou perde ao ir de um ponto ao outro:
> $$U = \frac{E}{q}$$
> 1 volt = 1 joule por coulomb.

> [!EXEMPLO] Uma bateria de 12 V dá 12 J de energia a cada coulomb que passa por ela. Se 50 C passarem (uns 4 A durante 12,5 s), ela entrega 600 J.

Uma unidade de energia muito usada na física atômica vem daqui: o **elétron-volt** (eV), a energia que um elétron ganha ao atravessar 1 V: $1{,}6\times10^{-19}$ J.

## 2. O capacitor

> [!DEFINIÇÃO] **Capacitor** é um par de condutores (as "placas") separados por um isolante. Ligado a uma tensão, acumula carga $+Q$ numa placa e $-Q$ na outra. A carga é proporcional à tensão:
> $$Q = C\,U$$
> $C$ é a **capacitância**, em farads (F). Capacitores comuns têm microfarads (µF).

A energia guardada é

$$E = \frac{C\,U^2}{2}$$

> [!EXEMPLO] Um capacitor de 500 µF carregado com 9 V guarda $Q = 500\times10^{-6}\times9 = 4{,}5$ mC e $E = 500\times10^{-6}\times81/2 \approx 20$ mJ.

## 3. Carregar e descarregar

Ligado a uma bateria através de uma resistência $R$, o capacitor não enche de uma vez.

Resposta do "Pense antes de ler": no começo, o capacitor está vazio e não empurra de volta, e a corrente é a máxima, $U/R$. À medida que as placas se carregam, a tensão do próprio capacitor se opõe à da bateria; a diferença que sobra para empurrar diminui, e a corrente também. Quando a tensão do capacitor iguala a da bateria, a corrente para.

O ritmo é dado pelo **tempo característico**:

$$\tau = R\,C$$

| Tempo | Carga do capacitor |
|---|---|
| $1\,RC$ | 63% |
| $2\,RC$ | 86% |
| $3\,RC$ | 95% |
| $5\,RC$ | 99% (praticamente cheio) |

A descarga segue o mesmo ritmo ao contrário: depois de $RC$, sobram 37%.

> [!DICA] No simulador [Capacitor](#/lab/capacitor), carregue e descarregue, depois dobre $R$ ou $C$: tudo fica duas vezes mais lento. Ligue "mostrar números" para ver as marcas de 1, 2 e 3 vezes RC nos gráficos.

## 4. Capacitores no dia a dia

- **Flash de câmera**: a pilha carrega um capacitor devagar (segundos) e ele descarrega numa lâmpada em milésimos de segundo, com potência muito maior que a que a pilha daria.
- **Desfibrilador**: um capacitor carregado a milhares de volts descarrega pelo peito em alguns milésimos de segundo para fazer o coração voltar ao ritmo.
- **Tela de toque**: o dedo, condutor, muda a capacitância de pequenos capacitores da tela, e o celular localiza o toque.
- **Fontes e carregadores**: capacitores suavizam a tensão, guardando carga nos picos e soltando nos vales.

> [!ATENÇÃO] Capacitores grandes podem continuar carregados com o aparelho desligado da tomada. Por isso não se abre fonte de TV, micro-ondas ou desfibrilador.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? 1 volt corresponde a:
+ 1 joule de energia por coulomb de carga
- 1 ampère por segundo
- 1 watt por ohm
- 1 coulomb por segundo
> Tensão é energia por carga.

? Um capacitor de 100 µF ligado a 12 V guarda uma carga de:
- 12 C
+ 1,2 mC
- 100 C
- 8,3 µC
> Q = C U.

? Na carga de um capacitor, a corrente:
- é constante
+ começa máxima e diminui até zero
- começa zero e aumenta
- oscila
> A tensão do capacitor se opõe à da bateria.

? Com R = 10 kΩ e C = 100 µF, o tempo característico é:
+ 1 s
- 10 s
- 0,1 s
- 1 000 s
> τ = R C.

? Depois de um tempo igual a RC, o capacitor está carregado com cerca de:
- 37%
- 50%
+ 63%
- 100%
> 1 − e⁻¹ ≈ 0,63.
```

## 5. Exercícios

**1.** Quanta energia guarda um capacitor de 2 000 µF carregado a 12 V?

<details>
<summary>Ver solução</summary>

$E = 2\,000\times10^{-6}\times144/2 = 0{,}144$ J.

</details>

**2.** Um desfibrilador guarda 200 J num capacitor de 100 µF. Qual a tensão?

<details>
<summary>Ver solução</summary>

$U = \sqrt{2E/C} = \sqrt{400/10^{-4}} = 2\,000$ V.

</details>

**3.** Um flash precisa de pelo menos 95% de carga. Com $R = 5$ kΩ e $C = 200$ µF, quanto tempo é preciso esperar entre fotos?

<details>
<summary>Ver solução</summary>

$\tau = 5\,000 \times 200\times10^{-6} = 1$ s. Para 95%, cerca de $3\tau$: uns **3 segundos**.

</details>
