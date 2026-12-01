# Mitos, projetos e política de uso

Este capítulo fecha a espiral do trabalho. Primeiro, você vai **avaliar** crenças comuns sobre IA nas empresas. Depois, vai **criar**: projetos para a sua equipe e o rascunho de uma política de uso de uma página. No fim, uma folha de consulta com os pedidos e cuidados do livro.

> [!DICA] **Volta 3 · Avaliar e criar.** Ao terminar, você vai conseguir:
> - **julgar** afirmações sobre IA no trabalho com argumentos;
> - **montar** uma biblioteca de modelos da equipe;
> - **rascunhar** uma política de uso clara e curta.

## 1. Mitos para avaliar

**Mito 1.** "Se a ferramenta é paga, posso colar qualquer coisa."

<details>
<summary>Ver avaliação</summary>

**Falso.** Pago não é o mesmo que corporativo. Um plano individual pago pode ter regras de dados parecidas com as do gratuito. O que importa é o contrato da empresa com o fornecedor e a classificação da informação (capítulo 11).

</details>

**Mito 2.** "Com IA, não preciso mais saber escrever bem."

<details>
<summary>Ver avaliação</summary>

**Falso.** Para revisar um texto, você precisa reconhecer o que é claro, correto e adequado. Quem escreve bem tira muito mais da IA, porque pede melhor e percebe quando o resultado está ruim.

</details>

**Mito 3.** "A IA é neutra, então decide melhor sobre pessoas."

<details>
<summary>Ver avaliação</summary>

**Falso.** Modelos aprendem com dados humanos, que têm vieses, e podem reproduzi-los com aparência de objetividade. Decisões sobre pessoas exigem critérios explícitos e responsabilidade humana (capítulo 12).

</details>

**Mito 4.** "Proibir a IA protege a empresa."

<details>
<summary>Ver avaliação</summary>

**Em geral, não.** Proibir sem oferecer alternativa tende a levar o uso para contas pessoais, sem controle (IA paralela). Uma ferramenta aprovada, regras claras e treinamento protegem mais.

</details>

**Mito 5.** "Se a resposta veio com fonte, está conferida."

<details>
<summary>Ver avaliação</summary>

**Falso.** Fontes, trechos e cláusulas também podem ser inventados ou não dizer o que a resposta afirma. Conferir é abrir a fonte e achar o trecho (capítulo 5).

</details>

**Mito 6.** "Quanto mais a equipe usa IA, mais produtiva ela fica."

<details>
<summary>Ver avaliação</summary>

**Não necessariamente.** Em tarefas fora do que a IA faz bem, o uso pode piorar o resultado. O que aumenta a produtividade é usar nas tarefas certas, com revisão, e medir (capítulo 13).

</details>

## 2. Projetos para a sua equipe

**Projeto 1 · Mapa de tarefas.**
Liste 15 tarefas recorrentes da equipe. Para cada uma, marque ganho (alto, médio, baixo), risco (alto, médio, baixo) e o tipo de informação envolvida. Escolha as duas com ganho alto e risco baixo para começar.

**Projeto 2 · Biblioteca de modelos.**
Crie três modelos de prompt para as tarefas escolhidas, com variáveis, delimitadores e regras (capítulo 8). Teste cada um com cinco casos reais e um colega usando sem explicação. Publique num lugar compartilhado, com dono e versão.

**Projeto 3 · Piloto de duas semanas.**
Meça a linha de base, rode o piloto com os modelos e avalie às cegas com uma rubrica (capítulo 13). Apresente o resultado em uma página, com a recomendação.

**Projeto 4 · Checklist de revisão.**
Escreva um checklist de 4 a 6 itens para revisar o que sai com IA na sua área (números, nomes, promessas, tom, dados de terceiros). Cole perto de quem revisa.

## 3. Rascunho de política de uso (uma página)

```prompt
Escreva o rascunho de uma política de uso de IA generativa de uma página para [tipo de empresa, número de pessoas]. Seções: 1) ferramentas permitidas; 2) o que pode e o que não pode ser colado, com exemplos por nível de sigilo (público, interno, confidencial, restrito); 3) revisão obrigatória antes de enviar a clientes ou publicar; 4) proibição de decisões sobre pessoas tomadas só por IA; 5) transparência com clientes; 6) a quem perguntar. Linguagem simples, sem jargão jurídico. Marque com [DEFINIR] o que depende de decisão da liderança.
```

> [!ATENÇÃO] O rascunho é ponto de partida. A versão final precisa ser validada pela liderança e, em geral, por jurídico, segurança da informação e o encarregado de dados.

> [!DICA] Use o simulador [Pode colar?](#/lab/sigilo) como exercício de treinamento: depois de ler a política, a equipe classifica os mesmos itens e compara as respostas.

## 4. Folha de consulta

| Tarefa | Pedido-chave | Cuidado | Capítulo |
|---|---|---|---|
| rascunho | a partir dos seus tópicos | conteúdo é seu | 2 |
| revisão | critérios + lista antes → depois | números e nomes mudam | 2 |
| e-mail | pedido no começo, assunto com prazo | firmeza ≠ formalidade | 3 |
| resumo | para quem e para quê | itens inventados | 4 |
| documento | só o documento, com trecho e cláusula | "não trata disso" | 5 |
| planilha | a fórmula, não o número | confira com um caso conhecido | 6 |
| projeto | estrutura, sem datas inventadas | validar com a equipe | 7 |
| modelo | fixo + variáveis + regras | testar antes de distribuir | 8 |
| relatório | mensagem principal; números da base | checagem de números | 9 |
| atendimento | só soluções aprovadas | a empresa cumpre o que promete | 10 |
| sigilo | informação × ferramenta | anonimizar | 11 |
| revisão | proporcional ao risco | viés de automação | 12 |
| adoção | piloto com rubrica | tempo total, não só escrita | 13 |

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um plano individual pago de um assistente de IA:
- permite colar qualquer dado da empresa
+ não equivale a uma ferramenta corporativa contratada pela empresa
- é sempre proibido
- dispensa a política da empresa
> Pago não é o mesmo que corporativo.

? Proibir a IA sem oferecer alternativa tende a:
+ levar o uso para contas pessoais, sem controle
- eliminar qualquer uso
- aumentar a produtividade
- proteger todos os dados
> É o caminho da IA paralela.

? Para começar a usar IA na equipe, as melhores tarefas são as de:
- risco alto e ganho baixo
+ ganho alto e risco baixo
- maior impacto em clientes
- decisões sobre pessoas
> Comece onde o erro custa pouco.

? Uma política de uso de IA deve incluir:
- só a lista de ferramentas proibidas
+ ferramentas permitidas, o que pode ser colado, revisão obrigatória e a quem perguntar
- o código-fonte das ferramentas
- a senha de acesso
> Clara, curta e prática.

? "Se veio com fonte, está conferido" é:
- verdade
+ falso: é preciso abrir a fonte e achar o trecho
- verdade só para contratos
- verdade se a fonte for em inglês
> Fontes também podem ser inventadas.
```
