# Avaliação automatizada

Em software comum, um teste passa ou falha sempre do mesmo jeito. Com modelos de linguagem, a mesma entrada pode gerar saídas diferentes, e "correto" muitas vezes é uma questão de grau. Mesmo assim, dá para testar, e é isso que separa um protótipo de um sistema em que se pode confiar: um **conjunto de avaliação** que roda a cada mudança de prompt, de modelo ou de código.

> [!DICA] **Volta 3 · Produção.** Ao terminar, você vai conseguir:
> - **montar** um conjunto de avaliação a partir de casos reais;
> - **combinar** verificações por código, juízes com rubrica e revisão humana;
> - **colocar** a avaliação no fluxo de integração, com limites de regressão.

> [!DICA] **De volta à espiral.** No livro de técnicas, você aprendeu a [testar prompts](../avancado/#/teoria/avaliacao) com casos e rubrica, à mão. Aqui o mesmo método vira código que roda sozinho.

> [!INTUIÇÃO] **Pense antes de ler.** Para avaliar um extrator de boletos, você usaria um modelo juiz ("a extração está boa?") ou verificações por código? Guarde para a seção 2.

## 1. O conjunto de avaliação

Cada caso tem uma **entrada** e o que define sucesso (a resposta esperada ou critérios).

```json
{"id": "bol-017", "entrada": "Segue a cobrança da Editora Norte: R$ 1.250,00, vencimento 20/02/2027.",
 "esperado": {"cliente": "Editora Norte", "valor": 1250, "vencimento": "2027-02-20", "urgente": false},
 "tags": ["milhar", "sem-urgencia"]}
```

De onde vêm os casos:

- **Produção**: entradas reais (anonimizadas), principalmente as que deram errado. Cada bug corrigido vira um caso.
- **Casos de borda** pensados de propósito: vazio, enorme, outra língua, formato estranho, tentativa de injeção.
- **Etiquetas** (*tags*) para medir por tipo: um prompt pode melhorar no geral e piorar num grupo importante.

Comece com 30 a 50 casos bem escolhidos; cresça com o tempo.

## 2. Três tipos de verificação

Resposta do "Pense antes de ler": **verificações por código**, sempre que possível. São baratas, rápidas, determinísticas e não têm vieses.

| Tipo | Exemplos | Quando usar |
|---|---|---|
| por código | igualdade de campos, esquema válido, número com tolerância, regex, citação existe entre os trechos, resposta contém "não encontrei" | sempre que o critério for objetivo |
| modelo juiz com rubrica | "o resumo menciona todos os prazos? (0/1)", "o tom segue o guia? (0/1)" | critérios abertos, em escala |
| revisão humana | amostra semanal, casos de alto risco, calibrar o juiz | onde o erro é caro e para conferir o juiz |

O modelo juiz tem os vieses vistos no [livro de técnicas](../avancado/#/teoria/vieses-modelo) (posição, tamanho, autopreferência). Use critérios binários, um por vez, e compare as notas dele com notas humanas numa amostra antes de confiar.

> [!DICA] No simulador [JSON](#/lab/json), a validação de esquema e a conferência do valor com o texto são exemplos de verificações por código. Repare que o esquema sozinho deixa passar o valor 1,25.

## 3. Em código

```python
import json, pytest

CASOS = [json.loads(l) for l in open("evals/boletos.jsonl")]

@pytest.mark.parametrize("caso", CASOS, ids=lambda c: c["id"])
def test_extracao(caso):
    saida = extrair(caso["entrada"])
    for campo, valor in caso["esperado"].items():
        if isinstance(valor, float):
            assert saida[campo] == pytest.approx(valor), campo
        else:
            assert saida[campo] == valor, campo

def test_taxa_minima():
    acertos = sum(avaliar(c) for c in CASOS)
    assert acertos / len(CASOS) >= 0.95        # limite de regressão
```

Na integração contínua:

- rode a avaliação **em todo PR que mexe em prompt, modelo ou código de IA**;
- compare com a versão principal e mostre o que **mudou de passar para falhar**;
- defina limites por grupo (ex.: 100% nos casos de segurança, 95% no geral);
- registre custo e tempo médio por caso: uma melhora de 1 ponto que dobra o custo pode não valer.

## 4. Variação e repetição

Como as saídas variam, um caso pode passar numa rodada e falhar na seguinte. Para casos importantes, rode **várias vezes** e meça a taxa de acerto; um caso que passa 3 de 5 vezes é um problema, mesmo que "passe" hoje. Use temperatura baixa nos testes de tarefas determinísticas e guarde as saídas de cada rodada para comparar.

> [!ATENÇÃO] Avaliação offline não substitui sinais da produção: taxa de erros de validação, casos enviados para humanos, avaliações dos usuários. Os dois se alimentam: falhas em produção viram casos do conjunto.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Para verificar se o valor extraído está correto, o melhor é:
+ comparar por código com o valor esperado
- perguntar a um modelo juiz
- ler todas as saídas à mão sempre
- confiar no esquema
> Critério objetivo, verificação por código.

? Um bom destino para um bug corrigido em produção é:
- esquecer
+ virar um caso no conjunto de avaliação
- virar uma regra em maiúsculas no prompt
- ser escondido nos logs
> Assim ele não volta sem ser notado.

? Antes de confiar num modelo juiz, você deve:
- usar a maior temperatura
+ comparar as notas dele com notas humanas numa amostra
- deixar que ele avalie as próprias respostas
- pedir notas de 0 a 100 sem critérios
> O juiz também precisa ser avaliado.

? Um caso passa 3 de 5 vezes. O que isso indica?
- que está tudo certo
+ instabilidade que precisa ser investigada
- erro na API
- que o caso deve ser removido
> Taxa de acerto importa mais que uma rodada.

? Por que usar etiquetas (tags) nos casos?
+ para medir o desempenho por tipo de caso e achar pioras em grupos específicos
- para enfeitar o arquivo
- para o modelo ler
- para reduzir o custo da API
> A média pode esconder uma piora importante.
```

## 5. Exercícios

**1.** Escreva 3 verificações por código para um assistente de RAG que deve citar trechos.

<details>
<summary>Ver solução</summary>

(1) Todo id citado existe entre os trechos enviados; (2) em perguntas sem resposta na base, a saída contém a frase de "não encontrei"; (3) a resposta não ultrapassa N palavras. Outras: números citados aparecem no trecho correspondente.

</details>

**2.** A versão B do prompt sobe o acerto geral de 91% para 94%, mas cai de 100% para 92% nos casos de segurança. Publicar?

<details>
<summary>Ver solução</summary>

Não. O grupo de segurança tem limite próprio (100%). Investigar os casos que passaram a falhar, ajustar o prompt e rodar de novo. A média melhor não compensa a regressão num grupo crítico.

</details>

**3.** Por que registrar custo e tempo por caso junto com o acerto?

<details>
<summary>Ver solução</summary>

Porque mudanças de prompt e modelo trocam qualidade por custo e latência. Ver os três juntos permite decidir com números, por exemplo rejeitar uma melhora de 1 ponto que dobra o custo ou aceitar uma pequena perda num modelo 5 vezes mais barato.

</details>
