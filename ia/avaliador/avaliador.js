/* Avaliador de prompt: análise por regras, toda no navegador.
   1. Descobre o tipo do pedido (texto, imagem, vídeo, estudo, ensino, pesquisa, código ou dados); a pessoa pode trocar.
   2. Procura as partes que um bom prompt daquele tipo precisa e soma os pesos (100 no total).
   3. Aplica regras de validação gerais e do tipo: dados sensíveis, trechos sem preencher, contradições,
      pedidos misturados, texto em imagem, imitação de artistas, duração de vídeo, nomes de alunos, códigos da BNCC,
      links inventados, erro sem mensagem, dados citados e não colados. Erros graves limitam a nota.
   4. Monta uma versão melhorada com as partes que faltam, no formato do tipo.
   Endereço #m=<id> abre um item de "Meus prompts". */
(function () {
    'use strict';
    const K = window.PromptKit, MD = window.MeusDados || null, $ = K.$, esc = K.esc;
    const ST = K.store('ia.avaliador.v1');
    const DIA = '../dia-a-dia/#/teoria/', AV = '../avancado/#/teoria/', TR = '../trabalho/#/teoria/', PG = '../programadores/#/teoria/', PROF = '../../professor/ia-docente/#/teoria/';
    /* minúsculas e sem acento, com o mesmo comprimento do original (para achar o trecho que comprova cada parte) */
    const ORD = { 'º': 'o', 'ª': 'a', '°': 'o' };
    const fold = s => Array.from(s).map(c => ORD[c] || c.normalize('NFD')[0].toLowerCase()).join('');
    const B = '(?:^|[^a-z0-9])', E = '(?=$|[^a-z0-9])';
    const re = (palavras, extra) => new RegExp(B + '(' + palavras + ')' + E + (extra || ''), 'g');
    const P = (id, nome, peso, palavras, porque, add, estude) => ({ id, nome, peso, re: typeof palavras === 'string' ? re(palavras) : palavras, porque, add, estude });

    /* ---------- vocabulário comum ---------- */
    const W = {
        tarefa: 'escreva|crie|adapte|adaptar|quero a|quero o|quero um|quero uma|preciso de|monte|faca|explique|resuma|liste|sugira|revise|analise|compare|traduza|gere|elabore|prepare|organize|calcule|planeje|me ajude|ajude|corrija|transforme|reescreva|descreva|proponha|avalie|classifique|identifique|defina|redija|me de|quero que voce|preciso que voce|desenhe|simule|responda|ensine|encontre|recomende|indique|verifique|escrever|criar|montar|fazer|faz|cria|escreve|monta|gera|resume|explica|lista|me manda|me mostra|pesquise|investigue|levante|otimize|refatore|depure|implemente|programe|converta|filtre|agrupe|some',
        contexto: 'contexto|sou|trabalho como|trabalho em|trabalho com|minha empresa|meu negocio|minha loja|estou|tenho|temos|nossa|nosso|situacao|cenario|hoje|atualmente|porque|pois|aconteceu',
        objetivo: 'para que|objetivo|meta|a fim de|finalidade|vou usar|sera usado|sera usada|quero conseguir|para eu|para conseguir|para vender|para apresentar|para decidir|para convencer|para aprender|para enviar|para publicar|para postar|com o objetivo|serve para|uso:',
        publico: 'publico|leitor|leitores|destinatario|para quem|cliente|clientes|alunos|criancas|iniciantes|leigos|equipe|diretoria|gestor|chefe|seguidores|usuarios|pacientes|idosos|adolescentes|turma|investidores|familias',
        formato: 'tabela|topicos|lista|itens|paragrafo|paragrafos|palavras|linhas|caracteres|passo a passo|formato|markdown|json|csv|titulo|titulos|subtitulos|secoes|em ate|no maximo|resumo|roteiro|checklist|e-mail|email|carta|post|slides|esquema|mapa mental|\\d+ (?:palavras|linhas|itens|topicos|paragrafos|opcoes|versoes|ideias|exemplos|perguntas|frases|questoes|slides)',
        tom: 'tom|linguagem|formal|informal|amigavel|tecnico|didatico|descontraido|empatico|empatica|simples|direto|direta|gentil|firme|profissional|leve|serio|acolhedor',
        papel: 'atue como|aja como|voce e um|voce e uma|seja um|seja uma|assuma o papel|como um especialista|como uma especialista|como um professor|como uma professora|como um consultor|como um redator|como um analista|como um programador|como um tutor|como uma tutora|como um pesquisador',
        exemplos: 'exemplo|exemplos|por exemplo|como este|neste estilo|referencia|modelo a seguir',
        restricoes: 'nao use|nao invente|nao inclua|nao cite|nao faca|nao mencione|nao ultrapasse|nao escreva|evite|sem jargao|sem termos|sem emojis|sem exageros|apenas|somente|limite|proibido|nunca|ate \\d+|sem texto|sem pessoas|sem marca',
        verificacao: 'verifique|confira|revise|cite as fontes|cite a fonte|fonte|fontes|se nao souber|se nao tiver certeza|nao tiver certeza|verificar|me pergunte|pergunte|aponte|nao invente'
    };
    const EST = {
        primeiro: [DIA + 'primeiro-pedido', 'Seu primeiro bom pedido'], contexto: [DIA + 'contexto', 'Contexto: quem, para quem e para quê'],
        formato: [DIA + 'formato', 'Formato, tamanho e tom'], papeis: [DIA + 'papeis', 'Papéis e limites'], exemplos: [DIA + 'exemplos', 'Mostre um exemplo'],
        alucinacao: [DIA + 'alucinacao', 'Quando a IA inventa'], estrutura: [AV + 'estrutura', 'Estrutura: seções, marcações e ordem'],
        fotos: [DIA + 'fotos-voz', 'Fotos, arquivos e voz'], criatividade: [AV + 'criatividade', 'Ideias com método'], casa: [DIA + 'casa', 'Em casa: cozinha, viagens, estudos e contas'],
        passo: [AV + 'passo-a-passo', 'Raciocínio passo a passo'], docs: [TR + 'documentos-longos', 'Documentos longos: pergunte ao texto'],
        planilhas: [TR + 'planilhas', 'Planilhas e números'], codigo: [PG + 'ia-para-programar', 'IA para programar'], testar: [PG + 'revisar-testar', 'Revisar, testar e depurar com IA'],
        pedidoProf: [PROF + 'pedido-professor', 'O pedido do professor'], cuidados: [PROF + 'cuidados', 'Dados dos alunos, autoria e conferência'],
        bncc: [PROF + 'plano-bncc', 'Planos de aula alinhados à BNCC'], rubricas: [PROF + 'rubricas', 'Rubricas e correção com feedback'], adaptar: [PROF + 'adaptar-atividades', 'Atividades e avaliações adaptadas: TDAH e TEA']
    };
    const pTarefa = (peso, add) => P('tarefa', 'Tarefa clara', peso, W.tarefa, 'Um verbo de ação diz exatamente o que a IA deve entregar.', add || 'Tarefa: [PREENCHER: o que a IA deve fazer, começando com um verbo, como escreva, compare ou liste].', EST.primeiro);
    const pFormato = (peso, add) => P('formato', 'Formato e tamanho', peso, W.formato, 'Dizer a forma (tabela, tópicos, tamanho) evita respostas longas demais ou difíceis de usar.', add || 'Formato: [PREENCHER: como quer a resposta, por exemplo tabela, 5 tópicos ou até 150 palavras].', EST.formato);
    const pVerif = (peso, add) => P('verificacao', 'Verificação e fontes', peso, W.verificacao, 'Pedir que a IA sinalize incertezas ou pergunte o que falta reduz respostas inventadas.', add || 'Se faltar informação importante, me faça até 3 perguntas antes de responder. Se não tiver certeza de um dado, marque [VERIFICAR].', EST.alucinacao);
    const pRestr = (peso, add) => P('restricoes', 'Limites e restrições', peso, W.restricoes, 'Dizer o que não fazer evita invenções, exageros e o que você teria de apagar depois.', add || 'Restrições: não invente dados nem fontes; [PREENCHER: o que mais deve ser evitado].', EST.estrutura);
    const pPapel = peso => P('papel', 'Papel da IA', peso, W.papel, 'Um papel puxa o vocabulário e os critérios de quem faz aquele trabalho.', 'Atue como [PREENCHER: o especialista adequado, por exemplo redator publicitário ou professor de matemática].', EST.papeis);
    const pEstilo = (peso, extra) => P('estilo', 'Estilo visual', peso, 'estilo|realista|fotorrealista|fotografia|foto realista|aquarela|vetorial|3d|minimalista|cartoon|desenho animado|pintura a oleo|oleo|pixel art|isometrico|flat|plana|cinematografico|ilustracao digital|lapis|esboco|colagem|papel recortado|anime|documental|editorial|vintage|retro|futurista' + (extra || ''),
        'O estilo (foto realista, aquarela, vetorial...) muda tudo no resultado; sem ele o gerador escolhe por você.', 'Estilo: [PREENCHER: por exemplo fotografia realista, ilustração vetorial plana ou aquarela suave].', EST.criatividade);

    /* ---------- tipos ---------- */
    const TIPOS = [
        { id: 'texto', nome: 'Texto', icone: 'fa-pen-nib', desc: 'e-mails, posts, mensagens e documentos',
          partes: [pTarefa(20),
            P('contexto', 'Contexto', 15, W.contexto, 'A IA não conhece a sua situação: sem contexto, ela supõe e a resposta fica genérica.', 'Contexto: [PREENCHER: quem você é, qual a situação e o que já aconteceu].', EST.contexto),
            P('objetivo', 'Objetivo', 10, W.objetivo, 'Saber para que serve a resposta muda o foco, o tamanho e o tom.', 'Objetivo: [PREENCHER: para que você vai usar a resposta].', EST.contexto),
            P('publico', 'Público', 10, W.publico, 'Escrever para um especialista ou para um iniciante pede vocabulário e exemplos diferentes.', 'Público: [PREENCHER: quem vai ler ou usar a resposta].', EST.contexto),
            pFormato(15),
            P('tom', 'Tom e linguagem', 5, W.tom, 'O tom define como a mensagem soa para quem recebe.', 'Tom: [PREENCHER: por exemplo formal, próximo, direto, acolhedor].', EST.formato),
            pPapel(5),
            P('exemplos', 'Exemplos', 5, W.exemplos, 'Um exemplo do que você quer vale mais que muitas explicações.', 'Exemplo do que eu gosto: [PREENCHER: cole um texto ou trecho no estilo que você quer].', EST.exemplos),
            pRestr(10), pVerif(5)] },
        { id: 'imagem', nome: 'Imagem', icone: 'fa-image', desc: 'fotos, ilustrações, ícones e artes para geradores de imagem',
          partes: [P('assunto', 'Assunto principal', 20, /(?:^|[^a-z])((?:foto|fotografia|imagem|ilustracao|desenho|retrato|arte|cena|render|logo|logotipo|icone|icones|poster|cartaz|capa|mascote|personagem|paisagem|wallpaper|banner)s? (?:de|do|da|dos|das|com|mostrando|sobre|em que|onde)\s+[a-z0-9])/g,
                'Diga quem ou o que aparece e fazendo o quê. É a primeira coisa que o gerador procura.', 'Imagem de [PREENCHER: o assunto principal, quem ou o que aparece e o que está fazendo].', EST.fotos),
            pEstilo(15),
            P('composicao', 'Composição e enquadramento', 15, 'enquadramento|close|close-up|plano aberto|plano medio|plano geral|vista de cima|vista aerea|vista de frente|vista lateral|perspectiva|angulo|primeiro plano|segundo plano|ao fundo|fundo|centralizado|composicao|corpo inteiro|meio corpo|regra dos tercos|grande angular|macro|simetrico|espaco vazio|espaco para texto',
                'Enquadramento e posição dos elementos decidem se a imagem serve para o uso que você quer.', 'Composição: [PREENCHER: por exemplo close, plano aberto, vista de cima, elemento centralizado com espaço vazio à direita].', EST.fotos),
            P('luz', 'Luz e clima', 10, 'luz|iluminacao|sombra|sombras|por do sol|amanhecer|entardecer|hora dourada|golden hour|noite|noturno|contraluz|neon|luz suave|dramatica|nublado|ensolarado|clima|atmosfera|aconchegante|misterioso|alegre|sereno',
                'A luz define o clima da imagem: suave e acolhedora, dramática, noturna.', 'Luz e clima: [PREENCHER: por exemplo luz natural suave da manhã, clima acolhedor].', EST.fotos),
            P('cores', 'Cores e paleta', 10, 'cor|cores|paleta|tons|tom de|azul|vermelho|verde|amarelo|laranja|roxo|rosa|preto e branco|pastel|pasteis|monocromatico|vibrante|vibrantes|neutros|terrosos|dourado',
                'Indicar a paleta mantém a imagem coerente com a marca ou com o material.', 'Cores: [PREENCHER: por exemplo tons pastel, azul e branco, paleta terrosa].', EST.fotos),
            P('proporcao', 'Proporção e formato', 10, 'proporcao|16:9|9:16|1:1|4:3|3:4|4:5|2:3|3:2|quadrado|quadrada|vertical|horizontal|retrato|paisagem|panoramica|resolucao|--ar|alta resolucao|formato',
                'A proporção depende de onde a imagem vai: post quadrado, story vertical, slide horizontal.', 'Proporção: [PREENCHER: 1:1 quadrado, 9:16 vertical ou 16:9 horizontal].', EST.fotos),
            P('evitar', 'O que evitar', 10, 'sem texto|sem letras|sem pessoas|sem marca|sem logotipo|sem marca d.agua|evite|nao inclua|nao quero|sem fundo|fundo transparente|sem distorcao|sem objetos|negativo|nao coloque',
                'Dizer o que não deve aparecer evita texto torto, marcas d’água e elementos que atrapalham.', 'Evite: [PREENCHER: por exemplo texto na imagem, marcas, pessoas reais, excesso de elementos].', EST.fotos),
            P('finalidade', 'Uso da imagem', 10, 'para usar|para um post|para o post|para capa|capa de|para apresentacao|para slide|para material|para o site|para banner|thumbnail|miniatura|convite|para imprimir|impressao|para a aula|para o instagram|para redes|uso:|vai ser usad',
                'Saber onde a imagem vai ser usada ajuda a escolher proporção, detalhes e espaço livre.', 'Uso: [PREENCHER: onde a imagem vai ser usada, por exemplo capa de apresentação ou post do Instagram].', EST.fotos)] },
        { id: 'video', nome: 'Vídeo', icone: 'fa-film', desc: 'clipes de geradores de vídeo e roteiros de vídeos curtos',
          partes: [P('acao', 'Assunto e ação', 20, /(?:^|[^a-z])((?:video|clipe|cena|animacao|filme|reels|short|tiktok)s? (?:de|do|da|com|mostrando|sobre|em que|onde)\s+[a-z0-9]|mostrando|acontece|caminha|corre|entra|sai|gira|se move|aparece)/g,
                'Diga o que acontece na cena, quem faz o quê e o que muda do começo ao fim.', 'Cena: [PREENCHER: o que acontece, quem aparece e qual ação muda do começo ao fim].', EST.fotos),
            P('duracao', 'Duração', 15, /(?:^|[^a-z0-9])(\d+\s?(?:s|seg|segundos|segundo|min|minutos|minuto)|duracao|curtinho|de ate \d+)(?=$|[^a-z0-9])/g,
                'A duração define quanto cabe na cena. Geradores costumam fazer clipes curtos.', 'Duração: [PREENCHER: por exemplo 8 segundos ou 60 segundos].', EST.fotos),
            P('cenas', 'Cenas e sequência', 15, 'cena|cenas|sequencia|take|takes|corte|cortes|primeira cena|abertura|final|roteiro|storyboard|transicao|transicoes|em seguida|depois|comeca|termina',
                'Uma sequência clara (abertura, desenvolvimento, final) evita vídeos confusos.', 'Sequência: [PREENCHER: cena 1 ..., cena 2 ..., final ...].', EST.passo),
            P('camera', 'Câmera e movimento', 10, 'camera|travelling|zoom|panoramica|drone|close|plano aberto|plano medio|movimento|camera lenta|camera parada|camera na mao|angulo|enquadramento|orbita|acompanha',
                'O movimento da câmera dá ritmo e direciona o olhar.', 'Câmera: [PREENCHER: por exemplo câmera parada em plano médio, zoom lento ou drone subindo].', EST.fotos),
            pEstilo(10, '|animacao 2d|stop motion|filmado'),
            P('audio', 'Áudio e texto', 10, 'audio|som|sons|musica|trilha|narracao|narrador|locucao|voz|legenda|legendas|silencio|efeitos sonoros|sem audio|fala|dialogo|texto na tela',
                'Dizer se há narração, trilha, legenda ou silêncio evita retrabalho e garante acessibilidade.', 'Áudio: [PREENCHER: narração, trilha, efeitos ou sem áudio; e se terá legenda].', EST.fotos),
            P('formato', 'Formato do vídeo', 10, '9:16|16:9|1:1|4:5|vertical|horizontal|quadrado|reels|shorts|stories|formato|resolucao|1080|4k|720',
                'Vertical para celular, horizontal para tela grande: o formato muda o enquadramento.', 'Formato: [PREENCHER: 9:16 vertical ou 16:9 horizontal].', EST.fotos),
            P('objetivo', 'Objetivo e público', 10, W.objetivo + '|' + W.publico, 'Para quem é e para que serve o vídeo definem o tom e o ritmo.', 'Objetivo e público: [PREENCHER: para quem é e o que deve sentir ou fazer depois de assistir].', EST.contexto)] },
        { id: 'estudo', nome: 'Estudo', icone: 'fa-graduation-cap', desc: 'aprender um assunto, revisar, treinar para prova',
          partes: [pTarefa(15, 'Tarefa: [PREENCHER: o que você quer, por exemplo me explique, me faça perguntas, monte um plano de estudo].'),
            P('conteudo', 'Conteúdo', 15, 'sobre|tema|conteudo|materia|capitulo|assunto|disciplina|unidade|topico|conceito|o que e|como funciona|edital',
                'Diga exatamente o assunto, de preferência com o recorte (capítulo, tópico, edital).', 'Conteúdo: [PREENCHER: o assunto e o recorte, por exemplo funções do 1º grau, capítulo 3].', EST.casa),
            P('nivel', 'Seu nível', 15, 'nivel|iniciante|basico|intermediario|avancado|ensino fundamental|ensino medio|faculdade|graduacao|\\d+o ano|serie|nunca estudei|ja sei|ja estudei|leigo|tenho dificuldade|nao entendo|sou estudante|estou no',
                'O que você já sabe muda a explicação: começar do zero ou aprofundar.', 'Meu nível: [PREENCHER: o que já sei e onde tenho dificuldade].', EST.casa),
            P('objetivo', 'Objetivo do estudo', 15, 'prova|concurso|enem|vestibular|entender|aprender|revisar|memorizar|objetivo|meta|apresentar|seminario|trabalho|oab|certificacao|entrevista|para passar',
                'Estudar para entender, para uma prova objetiva ou para apresentar pede caminhos diferentes.', 'Objetivo: [PREENCHER: para que estou estudando e até quando].', EST.casa),
            P('metodo', 'Como você quer aprender', 15, 'passo a passo|exemplos|exercicios|perguntas|me pergunte|me teste|teste|quiz|flashcards|nao me de a resposta|socratico|como se eu fosse|analogia|resumo|mapa mental|uma parte por vez|questoes|simulado|explique de outra forma|dicas',
                'Pedir perguntas, exemplos ou exercícios transforma a IA em tutor, e não em gabarito.', 'Método: me ensine em partes, com um exemplo e uma pergunta por vez; não me dê a resposta antes de eu tentar.', EST.passo),
            pFormato(10),
            P('verificacao', 'Checagem do aprendizado', 15, 'confira se entendi|me corrija|corrija|avalie minha resposta|cite fontes|se nao souber|verifique|me faca perguntas|teste meu|feedback|onde errei|explique meu erro',
                'Pedir que a IA confira o que você entendeu é o que garante a aprendizagem e pega erros dela.', 'No fim, faça 3 perguntas para conferir se entendi e corrija minhas respostas. Se não tiver certeza de algo, avise.', EST.alucinacao)] },
        { id: 'ensino', nome: 'Ensino', icone: 'fa-chalkboard-user', desc: 'aulas, atividades, avaliações e materiais do professor',
          partes: [pTarefa(15, 'Tarefa: [PREENCHER: o que você quer, por exemplo monte um plano de aula, crie 10 questões, adapte esta atividade].'),
            P('turma', 'Turma ou etapa', 15, 'turma|\\d+o ano|\\d+a serie|serie|etapa|ensino fundamental|fundamental i|fundamental ii|ensino medio|ensino superior|educacao infantil|alunos de|faixa etaria|eja|graduacao|curso de|anos iniciais|anos finais',
                'O mesmo tema muda muito do 3º ano para o Ensino Médio: diga a turma, sem nomes de alunos.', 'Turma: [PREENCHER: ano ou etapa, número de alunos e como a turma está, sem nomes].', EST.pedidoProf),
            P('objetivo', 'Objetivo de aprendizagem', 15, 'objetivo de aprendizagem|objetivos|objetivo|habilidade|habilidades|bncc|competencia|ao final|que os alunos|aprendam a|aprender a|sejam capazes|desenvolver',
                'O objetivo diz o que o aluno deve conseguir fazer ao final; sem ele a aula vira lista de atividades.', 'Objetivo de aprendizagem: [PREENCHER: o que os alunos devem conseguir fazer ao final, com um verbo observável].', EST.bncc),
            P('conteudo', 'Conteúdo', 10, 'tema|conteudo|sobre|conceito|assunto|unidade|capitulo|texto', 'O conteúdo com recorte evita aulas genéricas.', 'Conteúdo: [PREENCHER: tema e recorte].', EST.pedidoProf),
            P('tempo', 'Tempo e recursos', 10, /(?:^|[^a-z0-9])(\d+\s?(?:min|minutos|aula|aulas|horas|h|semanas|encontros)|tempo|duracao|aula de|recursos|projetor|sem internet|quadro|materiais)(?=$|[^a-z0-9])/g,
                'Tempo e recursos reais tornam o plano aplicável na sua escola.', 'Tempo e recursos: [PREENCHER: por exemplo 2 aulas de 50 minutos, só quadro e folhas].', EST.pedidoProf),
            pFormato(10, 'Formato: [PREENCHER: por exemplo plano com etapas e tempos, tabela, 10 questões com gabarito comentado].'),
            P('avaliacao', 'Avaliação', 10, 'avaliacao|avaliar|rubrica|criterio|criterios|gabarito|verificar a aprendizagem|bilhete de saida|evidencia|evidencias|autoavaliacao|devolutiva',
                'Dizer como saber se aprenderam fecha o plano e orienta a correção.', 'Avaliação: [PREENCHER: como vou saber se aprenderam, por exemplo bilhete de saída ou rubrica com 3 critérios].', EST.rubricas),
            P('inclusao', 'Inclusão e diferentes níveis', 10, 'inclus|adapta|dua|acessiv|dificuldade|dificuldades|niveis diferentes|heterogen|deficiencia|apoio|leitura facil|diferenciad|quem termina antes',
                'Prever apoios para quem tem dificuldade e desafios para quem avança evita que parte da turma fique de fora.', 'Inclusão: sugira apoios para quem tem dificuldade de leitura e um desafio para quem termina antes, sem rótulos.', EST.adaptar),
            P('verificacao', 'Conferência', 5, 'verificar|confira|\\[verificar\\]|nao invente|cite|fonte oficial|documento oficial|marque',
                'Códigos da BNCC, datas e fatos podem vir errados: peça que a IA marque o que você deve conferir.', 'Marque com [VERIFICAR] códigos da BNCC, datas e dados que eu devo conferir na fonte oficial. Não invente referências.', EST.cuidados)] },
        { id: 'pesquisa', nome: 'Pesquisa', icone: 'fa-magnifying-glass', desc: 'levantar informações, comparar estudos, investigar um tema',
          partes: [P('pergunta', 'Pergunta de pesquisa', 20, 'pergunta|quero saber|pesquise|investigue|levante|levantamento|o que diz|o que dizem|como|por que|qual|quais|compare|existe evidencia|evidencias',
                'Uma pergunta clara diz o que conta como resposta.', 'Pergunta: [PREENCHER: o que exatamente você quer descobrir].', EST.docs),
            P('escopo', 'Recorte', 15, /(?:^|[^a-z0-9])(periodo|entre (?:19|20)\d\d|desde (?:19|20)\d\d|ultimos \d+ anos|no brasil|na regiao|regiao|pais|paises|recorte|escopo|limite-se|somente|apenas|populacao|setor|faixa etaria)(?=$|[^a-z0-9])/g,
                'Período, lugar e população evitam respostas amplas demais.', 'Recorte: [PREENCHER: período, lugar e população ou setor].', EST.docs),
            P('fontes', 'Tipo de fonte', 20, 'fontes|fonte|artigos|estudos|dados oficiais|ibge|scielo|pubmed|revisado por pares|revisados por pares|sites oficiais|governo|referencias|documentos|legislacao|relatorios',
                'Dizer que tipo de fonte vale (oficial, científica, jornalística) melhora a qualidade e facilita conferir.', 'Fontes: priorize [PREENCHER: por exemplo dados oficiais e artigos revisados por pares].', EST.docs),
            P('citacao', 'Citação', 10, 'cite|citacao|citacoes|link|links|referencia|referencias|abnt|apa|com a fonte|de onde tirou',
                'Pedir a fonte de cada afirmação permite conferir o que foi dito.', 'Indique a fonte de cada afirmação.', EST.docs),
            P('incerteza', 'Como tratar a incerteza', 15, 'se nao encontrar|se nao souber|incerteza|grau de confianca|diga quando|nao invente|marque|consenso|divergencia|divergencias|limitacoes|lacunas|controverso',
                'Sem essa regra, a IA tende a preencher lacunas com afirmações plausíveis e inventadas.', 'Se não encontrar fonte, diga isso claramente; separe consenso de divergência e marque com [VERIFICAR] o que precisa ser confirmado. Não invente referências nem links.', EST.alucinacao),
            pFormato(10, 'Formato: [PREENCHER: por exemplo síntese de 300 palavras e tabela com achado, fonte e data].'),
            P('objetivo', 'Uso da pesquisa', 10, W.objetivo, 'Saber se é para uma decisão, um trabalho ou uma aula muda a profundidade.', 'Uso: [PREENCHER: para que vai usar a pesquisa].', EST.contexto)] },
        { id: 'codigo', nome: 'Código', icone: 'fa-code', desc: 'programar, corrigir erros, explicar ou revisar código',
          partes: [pTarefa(15, 'Tarefa: [PREENCHER: o que o código deve fazer, ou o que corrigir, explicar ou revisar].'),
            P('linguagem', 'Linguagem e versão', 15, /(?:^|[^a-z0-9])(python|javascript|typescript|java|c#|c\+\+|php|ruby|golang|rust|sql|html|css|bash|shell|powershell|kotlin|swift|dart|flutter|vba|node|nodejs|react|vue|angular|django|flask|fastapi|laravel|spring|next\.?js|versao \d|\d+\.\d+)(?=$|[^a-z0-9])/g,
                'Linguagem, framework e versão evitam código que não roda no seu projeto.', 'Linguagem e versão: [PREENCHER: por exemplo Python 3.12 com pandas 2].', EST.codigo),
            P('contexto', 'Contexto do projeto', 15, 'projeto|meu codigo|o codigo|sistema|aplicacao|app|api|funcao|banco de dados|framework|biblioteca|repositorio|arquivo|modulo|endpoint|tela',
                'Dizer onde o código entra (arquivo, função, sistema) evita soluções que não se encaixam.', 'Contexto: [PREENCHER: onde esse código vai entrar e o que já existe].', EST.codigo),
            P('io', 'Entrada e saída esperadas', 15, 'entrada|saida|retorna|retornar|recebe|receber|input|output|exemplo de entrada|deve retornar|resultado esperado|esperado|comportamento esperado|deveria',
                'Um exemplo de entrada e da saída esperada define quando o código está certo.', 'Exemplo: entrada [PREENCHER] deve gerar [PREENCHER].', EST.codigo),
            P('restricoes', 'Restrições técnicas', 10, 'sem usar|nao use|apenas|somente|biblioteca padrao|sem dependencias|compativel|performance|desempenho|limite|seguranca|nao altere|mantenha',
                'Restrições (sem bibliotecas novas, não mexer em X) evitam mudanças que quebram o resto.', 'Restrições: [PREENCHER: por exemplo sem bibliotecas novas, não alterar a interface pública].', EST.codigo),
            P('testes', 'Testes e casos extremos', 15, 'teste|testes|casos de teste|unitario|unitarios|valide|verifique|edge case|casos extremos|caso extremo|vazio|nulo|erro esperado',
                'Pedir testes e casos extremos faz a IA verificar o próprio código.', 'Inclua testes para casos normais e extremos (vazio, nulo, valor inválido).', EST.testar),
            pFormato(10, 'Formato: [PREENCHER: por exemplo só o código alterado com comentários curtos e uma explicação em 3 tópicos].'),
            P('material', 'Código ou erro colado', 5, /(```|\btraceback\b|exception|error:|erro:|^\s*(def|function|class|import|const|let|var|select|public|private)\b|[;{}]\s*$)/gm,
                'A IA só vê o que você cola: o trecho de código e a mensagem de erro completa.', 'Código atual:\n```\n[PREENCHER: cole o trecho]\n```\nMensagem de erro: [PREENCHER: cole a mensagem completa].', EST.testar)] },
        { id: 'dados', nome: 'Dados e planilhas', icone: 'fa-table', desc: 'fórmulas, análises, gráficos e limpeza de dados',
          partes: [pTarefa(15, 'Tarefa: [PREENCHER: o que fazer com os dados, por exemplo calcular, resumir, montar gráfico].'),
            P('estrutura', 'Estrutura dos dados', 20, 'coluna|colunas|linhas|tabela|campos|campo|cabecalho|aba|abas|planilha com|registros|variaveis',
                'Nomes das colunas e o que cada uma contém permitem fórmulas e análises corretas.', 'Estrutura: colunas [PREENCHER: nome e conteúdo de cada coluna, por exemplo A = data, B = valor].', EST.planilhas),
            P('ferramenta', 'Ferramenta', 10, 'excel|google sheets|planilhas google|planilha google|libreoffice|calc|python|pandas|power bi|csv|looker|sql',
                'Fórmulas mudam entre Excel, Planilhas Google e Python.', 'Ferramenta: [PREENCHER: Excel, Planilhas Google ou outra].', EST.planilhas),
            P('calculo', 'Cálculo ou análise', 20, 'media|soma|somar|percentual|porcentagem|crescimento|formula|formulas|procv|xlookup|filtro|grafico|tabela dinamica|agrupar|contar|ranking|comparar|variacao|tendencia|desvio|mediana|total',
                'Dizer o cálculo exato evita análises que respondem outra pergunta.', 'Cálculo: [PREENCHER: o que calcular, por exemplo média por mês e variação percentual].', EST.planilhas),
            pFormato(15, 'Formato: [PREENCHER: por exemplo a fórmula pronta, uma tabela-resumo ou o passo a passo].'),
            P('amostra', 'Amostra dos dados', 10, /(?:^|[^a-z])(exemplo|amostra|primeiras linhas|dados abaixo|colei|segue|seguem)(?=$|[^a-z])|^[^\n]*[;\t|][^\n]*[;\t|][^\n]*$/gm,
                'Algumas linhas de exemplo (sem dados pessoais) mostram o formato real.', 'Amostra (sem dados pessoais):\n[PREENCHER: cole 3 a 5 linhas com o cabeçalho].', EST.planilhas),
            P('verificacao', 'Conferência', 10, 'confira|explique a formula|explique|passo a passo|valide|checar|verifique|mostre o calculo|como chegou',
                'Pedir a explicação da fórmula ou do cálculo permite conferir antes de usar.', 'Explique a fórmula em uma frase e mostre o cálculo de uma linha para eu conferir.', EST.planilhas)] }
    ];
    const tipoPorId = id => TIPOS.find(t => t.id === id) || TIPOS[0];

    /* ---------- detecção do tipo ---------- */
    const SINAIS = {
        imagem: [[re('imagem|imagens|foto|fotografia|ilustracao|ilustracoes|desenho|retrato|render|logo|logotipo|icone|icones|poster|wallpaper|papel de parede|mascote|arte digital|gerador de imagem|midjourney|dall.e|prompt de imagem|fotorrealista|aquarela|vetorial|pixel art|proporcao|--ar'), 2], [re('luz|enquadramento|paleta|close|plano aberto|estilo'), 1]],
        video: [[re('video|videos|clipe|animacao|filmagem|reels|tiktok|shorts|gerador de video|sora|veo|runway|storyboard|camera lenta|travelling'), 3], [re('cena|cenas|segundos|camera|trilha|narracao|take'), 1]],
        estudo: [[re('estudar|estudando|estudo para|redacao do enem|minha redacao|meu tcc|minha tarefa|aprender|me ensine|me explique|explique para mim|nao entendi|prova|concurso|enem|vestibular|revisar a materia|flashcards|simulado|tutor|me teste|quero entender|minha duvida'), 2], [re('materia|capitulo|exercicio|exercicios|resumo'), 1]],
        ensino: [[re('aula|aulas|plano de aula|sequencia didatica|turma|meus alunos|os alunos|bncc|rubrica|gabarito|professor|professora|docente|atividade para|avaliacao diagnostica|recomposicao|pei|dua|conselho de classe'), 2], [re('alunos|escola|bimestre|ano|serie|habilidade'), 1]],
        pesquisa: [[re('pesquise|pesquisa|pesquisar|levantamento|revisao de literatura|estado da arte|artigos cientificos|fontes|referencias|evidencias|estudos sobre|o que diz a literatura|dados oficiais|investigue'), 2], [re('compare|comparar|estatisticas|dados sobre'), 1]],
        codigo: [[re('codigo|programa|funcao|script|python|javascript|typescript|java|sql|html|css|api|bug|erro no|stack trace|traceback|exception|regex|refatore|compilar|deploy|endpoint|repositorio|git'), 2], [/```|[{};]\s*$|^\s*(def|function|class|import|const|let)\b/gm, 3]],
        dados: [[re('planilha|planilhas|excel|google sheets|tabela dinamica|formula|formulas|procv|xlookup|csv|grafico|graficos|dashboard|power bi|coluna|colunas|pandas'), 2], [re('media|soma|percentual|dados|linhas'), 1]],
        texto: [[re('e-mail|email|post|legenda|mensagem|carta|texto|artigo|redacao|comunicado|bio|discurso|roteiro|apresentacao|whatsapp|linkedin|instagram'), 1]]
    };
    function detectar(txt) {
        const f = fold(txt), pts = {}, motivos = {};
        Object.keys(SINAIS).forEach(t => {
            pts[t] = 0; motivos[t] = [];
            SINAIS[t].forEach(([r, peso]) => { r.lastIndex = 0; let m, n = 0; while ((m = r.exec(f)) && n < 6) { n++; pts[t] += peso; const w = (m[1] || m[0]).trim(); if (w && !motivos[t].includes(w) && motivos[t].length < 4) motivos[t].push(w); if (!m[0]) r.lastIndex++; } });
        });
        /* roteiro de vídeo é vídeo; "imagem" dentro de aula de professor é ensino */
        const ord = Object.keys(pts).filter(t => t !== 'texto').sort((a, b) => pts[b] - pts[a]);
        const top = ord[0], seg = ord[1];
        if (!top || pts[top] < 3) return { id: 'texto', motivos: motivos.texto, misto: null };
        return { id: top, motivos: motivos[top], misto: pts[seg] >= 4 && pts[seg] >= pts[top] * 0.75 ? seg : null };
    }

    /* ---------- regras de validação ---------- */
    const SENS = [
        [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|\bcpf\s*:?\s*\d{11}\b/i, 'um número de CPF'],
        [/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/, 'um número de CNPJ'],
        [/\b(?:\d[ -]?){15,16}\b/, 'algo que parece número de cartão'],
        [/[\w.+-]+@[\w-]+\.[\w.]+/, 'um endereço de e-mail'],
        [/\(?\b\d{2}\)?\s?9\d{4}[-\s]?\d{4}\b/, 'um número de celular'],
        [/\b(senha|password|token|api[ _-]?key|chave de api|codigo de verificacao|secret)\b\s*[:=]/i, 'uma senha, token ou chave'],
        [/\b(sk|pk|ghp|xox[bp])[-_][A-Za-z0-9]{16,}/, 'uma chave de acesso de serviço']
    ];
    const BNCC_AREAS = { EF: ['LP', 'AR', 'EF', 'LI', 'MA', 'CI', 'GE', 'HI', 'ER', '12', '15', '35', '67', '69', '89'], EM: ['LGG', 'LP', 'MAT', 'CNT', 'CHS'] };
    function regrasTipo(tipo, txt, f, A) {
        const al = [], nome = /\b(alun[oa]s?|estudantes?|crian[çc]as?|menin[oa]s?|filh[oa])\s+(?:chamad[oa]\s+|de nome\s+)?([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]{2,})/;
        const mN = txt.match(nome);
        if (mN && !/^(Ensino|Fundamental|Médio|Superior|Ano|Série|Turma|EJA|AEE)$/.test(mN[2])) al.push(['err', 'Parece haver o nome de um aluno ou de uma criança ("' + mN[2] + '"). Troque por "estudante A" ou descreva sem identificar.', true]);
        if (tipo === 'imagem' || tipo === 'video') {
            if (/(escrito|com o texto|com a frase|com as palavras|letreiro|titulo na imagem|com o nome|texto dizendo|frase dizendo)/.test(f)) al.push(['warn', 'O pedido inclui texto dentro da ' + (tipo === 'imagem' ? 'imagem' : 'cena') + '. Geradores costumam errar letras: gere sem texto e acrescente o texto depois, num editor.']);
            if (/\b(no estilo d[eoa]s?|estilo d[eoa]s?|inspirad[oa] em|igual a[os]?|imitando)\s+([A-ZÁÉÍÓÚ][\wáéíóúãõç]+)/.test(txt)) al.push(['warn', 'O pedido cita um nome próprio como referência de estilo. Não imite artistas vivos, marcas ou personagens conhecidos: descreva as características do estilo (traço, cores, técnica).']);
            if (/\b(foto|imagem|retrato|v[ií]deo)\s+(?:realista\s+)?d[eoa]\s+([A-ZÁÉÍÓÚ][a-záéíóúãõç]+)\s+([A-ZÁÉÍÓÚ][a-záéíóúãõç]+)/.test(txt)) al.push(['err', 'Parece pedir a imagem de uma pessoa real identificada pelo nome. Use pessoas fictícias; imagens de pessoas reais sem consentimento podem violar direitos de imagem.', true]);
            if (/(realista|fotorrealista|fotografia)/.test(f) && /(cartoon|desenho animado|aquarela|vetorial|pixel art|anime)/.test(f)) al.push(['info', 'Há estilos que se contradizem (realista e ilustrado). Escolha um principal ou diga como combinar.']);
            const virg = (txt.match(/,/g) || []).length; if (virg > 20) al.push(['info', 'Muitos elementos separados por vírgula (' + virg + '). Geradores perdem detalhes em listas longas: fique com o essencial e na ordem de importância.']);
            if (/(crianca|criancas|menino|menina|bebe|aluno|aluna)/.test(f) && /(realista|fotorrealista|fotografia)/.test(f)) al.push(['info', 'Imagens realistas de crianças: use só personagens fictícios e contextos seguros, e confira antes de publicar.']);
        }
        if (tipo === 'video') {
            const ds = []; f.replace(/(\d+)\s?(s|seg|segundos?|min|minutos?)(?=$|[^a-z])/g, (m, n, u) => { ds.push(+n * (/^m/.test(u) ? 60 : 1)); return m; });
            const dur = ds.length ? Math.max(...ds) : 0;
            const cenas = (f.match(/(cena \d|\d+\s?cenas|cena [a-z]+:|take \d)/g) || []).length;
            if (dur && cenas && dur / cenas < 3) al.push(['warn', 'Muitas cenas para ' + dur + ' segundos (menos de 3 segundos por cena). Corte cenas ou aumente a duração.']);
            if (dur > 20 && /(gere|gerar|crie o video|faca o video|gerador)/.test(f) && !/roteiro/.test(f)) al.push(['info', 'Geradores de vídeo costumam fazer clipes de poucos segundos. Para ' + dur + ' segundos, gere cena a cena e junte depois.']);
            if (!/(legenda|legendas)/.test(f) && /(narracao|fala|dialogo|locucao)/.test(f)) al.push(['info', 'Há fala no vídeo: inclua legendas para acessibilidade e para quem assiste sem som.']);
        }
        if (tipo === 'ensino') {
            if (/(laudo|cid\b|cid-?\s?[a-z]?\d|diagnosticad|medicacao|medicamento que toma|remedio que toma)/.test(f)) al.push(['warn', 'O pedido menciona laudo, diagnóstico ou medicação. Dados de saúde de alunos não devem ir para a IA: descreva necessidades e barreiras observadas, sem rótulos.']);
            const cods = txt.match(/\b(E[FIM])(\d{2})([A-Z]{2,3}|\d{2})(\d{2,3})\b/g) || [];
            cods.forEach(c => {
                const m = c.match(/^(E[FIM])(\d{2})([A-Z]{2,3}|\d{2})(\d{2,3})$/), et = m[1], ano = +m[2], area = m[3];
                const okAno = et === 'EF' ? (ano >= 1 && ano <= 9) || [12, 15, 35, 67, 69, 89].includes(ano) : et === 'EM' ? ano === 13 : true;
                const okArea = !BNCC_AREAS[et] || BNCC_AREAS[et].includes(area) || /^\d{2}$/.test(area);
                if (!okAno || !okArea) al.push(['warn', 'O código "' + c + '" não segue o formato usual da BNCC. Confira no documento oficial antes de usar.']);
            });
            if ((cods.length || /bncc|habilidade/.test(f)) && !/(verificar|confira|conferir|documento oficial)/.test(f)) al.push(['info', 'O pedido envolve a BNCC: peça que a IA marque com [VERIFICAR] os códigos e confira no documento oficial. Ela costuma errar códigos.']);
            if (/(minha turma|meus alunos|alunos)/.test(f) && !/(\d+o ano|serie|ensino|fundamental|medio|superior|turma de|anos)/.test(f)) al.push(['info', 'Você cita a turma, mas não diz o ano ou a etapa. Isso muda vocabulário, exemplos e nível das atividades.']);
        }
        if (tipo === 'pesquisa') {
            if (/(links?|urls?|enderecos?)/.test(f) && !/(nao invente|se nao (?:encontrar|souber)|confira|verificar)/.test(f)) al.push(['warn', 'Pedir links sem regra de conferência é arriscado: a IA pode inventar endereços e referências. Peça que diga quando não tiver certeza e confira cada link.']);
            if (/(artigos?|autores|referencias|doi)/.test(f) && !/(nao invente|confira|verificar|se nao encontrar)/.test(f)) al.push(['warn', 'Referências científicas inventadas são comuns. Diga "não invente referências" e confira cada uma em uma base (Google Acadêmico, SciELO, PubMed).']);
            if (/(hoje|atual|atuais|atualmente|ultimas noticias|neste mes|esta semana|recentes?|202\d)/.test(f)) al.push(['info', 'O pedido depende de informação recente. Use um assistente com busca na web e peça a data de cada fonte.']);
        }
        if (tipo === 'codigo') {
            if (/(erro|bug|nao funciona|quebrou|falha|exception|travando)/.test(f) && !/(traceback|exception:|error:|erro:|```)/.test(f)) al.push(['warn', 'Você fala de um erro, mas não colou a mensagem de erro completa nem o trecho do código. Sem isso, a IA adivinha a causa.']);
            if (/(meu codigo|o codigo abaixo|este codigo|esse codigo|segue o codigo)/.test(f) && !/(```|[{};]\s*$|^\s*(def|function|class|import|const|let)\b)/m.test(txt)) al.push(['warn', 'Você cita um código, mas ele não parece estar no texto. Cole o trecho entre ``` para a IA ver.']);
            if (/(producao|em producao|banco de producao|delete|drop table|rm -rf|apague)/.test(f)) al.push(['info', 'O pedido mexe com produção ou apaga dados: peça para revisar antes de executar, faça backup e teste em ambiente separado.']);
        }
        if (tipo === 'dados') {
            if (/(dados abaixo|planilha abaixo|segue a planilha|seguem os dados|colei|tabela abaixo)/.test(f) && !/^[^\n]*[;\t|,][^\n]*[;\t|,][^\n]*$/m.test(txt)) al.push(['warn', 'Você cita os dados, mas não há linhas de tabela no texto. Cole o cabeçalho e algumas linhas, sem dados pessoais.']);
            if (/(nome|cpf|telefone|endereco|e-mail|email)/.test(f) && /^[^\n]*[;\t|][^\n]*$/m.test(txt)) al.push(['info', 'A amostra pode ter dados pessoais (nome, contato). Troque por dados fictícios ou retire as colunas antes de enviar.']);
        }
        return al;
    }
    function regrasGerais(txt, f, words, tipo) {
        const al = [];
        SENS.forEach(([r, nome]) => { if (r.test(f) || r.test(txt)) al.push(['err', 'O texto parece conter ' + nome + '. Remova ou troque por um dado fictício antes de enviar para a IA.', true]); });
        const tr = Array.from(new Set((txt.match(/\[[^\]\n]{1,90}\]/g) || []).filter(x => !/^\[[A-ZÀ-Ý0-9 ]+(:.*)?\]$/.test(x))));
        if (tr.length) al.push(['warn', 'Há trechos entre colchetes para preencher: ' + tr.slice(0, 6).join(', ') + (tr.length > 6 ? '…' : '') + '.']);
        const pend = (txt.match(/\[(PREENCHER|INSERIR)[^\]]*\]/g) || []).length;
        if (pend) al.push(['warn', pend + (pend === 1 ? ' marcação [PREENCHER] ainda não foi completada.' : ' marcações [PREENCHER] ainda não foram completadas.')]);
        if (words && words < 15) al.push(['warn', 'Pedido muito curto (' + words + ' palavras). A resposta tende a ser genérica: diga para quem é, para quê e como quer a resposta.']);
        if (words > 900) al.push(['info', 'Prompt muito longo (' + words + ' palavras). Separe instruções de material com títulos ou marcações e deixe o pedido principal no começo ou no fim.']);
        if (/(^|[^a-z])(algo|alguma coisa|umas coisas|qualquer coisa|bem legal|tipo assim|coisas do tipo|da melhor forma|o melhor possivel|bem feito|top)([^a-z]|$)/.test(f)) al.push(['info', 'Há palavras vagas, como "algo", "o melhor possível" ou "bem feito". Troque por critérios concretos.']);
        if (/(faca meu trabalho|faz meu trabalho|faca minha tarefa|faz minha tarefa|resolva a prova|responda a prova|responda as questoes da prova|faca minha redacao|faz minha redacao|escreva minha redacao|escreva meu tcc|escreva o meu tcc|faca meu tcc|resolva para mim|me de as respostas|so a resposta|cola para a prova)/.test(f)) al.push(['warn', 'O pedido entrega a tarefa pronta em vez de ajudar a aprender, e pode ferir as regras da escola, da faculdade ou da prova. Peça explicação, dicas graduais e correção do que você fizer.']);
        if (tipo !== 'dados' && /(texto abaixo|documento|arquivo|planilha|anexo|segue abaixo|o seguinte texto|este texto)/.test(f) && words < 60) al.push(['info', 'Você cita um material. Lembre de colar o conteúdo ou anexar o arquivo: a IA não vê o que você não enviou.']);
        const verbos = (f.match(re(W.tarefa)) || []).length;
        if (verbos >= 7) al.push(['info', 'Muitos pedidos ao mesmo tempo. Considere dividir em etapas: primeiro o plano, depois cada parte.']);
        if (/(curto|curta|breve|resumid[oa]|em ate \d+ palavras|no maximo \d+ palavras|rapid[oa])/.test(f) && /(detalhad[oa]|complet[oa]|aprofundad[oa]|exaustiv[oa]|minucios[oa]|tudo sobre)/.test(f)) al.push(['warn', 'O pedido se contradiz: pede algo curto e, ao mesmo tempo, detalhado ou completo. Diga qual vale mais ou o tamanho exato.']);
        if (/(^|[^a-z])formal([^a-z]|$)/.test(f) && /(informal|descontraid|girias|engracad|zoeira)/.test(f)) al.push(['warn', 'Os tons se contradizem (formal e descontraído). Escolha um.']);
        const nao = (f.match(/(^|[^a-z])(nao|nunca|evite)([^a-z]|$)/g) || []).length;
        if (nao >= 8 && nao > words / 25) al.push(['info', 'Há muitas proibições (' + nao + '). Diga também o que você quer: instruções positivas funcionam melhor que listas de "não".']);
        const maius = (txt.match(/\b[A-ZÀ-Ý]{4,}\b/g) || []).filter(w => !/^(PREENCHER|INSERIR|VERIFICAR|CONFIRMAR|ESTIMATIVA|BNCC|JSON|HTML|CSS|SQL|API|ENEM|LGPD|ABNT|PDF|CSV|TCC|OAB|SEO|EJA|AEE|PEI|DUA)$/.test(w)).length;
        if (maius >= 5 && maius > words / 12) al.push(['info', 'Muitas palavras em maiúsculas. Gritar não ajuda a IA: explique o motivo da regra e coloque-a numa seção própria.']);
        return al;
    }

    /* ---------- análise ---------- */
    function analisar(txt, tipoId) {
        const f = fold(txt), words = (txt.match(/\S+/g) || []).length;
        const det = detectar(txt), tipo = tipoPorId(tipoId === 'auto' || !tipoId ? det.id : tipoId);
        const res = tipo.partes.map(p => { p.re.lastIndex = 0; const m = p.re.exec(f); if (!m) return { p, ok: false };
            const g = m[1] || m[0], ini = m.index + m[0].indexOf(g); const a = Math.max(0, ini - 30), b = Math.min(txt.length, ini + g.length + 30);
            return { p, ok: true, ev: (a ? '…' : '') + txt.slice(a, ini) + '<<' + txt.slice(ini, ini + g.length) + '>>' + txt.slice(ini + g.length, b) + (b < txt.length ? '…' : '') }; });
        let nota = res.filter(r => r.ok).reduce((s, r) => s + r.p.peso, 0);
        const minPal = tipo.id === 'imagem' || tipo.id === 'video' ? 8 : 15;
        if (words < minPal) nota = Math.min(nota, 35);
        const alertas = regrasGerais(txt, f, words, tipo.id).concat(regrasTipo(tipo.id, txt, f));
        if (tipo.id !== 'texto' && det.misto && det.misto !== tipo.id) alertas.push(['info', 'O pedido parece misturar ' + tipoPorId(det.id).nome.toLowerCase() + ' e ' + tipoPorId(det.misto).nome.toLowerCase() + '. Se forem duas entregas, faça dois pedidos ou divida em etapas.']);
        const graves = alertas.filter(a => a[2]);
        const limite = graves.length ? 60 : null;
        if (limite != null) nota = Math.min(nota, limite);
        const ord = { err: 0, warn: 1, info: 2 };
        alertas.sort((a, b) => ord[a[0]] - ord[b[0]]);
        return { res, nota, alertas, words, tipo, det, limite };
    }
    function faixa(n) { return n >= 85 ? ['Excelente', 'ok'] : n >= 65 ? ['Bom', 'ok'] : n >= 40 ? ['Bom começo', 'mid'] : ['Precisa de mais detalhes', 'low']; }
    function melhorada(txt, A) {
        if (!txt.trim()) return '';
        const falta = A.res.filter(r => !r.ok).map(r => r.p);
        const inicio = falta.filter(p => p.id === 'papel' || (p.id === 'assunto' || p.id === 'acao')), resto = falta.filter(p => !inicio.includes(p) && p.id !== 'tarefa');
        return (inicio.length ? inicio.map(p => p.add).join('\n') + '\n\n' : '') + txt.trim() + (resto.length ? '\n\n' + resto.map(p => p.add).join('\n') : '');
    }

    /* ---------- exemplos ---------- */
    const EXEMPLOS = [
        'faz um post sobre minha loja',
        'Escreva um post para o Instagram sobre a promoção de inverno da minha loja de roupas. Quero algo animado.',
        'Atue como redator de redes sociais para pequenos negócios.\nTenho uma loja de roupas femininas em Curitiba e vou fazer uma promoção de inverno de 20 a 30 de junho, com até 30% de desconto em casacos.\nEscreva 3 opções de legenda para um post no Instagram, para mulheres de 30 a 50 anos que já compram na loja, com o objetivo de trazer as clientes à loja física.\nFormato: até 80 palavras cada, com uma chamada para ação no final. Tom próximo e alegre, sem exageros.\nExemplo de legenda que funcionou antes: "Chegou o frio e a vitrine nova também. Vem ver!"\nNão invente preços nem condições além das que eu dei. Se faltar informação, me pergunte antes.',
        'Foto de uma professora fictícia lendo um livro para um grupo de crianças sentadas no tapete de uma biblioteca escolar, luz natural suave vindo da janela, estilo fotografia realista, plano médio, cores quentes e aconchegantes, proporção 16:9 para capa de apresentação, sem texto na imagem.',
        'Monte um plano de aula sobre frações equivalentes para o 6º ano (32 alunos, metade com dificuldade em multiplicação), em 2 aulas de 50 minutos, só com quadro e folhas.\nObjetivo de aprendizagem: reconhecer e gerar frações equivalentes.\nFormato: etapas com tempo, atividade dos alunos e bilhete de saída para avaliar.\nInclua apoio para quem tem dificuldade e um desafio para quem termina antes. Marque com [VERIFICAR] a habilidade da BNCC.'
    ];

    let cur = '', tipoSel = 'auto';
    function renderTipos(A) {
        const box = $('#avTipos'); if (!box) return;
        const det = A ? A.det : detectar(cur);
        box.innerHTML = '<span class="av-tl">Tipo:</span>' +
            '<button type="button" class="av-tp' + (tipoSel === 'auto' ? ' on' : '') + '" data-tipo="auto" aria-pressed="' + (tipoSel === 'auto') + '"><i class="fa-solid fa-wand-magic-sparkles"></i> Automático' + (cur.trim() ? ': ' + esc(tipoPorId(det.id).nome) : '') + '</button>' +
            TIPOS.map(t => '<button type="button" class="av-tp' + (tipoSel === t.id ? ' on' : '') + '" data-tipo="' + t.id + '" aria-pressed="' + (tipoSel === t.id) + '" title="' + esc(t.desc) + '"><i class="fa-solid ' + t.icone + '"></i> ' + esc(t.nome) + '</button>').join('');
        const why = $('#avTipoWhy');
        if (why) why.innerHTML = !cur.trim() ? 'Cole o prompt: o tipo é reconhecido pelas palavras do pedido. Você pode escolher outro.' :
            tipoSel === 'auto' ? (det.motivos.length && det.id !== 'texto' ? 'Reconhecido como <b>' + esc(tipoPorId(det.id).nome.toLowerCase()) + '</b> por: ' + det.motivos.map(m => '<code>' + esc(m) + '</code>').join(' ') + '. Não é? Escolha o tipo certo.' : 'Sem sinais de outro tipo: avaliado como <b>texto</b>. Se for imagem, estudo ou código, escolha o tipo.') :
            'Avaliando como <b>' + esc(tipoPorId(tipoSel).nome.toLowerCase()) + '</b> (' + esc(tipoPorId(tipoSel).desc) + ').';
    }
    function render() {
        const txt = cur, A = analisar(txt, tipoSel), fx = faixa(A.nota), vazio = !txt.trim(), n = A.res.length;
        renderTipos(A);
        $('#avCnt').textContent = vazio ? '' : A.words + ' palavras · ~' + Math.round(txt.length / 4) + ' tokens';
        $('#avScore').innerHTML = vazio ? '<div class="av-empty"><i class="fa-solid fa-gauge-high"></i><p>Cole um prompt ao lado ou teste com um dos exemplos para ver a análise.</p></div>' :
            '<div class="av-num ' + fx[1] + '"><b>' + A.nota + '</b><span>de 100</span></div><div class="av-sc"><strong>' + fx[0] + '</strong> <span class="av-tbadge"><i class="fa-solid ' + A.tipo.icone + '"></i> ' + esc(A.tipo.nome) + '</span>' +
            '<div class="av-bar" role="img" aria-label="Nota ' + A.nota + ' de 100"><i style="width:' + A.nota + '%"></i></div>' +
            '<p>' + A.res.filter(r => r.ok).length + ' de ' + n + ' partes encontradas.' + (A.limite != null ? ' <b>Nota limitada a ' + A.limite + ' até resolver os alertas em vermelho.</b>' : A.nota < 85 ? ' Acrescente as que faltam e veja a nota subir.' : ' Agora confira a resposta da IA com o <a href="../como-usar/#conferir">checklist</a>.') + '</p></div>';
        const al = $('#avAlerts');
        al.hidden = vazio || !A.alertas.length;
        al.innerHTML = '<h3><i class="fa-solid fa-triangle-exclamation"></i>Regras de validação <small>' + A.alertas.length + '</small></h3>' + A.alertas.map(a => '<p class="av-al ' + a[0] + '">' + esc(a[1]) + '</p>').join('');
        $('#avListH').textContent = 'As ' + n + ' partes de um bom prompt de ' + A.tipo.nome.toLowerCase();
        $('#avList').innerHTML = A.res.map(r => '<div class="av-it ' + (r.ok ? 'ok' : 'no') + '"><i class="fa-solid ' + (r.ok ? 'fa-circle-check' : 'fa-circle-plus') + '"></i><div>' +
            '<b>' + esc(r.p.nome) + ' <small>' + r.p.peso + ' pts</small></b>' +
            (r.ok ? '<span class="av-ev">' + esc(r.ev).replace('&lt;&lt;', '<mark>').replace('&gt;&gt;', '</mark>') + '</span>' :
                '<span>' + esc(r.p.porque) + ' <a href="' + r.p.estude[0] + '">Estude: ' + esc(r.p.estude[1]) + '</a></span>' + (vazio ? '' : '<button type="button" class="btn small ghost" data-add="' + r.p.id + '"><i class="fa-solid fa-plus"></i> Acrescentar</button>')) +
            '</div></div>').join('');
        $('#avMelhor').textContent = melhorada(txt, A) || 'Cole um prompt para ver a versão melhorada.';
        $('#avMelhorBox').hidden = vazio || A.res.every(r => r.ok);
        ['#avCopy', '#avSave', '#avClear'].forEach(s => { $(s).disabled = vazio; });
        $('#avSave').hidden = !MD;
        return A;
    }
    let tSave;
    const salvar = () => ST.set({ texto: cur, tipo: tipoSel });
    function setTxt(t, focar) { cur = t; $('#avTxt').value = t; render(); salvar(); if (focar) $('#avTxt').focus(); }
    function start() {
        const s = ST.get({}) || {};
        cur = s.texto || ''; tipoSel = s.tipo && (s.tipo === 'auto' || TIPOS.some(t => t.id === s.tipo)) ? s.tipo : 'auto';
        const m = location.hash.match(/^#m=([\w-]+)$/);
        if (m && MD) { const it = MD.meus().find(x => x.id === m[1]); if (it) { cur = it.texto; tipoSel = 'auto'; } history.replaceState(null, '', location.pathname); }
        $('#avTxt').value = cur; render();
        $('#avTxt').addEventListener('input', e => { cur = e.target.value; render(); clearTimeout(tSave); tSave = setTimeout(salvar, 400); });
        document.querySelector('.av-ex').addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (b) { tipoSel = 'auto'; setTxt(EXEMPLOS[+b.dataset.ex]); } });
        $('#avTipos').addEventListener('click', e => { const b = e.target.closest('[data-tipo]'); if (!b) return; tipoSel = b.dataset.tipo; render(); salvar(); });
        $('#avList').addEventListener('click', e => {
            const b = e.target.closest('[data-add]'); if (!b) return;
            const A = analisar(cur, tipoSel), p = A.tipo.partes.find(x => x.id === b.dataset.add);
            const noInicio = p.id === 'papel' || p.id === 'assunto' || p.id === 'acao';
            setTxt(noInicio ? p.add + '\n' + cur.trim() : cur.replace(/\s*$/, '') + '\n' + p.add, true);
            const ta = $('#avTxt'), i = ta.value.indexOf('[PREENCHER'); if (i >= 0) { ta.setSelectionRange(i, ta.value.indexOf(']', i) + 1); }
        });
        $('#avCopy').addEventListener('click', () => K.copy(cur, 'Prompt copiado. Cole numa conversa nova com a IA.'));
        $('#avClear').addEventListener('click', () => { tipoSel = 'auto'; setTxt('', true); });
        $('#avSave').addEventListener('click', () => {
            if (!MD) return;
            const titulo = cur.trim().split('\n')[0].replace(/^(atue como|aja como)[^.]*\.\s*/i, '').slice(0, 70) || 'Prompt do Avaliador';
            MD.guardarPrompt({ titulo, texto: cur, pasta: 'Avaliador', origem: { tipo: 'avaliador' } });
            K.toast('Guardado em Minha área > Meus prompts.');
        });
        $('#avMCopy').addEventListener('click', () => K.copy($('#avMelhor').textContent, 'Versão melhorada copiada. Complete os [PREENCHER] antes de enviar.'));
        $('#avMUse').addEventListener('click', () => { setTxt($('#avMelhor').textContent, true); window.scrollTo({ top: 0 }); K.toast('Agora complete os trechos [PREENCHER].'); });
        if (MD) MD.lembrete('../');
    }
    /* exposto para testes automáticos */
    window.AvaliadorPrompt = { analisar, detectar, TIPOS };
    start();
})();
