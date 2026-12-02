# Modelos de prompt para a equipe

Quando cada pessoa da equipe escreve seus próprios pedidos, os resultados variam muito: uma recebe respostas ótimas, outra recebe textos genéricos, uma terceira cola dados que não devia. **Modelos de prompt** resolvem isso: um texto com as partes fixas já escritas e variáveis para preencher. Quando alguém melhora o modelo, toda a equipe ganha.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **separar** em um modelo o que é fixo do que muda;
> - **escrever** variáveis, delimitadores e regras claras;
> - **organizar** uma biblioteca de modelos da equipe.

> [!DICA] **De volta à espiral.** No livro anterior, você guardou modelos pessoais com [colchetes](../dia-a-dia/#/teoria/projetos-ia). Para uma equipe, o modelo precisa funcionar nas mãos de quem não o escreveu, então as regras ficam mais explícitas.

> [!INTUIÇÃO] **Pense antes de ler.** Um colega criou um modelo ótimo para responder clientes. Ele funciona para qualquer pessoa da equipe, sem explicação? Guarde para a seção 4.

## 1. Anatomia de um modelo

```prompt
Você vai responder à reclamação de um cliente da {{empresa}}.

Reclamação (entre as linhas):
---
{{reclamacao}}
---

Regras:
- Tom: {{tom}}.
- Reconheça o problema sem culpar o cliente.
- Ofereça apenas estas soluções: {{solucoes}}.
- Não prometa prazos nem valores que não estejam nas soluções acima.
- Até {{tamanho}} palavras, sem assinatura.
```

| Parte | Função |
|---|---|
| primeira linha | a tarefa, clara |
| variáveis `{{...}}` | o que muda a cada uso |
| delimitadores `---` | separam o texto colado das instruções |
| regras | o que fazer e o que nunca fazer |
| formato e tamanho | como a resposta deve vir |

> [!DEFINIÇÃO] Um **modelo de prompt** é um pedido reutilizável com partes fixas e **variáveis** marcadas para preencher. Chaves duplas (`{{nome}}`) e colchetes (`[NOME]`) são convenções comuns.

## 2. Boas variáveis

- **Nomes claros:** `{{reclamacao}}`, não `{{x}}`. Quem preenche precisa saber o que vai ali.
- **Exemplo de valor** ao lado do modelo, para guiar.
- **Opções fechadas** quando der: em vez de `{{tom}}` livre, "escolha: cordial, neutro ou formal".
- **Nada sensível fixo:** nomes de clientes, telefones e números internos entram como variáveis, nunca escritos no modelo.

> [!DICA] No simulador [Modelo](#/lab/modelo), abra "Descrição de vaga (fraco)" e corrija até todos os itens da verificação ficarem verdes. Depois clique em "outro exemplo de uso" no modelo de cliente para ver o mesmo modelo servindo outro caso.

## 3. Regras que valem ouro

As regras são o que impede os problemas mais caros:

- **o que a IA pode oferecer** (só as soluções listadas);
- **o que ela nunca pode prometer** (prazos, valores, exceções);
- **o que fazer quando falta informação** ("se não souber, diga que vai verificar");
- **o que não incluir** (dados pessoais, termos internos, críticas a concorrentes).

> [!ATENÇÃO] Num modelo de descrição de vaga, inclua regras como "use linguagem inclusiva" e "não peça idade, estado civil, foto ou outros dados que não tenham relação com a função". Modelos espalham boas e más práticas na mesma velocidade.

## 4. Testar antes de distribuir

Resposta do "Pense antes de ler": **nem sempre**. Um modelo que funciona com os casos de quem o escreveu pode falhar com casos diferentes. Antes de distribuir:

1. **teste com 3 a 5 casos reais variados**, incluindo um difícil (cliente muito irritado, pedido fora da política);
2. **peça para um colega usar sem explicação** e veja onde ele trava;
3. **escreva instruções de uso** em duas linhas: quando usar, o que preencher, o que conferir antes de enviar.

## 5. A biblioteca da equipe

Um lugar compartilhado (documento, wiki, pasta) com os modelos aprovados, cada um com:

| Campo | Exemplo |
|---|---|
| nome e finalidade | Resposta a reclamação de entrega |
| quando usar | reclamações de atraso ou avaria |
| ferramenta | assistente corporativo aprovado |
| o que conferir | soluções oferecidas, tom, dados do cliente |
| dono e versão | Ana, v3, revisado em março |

Alguns assistentes corporativos permitem salvar modelos e instruções como "assistentes personalizados" compartilhados com a equipe; o princípio é o mesmo.

> [!DICA] A [Oficina de Prompts](../oficina/) é a ideia deste capítulo levada ao extremo: modelos com variáveis, guardados em arquivos JSON, que viram formulários com o prompt anotado e botão de copiar. Veja a [Biblioteca de modelos](../biblioteca/#c=trabalho) (coleção "Trabalho e produtividade") e o [Gerador de prompts didáticos](../gerador/) como exemplos de como empacotar um bom prompt para quem não o escreveu.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Num modelo de prompt, as variáveis representam:
- as instruções fixas
+ o que muda a cada uso
- os dados sensíveis da empresa
- a resposta da IA
> As partes fixas ficam escritas.

? Por que usar delimitadores em volta da reclamação colada?
+ para a IA não confundir o texto do cliente com as instruções
- para enfeitar
- para traduzir
- para esconder a reclamação
> E para reduzir o efeito de instruções escondidas.

? Qual nome de variável é melhor?
- {{x}}
- {{campo1}}
+ {{reclamacao}}
- {{a}}
> Quem preenche precisa saber o que vai ali.

? A regra "não prometa prazos nem valores fora das soluções listadas" serve para:
- deixar o texto mais curto
+ evitar compromissos que a empresa não assumiu
- melhorar o tom
- traduzir a resposta
> As regras impedem os problemas mais caros.

? Antes de distribuir um modelo para a equipe, você deve:
- enviar sem testar
+ testar com casos variados e com um colega usando sem explicação
- testar só com o caso mais fácil
- proibir mudanças
> Modelos falham com casos que o autor não previu.
```

## 6. Exercícios

**1.** Transforme em modelo com variáveis: "Escreva um e-mail para o cliente João avisando que o pedido 889 vai atrasar 3 dias por falta de estoque, oferecendo frete grátis na próxima compra."

<details>
<summary>Ver solução</summary>

"Escreva um e-mail para o cliente {{nome_cliente}} avisando que o pedido {{numero_pedido}} vai atrasar {{dias_atraso}} dias por {{motivo}}. Ofereça apenas: {{compensacao}}. Peça desculpas uma vez, sem exagero. Pedido e nova data no primeiro parágrafo. Até 100 palavras. Não prometa nada além da compensação indicada."

</details>

**2.** Escreva as instruções de uso (duas linhas) para o modelo acima.

<details>
<summary>Ver solução</summary>

"Use quando um pedido atrasar por motivo da empresa. Preencha todas as variáveis com os dados do sistema e, antes de enviar, confira a nova data e se a compensação está aprovada pelo seu coordenador."

</details>

**3.** Cite duas regras que você incluiria num modelo para resumir reuniões.

<details>
<summary>Ver solução</summary>

"Use só o que está na transcrição" e "escreva 'não definido' quando faltar prazo ou responsável". Outras boas: "separe decisões de pendências" e "não inclua comentários pessoais dos participantes".

</details>
