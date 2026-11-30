# Mitos, projetos e sua biblioteca de prompts

Este capítulo fecha a espiral. Primeiro, você vai **avaliar** crenças populares sobre como "falar com a IA". Depois, vai **criar**: projetos curtos para fazer em casa e a sua própria biblioteca de prompts. No fim, uma folha de consulta com tudo o que o livro usou.

> [!DICA] **Volta 3 · Avaliar e criar.** Ao terminar, você vai conseguir:
> - **julgar** dicas populares com o que você sabe do funcionamento da IA;
> - **criar** modelos de pedido reutilizáveis para a sua rotina;
> - **consultar** rapidamente as técnicas e os cuidados do livro.

## 1. Mitos para avaliar

**Mito 1.** "Existe um prompt mágico, com as palavras certas, que faz a IA dar respostas perfeitas."

<details>
<summary>Ver avaliação</summary>

**Falso.** Não há fórmula secreta. O que melhora a resposta é informação útil: tarefa, contexto, formato, exemplos e limites (capítulos 2 a 8). Listas de "prompts milagrosos" na internet funcionam quando, e porque, trazem essas partes.

</details>

**Mito 2.** "Ameaçar a IA ou prometer gorjeta deixa a resposta melhor."

<details>
<summary>Ver avaliação</summary>

**Sem base sólida.** Testes com esse tipo de truque deram resultados inconsistentes, que mudam de modelo para modelo e de versão para versão. Um pedido claro funciona melhor e de forma previsível.

</details>

**Mito 3.** "Dizer 'por favor' e 'obrigado' é perda de tempo."

<details>
<summary>Ver avaliação</summary>

**Depende do que você espera.** Educação não é palavra mágica e não substitui contexto. Por outro lado, não atrapalha, e o tom do pedido tende a influenciar o tom da resposta. Use como preferir; o que decide a qualidade é a informação.

</details>

**Mito 4.** "Se a IA escreveu com segurança e citou a fonte, está certo."

<details>
<summary>Ver avaliação</summary>

**Falso.** Alucinações vêm no mesmo tom confiante, e referências também podem ser inventadas (capítulo 4). Confira as fontes, sobretudo em assuntos de risco alto.

</details>

**Mito 5.** "Detectores de texto feito por IA dizem com certeza se um trabalho foi escrito por IA."

<details>
<summary>Ver avaliação</summary>

**Falso.** Esses detectores erram nos dois sentidos: apontam textos humanos como gerados por IA (principalmente textos simples ou de quem escreve numa segunda língua) e deixam passar textos gerados e editados. Podem ser um indício, nunca uma prova.

</details>

**Mito 6.** "É sempre melhor escrever em inglês."

<details>
<summary>Ver avaliação</summary>

**Não para o uso do dia a dia.** Os modelos atuais respondem bem em português. O inglês costuma gastar menos tokens (capítulo 11), o que importa mais para quem programa e paga por uso. Para você, vale escrever na língua em que pensa e em que quer a resposta.

</details>

**Mito 7.** "A IA está aprendendo comigo a cada conversa."

<details>
<summary>Ver avaliação</summary>

**Falso no sentido comum.** O modelo não muda durante a conversa; ele lê o que está na janela de contexto. Recursos de memória guardam fatos sobre você, e conversas podem ser usadas para treinar versões futuras, conforme as configurações (capítulos 11 e 12).

</details>

## 2. Projetos para fazer em casa

**Projeto 1 · A sua biblioteca de prompts.**
Crie uma nota no celular chamada "Prompts". Sempre que uma conversa der certo depois de ajustes, junte tudo num pedido só (capítulo 3) e guarde, com colchetes no que muda. Meta: 5 modelos em um mês. Sugestões: jantar com o que tem em casa, mensagem difícil, explicação para criança, resumo de documento, revisão de texto.

```prompt
Modelo · Explicar para criança
Explique [assunto] para uma criança de [idade] anos, em até [5] frases, com um exemplo do dia a dia dela. Termine com uma pergunta para ela pensar.
```

