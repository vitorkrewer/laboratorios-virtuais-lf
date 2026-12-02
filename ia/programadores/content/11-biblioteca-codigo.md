# Biblioteca de prompts para código

Este capítulo é para consulta: prompts prontos para as situações mais comuns de quem gera código com IA, do primeiro pedido de um projeto à revisão antes de publicar. Cada um tem campos entre colchetes para você trocar e segue o que os capítulos anteriores ensinaram: contexto, escopo, comportamento, restrições, critério de pronto e plano antes do código. Copie, adapte e guarde os que funcionarem no seu arquivo de regras ou na sua própria biblioteca.

> [!DICA] **Volta 2 · Construir.** Ao terminar, você vai conseguir:
> - **escolher** o prompt certo para cada momento do trabalho;
> - **adaptar** os campos ao seu projeto;
> - **montar** a sua própria biblioteca, a partir do que der certo.

> [!DICA] **De volta à espiral.** No livro do trabalho, a [biblioteca da equipe](../trabalho/#/teoria/modelos-equipe) guardava modelos testados. Aqui a ideia é a mesma, aplicada a código.

> [!INTUIÇÃO] **Pense antes de ler.** Um mesmo prompt "perfeito" serve para pedir uma funcionalidade nova e para corrigir um bug? Guarde para a seção 1.

## 1. Como usar

Resposta do "Pense antes de ler": **não**. Cada momento pede partes diferentes: um bug precisa de **evidência** (erro, como reproduzir), uma refatoração precisa de **testes antes** e da promessa de não mudar comportamento, um projeto novo precisa de **especificação e plano**. Por isso a biblioteca é organizada por situação.

- Troque tudo o que está entre colchetes. Se não souber preencher, a IA também não sabe: decida antes.
- Mantenha o **arquivo de regras do projeto** (capítulo 8) com tecnologia, comandos e limites; assim, os prompts abaixo ficam curtos.
- Um pedido por vez. Salve um ponto de restauração (commit) antes de cada um.

> [!DICA] No simulador [Pedido de código](#/lab/pedido), use o modo "analisar o meu" para conferir se o seu pedido adaptado ficou com todas as partes.

> [!DICA] Os prompts deste capítulo também estão na [Biblioteca de modelos](../biblioteca/#c=codigo), coleção "Programação e vibe coding", como formulários: você preenche os campos, vê o prompt anotado e copia.

## 2. Começar

**Especificação e plano de um projeto novo**

```prompt
Quero construir [o que é] para [quem usa]. A primeira versão faz só: [funções]. Fica para depois: [o que não fazer agora].
Tecnologia: [linguagem, framework, banco e onde vai rodar]. Meu nível: [iniciante / experiente em X].
Antes de qualquer código, entregue: (1) especificação de uma página, com as regras de negócio; (2) estrutura de pastas; (3) passos de construção, pequenos e testáveis. Liste dúvidas que eu precise responder. Espere meu ok.
```

**Arquivo de regras do projeto**

```prompt
Leia o projeto e escreva um AGENTS.md curto com: tecnologia e versões, comandos para instalar, rodar e testar, convenções de pastas e nomes que você observou e limites (o que não alterar sem perguntar). Não invente comandos: se não encontrar, escreva [CONFIRMAR].
```

## 3. Construir

**Nova funcionalidade**

```prompt
Adicione [funcionalidade] em [arquivos ou módulo].
Regras: [comportamento esperado, com um exemplo de entrada e saída].
Restrições: não adicione dependências; não mude [o que deve ficar igual].
Primeiro mostre o plano em até 6 passos e espere meu ok. Depois implemente e escreva testes para [casos, incluindo os de borda]. Pronto quando os testes passarem. No fim, liste os arquivos alterados e explique a mudança em um parágrafo.
```

**Escrever testes**

```prompt
Escreva testes para [função ou rota] em [arquivo de testes], usando [framework de testes].
Antes, liste os casos que vai cobrir: o caminho normal, entradas vazias ou inválidas, limites (zero, máximo, datas e fusos) e erros esperados. Espere meu ok.
Os testes devem falhar se a regra [regra principal] for quebrada: depois de escrever, mostre que um deles falha quando você altera essa regra de propósito, e desfaça a alteração.
```

**Refatorar sem mudar comportamento**

```prompt
Reorganize [arquivo ou módulo] para [objetivo: separar responsabilidades, remover duplicação].
O comportamento não pode mudar: mesmas rotas, mesmas respostas, mesmas mensagens.
Passo 1: escreva testes que cubram o comportamento atual e confirme que passam. Passo 2: refatore em passos pequenos, rodando os testes a cada passo. Sem novas dependências. Mostre o plano antes.
```

## 4. Consertar

**Corrigir um bug**

```prompt
Bug: [o que acontece] quando [situação]. Esperado: [o que deveria acontecer].
Como reproduzir: [passos]. Frequência: [sempre / às vezes].
Erro completo:
[colar a mensagem e o stack trace, sem senhas nem dados de clientes]
Código relevante: [arquivo e função].
Primeiro escreva um teste que reproduza o problema e falhe. Depois faça a menor correção que o resolve e rode a suíte inteira. Não reescreva outras partes.
```

**Quando a IA travou em laço**

```prompt
Já tentamos corrigir [problema] [N] vezes sem sucesso. Voltei para a versão [commit ou descrição] em que funcionava.
Não altere código agora. Liste as 3 causas mais prováveis, com a evidência que apoia cada uma e um experimento rápido para confirmar ou descartar. Diga também que informação está faltando para decidir.
```

**Explicar código que você não escreveu**

```prompt
Explique [arquivo ou função] para alguém que [seu nível]. Inclua: o que faz, o fluxo passo a passo, de onde vêm e para onde vão os dados, efeitos colaterais (banco, arquivos, rede) e o que acontece com entrada vazia ou inválida. Aponte trechos que parecem arriscados ou confusos, sem alterá-los.
```

## 5. Cuidar

**Revisão de segurança antes de publicar**

```prompt
Revise o projeto antes da publicação. Não altere nada; entregue uma lista.
Verifique, nesta ordem: (1) segredos no código, em arquivos de configuração ou no histórico do repositório; (2) login e permissões checados no servidor (ou regras de acesso no banco, se ele é acessado pelo navegador); (3) validação de entradas; (4) SQL, comandos ou HTML montados com texto do usuário; (5) dados pessoais expostos em respostas ou registros; (6) dependências desconhecidas ou desatualizadas; (7) limites de uso e tratamento de erros.
Para cada problema: arquivo e linha, gravidade (bloqueia / importante / sugestão) e a correção. No fim, um checklist do que eu devo testar à mão.
```

**Atualizar uma dependência ou versão**

```prompt
Quero atualizar [biblioteca] de [versão atual] para [versão nova]. Vou colar abaixo as notas de mudança da versão nova.
Liste o que no nosso código é afetado, com arquivo e linha. Proponha a migração em passos pequenos, rodando os testes a cada passo. Não use funções que não estejam nas notas ou na documentação colada.
[colar notas de mudança]
```

**Desempenho**

```prompt
[Operação] leva [tempo] com [volume de dados]. Meta: [tempo].
Antes de mudar código, meça: indique onde o tempo é gasto (consultas, laços, chamadas externas) com base no código e, se possível, num perfil de execução. Proponha as 2 mudanças de maior ganho, com o risco de cada uma. Os testes atuais devem continuar passando.
```

**Documentação**

```prompt
Escreva o README do projeto para alguém que vai rodá-lo pela primeira vez: o que é, requisitos, como instalar, configurar as variáveis de ambiente (sem valores reais), rodar, testar e publicar. Use só comandos que existem no projeto; se faltar algo, escreva [CONFIRMAR].
```

**Mensagem de commit e descrição de PR**

```prompt
A partir do diff abaixo, escreva: (1) mensagem de commit no padrão [padrão da equipe], com até 72 caracteres no título; (2) descrição de PR com o que mudou, por quê, como testar e riscos. Não descreva mudanças que não estão no diff.
[colar diff]
```

## 6. Retomar numa conversa nova

Conversas longas enchem a janela de contexto e acumulam tentativas antigas. Antes de trocar de conversa, peça um resumo para levar adiante:

```prompt
Resuma o estado do trabalho para eu continuar numa conversa nova: objetivo, o que já está pronto e testado, decisões tomadas e por quê, o que está pendente, problemas conhecidos e os arquivos principais. Em tópicos, até 20 linhas.
```

> [!ATENÇÃO] Nenhum desses prompts dispensa ler o resultado. Rode os testes, olhe o diff e, em código que lida com dados de outras pessoas ou dinheiro, peça revisão humana.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O que é indispensável num pedido de correção de bug?
- uma lista de funcionalidades novas
+ evidência: o que acontece, como reproduzir e o erro completo
- o nome do modelo de IA
- a palavra "urgente"
> Sem evidência, a IA chuta a causa.

? Numa refatoração, o que vem antes de mexer no código?
+ testes que cubram o comportamento atual
- trocar as bibliotecas
- mudar os nomes das rotas
- apagar os testes antigos
> Os testes provam que nada mudou.

? Por que pedir para a IA mostrar que um teste falha quando a regra é quebrada?
- para gastar mais tokens
+ para confirmar que o teste realmente verifica a regra
- porque testes devem sempre falhar
- para esconder erros
> Teste que nunca falha não protege.

? Ao atualizar uma biblioteca, por que colar as notas de mudança da versão nova?
+ porque o modelo pode não conhecer a versão nova e inventar funções
- porque é obrigatório por lei
- para o prompt ficar mais longo
- não é necessário
> O conhecimento do modelo para no corte de treinamento.

? Quando vale pedir um resumo do estado e abrir uma conversa nova?
- a cada mensagem
+ quando a conversa ficou longa e a IA passou a se confundir com tentativas antigas
- nunca
- só no fim do projeto
> Contexto limpo, com o essencial, ajuda mais que um histórico enorme.
```

## 7. Exercícios

**1.** Adapte o prompt de nova funcionalidade para: "exportar a lista de agendamentos do dia em CSV".

<details>
<summary>Ver solução</summary>

"Adicione a exportação em CSV dos agendamentos do dia em src/rotas/relatorios.js. Regras: colunas horário, cliente, serviço, profissional; ordenado por horário; só a dona do salão pode exportar. Restrições: sem novas dependências; não mude as outras rotas. Mostre o plano antes. Testes: dia com agendamentos, dia vazio, usuário sem permissão. Pronto quando passarem."

</details>

**2.** Qual prompt da biblioteca você usaria quando a IA "corrigiu" o mesmo erro quatro vezes? Por quê?

<details>
<summary>Ver solução</summary>

O de "quando a IA travou em laço", depois de voltar à última versão que funcionava. Ele interrompe as tentativas às cegas e troca correção por diagnóstico com evidência e experimentos.

</details>

**3.** Monte a sua biblioteca: escolha 3 prompts deste capítulo, adapte ao seu projeto e diga onde vai guardá-los.

<details>
<summary>Ver solução</summary>

Resposta pessoal. Um bom lugar é o próprio repositório (uma pasta de prompts ou o arquivo de regras), para que a equipe e as ferramentas de IA encontrem e as versões fiquem registradas junto com o código.

</details>
