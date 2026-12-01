# Produção: falhas, cache e observabilidade

No protótipo, a API sempre responde. Em produção, ela demora, recusa por limite de uso, cai por alguns minutos, devolve JSON cortado. E quando um usuário reclama que "a IA respondeu besteira ontem", você precisa saber exatamente o que foi enviado, para qual modelo, com qual versão do prompt. Este capítulo trata da engenharia em volta da chamada.

> [!DICA] **Volta 3 · Produção.** Ao terminar, você vai conseguir:
> - **tratar** tempo limite, erros temporários e limites de uso com novas tentativas seguras;
> - **reduzir** custo e espera com streaming, cache e filas;
> - **registrar** o necessário para depurar, medir e auditar.

> [!DICA] **De volta à espiral.** No livro de trabalho, [medir o ganho](../trabalho/#/teoria/medir-ganho) exigia números antes e depois. Em produção, os números vêm dos registros que você decide guardar agora.

> [!INTUIÇÃO] **Pense antes de ler.** A API devolveu erro de "muitas requisições" (429). Tentar de novo imediatamente, em laço, é uma boa ideia? Guarde para a seção 1.

## 1. Falhas e novas tentativas

| Situação | O que fazer |
|---|---|
| tempo limite estourado | defina sempre um tempo limite; tente de novo poucas vezes |
| 429 (limite de uso) | espere (respeite o cabeçalho de espera, se houver) e tente com atraso crescente |
| 5xx (erro do fornecedor) | nova tentativa com atraso crescente; depois, alternativa |
| 400 (pedido inválido) | **não** repita: o erro é seu (contexto grande demais, parâmetro errado) |
| resposta cortada ou JSON inválido | tratamento do capítulo 4 |

Resposta do "Pense antes de ler": **não**. Repetir imediatamente agrava a sobrecarga e prolonga o bloqueio. Use **atraso exponencial com variação aleatória** (*backoff* com *jitter*): 1 s, 2 s, 4 s..., cada um com um sorteio para que milhares de clientes não tentem no mesmo instante.

```python
import random, time

def chamar_com_tentativas(req, tentativas=4):
    for i in range(tentativas):
        try:
            return cliente.chamar(req, timeout=30)
        except (Timeout, LimiteDeUso, ErroDoServidor) as e:
            if i == tentativas - 1:
                raise
            espera = getattr(e, "retry_after", None) or (2 ** i) + random.random()
            time.sleep(espera)
```

> [!ATENÇÃO] Novas tentativas e **ações** não combinam sem cuidado: se a chamada que "falhou" chegou a disparar um envio de e-mail ou um pagamento, repetir duplica a ação. Use identificadores de idempotência nas ferramentas de escrita.

**Alternativas** quando tudo falha: outro modelo (testado com o mesmo conjunto de avaliação), uma resposta degradada honesta ("não consegui consultar agora, tente em alguns minutos") ou fila para processar depois.

## 2. Espera e custo

- **Streaming**: mostre o texto conforme ele é gerado. O tempo total é o mesmo, mas a espera percebida cai muito. Permita cancelar.
- **Cache de prompt** (do fornecedor): prefixos fixos no começo da entrada, como no capítulo 3.
- **Cache de respostas** (seu): para perguntas idênticas e não personalizadas (por exemplo, "qual o horário da loja?"). Cuidado para não servir a resposta de um usuário a outro.
- **Filas e lote**: o que não precisa ser imediato (classificar, resumir à noite) vai para fila ou lote, com desconto e sem disputar o limite de uso do tempo real.
- **Limites do fornecedor**: requisições e tokens por minuto. Meça o pico, não a média.

> [!DICA] No simulador [Custo](#/lab/custo), veja a estimativa de espera crescer com os tokens de saída e compare o custo com e sem cache.

## 3. O que registrar

Para cada chamada:

| Campo | Para quê |
|---|---|
| id da requisição e do usuário (pseudônimo) | rastrear uma reclamação |
| modelo e versão exata | saber o que respondeu |
| versão do prompt | comparar antes e depois de mudanças |
| tokens de entrada, saída e cache; custo | orçamento e alertas |
| tempo até o primeiro token e total | experiência do usuário |
| motivo de parada, chamadas de ferramenta, erros de validação | qualidade e depuração |
| entrada e saída (mascaradas, com retenção definida) | reproduzir casos e criar avaliações |

> [!DEFINIÇÃO] **Observabilidade**: capacidade de entender o comportamento de um sistema em produção a partir do que ele registra (logs, métricas e rastros), sem precisar reproduzir o problema às cegas.

Monte painéis com custo por dia, taxa de erros, latência (mediana e percentil 95), taxa de validação falha e casos enviados para humanos, com alertas de custo e de erro.

## 4. Mudanças com segurança

Trate o prompt como código: versão no repositório, revisão, avaliação no CI (capítulo 10) e lançamento gradual (uma parte dos usuários primeiro, com comparação de métricas). Fixe a versão do modelo quando o fornecedor permitir e planeje a troca antes da data de descontinuação.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Ao receber 429 (limite de uso), o correto é:
- repetir imediatamente em laço
+ esperar com atraso crescente e variação aleatória
- trocar a chave da API
- desistir para sempre
> Backoff com jitter evita agravar a sobrecarga.

? Um erro 400 (pedido inválido) deve ser:
- repetido várias vezes
+ corrigido no seu código, sem nova tentativa automática
- ignorado
- enviado ao usuário como está
> O problema está na requisição.

? Por que usar identificadores de idempotência em ferramentas de escrita?
+ para que novas tentativas não dupliquem ações como pagamentos ou envios
- para deixar a resposta mais rápida
- para economizar tokens
- para o modelo lembrar a conversa
> Repetir uma chamada não pode repetir o efeito.

? O streaming reduz principalmente:
- o custo
+ a espera percebida pelo usuário
- o número de tokens
- os erros de validação
> O texto aparece enquanto é gerado.

? Qual registro é essencial para comparar o comportamento antes e depois de mudar o prompt?
- a cor da interface
+ a versão do prompt usada em cada chamada
- o nome do desenvolvedor
- o horário do commit
> Sem versão, você não sabe qual prompt gerou cada resposta.
```

## 5. Exercícios

**1.** Desenhe a estratégia de falhas de um assistente de atendimento em tempo real.

<details>
<summary>Ver solução</summary>

Tempo limite de 20 a 30 s; até 3 novas tentativas com backoff e jitter para tempo limite, 429 e 5xx; depois, modelo alternativo já avaliado; se também falhar, mensagem honesta e opção de falar com humano. Nada de nova tentativa automática em ferramentas de escrita sem idempotência. Alertas se a taxa de falha passar de um limite.

</details>

**2.** Que painel você mostraria numa reunião semanal sobre o assistente?

<details>
<summary>Ver solução</summary>

Custo por dia e por conversa, latência mediana e p95, taxa de erros da API, taxa de JSON inválido ou validação falha, casos encaminhados a humanos, avaliações dos usuários e resultado do conjunto de avaliação da versão atual.

</details>

**3.** Quando o cache de respostas é perigoso?

<details>
<summary>Ver solução</summary>

Quando a resposta depende do usuário (pedidos, saldo, dados pessoais) ou de informação que muda (estoque, preços). Servir do cache pode mostrar dados de outra pessoa ou desatualizados. Só use para perguntas idênticas, não personalizadas e com validade curta.

</details>
