# O prompt de sistema

O prompt de sistema é o contrato da sua aplicação com o modelo: quem ele é ali, para quem trabalha, o que pode e o que não pode fazer, em que formato responde. Ele vale para todas as conversas, e por isso merece o mesmo cuidado que qualquer outra parte do código: versão, revisão e testes.

> [!DICA] **Volta 1 · A API por dentro.** Ao terminar, você vai conseguir:
> - **escrever** um prompt de sistema com papel, contexto, regras, formato e saídas de emergência;
> - **decidir** o que vai no sistema e o que vai na mensagem do usuário;
> - **evitar** os erros mais comuns: regras vagas, contraditórias ou impossíveis de cumprir.

> [!DICA] **De volta à espiral.** No livro do trabalho, os [modelos de prompt da equipe](../trabalho/#/teoria/modelos-equipe) tinham partes fixas e variáveis. O prompt de sistema é a parte fixa de uma aplicação; as variáveis chegam pelas mensagens.

> [!INTUIÇÃO] **Pense antes de ler.** Você escreve no sistema "NUNCA fale de concorrentes!!!" em maiúsculas. Isso torna a regra mais confiável do que explicar o motivo em uma frase calma? Guarde para a seção 3.

## 1. Um esqueleto que funciona

```prompt
# Papel
Você é o assistente de atendimento da Loja Exemplo, que vende livros pela internet. Atende clientes no chat do site.

# Contexto
- Hoje é {data}. O cliente está logado como {nome}.
- Política de entrega: 3 tentativas em dias úteis; depois, 7 dias na agência para retirada.
- Trocas: até 7 dias após o recebimento, com o livro sem marcas.

# Regras
- Responda em português, em até 3 frases, de forma cordial e direta.
- Use só as políticas acima. Se a pergunta não for coberta, diga que vai transferir para um atendente.
- Não prometa prazos, descontos ou reembolsos: quem decide é a equipe.
- Não peça senha nem dados de cartão, em nenhuma hipótese.

# Formato
Texto simples, sem títulos. Se listar passos, use no máximo 3 itens.
```

O que cada parte faz:

| Parte | Função | Erro comum |
|---|---|---|
| papel | delimita o assunto e o público | "você é um especialista genial" sem dizer em quê |
| contexto | fatos que o modelo não tem (data, políticas, dados do usuário) | esperar que ele saiba a política da empresa |
| regras | o que fazer e o que evitar, com o motivo quando não for óbvio | regras contraditórias ou impossíveis de verificar |
| formato | tamanho, estrutura, tom | não dizer nada e receber textos longos com títulos |
| saída de emergência | o que fazer quando não souber ou não puder | sem ela, o modelo improvisa |

> [!DEFINIÇÃO] **Prompt de sistema**: instruções do desenvolvedor que acompanham todas as chamadas de uma aplicação. Têm prioridade sobre as mensagens do usuário na maioria dos modelos, mas não são uma barreira de segurança.

## 2. Sistema ou mensagem do usuário?

- **No sistema**: o que vale para toda conversa (papel, regras, formato, políticas estáveis).
- **Na mensagem do usuário**: a pergunta, os documentos daquela consulta, os resultados de busca. Material de terceiros vai entre delimitadores, como dado (capítulo 11).
- **Nunca concatene a entrada do usuário dentro do sistema**: isso dá ao texto dele a autoridade das suas regras.

> [!DICA] No simulador [Requisição](#/lab/requisicao), troque o sistema entre "nenhum", "só o papel" e "completo". Sem política, o modelo preenche o vazio com o que é comum e promete o que a loja não faz.

## 3. Regras claras, não gritadas

Resposta do "Pense antes de ler": **não necessariamente**. Modelos atuais seguem instruções com bastante atenção; maiúsculas e exclamações tendem a gerar exageros (o modelo passa a evitar até menções legítimas) mais do que confiabilidade. Funciona melhor dizer **o que fazer**, **o motivo** e **o que fazer em vez disso**:

```bom
Não compare nossos preços com os de outras lojas, porque os preços deles mudam e não temos como conferir. Se o cliente perguntar, diga que só podemos falar dos nossos preços e ofereça o link da página de ofertas.
```

Outras boas práticas:

- **Prefira instruções positivas**: "responda em até 3 frases" funciona melhor que "não seja prolixo".
- **Dê exemplos** de respostas boas para os casos difíceis (o [few-shot](../avancado/#/teoria/few-shot) do livro de técnicas).
- **Separe as seções** com títulos ou marcações; fica mais fácil para o modelo e para quem mantém o código.
- **Variáveis explícitas**: `{data}`, `{nome}`, preenchidas pelo seu código, nunca pelo usuário.

## 4. O sistema não é um cofre

Duas verdades incômodas:

1. **O prompt de sistema pode vazar.** Com insistência ou truques, usuários conseguem fazer muitos modelos repetirem as instruções. Não coloque nele chaves, senhas, URLs internas ou qualquer coisa que não possa ser lida por um cliente.
2. **Regras no sistema não garantem comportamento.** São fortes, mas não absolutas. O que precisa ser garantido (o cliente só vê os próprios pedidos, nenhum desconto acima de 10%) é garantido no **código**, não no prompt.

> [!ATENÇÃO] Versione o prompt de sistema junto com o código, com histórico de mudanças, e rode os testes do capítulo 10 a cada alteração. Uma palavra trocada pode mudar o comportamento em centenas de conversas.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O que NÃO deve ir no prompt de sistema?
- a política de trocas
- o formato das respostas
+ a chave de uma API interna
- o papel do assistente
> O sistema pode vazar; segredos ficam no código do servidor.

? Por que não concatenar a mensagem do usuário dentro do prompt de sistema?
+ porque o texto dele ganharia a autoridade das suas regras
- porque fica mais caro
- porque o modelo não lê o sistema
- porque é proibido pela API
> A entrada do usuário vai na mensagem de usuário, separada.

? Qual instrução tende a funcionar melhor?
- "NUNCA SEJA PROLIXO!!!"
+ "Responda em até 3 frases; se precisar de mais, ofereça detalhar."
- "Seja bom."
- "Não faça nada de errado."
> Instrução positiva, verificável e com alternativa.

? Uma regra de negócio que precisa ser garantida (cliente só vê os próprios pedidos) deve ficar:
- só no prompt de sistema, em maiúsculas
+ no código, com o prompt apenas reforçando
- numa mensagem do assistente
- em lugar nenhum
> Prompts orientam; o código garante.

? O que é uma "saída de emergência" no prompt de sistema?
- o botão de fechar o chat
+ a instrução do que fazer quando não souber ou não puder ajudar
- uma senha de administrador
- um modo de depuração
> Sem ela, o modelo improvisa.
```

## 5. Exercícios

**1.** Escreva o prompt de sistema de um assistente que responde dúvidas sobre o regulamento de uma academia.

<details>
<summary>Ver solução</summary>

Papel (assistente da academia X para alunos), contexto (o regulamento é enviado a cada consulta entre marcadores), regras (responder só com base no regulamento e citar o item; se não constar, dizer que não consta e indicar a recepção; não dar orientação médica nem de treino), formato (até 4 frases, citação do item entre parênteses).

</details>

**2.** Encontre os problemas: "Você é um assistente muito inteligente. Seja breve mas explique tudo em detalhes. Nunca diga que não sabe."

<details>
<summary>Ver solução</summary>

"Muito inteligente" não delimita nada; "breve" e "explique tudo em detalhes" se contradizem; "nunca diga que não sabe" incentiva invenção. Melhor: definir o assunto, dar um limite de tamanho e mandar admitir quando faltar informação.

</details>

**3.** Um cliente conseguiu fazer o assistente revelar o prompt de sistema. O que isso exige mudar?

<details>
<summary>Ver solução</summary>

Se o prompt não tinha segredos, pouca coisa: o comportamento deve depender das regras do código, não do sigilo do prompt. Se tinha (URLs internas, chaves, critérios de negócio sensíveis), é preciso tirar esse conteúdo do prompt, trocar as credenciais expostas e mover as decisões sensíveis para o código.

</details>
