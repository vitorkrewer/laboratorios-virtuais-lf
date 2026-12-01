# Revisão humana, vieses e responsabilidade

"Um humano revisa" virou a frase padrão de quem usa IA no trabalho. Mas revisar de verdade é diferente de bater o olho e aprovar. Este capítulo analisa o que torna uma revisão eficaz, por que pessoas tendem a confiar demais em máquinas e onde a IA pode reproduzir discriminação, especialmente em decisões sobre pessoas.

> [!DICA] **Volta 3 · Analisar e avaliar.** Ao terminar, você vai conseguir:
> - **definir** níveis de revisão conforme o risco da tarefa;
> - **reconhecer** o viés de automação e o viés nos dados;
> - **avaliar** quando a IA não deve participar de uma decisão sobre pessoas.

> [!DICA] **De volta à espiral.** No capítulo 1, a regra de ouro era "a IA rascunha, você revisa, quem assina responde". Aqui você analisa o que "revisar" significa na prática, e quando a revisão não basta.

> [!INTUIÇÃO] **Pense antes de ler.** Um sistema de triagem de currículos foi treinado com os currículos de quem a empresa contratou nos últimos dez anos. Ele vai ser neutro? Guarde para a seção 3.

## 1. Revisão proporcional ao risco

| Risco | Exemplos | Revisão |
|---|---|---|
| baixo | rascunho interno, ideias, reorganizar anotações | leitura rápida pelo próprio autor |
| médio | e-mail a cliente, resumo de reunião, relatório interno | o autor confere fatos, números e tom |
| alto | contrato, parecer, comunicação pública, decisão sobre pessoas | conferência linha a linha, de preferência por uma segunda pessoa, com as fontes |

> [!DEFINIÇÃO] **Revisão humana efetiva** significa que a pessoa que revisa tem **tempo**, **conhecimento** e **autoridade** para mudar ou recusar o resultado. Sem esses três, a "revisão" é só um carimbo.

> [!EXEMPLO] Advogados nos Estados Unidos foram multados em 2023 por apresentar a um tribunal uma petição com decisões judiciais inventadas por IA. O texto passou por pessoas antes de ser enviado; ninguém conferiu as citações.

## 2. Viés de automação

Pessoas tendem a confiar demais em respostas de sistemas automáticos, sobretudo quando eles costumam acertar e quando o texto é bem escrito. Isso se chama **viés de automação**. Os sinais:

- aprovar sem ler até o fim "porque da última vez estava certo";
- corrigir a própria opinião para concordar com a IA, sem verificar;
- deixar de procurar a fonte porque "a IA já pesquisou".

Defesas práticas: checklists curtos do que conferir (números, nomes, prazos, promessas), conferência por amostragem mesmo quando tudo parece bem e uma segunda pessoa para os casos de risco alto.

> [!DICA] No simulador [Documento](#/lab/documento), no modo "com o documento", as respostas certas e a inventada têm o mesmo tom. É exatamente o cenário em que o viés de automação aparece.

## 3. Viés nos dados

Resposta do "Pense antes de ler": **provavelmente não**. Se a empresa contratou mais homens que mulheres para certas funções no passado, o sistema aprende que "currículos como os de quem foi contratado" são melhores, e reproduz o padrão. Um caso conhecido: em 2018, foi noticiado que uma grande empresa de tecnologia abandonou uma ferramenta experimental de recrutamento depois de perceber que ela penalizava currículos com termos associados a mulheres.

Modelos de linguagem aprenderam com textos humanos, que contêm estereótipos. Eles podem:

- associar profissões a um gênero ("o engenheiro", "a enfermeira");
- avaliar de forma diferente textos com nomes, sotaques escritos ou origens diferentes;
- tratar como "neutro" o ponto de vista do grupo mais representado nos dados.

## 4. Decisões sobre pessoas

Contratar, avaliar desempenho, promover, demitir, conceder crédito ou benefícios: nessas decisões, erros e vieses afetam a vida de alguém. Boas práticas:

- **a IA não decide**: pode organizar informações, mas a decisão e a justificativa são humanas;
- **critérios explícitos e iguais para todos**, definidos antes, e não "o que a IA achou melhor";
- **tirar informações irrelevantes** que podem enviesar (nome, foto, idade, endereço) quando a IA for usada para organizar candidaturas;
- **direito de revisão:** a LGPD prevê que a pessoa pode pedir a revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem seus interesses.

> [!ATENÇÃO] "A ferramenta indicou" não é justificativa para uma decisão sobre uma pessoa. Se você não consegue explicar a decisão com critérios próprios, ela não deveria ser tomada.

## 5. Transparência

Quando o uso de IA importa para quem recebe (um texto publicado, uma avaliação, um atendimento automatizado), é boa prática **informar**. Muitas empresas e instituições já exigem isso em suas políticas.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Revisão humana efetiva exige que a pessoa tenha:
- só acesso ao texto
+ tempo, conhecimento e autoridade para mudar ou recusar
- o mesmo cargo de quem escreveu
- uma ferramenta de IA melhor
> Sem esses três, é só um carimbo.

? Viés de automação é:
+ a tendência de confiar demais em respostas de sistemas automáticos
- um defeito de impressoras
- o viés de quem programa
- a preferência por trabalho manual
> Piora quando o sistema costuma acertar.

? Um sistema treinado com contratações passadas tende a:
- ser sempre neutro
+ reproduzir os padrões, inclusive os desiguais, dessas contratações
- contratar só quem tem mais experiência
- ignorar os dados
> Ele aprende com o passado.

? Em decisões sobre pessoas, a IA deve:
- decidir sozinha, por ser mais rápida
+ no máximo organizar informações; critérios e decisão são humanos
- ser proibida em qualquer etapa
- substituir a entrevista
> A decisão precisa de justificativa humana.

? Pela LGPD, uma pessoa afetada por decisão tomada só por tratamento automatizado pode:
- nada
+ pedir a revisão da decisão
- exigir que a empresa pare de usar computadores
- processar a empresa que fez a IA, apenas
> É um direito previsto na lei.
```

## 6. Exercícios

**1.** Defina o nível de revisão (baixo, médio, alto) para: (a) post para o perfil da empresa; (b) resumo da reunião semanal; (c) parecer técnico para um cliente.

<details>
<summary>Ver solução</summary>

(a) Médio ou alto, conforme o alcance: é comunicação pública; conferir fatos, tom e números. (b) Médio: o autor confere decisões, prazos e responsáveis. (c) Alto: conferência linha a linha, com fontes e, idealmente, uma segunda pessoa.

</details>

**2.** Escreva um checklist de 4 itens para revisar um texto feito com IA antes de enviar a um cliente.

<details>
<summary>Ver solução</summary>

1) Todos os números, nomes e datas conferidos na fonte. 2) Nenhuma promessa fora do aprovado. 3) Tom adequado ao cliente e à situação. 4) Nenhum dado de outro cliente ou informação interna no texto.

</details>

**3.** Uma colega quer usar IA para "dar nota" a 200 currículos. Que mudanças você proporia?

<details>
<summary>Ver solução</summary>

Definir antes os critérios da vaga e aplicá-los igualmente; usar a IA para extrair e organizar informações relevantes (experiência, formação, competências pedidas), sem nome, foto, idade ou endereço; não usar a "nota" da IA como decisão; revisar humanamente os resultados e conferir por amostragem se grupos diferentes estão sendo tratados de forma diferente.

</details>
