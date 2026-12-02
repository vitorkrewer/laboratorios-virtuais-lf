# IA na saúde: estudo, comunicação e segurança do paciente

Na saúde, a IA ajuda muito: estudar um caso, ler um artigo em inglês, transformar a sua orientação em texto que o paciente entende, montar um material para a sala de espera. Mas é também a área em que um erro de dose, um valor de referência inventado ou um dado vazado custa mais caro. Este capítulo mostra onde usar, como pedir e o que nunca delegar.

> [!DICA] **Por área · Saúde.** Ao terminar, você vai conseguir:
> - **separar** as tarefas em que a IA ajuda das decisões que continuam sendo do profissional;
> - **anonimizar** um caso de verdade, e não só tirar o nome;
> - **conferir** o que muda conduta em fonte primária;
> - **explicar** o que a resolução do CFM sobre IA exige dos médicos.

> [!DICA] **De volta à espiral.** No capítulo [Dados da empresa, sigilo e LGPD](#/teoria/dados-empresa), você viu que dados de saúde são **dados sensíveis**. Aqui eles são o centro do trabalho.

> [!INTUIÇÃO] **Pense antes de ler.** Você tirou o nome do paciente do texto. O caso ficou anônimo? Guarde a resposta para a seção 2.

## 1. Onde ajuda e onde não entra

| A IA ajuda bem | Continua sendo do profissional |
|---|---|
| estudar um tema ou um caso fictício, com perguntas que guiam o raciocínio | decidir diagnóstico e tratamento |
| ler e resumir artigos, montar uma busca bibliográfica | definir doses e conferir interações |
| transformar **a sua** orientação em linguagem simples | comunicar diagnóstico, prognóstico e decisões ao paciente |
| criar materiais educativos e roteiros de grupo | examinar, escutar e acolher |
| organizar escalas, POPs, roteiros de passagem de plantão | assinar o registro e responder por ele |
| treinar uma conversa difícil com um paciente simulado | avaliar se a resposta da IA serve para aquele paciente |

A IA trabalha com **texto**. Ela não vê o paciente, não sabe o que você não escreveu e responde com o que é mais provável num caso médio. O paciente na sua frente raramente é um caso médio.

## 2. Anonimizar de verdade

Resposta do "Pense antes de ler": **não necessariamente**. Uma pessoa pode ser reconhecida sem o nome, pela combinação de detalhes.

| Identificadores diretos | Identificadores indiretos (combinados, identificam) |
|---|---|
| nome, CPF, cartão do SUS, número do prontuário | idade exata, bairro, profissão incomum |
| telefone, endereço, e-mail | datas de internação, cirurgia ou nascimento |
| foto do rosto, imagem com etiqueta | doença rara, caso que saiu no jornal |
| nome de familiares | nome do serviço numa cidade pequena |

**Na prática:** troque por faixas e papéis ("mulher, 60 a 70 anos", "internada há cerca de uma semana", "serviço de média complexidade"), tire imagens com etiqueta, e cole só o que a tarefa precisa. Para estudar, um **caso fictício** parecido com o real costuma servir igual.

> [!ATENÇÃO] Mesmo anonimizado, o prontuário e os dados do serviço só entram em ferramentas que a instituição aprovou, com contrato e política de dados. Conta pessoal gratuita não é lugar para dados de pacientes.

## 3. O que muda conduta se confere na fonte

Modelos de linguagem escrevem com a mesma segurança quando acertam e quando erram. Na saúde, os erros mais perigosos são os que parecem técnicos:

- **doses** e intervalos, principalmente em crianças, idosos, gestantes e insuficiência renal ou hepática;
- **valores de referência** de exames, que variam com o método e o laboratório;
- **referências inventadas**: artigos, diretrizes e números de resolução que não existem;
- **diretrizes desatualizadas**: a IA pode conhecer a versão antiga.

A regra: tudo o que muda uma conduta é conferido em **fonte primária**: bula oficial, diretriz da sociedade ou do Ministério da Saúde, protocolo do serviço, artigo original.

```ruim
Qual a dose de amoxicilina para criança?
```

```bom
Estou estudando antibióticos na pediatria. Explique como se calcula a dose de amoxicilina por peso (mg/kg/dia), quais informações do paciente mudam o cálculo e onde devo conferir os valores (bula e diretriz). Não me dê um número para usar: quero entender o raciocínio e saber onde conferir.
```

> [!EXEMPLO] O segundo pedido usa a IA para **aprender o raciocínio** e aponta a fonte de conferência. O primeiro pede um número que você usaria sem saber de onde veio.

## 4. Orientação ao paciente: a base técnica é sua

Um uso muito útil é transformar a orientação que **você** decidiu em texto claro. A IA reescreve; não acrescenta condutas.

```prompt
Abaixo estão as orientações que dei a um paciente depois de uma pequena cirurgia na mão. Reescreva em linguagem simples, para um adulto com pouca escolaridade, em frases curtas e tópicos.

Regras:
- Não acrescente nenhuma conduta, remédio, dose ou prazo que eu não escrevi.
- Se algo parecer incompleto ou contraditório, não corrija: liste no final para eu decidir.
- Termine com "Procure atendimento se:" usando só os sinais de alerta que eu escrevi.

Orientações:
"""
[cole aqui as suas orientações, sem dados do paciente]
"""
```

Revise o texto antes de entregar. Se a orientação sair com o seu nome, ela é sua.

## 5. O que dizem as regras

**Medicina.** A Resolução CFM nº 2.454/2026, publicada em 27 de fevereiro de 2026, normatiza o uso de IA na medicina e entrou em vigor 180 dias depois. Entre os pontos principais:

- a IA é **ferramenta de apoio**: não substitui nem restringe a decisão final do médico, que continua responsável;
- o paciente deve ser **informado**, de forma clara, quando a IA for usada como apoio relevante no seu cuidado;
- o uso de IA como suporte à decisão clínica deve ser **registrado no prontuário**;
- é **vedado delegar à IA** a comunicação de diagnósticos, prognósticos ou decisões terapêuticas;
- os dados seguem a LGPD e as normas de segurança da informação em saúde.

**Outras profissões.** Enfermagem, nutrição, fisioterapia, farmácia, odontologia e as demais têm seus conselhos e códigos de ética. Antes de usar IA no atendimento, procure as orientações do seu conselho e as regras do serviço onde você trabalha.

> [!ATENÇÃO] Este capítulo resume as regras para fins de estudo. Leia o texto completo da resolução e as normas da sua profissão; na dúvida, consulte o conselho ou o jurídico da instituição.

## 6. Estudar com IA, do jeito certo

- **Tutor, não gabarito.** Peça que a IA faça perguntas sobre o caso fictício em vez de entregar a resposta. Você treina o raciocínio que vai usar sem ela.
- **Pergunta PICO.** Transforme a dúvida clínica em pergunta (paciente, intervenção, comparação, desfecho) e peça a estratégia de busca. A busca você faz nas bases (PubMed, BVS, SciELO).
- **Artigo com citação.** Cole o artigo e exija que cada número venha com a seção de onde saiu.
- **Conversa difícil simulada.** A IA faz o papel do familiar; você treina; no fim, pede devolutiva sobre o que fez bem e o que pode melhorar.

> [!DICA] Na [Biblioteca de modelos](../biblioteca/#c=saude-pro), a coleção **Saúde: estudo e prática profissional** tem prompts prontos para cada um desses usos.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Você tirou o nome do paciente de um relato que cita idade exata, bairro, profissão e data da cirurgia. O relato:
- ficou anônimo, porque não tem o nome
+ ainda pode identificar a pessoa pela combinação de detalhes
- pode ir para qualquer ferramenta
- só identifica se tiver CPF
> Identificadores indiretos, combinados, reconhecem pessoas.

? A IA sugeriu uma dose e um intervalo para um medicamento. O que fazer?
- usar, porque a IA foi treinada com muitos livros
- usar se a resposta parecer segura
+ conferir em fonte primária (bula, diretriz, protocolo) antes de qualquer uso
- pedir para a IA confirmar a própria resposta
> O que muda conduta se confere na fonte.

? Pela Resolução CFM nº 2.454/2026, a comunicação de um diagnóstico ao paciente:
- pode ser feita por um assistente de IA, se o médico revisar depois
+ não pode ser delegada à IA
- deve ser sempre feita por e-mail
- depende só da preferência do paciente
> A resolução veda delegar à IA a comunicação de diagnósticos, prognósticos e decisões terapêuticas.

? Ao pedir que a IA reescreva sua orientação em linguagem simples, o pedido deve:
- deixar a IA completar o que faltar
+ proibir que ela acrescente condutas e pedir que aponte o que parece incompleto
- incluir o nome do paciente para personalizar
- pedir para ela escolher o melhor tratamento
> A base técnica é sua; a IA só reescreve.

? Para estudar um caso com IA, o melhor uso é:
- pedir o diagnóstico e decorar
+ usar um caso fictício e pedir perguntas que guiem o raciocínio
- colar o prontuário completo
- pedir a conduta e aplicar no plantão
> Tutor, não gabarito.
```

## 7. Exercícios

**1.** Reescreva para estudo, sem identificar a pessoa: "João Pereira, 47 anos, motorista de ônibus da linha 312, internado em 03/11 no Hospital Municipal de Itaporã com dor torácica."

<details>
<summary>Ver solução</summary>

"Homem, 40 a 50 anos, motorista profissional, internado há alguns dias num hospital de médio porte com dor torácica." Saem o nome, a linha de ônibus, a data exata, o nome do hospital e a cidade. Para estudar, só ficam os dados que mudam o raciocínio.

</details>

**2.** Classifique cada uso como "apoio adequado" ou "não delegar": (a) resumo de um artigo sobre hipertensão; (b) mensagem automática que informa ao paciente o resultado da biópsia; (c) folheto sobre lavagem das mãos; (d) escolha do antibiótico para um paciente internado.

<details>
<summary>Ver solução</summary>

(a) Apoio adequado, conferindo os números no artigo. (b) Não delegar: é comunicação de diagnóstico. (c) Apoio adequado, revisado pelo profissional. (d) Não delegar: é decisão terapêutica; a IA pode, no máximo, ajudar a estudar o tema.

</details>

**3.** Escreva um pedido para a IA transformar a sua dúvida "vale a pena fisioterapia precoce no AVC?" numa pergunta de pesquisa e numa estratégia de busca.

<details>
<summary>Ver solução</summary>

Um bom pedido: "Transforme esta dúvida numa pergunta PICO: em adultos após AVC isquêmico (P), a reabilitação iniciada nas primeiras 48 horas (I), comparada com o início mais tardio (C), melhora a funcionalidade em 3 meses (O)? Sugira descritores DeCS e MeSH, marcando [VERIFICAR] os que não tiver certeza, uma estratégia de busca para PubMed e BVS e critérios de inclusão. Não cite estudos: eu vou buscar." O importante é pedir a estratégia, e não a resposta pronta.

</details>
