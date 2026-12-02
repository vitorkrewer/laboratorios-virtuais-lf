# Clientes e contratos: clareza sem promessas

Duas tarefas do dia a dia em que a IA rende muito: **explicar** para o cliente o que aconteceu no processo e **analisar** contratos. Nas duas, o risco é o mesmo: a IA simplificar demais, prometer o que não pode e deixar passar o detalhe que importa.

> [!DICA] **Parte 2 · Na rotina.** Ao terminar, você vai conseguir:
> - **traduzir** decisões e andamentos para o cliente, sem juridiquês e sem prometer resultado;
> - **preparar** a primeira conversa com um cliente;
> - **analisar** riscos de um contrato com remissão às cláusulas;
> - **comparar** versões de um contrato.

> [!INTUIÇÃO] **Pense antes de ler.** "Vamos ganhar, a jurisprudência é toda a nosso favor." Qual o problema dessa frase numa mensagem ao cliente? Guarde para a seção 1.

## 1. Falar com o cliente

Resposta do "Pense antes de ler": é uma **promessa de resultado**. O Código de Ética pede que o cliente seja informado com clareza sobre os **riscos** da pretensão, e a prudência manda nunca garantir o desfecho. A IA, quando pedimos "tranquilize o cliente", tende a exagerar no otimismo.

Um bom pedido define o que a mensagem **pode** e **não pode** dizer:

```prompt
Explique ao cliente, em linguagem simples, a decisão abaixo (anonimizada).

A mensagem deve ter: o que foi decidido, o que isso significa na prática, o que acontece agora e o que precisamos dele (documentos, informações), com prazo.

Não use juridiquês; quando um termo for indispensável, explique entre parênteses.
Não prometa resultado nem prazo de julgamento. Não fale em "vitória certa".
Tom: cordial e direto. Até 200 palavras, para WhatsApp ou e-mail.

"""
[cole a decisão anonimizada]
"""
```

Revise antes de enviar: a mensagem sai com o seu nome.

## 2. A primeira conversa

A IA ajuda a preparar o roteiro do atendimento inicial: perguntas para entender os fatos, documentos a pedir, prazos de prescrição e decadência a verificar, conflito de interesses a checar. Peça o roteiro para o **tipo de caso**, sem dados do cliente.

## 3. Analisar contratos

| Pedido | O que exigir |
|---|---|
| riscos para o seu cliente | cláusula, risco, gravidade, sugestão de redação |
| obrigações e prazos | tabela por parte, com cláusula de origem |
| cláusulas faltantes | comparando com uma lista que **você** fornece |
| comparação de versões | o que mudou, a favor de quem, cláusula por cláusula |

Duas regras: **remissão à cláusula** em tudo, e **não decidir pela legislação** sem conferência (a IA pode afirmar que uma cláusula é nula com base em norma que não se aplica ao caso).

```prompt
Analise o contrato abaixo do ponto de vista do [CONTRATANTE]. Para cada risco, indique a cláusula, o risco, a gravidade (alta, média, baixa) e uma sugestão de redação.
Se afirmar que uma cláusula é abusiva ou inválida, indique a norma e marque [VERIFICAR] para eu conferir.
Não acrescente cláusulas que não estão no texto.
```

> [!ATENÇÃO] Comunicação com o público (redes sociais, site, artigos) também segue as regras de publicidade da OAB. Texto gerado por IA para divulgação precisa respeitá-las como qualquer outro.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Numa mensagem ao cliente sobre uma decisão, a IA deve ser orientada a:
- tranquilizar dizendo que a vitória é certa
+ explicar o que foi decidido e o que vem a seguir, sem prometer resultado
- usar termos técnicos para mostrar competência
- omitir os riscos
> Clareza sobre riscos, sem promessa.

? Na análise de contrato, toda observação da IA deve vir com:
+ a cláusula de origem
- uma citação de jurisprudência
- uma nota de 0 a 10
- a assinatura do cliente
> Remissão à cláusula.

? A IA afirmou que uma cláusula é nula. O que fazer?
- excluir a cláusula
+ pedir a norma e conferir se ela se aplica ao caso
- aceitar, porque a IA conhece o Código Civil
- avisar o cliente imediatamente
> [VERIFICAR] e conferência.

? O roteiro da primeira conversa com o cliente deve ser pedido:
- com o nome e o CPF do cliente
+ para o tipo de caso, sem dados do cliente
- só depois de ajuizar a ação
- à parte contrária
> Roteiro genérico, dados fora.

? Um post para as redes do escritório escrito com IA:
- dispensa regras de publicidade
+ segue as regras de publicidade da OAB como qualquer outro conteúdo
- é proibido
- só precisa de revisão ortográfica
> A regra é a mesma.
```

## 4. Exercícios

**1.** Reescreva para o cliente: "Foi proferida sentença de parcial procedência, condenando o réu ao pagamento de danos materiais, com rejeição do pedido de danos morais; cabe apelação."

<details>
<summary>Ver solução</summary>

"A juíza decidiu o processo. Ela concordou com parte do nosso pedido: a outra parte terá de pagar o prejuízo material que você teve. O pedido de indenização por dano moral não foi aceito. Ainda dá para recorrer, e vamos conversar sobre isso até [data]. Não há valor definido ainda: os próximos passos são [explicar]." Sem promessa sobre o recurso.

</details>

**2.** Liste quatro colunas para comparar duas versões de um contrato de prestação de serviços.

<details>
<summary>Ver solução</summary>

Cláusula; texto da versão 1; texto da versão 2; o que mudou e a favor de quem. Uma quinta coluna útil: "precisa negociar?".

</details>
