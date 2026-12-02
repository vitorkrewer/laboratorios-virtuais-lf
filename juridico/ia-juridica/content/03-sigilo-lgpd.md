# Sigilo profissional, LGPD e ferramentas

Antes de pensar no que pedir, pense no que **colar**. Petições, contratos, prontuários anexados, extratos e conversas de WhatsApp têm dados de clientes e de terceiros. O sigilo é dever ético do advogado, e a LGPD se aplica a qualquer tratamento de dados pessoais, inclusive colar um documento num assistente de IA.

> [!DICA] **Parte 1 · Fundamentos.** Ao terminar, você vai conseguir:
> - **explicar** por que colar um documento numa IA é uma questão de sigilo e de LGPD;
> - **escolher** a ferramenta certa para cada tipo de informação;
> - **anonimizar** um documento jurídico antes de usar;
> - **comunicar** ao cliente, quando cabível, o uso de IA.

> [!INTUIÇÃO] **Pense antes de ler.** Você trocou o nome do cliente por "Autor" e deixou o número do processo. O documento ficou anônimo? Guarde para a seção 3.

## 1. O dever de sigilo

O Código de Ética e Disciplina da OAB trata o sigilo como **dever** do advogado sobre os fatos que conhece no exercício da profissão (arts. 35 a 38), e o Estatuto da Advocacia (Lei nº 8.906/1994) considera infração disciplinar violar o sigilo profissional sem justa causa (art. 34, VII). Levar documentos de clientes para uma ferramenta sem garantias adequadas pode expor exatamente o que você tem o dever de guardar.

## 2. LGPD: colar é tratar

A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) chama de **tratamento** qualquer operação com dados pessoais, inclusive transmitir e armazenar. Colar um documento com nomes, CPF, endereços e dados de saúde numa IA é tratamento. Isso exige:

- **finalidade** clara e **necessidade**: só os dados indispensáveis à tarefa;
- **segurança**: ferramentas e contratos que protejam os dados;
- cuidado redobrado com **dados sensíveis** (saúde, origem racial ou étnica, religião, opinião política, filiação sindical, vida sexual, dados genéticos ou biométricos), comuns em ações trabalhistas, de família e previdenciárias.

## 3. Anonimizar de verdade

Resposta do "Pense antes de ler": **não**. O número do processo permite achar as partes em segundos em qualquer consulta pública. Anonimizar é tirar tudo o que leva à pessoa:

| Tire ou troque | Por |
|---|---|
| nomes de partes, testemunhas e familiares | [AUTOR], [RÉU], [TESTEMUNHA 1] |
| CPF, RG, CNPJ, OAB, PIS, CTPS | [CPF], [CNPJ] ou nada |
| número do processo, protocolo, matrícula | [PROCESSO] |
| endereços, telefones, e-mails | [ENDEREÇO] ou a cidade, se importar para o caso |
| nomes de empresas pequenas e locais únicos | [EMPRESA], [ESTABELECIMENTO] |
| datas exatas, quando não forem essenciais | "cerca de três meses depois" |
| valores muito específicos | arredondados, se a conta não depender deles |

> [!DICA] No simulador [Anonimizador](#/lab/anonimizar), marque os dados de uma petição fictícia e veja o que ainda identifica as partes.

## 4. Qual ferramenta para qual informação

| Informação | Onde pode ir |
|---|---|
| texto de lei, decisão pública, modelo em branco | qualquer ferramenta permitida pelo escritório |
| peça e documentos **anonimizados** | ferramenta aprovada pelo escritório |
| documentos com dados de clientes | só ferramenta contratada, com termos que vedem uso para treino, contrato de tratamento de dados e controle de acesso |
| segredo de justiça, dados sensíveis em massa | em geral, nenhuma IA, salvo política expressa do escritório |

Os termos de uso mudam de serviço para serviço e de plano para plano. Quem decide é o escritório, por escrito, depois de ler os contratos.

## 5. O que a OAB recomenda

Em novembro de 2024, o Conselho Federal da OAB aprovou **recomendações** para o uso de IA generativa na prática jurídica, com diretrizes sobre legislação aplicável, confidencialidade e privacidade, prática ética e **comunicação ao cliente** sobre o uso de IA. Na prática: use ferramentas com proteção de dados adequada, não substitua o seu julgamento profissional, e seja transparente com o cliente quando a IA tiver papel relevante no trabalho.

> [!ATENÇÃO] Este capítulo é material de estudo. Leia a íntegra das recomendações do Conselho Federal e as orientações da sua seccional.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Colar uma petição com dados do cliente num assistente de IA, pela LGPD, é:
- irrelevante, porque é só para consulta
+ uma forma de tratamento de dados pessoais
- permitido sempre que a conta for paga
- proibido em qualquer caso
> Transmitir e armazenar são tratamento.

? Trocar o nome por [AUTOR] e manter o número do processo:
- anonimiza o documento
+ não anonimiza: o número leva às partes numa consulta pública
- é exigido pela OAB
- só é problema em segredo de justiça
> Tire tudo o que leva à pessoa.

? Violar sem justa causa o sigilo profissional é, pelo Estatuto da Advocacia:
- mera recomendação
+ infração disciplinar
- crime de responsabilidade
- permitido com IA
> Art. 34, VII.

? Documentos com dados de clientes podem ir para:
- qualquer assistente gratuito
+ apenas ferramenta contratada com proteção de dados adequada, conforme a política do escritório
- o celular pessoal do estagiário
- nenhum lugar, nem para o processo
> A decisão é do escritório, por escrito.

? As recomendações da OAB de 2024 sobre IA tratam, entre outros pontos, de:
- proibição total de IA
+ confidencialidade, prática ética e comunicação ao cliente
- obrigação de usar uma ferramenta específica
- dispensa de revisão quando a IA for paga
> Leia a íntegra.
```

## 6. Exercícios

**1.** Anonimize: "Maria Souza Lima, CPF 123.456.789-00, empregada da Padaria Pão Dourado Ltda. em Itaporã desde 03/02/2021, foi dispensada em 15/08/2026 após informar a gravidez."

<details>
<summary>Ver solução</summary>

"[RECLAMANTE], empregada de [EMPRESA] (padaria de pequeno porte) desde 2021, foi dispensada em agosto de 2026 após informar a gravidez." Saem nome, CPF, nome da empresa, cidade e datas exatas. A gravidez é dado sensível, mas é o centro do caso: entra só em ferramenta aprovada.

</details>

**2.** Escreva três regras para a política de IA de um escritório pequeno.

<details>
<summary>Ver solução</summary>

Exemplos: (1) documentos de clientes só na ferramenta X, contratada; (2) nada de dados de clientes em contas pessoais; (3) toda citação de lei e julgado é conferida na fonte oficial por quem assina. Outras: quem revisa estagiários, como registrar o uso de IA, quando informar o cliente.

</details>
