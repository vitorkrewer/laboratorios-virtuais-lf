# A API por dentro: mensagens e papéis

No aplicativo de chat, a conversa parece contínua: você escreve, a IA responde e "lembra" do que foi dito. Quando você chama um modelo pela API, descobre como isso funciona de verdade: **cada chamada é independente**. O seu código envia uma lista de mensagens, o modelo devolve a continuação, e pronto. Se a próxima chamada não levar o histórico, o modelo não sabe que houve uma conversa.

> [!DICA] **Volta 1 · A API por dentro.** Ao terminar, você vai conseguir:
> - **montar** uma requisição com mensagens de sistema, usuário e assistente;
> - **explicar** por que a API "esquece" e como o histórico é mantido;
> - **ler** a resposta: texto, motivo de parada e uso de tokens.

> [!DICA] **De volta à espiral.** No livro do dia a dia, vimos [por dentro](../dia-a-dia/#/teoria/por-dentro) que o modelo continua um texto, token por token, e que a "memória" é a janela de contexto. Aqui você vê essa janela sendo montada pelo seu código.

> [!INTUIÇÃO] **Pense antes de ler.** Você está construindo um chatbot. Na segunda pergunta do usuário, quem é responsável por lembrar a primeira: o modelo, o fornecedor da API ou o seu código? Guarde para a seção 2.

## 1. Uma requisição, por dentro

O formato varia entre fornecedores, mas a estrutura é quase sempre esta:

```json
{
  "model": "modelo-exemplo",
  "temperature": 0.3,
  "max_tokens": 400,
  "messages": [
    { "role": "system", "content": "Você é o assistente de atendimento da Loja Exemplo..." },
    { "role": "user", "content": "Meu pedido 4821 ainda não chegou." },
    { "role": "assistant", "content": "Sinto muito. O pedido 4821 saiu para entrega hoje." },
    { "role": "user", "content": "E se eu não estiver em casa?" }
  ]
}
```

| Papel | Quem escreve | Para quê |
|---|---|---|
| sistema (*system*, em algumas APIs *developer*) | você, o desenvolvedor | regras, papel, formato, limites da aplicação |
| usuário (*user*) | a pessoa que usa o app (ou o seu código) | perguntas e material |
| assistente (*assistant*) | o modelo, em respostas anteriores | histórico do que ele já disse |
| ferramenta (*tool*) | o seu código | resultados de funções executadas (capítulo 5) |

> [!DEFINIÇÃO] **Mensagens e papéis**: a entrada de um modelo de chat é uma lista ordenada de mensagens, cada uma marcada com quem a escreveu. Internamente, tudo vira uma única sequência de tokens com marcadores de papel.

## 2. A API não guarda a conversa

Resposta do "Pense antes de ler": **o seu código**. Na forma mais comum de uso, a API é *sem estado*: a cada turno, você reenvia o prompt de sistema, as mensagens anteriores e a mensagem nova. Alguns fornecedores oferecem guardar a conversa no servidor como opção, mas mesmo nesse caso tudo continua indo para a janela de contexto (e sendo cobrado).

Consequências práticas:

- **Custo cresce com a conversa**: o histórico é reenviado e cobrado a cada turno (capítulo 3).
- **Você controla a memória**: pode resumir mensagens antigas, cortar o que não importa ou guardar fatos num banco e reinserir só o relevante.
- **Bugs de histórico** são comuns: mensagens fora de ordem, papéis trocados, histórico de outro usuário misturado.

> [!DICA] No simulador [Requisição](#/lab/requisicao), desligue o envio do histórico e veja o modelo perder o número do pedido.

## 3. O código mínimo

Um exemplo em Python, com um endereço fictício. Os nomes reais dos campos e o SDK mudam entre fornecedores; a lógica não.

```python
import os, requests

historico = []  # o seu código guarda a conversa

def perguntar(texto):
    historico.append({"role": "user", "content": texto})
    r = requests.post(
        "https://api.exemplo.com/v1/chat",
        headers={"Authorization": f"Bearer {os.environ['LLM_KEY']}"},
        json={"model": "modelo-exemplo", "max_tokens": 400,
              "messages": [{"role": "system", "content": REGRAS}] + historico},
        timeout=60,
    )
    r.raise_for_status()
    dados = r.json()
    resposta = dados["texto"]                 # o nome do campo varia
    historico.append({"role": "assistant", "content": resposta})
    return resposta, dados["motivo_parada"], dados["uso"]
```

> [!ATENÇÃO] A chave da API fica no **servidor**, lida de uma variável de ambiente. Nunca no código do navegador ou do aplicativo móvel, nem no repositório (capítulo 11).

## 4. Ler a resposta

Além do texto, a resposta traz:

- **Motivo de parada**: terminou normalmente (`stop`, `end_turn`), bateu no limite de tokens (`length`, `max_tokens`) ou parou para chamar uma ferramenta. Resposta cortada no meio quase sempre é limite de saída.
- **Uso**: tokens de entrada e de saída daquela chamada, base da cobrança. Registre sempre (capítulo 12).
- **Identificador e modelo**: útil para registrar qual versão respondeu.

Trate o motivo de parada no código: uma resposta cortada não deve ser mostrada como se estivesse completa, nem passada para `JSON.parse`.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na forma mais comum de uso da API, quem mantém o histórico da conversa?
- o modelo
+ o seu código, que reenvia as mensagens a cada chamada
- o navegador do usuário, sozinho
- ninguém: o modelo não precisa de histórico
> A API é sem estado: cada chamada só vê o que você envia.

? Onde ficam as regras fixas da aplicação (papel, tom, limites)?
+ na mensagem de sistema
- numa mensagem de assistente
- no nome do modelo
- no motivo de parada
> O sistema é escrito pelo desenvolvedor e vale para a conversa toda.

? A resposta veio cortada no meio e o motivo de parada é "length". O que aconteceu?
- o modelo terminou o que queria dizer
+ a saída bateu no limite de tokens
- houve injeção de prompt
- a temperatura estava alta
> Aumente o limite ou peça respostas mais curtas.

? Por que o custo de uma conversa longa cresce a cada turno?
- o fornecedor cobra multa
+ o histórico inteiro é reenviado e cobrado em cada chamada
- o modelo fica mais lento
- só a última mensagem é cobrada
> Cada turno paga de novo pelos turnos anteriores.

? Onde a chave da API deve ficar?
- no JavaScript da página
- no repositório, num arquivo de configuração
+ no servidor, lida de variável de ambiente ou cofre de segredos
- na mensagem de sistema
> Qualquer chave no cliente pode ser copiada.
```

## 5. Exercícios

**1.** Escreva a lista de mensagens da terceira chamada de uma conversa em que o usuário perguntou "Qual o horário da loja?", recebeu "Das 9h às 18h." e agora pergunta "E no sábado?".

<details>
<summary>Ver solução</summary>

`[{system: regras}, {user: "Qual o horário da loja?"}, {assistant: "Das 9h às 18h."}, {user: "E no sábado?"}]`. Sem as duas mensagens do meio, "E no sábado?" não teria sentido para o modelo.

</details>

**2.** Uma conversa de suporte já tem 80 mensagens e está ficando cara. Proponha duas estratégias.

<details>
<summary>Ver solução</summary>

(1) Manter as últimas N mensagens e substituir as antigas por um resumo gerado periodicamente; (2) guardar fatos importantes (número do pedido, nome, problema) em campos estruturados e reinseri-los no sistema, descartando o resto do histórico. Teste as duas com casos reais: resumos podem perder detalhes.

</details>

**3.** O que o seu código deve fazer quando o motivo de parada for "limite de tokens" numa resposta que deveria ser JSON?

<details>
<summary>Ver solução</summary>

Não tentar interpretar: o JSON provavelmente está incompleto. Registrar o evento e tentar de novo com limite maior ou com pedido de saída mais enxuta; se persistir, devolver um erro tratado ao usuário.

</details>
