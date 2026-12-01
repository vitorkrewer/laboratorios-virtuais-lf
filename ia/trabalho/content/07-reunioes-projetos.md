# Reuniões, projetos e planejamento

Muito do trabalho em equipe passa por reuniões e planos: preparar a pauta, registrar o que foi decidido, quebrar um projeto em tarefas, prever o que pode dar errado. A IA ajuda em todas essas etapas, desde que receba o contexto do projeto e que alguém da equipe valide o resultado. Este capítulo traz pedidos prontos para cada etapa.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **preparar** pautas com objetivo e tempo para cada item;
> - **transformar** anotações em ata e plano de ação;
> - **usar** a IA para quebrar projetos em tarefas e antecipar riscos.

> [!DICA] **De volta à espiral.** No capítulo 4, você resumiu uma reunião depois que ela aconteceu. Agora a IA entra antes (pauta), durante (anotações) e depois (plano e acompanhamento).

> [!INTUIÇÃO] **Pense antes de ler.** Um plano de projeto gerado por IA, com datas e responsáveis, está pronto para ser enviado à equipe? Guarde para a seção 3.

## 1. Antes: a pauta

Reuniões sem pauta tendem a virar conversa. Peça uma pauta com **objetivo**, **tempo** e **decisão esperada** em cada item:

```prompt
Monte a pauta de uma reunião de 45 minutos com a equipe de marketing (5 pessoas). Objetivo: decidir o plano de divulgação da loja virtual, que lança no dia 12. Temas: verba extra pendente, canais, cronograma de posts. Para cada item: tempo, quem conduz e qual decisão precisamos tomar. Reserve 5 minutos no fim para próximos passos.
```

## 2. Depois: de anotações a ata e plano

Anotações soltas, uma transcrição ou até áudio transcrito podem virar uma ata organizada:

```prompt
Transforme as anotações abaixo numa ata com: participantes, decisões, pendências (tarefa, responsável, prazo) e pontos em aberto. Use só o que está nas anotações e escreva "não definido" onde faltar prazo ou responsável.

"""
[anotações]
"""
```

> [!DICA] No simulador [Resumo](#/lab/resumo), o objetivo "Só decisões e pendências" mostra esse formato pronto.

## 3. Planejar: quebrar o projeto em tarefas

A IA é boa em sugerir **estrutura**: etapas, tarefas, dependências, o que costuma ser esquecido. Ela não sabe a capacidade real da sua equipe, os prazos externos e o que já foi combinado.

Resposta do "Pense antes de ler": **não**. Um plano gerado é um **rascunho para discutir**. Datas e responsáveis inventados viram compromissos que ninguém assumiu. Bom pedido:

```prompt
Quebre o projeto abaixo em etapas e tarefas, com dependências entre elas. Não atribua responsáveis nem datas; marque as tarefas que costumam ser subestimadas. No fim, liste as perguntas que a equipe precisa responder antes de fechar o cronograma.

Projeto: [descrição, prazo final, equipe disponível]
```

## 4. Antecipar riscos

Duas técnicas que funcionam bem com IA:

- **Pré-mortem:** "Imagine que é daqui a 3 meses e o projeto fracassou. Liste os 10 motivos mais prováveis, do mais ao menos provável, e uma ação preventiva para cada." Você descarta o que não faz sentido e fica com o que a equipe não tinha pensado.
- **Advogado do diabo:** "Quais são os argumentos mais fortes contra este plano?" Útil antes de levar uma proposta à diretoria.

> [!ATENÇÃO] Listas de riscos da IA tendem a ser genéricas ("falta de comunicação", "atrasos"). Peça riscos **específicos do contexto** e mande a IA justificar cada um com um detalhe do projeto.

## 5. Acompanhar

- **Atualização semanal:** cole as pendências da semana anterior e o que foi feito, e peça "um status de 5 linhas para a diretoria: o que avançou, o que atrasou e por quê, e o que precisamos deles".
- **Retrospectiva:** cole as anotações e peça "agrupe em: o que funcionou, o que não funcionou e o que vamos mudar, com no máximo 3 ações".

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma boa pauta de reunião tem, para cada item:
- só o título
+ tempo, quem conduz e qual decisão é esperada
- a lista de convidados
- a ata da reunião anterior
> Objetivo claro evita conversa sem fim.

? Um plano de projeto gerado por IA com datas e responsáveis:
- pode ser enviado direto à equipe
+ é um rascunho; datas e responsáveis precisam ser combinados com a equipe
- é sempre irrealista
- substitui a reunião de planejamento
> A IA não conhece a capacidade nem os compromissos reais.

? A técnica do pré-mortem consiste em:
+ imaginar que o projeto fracassou e listar os motivos prováveis
- fazer a ata depois do fim do projeto
- cancelar projetos arriscados
- pedir que a IA aprove o plano
> Antecipa riscos que ninguém tinha pensado.

? Listas de riscos da IA tendem a ser genéricas. Para melhorar:
- peça mais riscos
+ peça riscos específicos, justificados com detalhes do projeto
- aceite como vieram
- peça em inglês
> Contexto transforma o genérico em útil.

? Para transformar anotações em ata sem invenções, peça que a IA:
- complete os prazos que faltarem
+ use só o que está nas anotações e escreva "não definido" onde faltar
- crie responsáveis para todas as tarefas
- resuma em uma linha
> Lacunas devem ficar visíveis.
```

## 6. Exercícios

**1.** Escreva o pedido de pré-mortem para a mudança do escritório para outro endereço.

<details>
<summary>Ver solução</summary>

"Nossa empresa, com 40 pessoas, muda de escritório em 60 dias para um prédio a 10 km. Imagine que a mudança deu muito errado. Liste os 8 motivos mais prováveis, específicos para esse contexto (internet, móveis, equipamentos, transporte das pessoas, clientes), do mais ao menos provável, com uma ação preventiva para cada."

</details>

**2.** O que você tiraria de um plano gerado por IA antes de mostrar à equipe?

<details>
<summary>Ver solução</summary>

Datas e responsáveis que ninguém combinou, estimativas de custo sem base e tarefas que não se aplicam ao seu contexto. Deixaria as etapas e as perguntas para discutir.

</details>

**3.** Escreva o pedido para gerar o status semanal de um projeto para a diretoria.

<details>
<summary>Ver solução</summary>

"Com base nas pendências da semana passada e no que foi feito (abaixo), escreva um status para a diretoria em até 5 linhas: o que avançou, o que atrasou e por quê, os riscos para o prazo final e o que precisamos deles. Use só as informações abaixo."

</details>
