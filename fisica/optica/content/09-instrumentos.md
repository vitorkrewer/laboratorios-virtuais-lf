# Lupa, câmera, microscópio e telescópio

Com uma ou duas lentes, a humanidade passou a ver células e luas de Júpiter. Este capítulo usa a equação das lentes para entender os instrumentos ópticos mais importantes e responde a uma pergunta que muita gente erra: o que faz um telescópio ser "bom" não é o aumento.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** o aumento de uma lupa, de um microscópio e de um telescópio;
> - **explicar** o papel da objetiva e da ocular;
> - **comparar** instrumentos pela abertura, e não só pelo aumento.

> [!DICA] **De volta à espiral.** No capítulo 7, a lente convergente dava imagem real (câmera, projetor) ou virtual ampliada (lupa). Os instrumentos combinam essas duas funções: uma lente forma uma imagem real, outra a examina como lupa.

> [!INTUIÇÃO] **Pense antes de ler.** Um anúncio oferece um telescópio pequeno, de 6 cm de diâmetro, com "aumento de 600 vezes". Vale a pena? Guarde para a seção 4.

## 1. O que importa é o ângulo

O tamanho com que vemos algo depende do **ângulo** que ele ocupa no campo de visão. Uma moeda a 1 m e a Lua ocupam ângulos parecidos. Para ver detalhes, ou aproximamos o objeto (até o ponto próximo, uns 25 cm) ou usamos um instrumento que aumente o ângulo.

> [!DEFINIÇÃO] **Aumento angular** $M$: quantas vezes o ângulo visto pelo instrumento é maior que o ângulo visto a olho nu nas melhores condições.

## 2. Lupa

Com o objeto no foco da lupa, a imagem virtual vai para o infinito e o olho a vê relaxado. O aumento, comparado com o objeto visto a 25 cm, é

$$M = \frac{25 \text{ cm}}{f}$$

> [!EXEMPLO] Lupa de $f = 5$ cm: $M = 25/5 = 5\times$. Lupas de joalheiro, com $f$ de uns 2,5 cm, dão 10×. Lupas simples raramente passam de 20×, porque lentes muito curvas distorcem.

