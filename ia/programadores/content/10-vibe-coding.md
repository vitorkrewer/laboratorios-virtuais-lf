# Vibe coding com método

"Vibe coding" é o nome que pegou para programar descrevendo em linguagem natural o que você quer e deixando a IA escrever o código. O termo foi cunhado por Andrej Karpathy em fevereiro de 2025, para o modo em que você "esquece que o código existe", e virou palavra do ano do dicionário Collins no mesmo ano. Funciona surpreendentemente bem para protótipos e ferramentas pessoais, e por isso muita gente que nunca programou está construindo aplicativos. Este capítulo é para essas pessoas, e para programadores que querem o mesmo ritmo sem perder o controle.

> [!DICA] **Volta 2 · Construir.** Ao terminar, você vai conseguir:
> - **seguir** um ciclo seguro: especificar, planejar, passo pequeno, testar, salvar;
> - **sair** de um laço de correções que não funcionam;
> - **reconhecer** o mínimo de segurança antes de publicar, e quando chamar alguém que programa.

> [!DICA] **De volta à espiral.** Os capítulos 7 a 9 trataram de agentes, pedidos de código e testes do ponto de vista de quem programa. Aqui as mesmas ideias viram um roteiro para quem não lê o código com facilidade.

> [!INTUIÇÃO] **Pense antes de ler.** O app de agendamento que você fez com IA funciona no seu computador: você marca, cancela, tudo certo. Ele está pronto para receber clientes de verdade? Guarde para a seção 4.

## 1. Onde funciona e onde é perigoso

| Bom para começar assim | Exige revisão de quem programa |
|---|---|
| protótipo para mostrar uma ideia | login, senhas e dados de outras pessoas |
| ferramenta pessoal (planilha que vira app, automação) | pagamentos e dinheiro |
| página estática, landing page | saúde, menores de idade, dados sensíveis |
| scripts que você roda e confere | sistema que outras pessoas vão usar todo dia |

A diferença não é a dificuldade do código; é **quem sofre se der errado**. Num protótipo, o erro custa uma tarde. Num sistema com dados de clientes, pode custar vazamento, multa e confiança.

## 2. O ciclo

1. **Especifique** em poucas linhas: o que o app faz, para quem, o que fica de fora da primeira versão.
2. **Peça o plano** (estrutura de pastas, passos) antes de qualquer código, e aprove.
3. **Um passo pequeno por vez**: uma tela, uma regra, uma correção.
4. **Rode e teste** você mesmo, e peça testes automáticos para o que importa.
5. **Salve um ponto de restauração** (um commit no Git) quando funcionar.
6. Repita.

```prompt
Quero construir [o que é o app] para [quem vai usar].
A primeira versão faz só: [3 a 5 funções].
Fica para depois: [o que não fazer agora].
Tecnologia: [a que você prefere, ou "sugira a mais simples para publicar em (hospedagem)"].
Sou [iniciante / tenho experiência com X].
Antes de escrever código, me mostre: uma especificação curta, a estrutura de pastas e os passos de construção. Espere meu ok. Depois, faça um passo por vez e me diga como testar cada um.
```

> [!DEFINIÇÃO] **Ponto de restauração (commit)**: uma fotografia do projeto salva no controle de versão (Git). Se o próximo pedido estragar algo, você volta para a última versão que funcionava em segundos, em vez de pedir à IA que "desfaça".

