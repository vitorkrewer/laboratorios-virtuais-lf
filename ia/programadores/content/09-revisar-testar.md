# Revisar, testar e depurar com IA

Escrever código é só uma parte do trabalho. Revisar, testar e depurar são onde a IA pode poupar mais tempo e também onde ela engana com mais facilidade: uma revisão que diz "parece ótimo", um teste que sempre passa, um diagnóstico confiante e errado. A regra deste capítulo é pedir **evidência** em cada etapa.

> [!DICA] **Volta 2 · Construir.** Ao terminar, você vai conseguir:
> - **pedir** revisões com critérios, severidade e localização;
> - **usar** a IA para escrever testes que reproduzem o problema antes da correção;
> - **depurar** com hipóteses e experimentos, não com palpites.

> [!DICA] **De volta à espiral.** No livro de técnicas, a [autocrítica](../avancado/#/teoria/autocritica) só funcionava com critérios explícitos. Revisão de código é autocrítica com lista de verificação.

> [!INTUIÇÃO] **Pense antes de ler.** Você pede "revise este código" e a IA responde com elogios e duas sugestões de nome de variável. O código está bom? Guarde para a seção 1.

## 1. Revisão com critérios

Resposta do "Pense antes de ler": **não dá para saber**. Pedidos vagos geram revisões genéricas, e modelos tendem a concordar com quem escreveu (a [bajulação](../dia-a-dia/#/teoria/avaliar)). Peça critérios e formato:

```prompt
Revise o diff abaixo como revisor sênior. Verifique, nesta ordem:
1. Correção: o código faz o que a descrição do PR diz? Algum caso de borda (vazio, nulo, fuso horário, concorrência) quebra?
2. Segurança: entrada sem validação, SQL ou comando montado com texto, segredo no código, permissão faltando.
3. Erros e falhas: exceções engolidas, recursos não fechados, novas tentativas sem limite.
4. Testes: o que mudou está coberto? Algum teste é frágil ou não testa nada?
Para cada problema: arquivo e linha, severidade (bloqueia / importante / sugestão), por que é problema e a correção proposta. Se não encontrar problemas num critério, diga "nada encontrado" e o que verificou. Não comente estilo que o formatador já resolve.
```

Dois cuidados: obrigar a IA a "achar pelo menos 5 problemas" gera falsos positivos; e uma revisão automática **complementa** a humana, não a substitui, principalmente em mudanças de segurança e de dados.

## 2. Teste primeiro

Para corrigir um bug com IA, peça primeiro um teste que **reproduz** o problema e **falha**:

```bom
O endpoint /pedidos retorna 500 quando o cupom é uma string vazia. Escreva um teste em tests/test_pedidos.py que reproduza isso e confirme que ele falha com o código atual. Só depois proponha a correção, e rode a suíte inteira.
```

Isso garante três coisas: o bug foi entendido, a correção resolve exatamente ele, e ele não volta. Peça também **casos de borda** explícitos ("liste 8 casos de borda para esta função antes de escrever os testes") e revise a lista: ela mostra se a IA entendeu o requisito.

> [!DICA] No simulador [Agente](#/lab/agente), compare o agente que roda os testes depois de editar com o que declara pronto sem rodar. É a diferença entre evidência e palpite.

## 3. Depurar com evidência

Um bom pedido de depuração parece um bom relatório de bug:

| Inclua | Exemplo |
|---|---|
| o que você esperava e o que aconteceu | esperado 200; recebido 500 |
| o erro completo | stack trace inteiro, não só a última linha |
| como reproduzir | comando, entrada, versão |
| o que já tentou | "não é cache: reproduz com o cache desligado" |
| o código relevante | a função e quem a chama |

E peça **hipóteses com testes**, não uma resposta:

```bom
Liste as 3 causas mais prováveis, em ordem. Para cada uma, diga que evidência no erro a apoia e qual experimento rápido a confirma ou descarta. Não proponha correção ainda.
```

> [!ATENÇÃO] Ao colar logs e stack traces, retire tokens, senhas, dados de clientes e endereços internos. Logs costumam ter mais segredos do que parece.

## 4. Outros usos que valem a pena

- **Explicar código desconhecido**: "explique o fluxo desta função, liste efeitos colaterais e o que acontece com entrada vazia".
- **Mensagens de commit e descrições de PR** a partir do diff, revisadas por você.
- **Migrações e conversões repetitivas** (trocar uma biblioteca, atualizar sintaxe), em lotes pequenos e com testes.
- **Gerar dados de teste** realistas e sem dados pessoais reais.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma revisão de código útil pede:
- só "revise isto"
+ critérios, localização, severidade e correção proposta
- no mínimo 10 problemas, sempre
- comentários sobre formatação
> Critérios explícitos evitam revisões genéricas.

? Por que escrever um teste que falha antes de corrigir o bug?
+ para provar que o bug foi reproduzido e que a correção resolve exatamente ele
- para deixar a suíte mais lenta
- porque a IA exige
- para esconder o bug
> E o teste impede que o bug volte.

? Num pedido de depuração, o mais útil é pedir:
- a correção imediata
+ hipóteses ordenadas com evidência e um experimento para cada
- que a IA adivinhe
- uma reescrita do sistema
> Experimentos descartam hipóteses erradas rápido.

? Obrigar a IA a sempre encontrar muitos problemas pode:
- melhorar tudo
+ gerar falsos positivos
- impedir a bajulação de vez
- reduzir o custo
> Peça "nada encontrado" com justificativa quando for o caso.

? Antes de colar um log para depurar, você deve:
- colar inteiro, sem olhar
+ remover tokens, senhas e dados de clientes
- traduzir para inglês
- apagar o stack trace
> Logs costumam carregar segredos.
```

## 5. Exercícios

**1.** Escreva o pedido para revisar uma mudança que adiciona upload de arquivos.

<details>
<summary>Ver solução</summary>

Critérios específicos: validação de tipo e tamanho no servidor; nome do arquivo tratado (sem caminho, sem caracteres perigosos); armazenamento fora da pasta pública ou com acesso controlado; limite por usuário; antivírus ou verificação, se aplicável; testes para arquivo vazio, grande demais e tipo não permitido. Formato: arquivo/linha, severidade, correção.

</details>

**2.** Monte o relatório de bug para: "a soma do carrinho às vezes dá um centavo a menos".

<details>
<summary>Ver solução</summary>

Esperado e obtido com um exemplo concreto (itens e valores), como reproduzir, o código que soma e arredonda, e o que já foi descartado. Pedir hipóteses (ex.: ponto flutuante em vez de centavos inteiros, arredondamento por item em vez de no total) e um experimento para cada.

</details>

**3.** A IA escreveu 12 testes e todos passaram de primeira. O que você verifica?

<details>
<summary>Ver solução</summary>

Se os testes testam o comportamento (quebrar o código de propósito e ver se falham), se não estão apenas repetindo a implementação, se cobrem os casos de borda pedidos e se não usam mocks que escondem o que deveria ser testado.

</details>
