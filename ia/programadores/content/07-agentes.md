# Agentes: o laço e os limites

Um agente é um modelo com ferramentas dentro de um laço: ele observa o estado, escolhe uma ação, o seu código executa, o resultado volta, e o ciclo se repete até a tarefa terminar. A ideia é simples; o difícil é fazer o laço **terminar bem**: com a tarefa feita e verificada, ou com um pedido honesto de ajuda, e não com 40 passos girando em falso ou uma ação perigosa no meio do caminho.

> [!DICA] **Volta 2 · Construir.** Ao terminar, você vai conseguir:
> - **decidir** entre um fluxo fixo e um agente;
> - **desenhar** critérios de parada, limites e verificação;
> - **proteger** o ambiente: sandbox, permissões e confirmação humana.

> [!DICA] **De volta à espiral.** No capítulo 5, o modelo chamava uma ou duas ferramentas e respondia. Um agente faz isso dezenas de vezes, e cada pequeno risco do capítulo 5 se multiplica pelo número de passos.

> [!INTUIÇÃO] **Pense antes de ler.** Um agente de programação diz "Corrigido!" ao fim da tarefa. O que você precisa para acreditar? Guarde para a seção 3.

## 1. Fluxo fixo ou agente?

| | Fluxo fixo (cadeia) | Agente |
|---|---|---|
| quem decide os passos | o seu código | o modelo |
| previsibilidade | alta | menor |
| custo | conhecido | variável |
| bom para | tarefas com etapas conhecidas (extrair → validar → resumir) | tarefas abertas (investigar um bug, pesquisar, operar várias ferramentas) |

Comece pelo mais simples que resolve. Muitos "agentes" funcionam melhor como uma cadeia de 3 etapas com uma ferramenta.

> [!DEFINIÇÃO] **Agente**: sistema em que um modelo de linguagem escolhe, em laço, quais ações executar com ferramentas, observando os resultados, até cumprir um objetivo ou atingir um limite.

## 2. Anatomia do laço

```python
def agente(tarefa, max_passos=20):
    msgs = [{"role": "system", "content": REGRAS_AGENTE}, {"role": "user", "content": tarefa}]
    for passo in range(max_passos):
        r = chamar_modelo(msgs, tools=FERRAMENTAS)
        if r.motivo != "ferramenta":
            return r.texto                              # o modelo diz que terminou
        for c in r.chamadas:
            if c.nome in ACOES_DE_RISCO and not confirmar_com_usuario(c):
                resultado = {"erro": "ação recusada pelo usuário"}
            else:
                resultado = executar_em_sandbox(c)
            registrar(passo, c, resultado)              # rastro para depuração
            msgs += [r.mensagem, mensagem_de_ferramenta(c, resultado)]
        msgs = compactar_se_necessario(msgs)             # o contexto cresce a cada passo
    return relatorio_parcial(msgs, motivo="limite de passos")
```

As peças que fazem diferença:

- **Limites**: passos, tokens, tempo e dinheiro por tarefa. Ao atingir, pare e relate o que foi feito.
- **Critério de parada verificável**: testes passando, arquivo gerado e validado, resposta com fontes.
- **Pedir ajuda**: instrua o agente a parar e explicar quando falhar duas vezes do mesmo jeito ou faltar informação.
- **Contexto**: cada passo reenvia tudo; resuma resultados longos (um log de 3.000 linhas vira as 20 linhas relevantes).
- **Rastro**: registre cada passo, ferramenta, argumento e resultado. Sem isso, depurar um agente é adivinhação.

## 3. Verificar, não acreditar

Resposta do "Pense antes de ler": **evidência**, como os testes rodando e passando, e o diff do que mudou. Modelos declaram sucesso com facilidade. No simulador [Agente](#/lab/agente), sem a etapa de rodar testes, o agente diz "Corrigido!" e deixa outro teste quebrado.

Dê ao agente como verificar o próprio trabalho (rodar testes, validar um esquema, abrir o arquivo gerado) e cobre isso nas regras: "só declare concluído depois de rodar os testes; inclua no relatório o comando e o resultado".

## 4. Proteger o ambiente

- **Sandbox**: execute comandos num ambiente isolado (contêiner, máquina temporária), sem acesso a credenciais de produção.
- **Menor privilégio**: ferramentas de leitura liberadas; escrita restrita a pastas do projeto; rede só para destinos necessários.
- **Confirmação** para ações de risco: apagar, publicar, instalar pacotes, enviar mensagens, gastar dinheiro.
- **Pacotes sugeridos**: modelos às vezes citam bibliotecas que não existem, e há quem registre pacotes com esses nomes para atacar quem instala sem conferir. Instalação de dependência nova passa por revisão.
- **Conteúdo lido é dado**: páginas, issues e arquivos podem conter instruções injetadas (capítulo 13).

> [!ATENÇÃO] No simulador, com o cenário da biblioteca faltando, desligue a confirmação: o agente instala um pacote desconhecido publicado há dois dias. Com confirmação, ele para e pergunta. É a mesma tarefa; só muda o desenho.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Quando preferir um fluxo fixo a um agente?
+ quando as etapas da tarefa são conhecidas de antemão
- sempre que houver ferramentas
- quando o orçamento é ilimitado
- nunca
> O mais simples que resolve costuma ser mais barato e previsível.

? O agente declarou "Corrigido!". O que conta como evidência?
- a confiança no texto
+ os testes executados e passando, com o diff das mudanças
- o número de passos
- a temperatura usada
> Verificar, não acreditar.

? Por que os tokens de um agente crescem mais rápido que o número de passos?
- porque o modelo fica prolixo
+ porque cada passo reenvia o contexto acumulado
- porque as ferramentas cobram tokens
- não crescem
> O histórico vai junto a cada chamada.

? Qual ação deve exigir confirmação humana?
- ler um arquivo do projeto
- listar uma pasta
+ instalar um pacote novo ou apagar arquivos
- rodar os testes
> Ações irreversíveis ou que trazem código externo.

? O agente falhou duas vezes com o mesmo erro. O comportamento desejável é:
- tentar até acabar o orçamento
+ parar, explicar o impasse e pedir ajuda
- apagar o teste
- trocar de modelo sozinho
> Saber parar é parte do desenho.
```

## 5. Exercícios

**1.** Escreva as regras de sistema de um agente que corrige testes quebrados num repositório.

<details>
<summary>Ver solução</summary>

"Você corrige testes falhando neste repositório. Leia o teste e o código antes de editar. Faça a menor mudança que resolve. Rode a suíte inteira depois de cada edição. Não altere testes para fazê-los passar, a menos que o pedido diga isso. Não instale pacotes nem rode comandos fora da pasta do projeto sem pedir confirmação. Se falhar duas vezes com o mesmo erro, pare e explique o que tentou. Termine com: arquivos alterados, comando dos testes e resultado."

</details>

**2.** Que limites você define para um agente de pesquisa na web que escreve um relatório?

<details>
<summary>Ver solução</summary>

Máximo de buscas e de páginas lidas, de tokens ou dinheiro por relatório e de tempo total; exigir fonte para cada afirmação; proibir envio de formulários ou login; e entregar relatório parcial, com o que faltou, ao atingir um limite.

</details>

**3.** Por que guardar o rastro de cada passo?

<details>
<summary>Ver solução</summary>

Para depurar (ver onde a decisão errada começou), auditar (o que foi executado, com quais argumentos), medir custo por tarefa e construir casos de teste a partir de falhas reais.

</details>
