# Chamada de ferramentas

Um modelo sozinho só produz texto. Ele não sabe o status do pedido 4821, não consulta o estoque, não calcula o frete. A **chamada de ferramentas** (*tool use* ou *function calling*) resolve isso: você descreve funções que o seu sistema sabe executar, o modelo decide quando precisa de uma e pede, o seu código executa e devolve o resultado. É a base de assistentes úteis e de agentes.

> [!DICA] **Volta 2 · Construir.** Ao terminar, você vai conseguir:
> - **descrever** ferramentas que o modelo usa bem;
> - **implementar** o ciclo pedido → execução → resultado → resposta;
> - **tratar** argumentos inválidos, erros e ações que exigem confirmação.

> [!DICA] **De volta à espiral.** No livro de técnicas, a [cadeia de prompts](../avancado/#/teoria/decompor) tinha etapas definidas por você. Com ferramentas, quem escolhe a próxima etapa é o modelo, dentro das opções que você oferece.

> [!INTUIÇÃO] **Pense antes de ler.** Quando o modelo "chama" a função `consultar_pedido`, onde ela roda: nos servidores do fornecedor do modelo ou no seu sistema? Guarde para a seção 1.

## 1. O ciclo

Resposta do "Pense antes de ler": **no seu sistema**. O modelo só escreve um pedido estruturado.

1. Você envia a pergunta **e** a lista de ferramentas (nome, descrição, esquema dos argumentos).
2. O modelo responde com um pedido: "chame `consultar_pedido` com `{"numero": "4821"}`". O motivo de parada indica que é uma chamada de ferramenta.
3. O seu código valida os argumentos, executa a função e anexa o resultado numa mensagem de papel *ferramenta*.
4. Você chama o modelo de novo, com tudo. Ele pode pedir outra ferramenta (voltando ao passo 2) ou dar a resposta final.

```python
while True:
    r = chamar_modelo(msgs, tools=FERRAMENTAS)
    if r.motivo != "ferramenta":
        return r.texto
    msgs.append(r.mensagem)                       # o pedido do modelo
    for chamada in r.chamadas:                    # pode vir mais de uma
        try:
            args = validar(chamada.nome, chamada.argumentos)
            resultado = EXECUTORES[chamada.nome](**args)
        except Exception as e:
            resultado = {"erro": str(e)}          # devolva o erro ao modelo
        msgs.append({"role": "tool", "id": chamada.id, "content": json.dumps(resultado)})
```

> [!DICA] No simulador [Ferramentas](#/lab/ferramentas), escolha "O pedido 4821 chega até sexta?": o modelo chama `consultar_pedido`, usa o CEP devolvido para chamar `prazo_entrega` e só então responde.

## 2. Ferramentas que o modelo usa bem

A descrição é um prompt. O modelo decide **se**, **quando** e **com quais argumentos** chamar a partir dela.

```bom
{
  "name": "prazo_entrega",
  "description": "Prazo em dias úteis para entregar num CEP brasileiro. Use quando o cliente perguntar quando algo chega. Envie o CEP com 8 dígitos, sem traço.",
  "parameters": {
    "type": "object",
    "properties": { "cep": { "type": "string", "pattern": "^[0-9]{8}$" } },
    "required": ["cep"]
  }
}
```

```ruim
{ "name": "prazo", "description": "cep", "parameters": { "cep": "string" } }
```

- **Uma ferramenta, uma tarefa**, com nome claro.
- **Diga quando usar** (e quando não usar) e o formato de cada argumento.
- **Poucas ferramentas por vez**: com dezenas parecidas, o modelo escolhe pior. Agrupe ou filtre conforme o contexto.
- **Devolva resultados enxutos**: só os campos úteis, não a linha inteira do banco.

## 3. Quando dá errado

| Problema | Defesa |
|---|---|
| argumento fora do formato (`"#4821"`, `"30140-071"`) | validar no código; normalizar o que for seguro; devolver erro claro |
| exceção na ferramenta | devolver `{"erro": "..."}` ao modelo, não um resultado vazio |
| ferramenta inexistente ou nome errado | responder com erro e a lista válida |
| laço de chamadas | limite de chamadas por pergunta |
| ação irreversível (cancelar, pagar, enviar) | exigir confirmação do usuário **no código**, fora do modelo |

> [!ATENÇÃO] Se o seu código engole um erro e devolve `{}`, o modelo não sabe que falhou e tende a **inventar** um resultado plausível. No simulador, desligue "devolver erros ao modelo" e veja o pedido aparecer como entregue.

## 4. Permissões

A ferramenta roda com as permissões do **seu** sistema, mas quem escolhe os argumentos é um modelo que lê texto do usuário e de terceiros. Então:

- a ferramenta usa a identidade do **usuário logado**, nunca uma conta de administrador;
- filtros de segurança (o cliente só vê os próprios pedidos) ficam **dentro** da ferramenta;
- ferramentas de escrita são separadas das de leitura e passam por confirmação.

Protocolos abertos como o MCP (*Model Context Protocol*) padronizam a forma de expor ferramentas e dados para aplicações de IA. Eles facilitam a integração, mas não mudam essas regras: cada ferramenta conectada é uma capacidade a mais que precisa de limites.

> [!DEFINIÇÃO] **Chamada de ferramentas**: recurso em que o modelo, em vez de responder com texto, devolve o nome de uma função e os argumentos em formato estruturado, para que o código da aplicação a execute e devolva o resultado.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Quem executa a função numa chamada de ferramenta?
- o modelo
+ o código da sua aplicação
- o fornecedor da API, sempre
- o navegador do usuário
> O modelo só pede; você executa e devolve.

? A ferramenta lançou uma exceção. O que fazer?
- devolver um resultado vazio
+ devolver uma mensagem de erro clara ao modelo
- encerrar a conversa sem aviso
- repetir a mesma chamada para sempre
> Com o erro, o modelo pode corrigir os argumentos ou avisar o usuário.

? O que mais influencia o modelo a chamar a ferramenta certa, com os argumentos certos?
+ nome e descrição claros, com formato dos argumentos
- o nome da variável no código
- a ordem alfabética das ferramentas
- a temperatura alta
> A descrição é o prompt da ferramenta.

? Onde deve ficar a regra "o cliente só vê os próprios pedidos"?
- só no prompt de sistema
+ dentro da ferramenta, usando a identidade do usuário logado
- na descrição da ferramenta
- em lugar nenhum
> O código garante; o modelo pode ser manipulado.

? Uma ferramenta de cancelar pedidos deve:
- ser executada sempre que o modelo pedir
+ exigir confirmação do usuário, controlada pelo código
- ficar escondida no prompt
- usar uma conta de administrador
> Ações irreversíveis passam por um "sim" humano.
```

## 5. Exercícios

**1.** Escreva a definição de uma ferramenta `buscar_livro` que procura no catálogo por título ou autor.

<details>
<summary>Ver solução</summary>

Nome `buscar_livro`; descrição: "Procura livros no catálogo da loja por título, autor ou ambos. Use quando o cliente mencionar um livro específico. Retorna até 5 resultados com título, autor, preço e estoque."; parâmetros: `titulo` (string, opcional), `autor` (string, opcional), com a regra de que ao menos um deve ser informado (validada no código).

</details>

**2.** O modelo chamou `prazo_entrega` com `{"cep": "30140-071"}` e a sua validação recusa. Escreva a mensagem de erro que você devolve.

<details>
<summary>Ver solução</summary>

`{"erro": "cep inválido: envie 8 dígitos sem traço, por exemplo 30140071"}`. Mensagem específica, com o formato esperado e um exemplo, para o modelo corrigir na próxima chamada. (Normalizar removendo o traço no código também é uma opção segura aqui.)

</details>

**3.** Por que limitar o número de chamadas de ferramenta por pergunta?

<details>
<summary>Ver solução</summary>

Para evitar laços (o modelo chamando a mesma ferramenta repetidamente), controlar custo e tempo de resposta e reduzir o estrago de um comportamento inesperado. Ao atingir o limite, o código encerra e responde com o que tem ou com um erro tratado.

</details>
