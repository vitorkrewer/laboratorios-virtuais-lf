# Laboratórios Virtuais · Learning Fly 🚀

**© 2025–2026 Vitor Krewer. Todos os direitos reservados.**
Este repositório é público para que o site funcione e possa ser consultado, mas **o conteúdo não é de uso livre**: cópia, reprodução e redistribuição não são permitidas sem autorização prévia e por escrito do autor. Veja [Direitos autorais e uso](#-direitos-autorais-e-uso).

Coleção de **laboratórios virtuais e livros interativos** para o ensino e a aprendizagem de Matemática, Física, Química, Inteligência Artificial e Engenharia de Prompt, Tecnologia, Design e Educação. Tudo roda no navegador, sem cadastro.

**Acesse:** [learningfly.com.br](https://learningfly.com.br/)

---

## 🧭 Áreas

| Área | Endereço | O que tem |
|---|---|---|
| Matemática | [`/matematica/`](https://learningfly.com.br/matematica/) | 8 livros interativos, simuladores e glossário de 216 verbetes |
| Física | [`/fisica/`](https://learningfly.com.br/fisica/) | 8 livros, simuladores (incluindo planetário) e glossário de 235 verbetes |
| Química | [`/quimica/`](https://learningfly.com.br/quimica/) | 3 livros, 15 simuladores, rotas por curso e glossário |
| IA e Engenharia de Prompt | [`/ia/`](https://learningfly.com.br/ia/) | 4 livros e a Oficina de Prompts: Biblioteca com 460 modelos, 1001 prompts, fluxos, avaliador e Minha área |
| Jurídico | [`/juridico/`](https://learningfly.com.br/juridico/) | IA para a advocacia, peças processuais e biblioteca de peças |
| Professor | [`/professor/`](https://learningfly.com.br/professor/) | Professor + IA, Educação inclusiva e prompts para professores |
| Tecnologia | [`/sql-playground/`](https://learningfly.com.br/sql-playground/) · [`/graph-rag-lab/`](https://learningfly.com.br/graph-rag-lab/) · [`/nlp-textlab/`](https://learningfly.com.br/nlp-textlab/) · [`/git-labs-simulator/`](https://learningfly.com.br/git-labs-simulator/) · [`/kali-linux-labs-beginner/`](https://learningfly.com.br/kali-linux-labs-beginner/) | SQL, grafos e RAG, PLN, Git e cibersegurança |
| Design e Engenharia | [`/desenho-universal-engenharias/`](https://learningfly.com.br/desenho-universal-engenharias/) · [`/design-thinking-build-projects/`](https://learningfly.com.br/design-thinking-build-projects/) | Desenho técnico, desenho universal e design thinking |

O portal central (`/index.html`) reúne todos os laboratórios, com busca e filtros por área.

---

## 📚 Projetos e Funcionalidades

### 1. 🗄️ SQL Playground Pro

**Diretório:** `sql-playground`

Um laboratório interativo avançado para prática de Banco de Dados Relacional e comandos SQL.

- **Funcionalidades:** Execução em tempo real via WebAssembly com suporte a 5 dialetos relacionais (**SQLite, MySQL, PostgreSQL, Microsoft SQL Server e Oracle Database**), pontos de restauração no tempo (**Time-Travel Snapshots**), datasets pré-carregados (E-Commerce, Universidade, RH), visualizador de plano de execução (**EXPLAIN Query Plan**), formatador de código, histórico de queries e trilha de desafios práticos com validação.
- **Destaque:** Permite aos estudantes testar qualquer comando DDL e DML (como `DROP TABLE` e `DELETE`) com total segurança, revertendo o estado do banco instantaneamente com 1 clique.

### 2. 🕸️ Graph & RAG Lab

**Diretório:** `graph-rag-lab`

Laboratório didático de Bancos de Dados em Grafo, Cypher e Retrieval-Augmented Generation (RAG).

- **Funcionalidades:** Grafo de conhecimento navegável, console Cypher simulado, inspeção de nós e relações, recuperação local de chunks com pontuação de relevância e geração de resposta contextual com fontes explícitas.
- **Destaque:** Explica visualmente como GraphRAG combina relações estruturadas e contexto recuperado para responder perguntas multi-hop sem depender de APIs ou chaves externas.

### 3. 🗣️ TextoLab: Fundamentos de PLN

**Diretório:** `nlp-textlab`

Laboratório híbrido para o ensino de Fundamentos de Processamento de Linguagem Natural.

- **Funcionalidades:** Oficina visual de normalização, tokenização, stop words e lematização; comparador Bag of Words e TF-IDF com n-gramas; classificador local Naive Bayes de sentimentos com métricas; painel Python equivalente com `scikit-learn`.
- **Destaque:** Conecta a experimentação imediata no navegador à implementação reproduzível em notebooks, ressaltando o efeito de cada decisão de pré-processamento sobre vetores e modelos.

### 4. ♾️ Ecossistema de Matemática

**Diretório:** `matematica`

Conjunto de livros interativos de Matemática do ensino superior, conectados por pré-requisitos e construídos sobre um motor compartilhado com as demais áreas (`shared/engine`).

- **Livros disponíveis:** **Álgebra elementar** (sinais, frações, MMC e MDC, potências e raízes, produtos notáveis e fatoração, equações do 1º e 2º grau, sistemas, proporção e porcentagem, para quem está longe da escola), **Fundamentos** (lógica, conjuntos, produto cartesiano, conjuntos numéricos, intervalos, inequações e módulo), **Funções** (conceito, transformações, afim, quadrática, composta e inversa, exponencial, logaritmo e trigonométricas) **Cálculo I** (limites, derivadas, integrais e aplicações) **Álgebra Linear** (vetores, escalonamento, matrizes, determinantes, espaços vetoriais, base e dimensão, transformações lineares, autovalores e mínimos quadrados) **Geometria Analítica** (vetores e os produtos escalar, vetorial e misto, retas, circunferência, parábola, elipse, hipérbole, retas e planos no espaço) **Probabilidade e Estatística** (estatística descritiva, contagem, probabilidade condicional e Bayes, binomial, Poisson e normal, Teorema Central do Limite, intervalos de confiança, testes de hipóteses e regressão) e **Cálculo II** (frações parciais, integrais impróprias, sequências e séries, Taylor, derivadas parciais, gradiente, máximos e mínimos com Lagrange, integrais duplas e triplas).
- **Funcionalidades:** hub com rotas por objetivo e mapa de pré-requisitos; em cada livro, diagnóstico, trilhas, teoria em Markdown com KaTeX, testes rápidos com correção imediata, progresso salvo no navegador e simuladores (balança de equações, modelo de áreas, treino infinito com correção passo a passo, transformações 2D, escalonamento com frações exatas, caçador de autovetores, retas e distâncias, cônicas, vetores em 3D, estatística descritiva, binomial com simulação, normal e Teorema Central do Limite, Bayes com falsos positivos, séries e polinômios de Taylor, superfícies com curvas de nível e gradiente, integrais duplas em colunas 3D, Venn, intervalos, inequações, transformações de gráficos, afim e quadrática, composta e inversa, limites, derivada e integral).
- **Glossário:** 216 verbetes de símbolos, termos e fórmulas (aritmética, lógica, conjuntos, funções, exponencial e logaritmo, trigonometria, cálculo, séries e várias variáveis, álgebra linear, geometria analítica, probabilidade e estatística, e alfabeto grego), cada um com como se lê (com áudio), significado, exemplo, como lembrar, erro comum e onde estudar. Tem cartões com repetição espaçada, teste e folha para imprimir. Cada capítulo dos livros mostra automaticamente os símbolos que usa.
- **Destaque:** adicionar um livro exige só conteúdo (`book.js` + arquivos `.md`), sem duplicar código. O antigo endereço `calculo-1-lab/` redireciona para `matematica/calculo-1/`.

### 5. 🔭 Ecossistema de Física

**Diretório:** `fisica`

Livros interativos de Física, no mesmo formato do ecossistema de Matemática e sobre o mesmo motor (`shared/engine`), com mapa de pré-requisitos que aponta também para os livros de Matemática de que cada assunto precisa.

- **Livros disponíveis:** **Mecânica**, a porta de entrada, em três voltas de espiral (ver e explicar, medir e prever, analisar e criar), com conceitos antes das contas: movimento, forças e inércia, ação e reação, energia, velocidade e aceleração, queda livre, segunda lei, trabalho e potência, quantidade de movimento e colisões, lançamentos, movimento circular, torque e equilíbrio, fluidos, mitos e projetos. **Oscilações e ondas**, também em três voltas: o que oscila, o que é uma onda, o som, ressonância, pêndulo e mola, energia e amortecimento, v = λf, cordas e tubos, decibéis, interferência e batimentos, efeito Doppler, reflexão, refração e difração, terremotos e ultrassom, mitos e projetos. **Termodinâmica**, em três voltas: temperatura e calor, dilatação, condução, convecção e radiação, mudanças de estado, calor específico e latente, gases ideais, primeira lei, isolamento térmico, máquinas térmicas, geladeiras e bombas de calor, entropia, balanço de energia da Terra, mitos e projetos. **Eletromagnetismo**, em três voltas: cargas e eletrização, corrente, tensão e resistência, ímãs, energia elétrica e segurança, lei de Coulomb e campo, potencial e capacitores, lei de Ohm, potência e conta de luz, eletroímãs e motores, indução e geradores, transformadores e a rede, ondas eletromagnéticas, eletricidade no corpo, mitos e projetos. **Óptica**, em três voltas: luz em linha reta, sombras e eclipses, reflexão e espelho plano, refração, cores, espelhos côncavos e convexos, lei de Snell e reflexão total, lentes, o olho e os óculos, lupa, câmera, microscópio e telescópio, interferência, difração e redes, polarização, lasers e a óptica do céu, mitos e projetos. **Astronomia** (esfera celeste e coordenadas, tempo sideral, estações, fases da Lua, marés e eclipses, movimento retrógrado e Copérnico, leis de Kepler, gravitação e órbitas, Sistema Solar, corpos menores e formação, luz e telescópios, distâncias e exoplanetas). **Astrofísica e Cosmologia** (o Sol, propriedades das estrelas, diagrama HR, nascimento e morte das estrelas, supernovas, estrelas de nêutrons, pulsares, magnetares, buracos negros, galáxias e matéria escura, quasares, expansão do universo, Big Bang e energia escura). **Física Moderna** (postulados da relatividade, dilatação do tempo e contração do espaço, espaço-tempo, E = mc², relatividade geral, corpo negro, efeito fotoelétrico, átomo de Bohr e espectros, dualidade onda-partícula e incerteza, equação de Schrödinger e tunelamento, radioatividade, fissão e fusão, Modelo Padrão).
- **Simuladores:** carro que pinga óleo com gráficos de posição e velocidade (e desafio de imitar um gráfico); caixa no chão e na rampa com as setas das forças e atrito; queda de dois objetos lado a lado, com e sem ar, na Terra e na Lua; skatista na pista com barras de energia; colisões de carrinhos com barras de quantidade de movimento e energia; lançamento oblíquo com alvo e resistência do ar; gangorra com pesos para arrastar; pêndulo e massa-mola com cronômetro; balanço empurrado à mão ou por motor, com curva de ressonância; corda com pulsos, onda contínua e ondas estacionárias; som que toca no navegador, com timbres, harmônicos e batimentos; cuba de ondas com duas fontes, fenda e fenda dupla; efeito Doppler com som e cone de Mach; partículas em contato térmico, sólido que dilata e gás com histograma de velocidades; curva de aquecimento do gelo ao vapor e misturas; colheres no café e parede de uma casa com isolante; gás num pistão com pressão medida pelas colisões; ciclos de motor e geladeira no diagrama p × V; mistura de gases e contagem de arranjos (entropia); força entre cargas e campo elétrico com linhas, potencial e carga de prova; circuitos em série e em paralelo com elétrons andando e a casa com disjuntor; capacitor carregando e descarregando; ímã com bússolas, fio com corrente, eletroímã e motor; ímã na bobina com galvanômetro, gerador e transformador; onda eletromagnética saindo da antena e o espectro; luzes coloridas com sombras coloridas, filtros de tinta e a cor dos objetos; espelhos plano, côncavo e convexo com raios principais; refração com reflexão total, prisma que separa as cores e piscina mais rasa; lentes e o olho míope, hipermétrope e com vista cansada, com o grau dos óculos; fenda única, fenda dupla e rede de difração com luz branca; polarizadores com a lei de Malus e o ângulo de Brewster; planetário com cerca de 5 000 estrelas reais (catálogo Hipparcos, via projeto d3-celestial, licença BSD), as 88 constelações e Sol, Lua e planetas nas posições calculadas para qualquer data entre 1800 e 2050 e qualquer lugar; Sistema Solar animado com o movimento retrógrado visto da Terra; leis de Kepler, canhão de Newton e exoplanetas (trânsito e velocidade radial); fases da Lua e busca de eclipses reais; uma estrela percorrendo o diagrama HR até virar anã branca, estrela de nêutrons ou buraco negro; pulsar e magnetar com feixes, curva de luz e o som dos pulsos; buraco negro com a luz das estrelas e do disco de acreção traçada raio a raio na métrica de Schwarzschild; galáxia girando com e sem matéria escura; universo em expansão com diagrama de Hubble, desvio para o vermelho, linha do tempo e destino; relógios de luz, paradoxo dos gêmeos e diagrama de Minkowski; efeito fotoelétrico; átomo de hidrogênio com saltos entre níveis e espectros de emissão e absorção; dupla fenda partícula por partícula; equação de Schrödinger resolvida ao vivo (tunelamento, caixa, oscilador); decaimento radioativo e reação em cadeia.
- **Efemérides:** `fisica/dados/astro.js` (elementos orbitais do JPL e série lunar de baixa precisão), sem dependências externas.
- **Glossário:** 235 verbetes de Mecânica, Oscilações e ondas, Termodinâmica, Eletromagnetismo, Óptica, Astronomia, Astrofísica e Cosmologia e Física Moderna, cada um ligado aos verbetes de Matemática que usa.

### 6. ⚗️ Ecossistema de Química

**Diretório:** `quimica`

Livros interativos de Química para Farmácia, Engenharias, Engenharia Ambiental e demais cursos com química no primeiro ano, no mesmo formato e sobre o mesmo motor (`shared/engine`) dos ecossistemas de Matemática e Física, com mapa de pré-requisitos que aponta para os livros de Matemática e de Física de que cada assunto precisa.

- **Livros disponíveis**, todos em três voltas de espiral (ver e explicar, medir e prever, analisar e criar): **Química Geral** (matéria e transformações, segurança e rótulos GHS, o átomo, isótopos e íons, tabela periódica, distribuição eletrônica, propriedades periódicas, ligações iônica, covalente e metálica, estruturas de Lewis, geometria molecular e polaridade, forças intermoleculares e solubilidade, ácidos, bases, sais e óxidos, reações e balanceamento, mitos e projetos). **Cálculos Químicos e Soluções** (unidades e notação científica, o mol, solubilidade, proporção nas reações, massa molar e fórmulas, estequiometria, reagente limitante, rendimento e pureza, concentrações em g/L, mol/L, porcentagem e ppm, diluição, titulação, cálculos de efluentes, tratamento de água e emissões, erros clássicos e projetos). **Físico-Química** (exotérmica e endotérmica, teoria das colisões e catalisadores, equilíbrio e Le Chatelier, escala de pH, termoquímica e lei de Hess, cinética, meia-vida e Arrhenius, constante de equilíbrio, pH de ácidos fortes e fracos, tampões e o pH do sangue, pilhas, baterias e corrosão, eletrólise e leis de Faraday, mitos e projetos).
- **No mapa, em breve:** Química Orgânica, Química Analítica, Química Inorgânica, Bioquímica e Química Ambiental.
- **Simuladores:** montador de átomos e íons com distribuição eletrônica; propriedades periódicas em gráfico e na tabela; tipo de ligação pela diferença de eletronegatividade; moléculas em 3D com setas de dipolo; balanceamento de 15 reações; massa molar de qualquer fórmula e fórmula mínima; reagente limitante com pureza e rendimento; solubilidade e concentração; diluição em série com pipeta e balão; titulação com curva de pH calculada pelo balanço de cargas; diagrama de energia, lei de Hess e combustíveis; colisões de partículas e curvas de meia-vida; equilíbrio N₂O₄ ⇌ 2 NO₂ com Le Chatelier; pH, tampão, fração ionizada e tampão do sangue; pilhas e eletrólise com Faraday.
- **Rotas por curso:** Farmácia e saúde, Engenharia Ambiental, Engenharias e aulas de laboratório. Os laboratórios `tabela-periodica-interativa` e `build-quimical-elements` aparecem no hub como ferramentas, sem alteração no código deles.
- **Glossário:** 72 verbetes de química (matéria e átomo, tabela periódica, ligações, mol e estequiometria, soluções, energia e velocidade, equilíbrio, ácidos e bases, eletroquímica), ligados aos verbetes de Matemática que usam.

### 7. 🤖 IA e Engenharia de Prompt

**Diretório:** `ia`

Livros interativos sobre como usar assistentes de IA (ChatGPT, Claude, Gemini, Copilot e outros), do uso em casa ao programador, no mesmo motor dos ecossistemas de Matemática e Física (`shared/engine`).

- **Livro disponível:** **IA no dia a dia**, para qualquer pessoa, em três voltas de espiral (entender, aplicar, analisar e avaliar): o que um assistente de IA é e não é, o primeiro bom pedido (tarefa, contexto e formato), conversar em rodadas, alucinações, contexto, público e objetivo, formato, tamanho e tom, exemplos (few-shot), papéis e limites, modelos de pedido para a casa, fotos, arquivos e voz, tokens, probabilidade, temperatura e janela de contexto, privacidade, golpes com IA e injeção de prompt, como avaliar respostas e a bajulação dos modelos, mitos e projetos.
- **Simuladores (sem conta e sem chave de API, tudo no navegador):** monte um prompt bloco a bloco e veja a resposta mudar, ou analise um pedido seu; conversa em rodadas e pedido consolidado; caça às invenções numa resposta convincente; próxima palavra com temperatura e sorteio; tokens (tokenizador didático) e a memória limitada da conversa; o que não colar (dados pessoais e instrução escondida numa página).
- **Prompts para o trabalho** (disponível), em três voltas: onde a IA ajuda e atrapalha no trabalho, escrever e revisar sem perder a voz, e-mails com o pedido no começo, resumos com objetivo e público, documentos longos com trecho e cláusula, planilhas (a fórmula, não o número), reuniões e projetos, modelos de prompt para a equipe, relatórios, atendimento, dados da empresa e LGPD, revisão humana e vieses, medir o ganho, mitos e política de uso. Simuladores: calibrador de e-mail (formalidade e firmeza), resumo de reunião para quatro públicos e caça ao item inventado, pergunte ao documento (sem documento, com documento, com trecho), fórmula ou conta de cabeça (com cálculo real) e limpeza de dados, modelo de prompt com variáveis e verificação, pode colar? (informação × ferramenta).
- **Técnicas avançadas** (disponível), em três voltas: por que técnicas, exemplos que ensinam (few-shot), raciocínio passo a passo e modelos de raciocínio, estrutura do prompt, decompor em cadeias, autocrítica e votação, saídas estruturadas, busca em documentos (RAG), perspectivas e matriz de decisão, ideias com método, testar prompts (casos, rubrica, IA juíza), vieses do modelo, injeção de prompt e defesas em camadas, projetos e mitos. Simuladores: few-shot (escolha de exemplos e viés de maioria), raciocínio direto × passo a passo × com verificação, um prompt × cadeia de etapas, votação (probabilidade binomial da maioria), busca em documentos (palavra-chave × significado, top-k, resposta ancorada), injeção (ataque simples e sofisticado × defesas de texto e de estrutura).
- **Prompts para programadores** (disponível), em três voltas: mensagens e papéis na API (e por que ela não guarda a conversa), prompt de sistema, tokens, parâmetros e custo, saídas em JSON com esquema e validação, chamada de ferramentas, RAG em código (pedaços, embeddings, busca híbrida), agentes com limites e verificação, IA para programar (pedidos verificáveis e arquivo de regras do projeto), revisar, testar e depurar, vibe coding com método (especificar, planejar, passo pequeno, testar, salvar; sair de laços de correção; o mínimo antes de publicar), biblioteca de prompts para código (começar, construir, testar, refatorar, corrigir, explicar, revisar segurança, atualizar dependências, documentar, retomar), avaliação automatizada no CI, segurança de aplicações com LLM (lista OWASP), produção (novas tentativas, cache, observabilidade) e escolha de modelo. Simuladores: monte a requisição (histórico, sistema, temperatura, limite de saída), validação de JSON real (parse, esquema, conferência, nova tentativa), chamada de ferramentas executadas de verdade, laço de um agente com limites, calculadora de custo com cache e lote, revisão de segurança de um app, monte o pedido de código (e analise o seu).
- **Glossário:** 74 verbetes (token, janela de contexto, temperatura, alucinação, few-shot, injeção de prompt, delimitadores, LGPD, RAG, autoconsistência, IA juíza, prompt de sistema, chamada de ferramentas, MCP, agente, cache de prompt, saída não confiável, vibe coding e outros), com como se lê, exemplo, como lembrar e onde estudar.
- **Oficina de Prompts** (`ia/oficina/`): ferramentas para montar prompts do zero ao avançado, todas com o prompt anotado parte por parte (com o motivo de cada parte e o capítulo onde a técnica é ensinada) e botão de copiar. **Construtor passo a passo** (`ia/construtor/`) para quem nunca usou IA: 6 etapas e 11 tipos de pedido. **Biblioteca de modelos** (`ia/biblioteca/`): 460 modelos em 51 coleções e 9 grupos (vida pessoal, estudo e ensino, trabalho e negócios, produtividade e pesquisa, imagens e conteúdo, marketing, publicidade e produto, saúde e psicologia, técnicas e código, ferramentas de IA), com busca, filtro por nível e um guia em cada modelo (quando usar, como adaptar, erros comuns). **1001 prompts prontos** (`ia/1001/`): prompts curtos em 20 seções, de imagens a planilhas, com busca, favoritos e preenchimento dos trechos entre colchetes. **Como usar prompts** (`ia/como-usar/`): o passo a passo de escolher, preencher, conferir a resposta, pedir ajustes e proteger os dados. **Fluxos encadeados** (`ia/fluxos/`): 11 trabalhos em etapas, em que a resposta de uma etapa vira contexto da próxima. **Avaliador de prompt** (`ia/avaliador/`): reconhece o tipo do pedido (texto, imagem, vídeo, estudo, ensino, pesquisa, código ou dados, com troca manual), confere as partes que cada tipo precisa e aplica regras de validação (dados sensíveis, nomes de alunos, contradições, texto em imagem, imitação de artistas, duração de vídeo, códigos da BNCC, links e referências inventados, erro sem mensagem), com nota, limite de nota para problemas graves e versão melhorada. **Minha área** (`ia/minha-area/`): perfis por área (Sobre você, Negócio e marketing, Professor, Estudos, Saúde e psicologia) que preenchem os modelos com os dados da área de cada página, incluindo a etapa de ensino padrão no Laboratório do Professor, coleção pessoal de prompts e backup em arquivo `.json`, sem login. A pasta `scripts/` tem o validador que o GitHub Actions roda a cada push. **Guia de ferramentas de IA** (`ia/ferramentas/`): Claude Desktop, NotebookLM, Gemini, Cursor e Antigravity, com primeiros passos, cuidados, regras para agentes que trabalham sozinhos e prompts prontos para cada ferramenta, além de roteiros por público (quem estuda para concurso, escritórios de advocacia e professores que preparam aulas). **Gerador de Prompts Didáticos** (`ia/gerador/`): apostilas, capítulos, questões com Taxonomia de Bloom, concursos, fichamentos e artigos; o endereço antigo `build-prompter-writer/` redireciona para ele. Os modelos ficam em arquivos JSON (`ia/dados/modelos/`), e novos modelos entram sem mudar o código (formato descrito no README da área).

### 8. 🧪 Tabela Periódica Interativa & Construtor Atômico

**Diretório:** `tabela-periodica-interativa`

Ferramenta visual para o ensino de Química.

- **Funcionalidades:** Tabela periódica completa e clicável com detalhes dos elementos.
- **Destaque:** **Construtor de Átomos** onde alunos podem adicionar prótons/nêutrons e ver o elemento e massa resultante em tempo real.

### 9. 📐 Desenho Universal para Engenharias

**Diretório:** `desenho-universal-engenharias`

Um material rico e interativo sobre Desenho Técnico e Acessibilidade.

- **Funcionalidades:** Infográficos sobre instrumentos de desenho, gráficos interativos de normas ABNT (papel, linhas) e calculadora visual de inclinação de rampas (NBR 9050).
- **Destaque:** Comparativo visual dos "7 Princípios do Desenho Universal" aplicados à engenharia.

### 10. 💡 Laboratório de Design Thinking

**Diretório:** `design-thinking-build-projects`

Um guia passo a passo para desenvolver projetos seguindo a metodologia de Design Thinking.

- **Funcionalidades:** Trilho interativo passando pelas 5 fases (Empatia, Definição, Ideação, Prototipagem, Teste).
- **Destaque:** Permite exportar o projeto desenvolvido como um relatório PDF completo ao final do processo.

### 11. ⚗️ Laboratório de Química Virtual (Combinador)

**Diretório:** `build-quimical-elements`

Um ambiente gamificado para experimentação química.

- **Funcionalidades:** Workspace para arrastar e combinar elementos, sugestões de "Receitas" e visualização de resultados.

### 12. 🛡️ Laboratório Virtual - Kali Linux (Iniciante)

**Diretório:** `kali-linux-labs-beginner`

Uma interface interativa simulando o Kali Linux para ensino de cibersegurança e ética hacker.

- **Funcionalidades:** Terminal simulado (Xterm.js), missões práticas (Nmap, SQLMap), guias de instalação e vídeos integrados.
- **Destaque:** Ambiente seguro (sandbox) no navegador que recria a experiência de uso das ferramentas reais sem riscos.

### 13. 🌿 Laboratório Virtual de Git & Controle de Versão (DAG Simulator)

**Diretório:** `git-labs-simulator`

Simulador visual avançado de Git desenvolvido para estudantes de graduação em Computação e Engenharia de Software.

- **Funcionalidades:** Grafo Direcionado Acíclico (DAG) renderizado dinamicamente em SVG com nós de commits, ramificações (branches), merge commits de múltiplos pais, visualização das 4 áreas (Working Directory, Staging, Local Repo e Remote), terminal CLI interativo e 8 missões práticas guiadas com validação automática.
- **Destaque:** Permite aos alunos visualizar instantaneamente o impacto de cada comando no grafo de versionamento e entender a fundo o modelo de ponteiros e snapshots do Git.

### 14. 🧑‍🏫 Laboratório do Professor

**Diretório:** `professor`

Dois livros interativos e uma área de prompts para professores, do Fundamental ao Ensino Superior, no mesmo motor dos outros ecossistemas (`shared/engine`), em linguagem simples e autoinstrutiva, com rotas por objetivo, trilhas, diagnóstico, testes rápidos e glossário.

- **Professor + IA** (`professor/ia-docente/`, 14 capítulos em quatro partes): o que a IA faz e não faz pelo professor, o pedido do professor (turma, objetivo, tempo e recursos, formato e limites), dados dos alunos, autoria e conferência, que ferramenta usar, planos de aula alinhados à BNCC (ler códigos e conferir no documento oficial), sequência didática e bimestre, banco de questões com gabarito comentado e taxonomia de Bloom, rubricas e devolutivas, adaptação de textos para leitura acessível e dislexia, atividades e avaliações adaptadas para TDAH e TEA, Canva Educação com IA, quizzes e gamificação, trilhas de aprendizagem e a rotina semanal com IA. Ferramentas: monte o pedido de aula, leitor de códigos da BNCC (valida o formato e gera o pedido), revisor de questões, montador de rubrica (com alerta de palavras vagas, cópia e download), adaptador de texto (perfis dislexia, TDAH e TEA, análise de frases longas e pedido pronto) e trilha gamificada com medidor de equilíbrio.
- **Educação inclusiva e neuroeducação** (`professor/inclusiva/`, 14 capítulos em quatro partes): a Política Nacional de Educação Especial Inclusiva (Decreto 12.686/2025, Decreto 12.773/2025 e Portaria MEC 421/2026: estudo de caso, PAEE, PEI e atendimento sem exigência de laudo), como o cérebro aprende e os neuromitos, Desenho Universal para a Aprendizagem, observação e registro ABC, prevenção com rotina e combinados, desatenção e TDAH, crises e regulação emocional, conflitos e práticas restaurativas, do estudo de caso ao PEI, estrutura do PEI com o conteúdo mínimo e metas observáveis, acompanhamento e devolutivas, como o cérebro aprende a ler, diagnóstico de início de semestre e recomposição em seis semanas. Ferramentas: registro ABC, ciclo da crise (gera o rascunho do plano de apoio), montador de PEI (confere o conteúdo mínimo, destaca metas vagas, gera documento e ficha de acompanhamento), planejador DUA, cronômetro de fluência (PCPM, precisão e histórico por aluno) e sondagem com grupos de intervenção. Os dados digitados ficam só no navegador.
- **Prompts para professores**: **Biblioteca do professor** (`professor/biblioteca/`) com 216 modelos em 20 coleções e 7 grupos (planejar, ensinar, avaliar, incluir e acompanhar, escola e famílias, ensino superior, recursos e IA), filtro por etapa (Fundamental I, Fundamental II, Ensino Médio, Ensino Superior) e guia em cada modelo; **1001 prompts** (`professor/1001/`) em 20 seções com filtro por etapa; **Fluxos do professor** (`professor/fluxos/`), 9 trabalhos em etapas encadeadas; e **Ferramentas de IA** (`professor/ferramentas/`), guia de ChatGPT, Claude, Gemini, Microsoft Copilot e Canva Educação com cuidados com dados de alunos, idade mínima e prompts prontos. Reaproveitam os scripts da Oficina de Prompts e entram no backup da Minha área.
- **Glossário:** 51 verbetes (PEI, PAEE, AEE, estudo de caso, DUA, BNCC, rubrica, registro ABC, regulação emocional, consciência fonológica, PCPM, recomposição e outros).

---

## 🛠️ Tecnologias

HTML, CSS e JavaScript (ES6+), sem etapa de build. Os livros de Matemática, Física, Química, IA e Professor usam um motor próprio e compartilhado (`shared/engine/`): o conteúdo de cada livro é só `book.js` e arquivos Markdown.

Bibliotecas de terceiros, carregadas por CDN: KaTeX (fórmulas), Marked (Markdown), Font Awesome e Bootstrap Icons (ícones), Anime.js (animações), Chart.js (gráficos), SQL.js (SQLite em WebAssembly), Xterm.js (terminal), Bootstrap, jsPDF e html2canvas (relatórios). Os dados de estrelas do planetário vêm do projeto d3-celestial (catálogo Hipparcos).

## 🔧 Manutenção

Instruções para o autor e para colaboradores autorizados.

- O site é estático: um servidor local simples basta para testar (`python -m http.server` na raiz). Projetos com ES Modules e leitura de JSON, como a Oficina de Prompts e o SQL Playground, não funcionam abrindo o arquivo direto do disco.
- `scripts/validar_oficina.py` confere os modelos da Oficina de Prompts, os 1001 prompts, os fluxos e os links para capítulos. O GitHub Actions roda o validador a cada push em `ia/` ou `juridico/` (`.github/workflows/validar-oficina.yml`).
- `sitemap.xml` e `robots.txt` ficam na raiz. Ao criar páginas novas, gere o sitemap de novo.
- Cada área tem o próprio README com a estrutura e o formato dos dados (por exemplo, `ia/README.md`).

## 💬 Sugestões e erros

Encontrou um erro de conteúdo ou um problema num laboratório? Abra uma *issue* descrevendo a página e o que aconteceu. Pull requests só são aceitos de colaboradores autorizados previamente pelo autor.

---

## © Direitos autorais e uso

**© 2025–2026 Vitor Krewer. Todos os direitos reservados.**

Todo o conteúdo deste repositório e do site [learningfly.com.br](https://learningfly.com.br/) é protegido por direitos autorais: textos, livros, capítulos, exercícios e testes, glossários, simuladores, código-fonte, design, ilustrações, modelos de prompt, os 1001 prompts e demais dados. A marca e o logotipo Learning Fly também pertencem ao autor.

No Brasil, a Lei nº 9.610/1998 (Lei de Direitos Autorais) exige autorização prévia e expressa do autor para a utilização da obra, incluindo a reprodução parcial ou integral, a edição e a adaptação (art. 29). Programas de computador têm proteção também pela Lei nº 9.609/1998.

**Não é permitido, sem autorização prévia e por escrito do autor:**

- copiar ou reproduzir o conteúdo ou o código, no todo ou em parte;
- publicar, hospedar ou espelhar os laboratórios ou partes deles em outro site, plataforma, aplicativo ou ambiente virtual de aprendizagem;
- adaptar, traduzir ou criar obras derivadas;
- vender, licenciar ou usar o conteúdo em cursos, apostilas, produtos ou serviços, pagos ou gratuitos;
- usar o conteúdo para treinar ou alimentar modelos de inteligência artificial.

**É permitido:**

- acessar e usar os laboratórios pelo site para estudar, ensinar e aprender, inclusive projetando-os em sala de aula;
- compartilhar os links das páginas;
- citar pequenos trechos com indicação de autoria e da fonte, nos limites do art. 46 da Lei nº 9.610/1998.

**Observações:**

- **Repositório público no GitHub:** pelos Termos de Serviço do GitHub, outros usuários podem ver e fazer *fork* de repositórios públicos dentro do próprio GitHub. Essa permissão vale só dentro da plataforma e não autoriza nenhum dos usos proibidos acima.
- **Versões anteriores:** até 4 de dezembro de 2026, este repositório indicava a licença Creative Commons Atribuição-NãoComercial 4.0 (CC BY-NC 4.0). Licenças Creative Commons são irrevogáveis: quem obteve uma cópia daquela versão enquanto ela estava publicada sob essa licença pode continuar a usar essa cópia nos termos dela. A partir dessa data, todo o conteúdo é oferecido apenas nos termos deste aviso de direitos reservados.
- **Conteúdo de terceiros:** as bibliotecas e os dados citados na seção Tecnologias continuam sob as licenças de seus próprios autores.

**Pedidos de autorização** (uso institucional, parcerias, licenciamento): entre em contato pelo site [learningfly.com.br](https://learningfly.com.br/) ou por [aleatorioehipersensivel.com.br](https://aleatorioehipersensivel.com.br/).
