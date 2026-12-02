# Seu primeiro bom pedido

Imagine pedir a um amigo muito inteligente, que acabou de chegar de outro país e não sabe nada da sua vida: "me ajuda com a festa?". Ele vai precisar perguntar quase tudo. A IA está nessa posição o tempo todo, com uma diferença: em vez de perguntar, ela costuma **adivinhar**. Este capítulo mostra as três partes que tiram a adivinhação do caminho.

> [!DICA] **Volta 1 · Lembrar e entender.** Ao terminar, você vai conseguir:
> - **lembrar** as três partes de um pedido básico: tarefa, contexto e formato;
> - **explicar** por que pedidos curtos demais dão respostas genéricas;
> - **reescrever** um pedido vago num pedido claro.

> [!DICA] **De volta à espiral.** No capítulo 1, vimos que a IA gera a resposta mais provável para o texto que recebe. Se o texto é vago, a resposta mais provável é a média de todas as situações possíveis, e a média raramente é a sua.

> [!INTUIÇÃO] **Pense antes de ler.** Um pedido mais longo é sempre melhor que um curto? Guarde para a seção 4.

## 1. Tarefa: o que fazer

Comece com um verbo claro. "Escreva", "resuma", "liste", "compare", "explique", "sugira", "revise", "traduza". Ele diz **qual trabalho** você quer.

| Vago | Com tarefa clara |
|---|---|
| receita de frango | **Sugira** três receitas de frango para o jantar |
| meu currículo | **Revise** meu currículo e aponte erros de português |
| juros | **Explique** a diferença entre juros simples e compostos |

## 2. Contexto: a sua situação

O contexto é tudo o que só você sabe: quem você é, para quem é, quais são as condições. É a parte que mais muda a resposta.

```ruim
Sugira três receitas de frango para o jantar.
```

```bom
Sugira três receitas de frango para o jantar. Tenho 30 minutos, só uma panela e duas crianças que não gostam de pimenta.
```

A primeira versão pode trazer um frango assado de duas horas. A segunda já descarta isso.

> [!DICA] Uma boa pergunta para achar o contexto: "se eu pedisse isso a uma pessoa, o que ela me perguntaria antes de responder?". As respostas a essas perguntas são o contexto.

## 3. Formato: como você quer receber

Lista? Tabela? Passo a passo? Uma frase só? E-mail pronto? Se você não disser, a IA escolhe, e pode vir um texto longo quando você queria uma lista para levar ao mercado.

```bom
Sugira três receitas de frango para o jantar. Tenho 30 minutos, só uma panela e duas crianças que não gostam de pimenta. Para cada uma, dê o nome, a lista de ingredientes e o modo de preparo em no máximo 5 passos.
```

> [!DEFINIÇÃO] Um **pedido básico completo** tem três partes:
> - **Tarefa**, o que fazer (verbo);
> - **Contexto**, a sua situação e as condições;
> - **Formato**, como a resposta deve vir.
>
> Um jeito de lembrar: **o quê, para quem, como**.

> [!DICA] No simulador [Monte um prompt](#/lab/anatomia), escolha "Festa infantil" e deixe só a tarefa. Depois ligue "Contexto" e, em seguida, "Formato". Repare que a resposta muda de genérica para específica e de texto corrido para tabela.

> [!DICA] Para montar um pedido seu agora, use o [Construtor passo a passo](../construtor/): ele faz as perguntas deste capítulo, monta o prompt com tarefa, contexto e formato e tem botão de copiar. Modelos prontos para o dia a dia estão na [Biblioteca de modelos](../biblioteca/).

## 4. Mais longo não é automaticamente melhor

Resposta do "Pense antes de ler": **não**. O que melhora a resposta é **informação útil**, não quantidade de palavras. Encher o pedido de elogios ("você é o melhor assistente do mundo"), repetições ou detalhes que não mudam nada só dá mais texto para a IA processar. Um pedido de uma linha pode ser excelente se tiver o essencial:

```bom
Traduza para o inglês, em tom formal: "Agradeço o retorno e fico à disposição."
```

Aqui a tarefa, o contexto mínimo (o texto) e o formato (tom formal) estão todos presentes em 15 palavras.

## 5. Três erros comuns do primeiro pedido

1. **Pedir o assunto em vez da tarefa.** "Imposto de renda" não é um pedido. "Explique quem precisa declarar imposto de renda, em linguagem simples" é.
2. **Esperar que a IA saiba coisas suas.** Ela não sabe sua idade, sua cidade, seu orçamento nem o nível do seu filho na escola, a menos que você diga (ou que o serviço tenha memória ligada e você tenha contado antes).
3. **Desistir na primeira resposta.** A primeira resposta é um rascunho. No capítulo 3 você aprende a ajustar.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? As três partes de um pedido básico são:
- saudação, pedido e agradecimento
+ tarefa, contexto e formato
- pergunta, palavra-chave e link
- título, texto e assinatura
> O quê, para quem e como.

? Qual pedido tem uma tarefa clara?
- receitas de bolo
- bolo de chocolate
+ Liste os ingredientes de um bolo de chocolate simples
- chocolate?
> Começa com um verbo que diz o trabalho.

? A parte que mais costuma mudar a resposta é:
- a saudação
+ o contexto: a sua situação e as condições
- a pontuação
- o tamanho da fonte
> É a informação que a IA não tem como adivinhar.

? Sobre o tamanho do pedido:
- quanto mais longo, melhor
- deve ter sempre uma linha
+ importa ter a informação útil; tamanho por si só não ajuda
- deve repetir o pedido várias vezes
> Um pedido curto e completo é ótimo.

? Uma boa forma de descobrir o contexto que falta é:
+ pensar no que uma pessoa perguntaria antes de responder
- copiar um pedido da internet
- escrever tudo em maiúsculas
- pedir para a IA adivinhar
> Essas perguntas são o contexto.
```

## 6. Exercícios

**1.** Identifique tarefa, contexto e formato: "Estou aprendendo violão há um mês. Sugira cinco músicas fáceis com só três acordes, em uma tabela com nome, artista e acordes."

<details>
<summary>Ver solução</summary>

Tarefa: sugerir cinco músicas fáceis. Contexto: aprende violão há um mês, quer músicas com três acordes. Formato: tabela com nome, artista e acordes.

</details>

**2.** Reescreva "me ajuda com o aluguel" como um pedido completo.

<details>
<summary>Ver solução</summary>

Por exemplo: "Vou alugar meu primeiro apartamento. Liste o que devo conferir no contrato e na vistoria antes de assinar, em tópicos curtos." (Tarefa: listar o que conferir; contexto: primeiro aluguel; formato: tópicos curtos.)

</details>

**3.** Por que "Você é incrível, o melhor assistente do mundo, por favor me ajude muito" não melhora o pedido?

<details>
<summary>Ver solução</summary>

Porque não acrescenta nenhuma informação sobre a tarefa, a situação ou o formato. Ser educado não atrapalha, mas o que muda a resposta é a informação útil.

</details>
