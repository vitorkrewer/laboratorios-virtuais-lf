# Saídas em JSON com esquema

Quando a resposta do modelo vai para outro programa (um banco de dados, uma tela, outra etapa), texto livre não serve. Você precisa de **dados com formato garantido**. Pedir "responda em JSON" funciona na maior parte das vezes, e "maior parte" é exatamente o problema: o seu código quebra nas outras.

> [!DICA] **Volta 1 · A API por dentro.** Ao terminar, você vai conseguir:
> - **escrever** um esquema (JSON Schema) para a saída;
> - **escolher** entre pedir no prompt e usar o modo estruturado da API;
> - **validar**, conferir e tentar de novo quando a saída falhar.

> [!DICA] **De volta à espiral.** No livro de técnicas, as [saídas estruturadas](../avancado/#/teoria/saidas-estruturadas) eram tabelas para a planilha. Aqui o leitor é o seu código, que não perdoa vírgula a mais.

> [!INTUIÇÃO] **Pense antes de ler.** Se a API garante que a saída segue o esquema, o seu código ainda precisa conferir alguma coisa? Guarde para a seção 3.

## 1. Como as saídas falham

No simulador [JSON](#/lab/json), com o pedido feito só no prompt, aparecem as falhas típicas:

| Falha | Exemplo |
|---|---|
| texto em volta | "Aqui está o JSON:" seguido de um bloco com crases |
| sintaxe | vírgula sobrando antes de `}` |
| tipo errado | `"valor": "R$ 1.250,00"` em vez de `1250` |
| campo faltando | sem `vencimento` quando o texto não tinha data |
| formato | `"10/03/2027"` em vez de `"2027-03-10"` |

## 2. Esquema, sempre

Escreva o contrato da saída como um esquema. Ele serve três vezes: para o modelo (no prompt ou na API), para a validação no seu código e como documentação.

```json
{
  "type": "object",
  "properties": {
    "cliente":    { "type": "string" },
    "valor":      { "type": "number", "description": "em reais, com ponto decimal: 1250.5" },
    "vencimento": { "type": ["string", "null"], "description": "AAAA-MM-DD; null se o texto não tiver data" },
    "urgente":    { "type": "boolean" }
  },
  "required": ["cliente", "valor", "vencimento", "urgente"],
  "additionalProperties": false
}
```

Boas práticas de desenho:

- **Diga o que fazer quando faltar o dado** (`null`, `"desconhecido"`): senão o modelo inventa.
- **Use enumerações** para categorias: `"categoria": {"enum": ["dúvida", "reclamação", "elogio"]}`.
- **Descreva unidades e formatos** nos campos.
- **Mantenha raso**: estruturas muito aninhadas erram mais e custam mais tokens.
- Se a tarefa exige raciocínio, inclua um campo de **justificativa** antes da resposta final, para o modelo "pensar" antes de decidir.

## 3. Pedir no prompt × modo estruturado

| Abordagem | Como | Garante sintaxe e tipos? |
|---|---|---|
| só no prompt | "responda só com JSON" | não |
| esquema e exemplo no prompt | o esquema e uma saída exemplo no texto | melhora muito, não garante |
| modo estruturado da API | o esquema vai num parâmetro e a geração é restrita a ele | sim, nos recursos de esquema que o fornecedor suporta |
| ferramenta "falsa" | define uma ferramenta cujo argumento é o esquema | em geral sim |

Resposta do "Pense antes de ler": **sim**. O modo estruturado garante **forma**, não **conteúdo**. No simulador, a Editora Norte sai com `"valor": 1.25` em vez de `1250`: JSON perfeito, dado errado. Confira o que der para conferir por código (o valor aparece no texto? a data existe? a soma bate?) e use avaliações (capítulo 10) para o resto.

> [!DEFINIÇÃO] **Saída estruturada**: geração restrita a um formato definido (em geral um JSON Schema), para que o resultado possa ser lido por programas sem tratamento manual.

## 4. Validar e tentar de novo

```python
import json
from jsonschema import validate, ValidationError

def extrair(texto, tentativas=2):
    msgs = [{"role": "user", "content": PEDIDO + texto}]
    for _ in range(tentativas):
        saida = chamar_modelo(msgs)                      # o seu cliente da API
        try:
            dados = json.loads(saida)
            validate(dados, ESQUEMA)
            conferir(dados, texto)                       # regras de negócio
            return dados
        except (json.JSONDecodeError, ValidationError, ValueError) as e:
            msgs += [{"role": "assistant", "content": saida},
                     {"role": "user", "content": f"A saída falhou: {e}. Devolva só o JSON corrigido."}]
    raise FalhaDeExtracao(texto)
```

Pontos importantes: limite o número de tentativas (custo), registre cada falha (elas mostram onde o prompt precisa melhorar) e tenha um caminho para quando tudo falhar (fila de revisão humana, erro claro).

> [!ATENÇÃO] Nunca execute nem interpole sem validação o que vier no JSON: um campo de texto pode conter HTML, SQL ou comandos vindos do documento de origem (capítulo 11).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O modo estruturado da API garante:
- que os dados estão corretos
+ que a saída segue o formato do esquema
- que não há alucinação
- que a resposta é curta
> Forma, não conteúdo.

? O texto não tem data de vencimento. O que o esquema deve prever?
- que o modelo escolha uma data provável
+ um valor explícito para ausência, como null
- que o campo seja omitido em silêncio
- a data de hoje
> Sem regra para a ausência, o modelo inventa.

? Na nova tentativa, o que ajuda o modelo a corrigir a saída?
+ enviar a mensagem de erro da validação
- repetir o mesmo pedido sem mudanças
- aumentar a temperatura
- apagar o esquema
> O erro diz exatamente o que consertar.

? Para categorias fixas, o melhor tipo no esquema é:
- texto livre
+ uma enumeração com os valores permitidos
- número
- objeto aninhado
> Enumerações eliminam variações de grafia.

? Um campo "observacao" do JSON será exibido numa página. Ele deve ser:
- inserido com innerHTML
+ tratado como texto não confiável e escapado
- executado
- ignorado sempre
> O conteúdo pode vir do documento de origem, inclusive com código.
```

## 5. Exercícios

**1.** Escreva o esquema para classificar mensagens de clientes em categoria (dúvida, reclamação, elogio), urgência (baixa, média, alta) e um resumo de até 20 palavras.

<details>
<summary>Ver solução</summary>

Objeto com `categoria` (enum de 3 valores), `urgencia` (enum de 3 valores), `resumo` (string, com `maxLength` ou descrição "até 20 palavras"), todos obrigatórios e `additionalProperties: false`. Opcional: `justificativa` antes de `categoria`.

</details>

**2.** Proponha duas conferências por código para a extração de boletos do simulador.

<details>
<summary>Ver solução</summary>

(1) O valor formatado em reais aparece no texto de origem; (2) a data, quando existe, é uma data válida e aparece no texto no formato DD/MM/AAAA. Outras possíveis: o nome do cliente aparece no texto; `urgente` só é verdadeiro se o texto tiver palavras como "urgente" ou "prazo final".

</details>

**3.** Por que limitar o número de novas tentativas?

<details>
<summary>Ver solução</summary>

Cada tentativa custa tempo e dinheiro, e falhas persistentes costumam indicar problema no prompt, no esquema ou na entrada, que mais tentativas não resolvem. O melhor é registrar, mandar para revisão e corrigir a causa.

</details>