> [!DICA] No simulador [Pedido de código](#/lab/pedido), escolha "começar do zero" e desligue todas as partes: é o pedido típico de vibe coding sem método. Ligue uma parte por vez e veja o risco cair.

## 3. Quando a IA trava em laço

Sinal clássico: você cola o erro, a IA "corrige", aparece outro erro (ou o mesmo), e isso se repete. Cada rodada deixa o código mais remendado. O que fazer:

1. **Pare depois de 2 ou 3 tentativas** com o mesmo problema.
2. **Volte ao último ponto de restauração** que funcionava.
3. **Peça diagnóstico, não correção**: "liste as causas prováveis, como confirmar cada uma, e não altere código ainda".
4. **Comece uma conversa nova** com um resumo do estado (a conversa longa enche a janela de contexto e a IA passa a se confundir com tentativas antigas).
5. **Dê evidência**: a mensagem de erro inteira, o que você fez para ela aparecer, o que esperava.

```bom
O botão "Confirmar" dá erro 500 desde que pedi a tela de cancelamento. Voltei para a versão anterior (commit "agenda funcionando") e lá funciona. O erro completo está abaixo. Não altere código ainda: liste as 3 causas mais prováveis e como eu confirmo cada uma.
```

## 4. Antes de publicar

Resposta do "Pense antes de ler": **não necessariamente**. "Funciona no meu computador" diz pouco sobre o que acontece quando estranhos usam o app. O mínimo:

- **Segredos** (senhas do banco, chaves de API) em variáveis de ambiente, nunca no código nem no repositório. Se uma chave já foi para o repositório, **troque a chave**: apagar o arquivo não basta, ela fica no histórico.
- **Login e permissões checados no servidor**: o navegador está nas mãos do usuário. Se o seu banco é acessado direto do navegador, as regras de acesso por usuário precisam estar ativas no próprio banco.
- **Validação dos dados** que chegam dos formulários, também no servidor.
- **Dependências conferidas**: modelos às vezes sugerem pacotes que não existem, e há quem publique pacotes maliciosos com esses nomes.
- **Cópia de segurança** dos dados e um jeito de voltar a versão anterior.
- **Limites** de uso e alerta de custo, se o app usar serviços pagos ou uma API de IA.

Peça uma revisão com o prompt de segurança do [capítulo 11](#/teoria/biblioteca-codigo) e, se o app lida com dados de outras pessoas ou dinheiro, mostre a alguém que programa antes de publicar.

> [!ATENÇÃO] Não deixe um agente rodar comandos de apagar, publicar ou mexer no banco de produção sem a sua confirmação (capítulo 7). Muitos incidentes conhecidos de vibe coding começaram com um agente "arrumando" algo que não devia tocar.

## 5. Aprender enquanto constrói

Você não precisa virar programador, mas entender o básico do que foi construído evita depender da IA para tudo:

- peça, a cada passo, **um parágrafo explicando o que mudou e por quê**;
- pergunte "**o que pode dar errado aqui?**" antes de aceitar uma mudança importante;
- aprenda o mínimo de Git (salvar, ver diferenças, voltar) e de como ler uma mensagem de erro.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Qual é o primeiro passo do ciclo de vibe coding com método?
- pedir o app inteiro de uma vez
+ escrever uma especificação curta e pedir o plano antes do código
- publicar e ajustar depois
- instalar todas as bibliotecas sugeridas
> Especificação e plano evitam que a IA decida tudo sozinha.

? A IA tentou corrigir o mesmo erro três vezes sem sucesso. O que fazer?
- pedir mais uma vez, com mais ênfase
+ voltar ao último ponto que funcionava e pedir diagnóstico, de preferência numa conversa nova
- apagar o projeto
- aceitar o código assim mesmo
> Remendos em laço pioram o código.

? Uma chave de API foi parar no repositório. Basta apagar o arquivo?
- sim
+ não: é preciso trocar a chave, porque ela continua no histórico
- sim, se o repositório for privado
- não, basta renomear a variável
> Trate a chave como vazada.

? Por que checar login e permissões no servidor?
+ porque o navegador está nas mãos do usuário e pode ser manipulado
- porque é mais rápido
- porque a IA exige
- não é necessário
> O que roda no navegador não é barreira de segurança.

? Qual tipo de projeto exige revisão de alguém que programa antes de publicar?
- uma página de apresentação pessoal
- um script que só você usa
+ um app que guarda dados de clientes e recebe pagamentos
- um protótipo para mostrar uma ideia
> Quem sofre se der errado define o nível de cuidado.
```

## 6. Exercícios

**1.** Escreva a especificação inicial para um app que controla empréstimos de livros entre colegas de trabalho.

<details>
<summary>Ver solução</summary>

"Quero um app web para controlar empréstimos de livros entre 30 colegas. A primeira versão faz só: cadastrar livro, registrar quem pegou e quando, marcar devolução, listar atrasados. Fica para depois: notificações e fotos das capas. Tecnologia: a mais simples para publicar de graça. Sou iniciante. Antes de escrever código, mostre especificação, estrutura de pastas e passos; espere meu ok."

</details>

**2.** Escreva o pedido de diagnóstico para: "depois que pedi o modo escuro, a lista de livros ficou vazia".

<details>
<summary>Ver solução</summary>

"Desde que pedi o modo escuro, a lista de livros aparece vazia. Na versão anterior (commit 'lista ok') funciona. Não há erro na tela; o console do navegador mostra [colar]. Não altere código: liste as causas mais prováveis e como eu confirmo cada uma, começando pelas mudanças feitas no último passo."

</details>

**3.** Liste 4 itens para conferir antes de publicar o app do exercício 1.

<details>
<summary>Ver solução</summary>

Segredos fora do código e do repositório; login para quem pode editar e permissões checadas no servidor (ou regras de acesso ativas no banco); validação dos dados dos formulários; cópia de segurança dos dados e forma de voltar à versão anterior. Bônus: dependências conferidas e revisão com o prompt de segurança.

</details>