**Projeto 2 · Caça às invenções em família.**
Escolha um assunto que alguém da casa conhece muito bem (um time, uma série, a história do bairro). Peça à IA um texto detalhado sobre ele e desafie todos a encontrar os erros. Compare com o simulador [Invenções](#/lab/alucinacao).

**Projeto 3 · O mesmo pedido, três formatos.**
Peça o mesmo conteúdo (por exemplo, "como economizar energia em casa") como texto corrido, como checklist e como tabela. Decida qual você usaria de fato e por quê (capítulo 6).

**Projeto 4 · Treino de idioma por voz.**
No modo de voz, peça: "Converse comigo em espanhol sobre o meu dia, com frases simples. Corrija no máximo um erro por vez e repita a frase certa." Faça 10 minutos por dia durante uma semana (capítulo 10).

**Projeto 5 · Faxina de privacidade.**
Abra as configurações do assistente que você usa. Descubra: se as conversas são usadas para treinar modelos, se há memória ligada e o que ela guardou, e como apagar o histórico. Ajuste do jeito que preferir (capítulo 12).

## 3. Folha de consulta

| Técnica | Em uma frase | Capítulo |
|---|---|---|
| tarefa, contexto, formato | o quê, para quem, como | 2 |
| ajustar em rodadas | diga o que mudar, de forma específica | 3 |
| juntar num pedido só | a conversa que deu certo vira modelo | 3 |
| dar o material | cole o texto e peça a resposta com base nele | 4 |
| objetivo e público | o que é sucesso e quem vai ler | 5 |
| tamanho com números | "até 100 palavras", "5 itens" | 6 |
| exemplos | mostre o que quer; varie para não copiar o assunto | 7 |
| papel e limites | quem a IA deve ser e o que não pode | 8 |
| "diga se não souber" | permissão para não chutar | 8 |
| imagem + pedido | a foto é contexto; a tarefa continua sua | 10 |
| marcadores | [NOME], [CPF] no lugar dos dados | 12 |
| crítica de verdade | peça os problemas, numa conversa nova | 13 |

## 4. Erros mais comuns

| Erro | Correção |
|---|---|
| pedir o assunto, não a tarefa | comece com um verbo |
| esperar que a IA adivinhe a sua situação | conte o contexto que muda a resposta |
| aceitar a primeira resposta | ajuste em rodadas |
| confiar em datas, links e referências sem conferir | confira fora da conversa |
| repetir o mesmo erro numa conversa longa | recomece com um resumo |
| colar documentos e senhas | use marcadores; senhas nunca |
| perguntar "ficou bom, né?" | peça os problemas |
| achar que "tem certeza?" confere algo | confira numa fonte confiável |

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O que mais melhora uma resposta?
- palavras mágicas
- ameaçar a IA
+ informação útil: tarefa, contexto, formato, exemplos e limites
- escrever sempre em inglês
> Não há fórmula secreta.

? Detectores de texto feito por IA:
- são infalíveis
+ erram nos dois sentidos e não servem como prova
- só erram com textos em inglês
- leem a mente de quem escreveu
> Podem ser indício, nunca prova.

? Um bom modelo de prompt para guardar tem:
+ as partes fixas escritas e colchetes no que muda
- só a palavra-chave do assunto
- o nome do assistente
- a resposta que a IA deu
> Assim ele serve para várias situações.

? Para uso do dia a dia em português, o melhor é:
- traduzir tudo para o inglês antes
+ escrever na língua em que você pensa e quer a resposta
- misturar idiomas
- usar só emojis
> Os modelos atuais respondem bem em português.

? Na "faxina de privacidade", você verifica:
- a cor do aplicativo
+ se as conversas treinam modelos, o que a memória guardou e como apagar o histórico
- o número de seguidores
- a velocidade da internet
> São as configurações que decidem o destino do que você escreve.
```
