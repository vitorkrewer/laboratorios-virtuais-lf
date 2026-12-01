# Escolher modelo e versionar prompts

Novos modelos aparecem a cada poucos meses, com tabelas de resultados em testes públicos. Nenhuma delas responde à pergunta que importa: **qual modelo resolve a sua tarefa, com a qualidade que você precisa, pelo menor custo e espera?** Isso só o seu conjunto de avaliação responde. Este capítulo é sobre decidir com números e trocar de modelo sem susto.

> [!DICA] **Volta 3 · Produção.** Ao terminar, você vai conseguir:
> - **comparar** modelos em qualidade, custo, latência e requisitos não funcionais;
> - **decidir** entre melhorar o prompt, usar RAG ou ajustar um modelo (*fine-tuning*);
> - **migrar** de modelo com o prompt versionado e avaliado.

> [!DICA] **De volta à espiral.** No livro do dia a dia, você viu que [modelos diferentes](../dia-a-dia/#/teoria/o-que-e-ia) têm forças diferentes. Aqui a escolha deixa de ser gosto e vira uma tabela de resultados no seu próprio conjunto de testes.

> [!INTUIÇÃO] **Pense antes de ler.** Um modelo novo lidera os rankings públicos. Trocar o seu classificador para ele é garantia de melhora? Guarde para a seção 1.

## 1. Critérios

Resposta do "Pense antes de ler": **não**. Testes públicos medem tarefas gerais; o seu classificador tem categorias, linguagem e casos difíceis próprios. Além disso, o prompt foi ajustado ao modelo atual.

| Critério | Pergunta |
|---|---|
| qualidade | qual o acerto no **meu** conjunto de avaliação, por grupo de casos? |
| custo | quanto custa por tarefa, com os meus tamanhos de entrada e saída? |
| latência | tempo até o primeiro token e total, no meu volume, no horário de pico |
| recursos | suporta saída estruturada, ferramentas, imagens, a janela de que preciso? |
| dados | onde os dados são processados, por quanto tempo ficam, se são usados para treino; atende à LGPD e aos contratos? |
| operação | limites de uso, estabilidade, data de descontinuação, suporte |

> [!DICA] No simulador [Custo](#/lab/custo), troque os preços de entrada e saída para comparar dois modelos com o mesmo volume. Diferenças de 5 a 20 vezes no preço por token são comuns entre modelos pequenos e grandes.

## 2. Roteamento

Nem toda pergunta precisa do modelo maior. Um padrão eficiente:

1. Um modelo **pequeno e barato** resolve os casos simples (classificar, extrair, responder perguntas frequentes).
2. Casos difíceis, de baixa confiança ou que falham na validação **sobem** para um modelo maior.
3. O roteamento é avaliado como qualquer outra parte: quantos casos sobem, qual o acerto final, qual o custo médio.

Modelos de raciocínio (que "pensam" antes de responder) acertam mais em problemas de várias etapas, mas custam mais tokens e tempo; use-os onde o ganho aparece nos testes.

## 3. Prompt, RAG ou ajuste fino?

| Problema | Primeiro tente |
|---|---|
| o modelo não segue o formato ou o tom | prompt melhor, exemplos, saída estruturada |
| o modelo não conhece seus documentos ou dados atuais | RAG ou ferramentas |
| milhares de chamadas de uma tarefa estreita e estável, com muitos exemplos rotulados | ajuste fino de um modelo menor, comparado com o prompt |
| conhecimento que muda toda semana | RAG (ajuste fino desatualiza) |

> [!DEFINIÇÃO] **Ajuste fino** (*fine-tuning*): continuar o treinamento de um modelo com exemplos seus, para especializar comportamento ou formato. Não é a forma recomendada de "ensinar fatos" que mudam; para isso, use busca.

Modelos **de pesos abertos**, rodando na sua infraestrutura, dão controle sobre dados e versão, ao custo de operar servidores e GPUs e, em geral, de acompanhar menos de perto os modelos mais capazes. Compare o custo total, não só o preço por token.

## 4. Versionar e migrar

- **Prompt versionado** no repositório, com o modelo para o qual foi escrito: `prompts/classificador/v7.md` + `modelo-exemplo-2026-05`.
- **Fixe a versão exata** do modelo quando possível; aliases como "o mais recente" mudam sem aviso.
- **Migração**: rode o conjunto de avaliação no modelo novo com o prompt atual; ajuste o prompt (modelos diferentes respondem diferente às mesmas instruções); compare qualidade, custo e latência; lance de forma gradual; mantenha o anterior disponível para voltar.

> [!ATENÇÃO] Fornecedores descontinuam modelos com datas anunciadas. Acompanhe os avisos e deixe a migração planejada, com tempo para avaliar, em vez de trocar às pressas na véspera.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O que decide se um modelo novo é melhor para a sua aplicação?
- a posição nos rankings públicos
+ o resultado no seu conjunto de avaliação, com custo e latência
- o tamanho do modelo
- a data de lançamento
> Testes públicos não são a sua tarefa.

? No roteamento entre modelos, o modelo maior deve ser usado:
- em todas as chamadas
+ nos casos difíceis, de baixa confiança ou que falharam na validação
- só à noite
- nunca
> O pequeno resolve o simples; o grande, o resto.

? O assistente precisa responder sobre preços que mudam toda semana. A melhor abordagem é:
- ajuste fino semanal
+ RAG ou ferramenta que consulta os preços atuais
- colocar os preços no nome do modelo
- aumentar a temperatura
> Conhecimento que muda vem de busca ou ferramenta.

? Por que fixar a versão exata do modelo?
+ para que o comportamento não mude sem você avaliar
- para pagar menos sempre
- porque aliases são proibidos
- para usar mais tokens
> Aliases podem apontar para outro modelo sem aviso.

? Ao migrar de modelo, o prompt atual:
- funciona igual, sempre
+ deve ser reavaliado e possivelmente ajustado para o modelo novo
- deve ser apagado
- não importa
> Modelos respondem de forma diferente às mesmas instruções.
```

## 5. Exercícios

**1.** Monte a tabela de decisão entre um modelo grande (acerto 96%, 6 s, US$ 0,010 por tarefa) e um pequeno (acerto 91%, 1,5 s, US$ 0,001), para 300 mil tarefas por mês.

<details>
<summary>Ver solução</summary>

Grande: US$ 3.000 por mês, 12 mil erros. Pequeno: US$ 300 por mês, 27 mil erros. A decisão depende do custo de um erro: se cada erro custa mais de US$ 0,18 (US$ 2.700 de diferença / 15 mil erros a mais), o grande compensa. Alternativa: roteamento, com o pequeno nos casos simples e o grande nos de baixa confiança.

</details>

**2.** Quando o ajuste fino faz sentido?

<details>
<summary>Ver solução</summary>

Para tarefas estreitas, estáveis e de alto volume, com muitos exemplos rotulados de qualidade, quando prompt e exemplos não atingem o formato ou a qualidade necessários, ou quando um modelo menor ajustado reduz bastante custo e latência. Sempre comparado com a melhor versão por prompt no mesmo conjunto de avaliação.

</details>

**3.** Escreva os passos de migração para um modelo novo.

<details>
<summary>Ver solução</summary>

(1) Rodar o conjunto de avaliação com o prompt atual no modelo novo; (2) analisar falhas por grupo e ajustar o prompt numa nova versão; (3) comparar qualidade, custo e latência; (4) lançar para uma parte dos usuários, monitorando métricas; (5) completar a troca e manter a configuração antiga pronta para reverter por um período.

</details>