> [!DICA] No simulador [Lentes e olho](#/lab/lentes), com a convergente, ponha o objeto um pouco dentro da distância focal: a imagem virtual fica grande e distante.

## 3. Câmera fotográfica

Uma câmera é uma câmara escura com lente: a objetiva forma uma imagem **real, invertida e menor** no sensor. Para focar objetos a distâncias diferentes, a lente se move um pouco (pela equação das lentes, $p'$ muda com $p$).

- O **diafragma** controla a abertura $D$. O **número f** é $N = f/D$: f/2 é uma abertura grande, f/16 é pequena.
- Abertura grande: mais luz e fundo desfocado. Abertura pequena: menos luz e mais coisas nítidas ao mesmo tempo, como no furo pequeno da câmara escura.

Celulares têm lentes de distância focal de poucos milímetros e sensores minúsculos, e compensam com várias câmeras e muito processamento.

## 4. Microscópio

Duas lentes convergentes:

1. a **objetiva**, de distância focal curta, fica perto da amostra e forma uma imagem **real e muito ampliada** dentro do tubo;
2. a **ocular** funciona como lupa sobre essa imagem.

O aumento total é o produto dos dois:

$$M = M_{\text{objetiva}} \times M_{\text{ocular}}$$

> [!EXEMPLO] Objetiva de 40× com ocular de 10×: **400×**. Uma hemácia, com 7 micrômetros, aparece com o tamanho aparente de quase 3 mm vista a 25 cm.

Acima de umas 1 000 vezes, aumentar mais não mostra detalhes novos: a própria natureza ondulatória da luz borra tudo que é menor que uns 0,2 micrômetro (capítulo 11). Para ver vírus e moléculas, usa-se microscópio eletrônico.

## 5. Telescópio

No telescópio **refrator**, a objetiva é uma lente de distância focal **longa** $F$ que forma uma imagem real do céu; a ocular, de distância focal curta $f$, a amplia:

$$M = \frac{F}{f}$$

> [!EXEMPLO] Objetiva de 900 mm com ocular de 10 mm: $M = 90\times$. Trocando para uma ocular de 25 mm: $36\times$. O mesmo telescópio dá vários aumentos.

No **refletor**, a objetiva é um espelho côncavo (capítulo 5). Espelhos podem ser enormes, apoiados por trás, e não separam as cores como lentes. Por isso todos os grandes telescópios são refletores: o maior refrator já feito tem cerca de 1 m; refletores atuais passam de 10 m, e há espelhos segmentados de quase 40 m em construção.

> [!DEFINIÇÃO] A **abertura** (o diâmetro $D$ da objetiva) decide duas coisas que o aumento não muda:
> - **quanta luz** é coletada, proporcional a $D^2$;
> - **quão pequenos** são os detalhes que podem ser separados (capítulo 11).

Resposta do "Pense antes de ler": **não**. Com 6 cm de abertura, a imagem tem pouca luz e pouco detalhe; aumentar 600 vezes só amplia o borrão, que fica escuro e treme com qualquer vibração. Uma regra prática dos astrônomos amadores: o aumento útil máximo fica perto de **2 vezes o diâmetro em milímetros**, ou seja, uns 120× para 60 mm. Veja também [luz e telescópios na Astronomia](../astronomia/#/teoria/luz-telescopios).

> [!EXEMPLO] Um telescópio de 20 cm coleta $(200/6)^2 \approx 1\,100$ vezes mais luz que a pupila escurecida do olho (uns 6 mm). É por isso que ele mostra galáxias invisíveis a olho nu.

## 6. Binóculos

Um binóculo é um par de pequenos telescópios refratores com prismas que endireitam a imagem (por reflexão total, capítulo 6) e encurtam o tubo. A marcação **8×42** quer dizer aumento de 8 vezes e objetivas de 42 mm.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma lupa de distância focal 2,5 cm dá aumento de cerca de:
- 2,5×
+ 10×
- 25×
- 62,5×
> M = 25 cm / f.

? Num microscópio com objetiva de 10× e ocular de 15×, o aumento total é:
- 25×
+ 150×
- 1,5×
- 10×
> Os aumentos se multiplicam.

? Um telescópio com objetiva de 1 200 mm e ocular de 20 mm aumenta:
+ 60×
- 24 000×
- 1 220×
- 20×
> M = F/f.

? O que mais define a qualidade de um telescópio é:
- o aumento máximo anunciado
+ o diâmetro da objetiva (abertura)
- o comprimento do tubo
- a cor do tubo
> A abertura decide quanta luz e quanto detalhe.

? Os maiores telescópios do mundo são refletores porque:
- espelhos aumentam mais
+ espelhos podem ser muito grandes, apoiados por trás, e não separam cores
- lentes não funcionam no céu
- espelhos são mais leves que o ar
> Lentes enormes cedem com o próprio peso e dispersam as cores.
```

## 7. Exercícios

**1.** Um telescópio tem objetiva de 750 mm. Que ocular dá 50×?

<details>
<summary>Ver solução</summary>

$f = F/M = 750/50 =$ **15 mm**.

</details>

**2.** Quantas vezes mais luz coleta um telescópio de 10 m do que um de 2,5 m?

<details>
<summary>Ver solução</summary>

$(10/2{,}5)^2 = 4^2 =$ **16 vezes**.

</details>

**3.** Uma câmera tem lente de 50 mm em f/2. Qual o diâmetro da abertura? E em f/8?

<details>
<summary>Ver solução</summary>

$D = f/N$: em f/2, $50/2 =$ **25 mm**; em f/8, $50/8 \approx$ **6 mm**. A área cai $(25/6{,}25)^2 = 16$ vezes, e entra 16 vezes menos luz.

</details>
