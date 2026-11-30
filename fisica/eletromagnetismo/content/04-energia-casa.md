# Energia elétrica em casa e segurança

Na conta de luz não aparece "corrente" nem "tensão": aparece **energia**, em quilowatts-hora. E o que torna a eletricidade perigosa não é a "força" da tomada, mas a corrente que atravessa o corpo. Este capítulo, ainda sem contas, conecta a física aos aparelhos de casa e à segurança.

> [!DICA] **Volta 1 · Lembrar e entender.** Ao terminar, você vai conseguir:
> - **comparar** aparelhos pela potência e entender o que é consumo;
> - **explicar** para que servem o disjuntor, o fio terra e o DR;
> - **descrever** o que acontece num choque elétrico e como evitá-lo.

> [!DICA] **De volta à espiral.** No capítulo 2, a energia dos elétrons virava calor e luz ao atravessar uma resistência. Aqui você vê quanto dessa energia cada aparelho usa.

> [!INTUIÇÃO] **Pense antes de ler.** Passarinhos pousam em fios de alta tensão e nada acontece. Uma pessoa que encosta no mesmo fio, com os pés no chão, morre. Qual a diferença? Guarde para a seção 4.

## 1. Potência: a "fome" de cada aparelho

> [!DEFINIÇÃO] **Potência** é a energia que um aparelho usa por segundo. Mede-se em **watts** (W). Um aparelho de 1 000 W usa 1 000 joules a cada segundo.

| Aparelho | Potência típica |
|---|---|
| carregador de celular | 5 a 20 W |
| lâmpada LED | 7 a 12 W |
| televisão | 60 a 150 W |
| geladeira (enquanto o motor funciona) | 100 a 200 W |
| ar-condicionado pequeno | 800 a 1 500 W |
| ferro de passar | 1 000 W |
| micro-ondas | 1 000 a 1 500 W |
| chuveiro elétrico | 4 500 a 7 500 W |

Aparelhos que **esquentam** alguma coisa (chuveiro, ferro, forno, aquecedor) são os mais "famintos".

## 2. Consumo: potência vezes tempo

A conta de luz cobra a **energia**: potência multiplicada pelo tempo de uso. A unidade da conta é o **quilowatt-hora** (kWh): a energia de um aparelho de 1 000 W ligado por 1 hora.

> [!EXEMPLO] Um chuveiro de 5 500 W usado 30 minutos por dia: 2,75 kWh por dia, uns 80 kWh por mês. Uma lâmpada LED de 10 W acesa 5 horas por dia: 1,5 kWh por mês. O banho de um mês equivale a mais de 50 lâmpadas.

Na casa, a geladeira tem potência baixa, mas fica ligada o dia todo (o motor liga e desliga sozinho), e por isso aparece bastante na conta.

> [!DICA] No simulador [Circuitos](#/lab/circuito), modo "a casa e o disjuntor", ligue os aparelhos e veja a potência total e o consumo estimado do mês.

## 3. Proteções da instalação

| Dispositivo | O que faz |
|---|---|
| **disjuntor** | desliga o circuito quando a corrente passa de um limite, evitando que os fios esquentem e peguem fogo |
| **fio terra** | liga a carcaça metálica dos aparelhos ao solo; se um fio interno encostar na carcaça, a corrente vai para a terra e o disjuntor desarma |
| **DR** (diferencial residual) | compara a corrente que vai e a que volta; se falta um pouquinho (fugindo, por exemplo, por uma pessoa), desliga em milissegundos |

> [!ATENÇÃO] O disjuntor protege os **fios**, não as pessoas: ele só desarma com correntes muito maiores que as que matam. Quem protege as pessoas é o **DR**, obrigatório pela norma brasileira em banheiros, cozinhas, áreas de serviço e áreas externas.

## 4. Choque elétrico

O que causa o dano é a **corrente** que atravessa o corpo. Ela depende da tensão e da resistência do caminho. Pele seca tem resistência alta; pele molhada ou suada, muito menor.

| Corrente pelo corpo (alternada, 60 Hz) | Efeito aproximado |
|---|---|
| cerca de 1 mA | formigamento |
| 10 a 20 mA | contração muscular: pode não conseguir soltar o fio |
| acima de 30 a 50 mA | risco de fibrilação do coração |
| ampères | queimaduras graves |

Resposta do "Pense antes de ler": para haver corrente, é preciso um **caminho** entre dois pontos com tensões diferentes. O passarinho toca um fio só, com os dois pés quase no mesmo ponto: não há diferença de tensão entre eles e nenhuma corrente passa pelo corpo. A pessoa no chão fecha o caminho entre o fio e a terra, e a corrente atravessa o corpo.

> [!ATENÇÃO] Regras básicas:
> - nunca mexa em instalações com o disjuntor ligado nem com mãos ou pés molhados;
> - não use aparelhos elétricos dentro da banheira ou com o corpo molhado;
> - nunca solte pipa perto da rede elétrica nem tente recuperar uma pipa presa nos fios;
> - em caso de choque, **não toque na pessoa**: desligue o disjuntor ou afaste o fio com algo seco e isolante, e chame socorro (SAMU, 192).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual destes aparelhos costuma ter a maior potência numa casa?
- geladeira
- televisão
+ chuveiro elétrico
- carregador de celular
> Aparelhos que esquentam água gastam muito.

? 1 kWh é:
+ a energia de um aparelho de 1 000 W ligado por 1 hora
- a potência de mil lâmpadas
- a corrente de mil ampères
- a tensão da tomada
> Potência vezes tempo.

? O disjuntor serve principalmente para:
- proteger as pessoas de choques
+ desligar o circuito quando a corrente é alta demais para os fios
- economizar energia
- estabilizar a tensão
> Protege a instalação.

? O que mais protege uma pessoa contra choques na instalação?
- o disjuntor comum
+ o DR (diferencial residual)
- a lâmpada LED
- o medidor de luz
> Ele percebe a corrente que foge.

? O passarinho no fio de alta tensão não leva choque porque:
- é muito leve
- tem penas isolantes
+ não há diferença de tensão entre seus pés, então não passa corrente pelo corpo
- o fio está desligado
> Precisa haver um caminho entre tensões diferentes.
```

## 5. Para explicar com suas palavras

**1.** Por que tomar choque com a mão molhada é mais perigoso?

<details>
<summary>Ver solução</summary>

A água com sais da pele reduz muito a resistência do corpo. Com a mesma tensão, passa uma corrente muito maior, e é a corrente que causa o dano.

</details>

**2.** Por que a geladeira, com potência baixa, pesa na conta de luz?

<details>
<summary>Ver solução</summary>

Porque fica ligada o dia inteiro. O consumo é potência vezes tempo: 150 W funcionando, digamos, 10 horas por dia somam 1,5 kWh por dia, uns 45 kWh por mês.

</details>

**3.** Seu chuveiro desarma o disjuntor toda vez que alguém liga o micro-ondas. O que está acontecendo?

<details>
<summary>Ver solução</summary>

Os dois estão no mesmo circuito, e a soma das correntes passa do limite do disjuntor. A solução segura é separar os circuitos ou adequar fiação e disjuntor com um eletricista, nunca trocar por um disjuntor maior sem trocar os fios.

</details>
