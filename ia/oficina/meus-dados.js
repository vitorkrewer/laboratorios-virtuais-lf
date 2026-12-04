/* Meus dados da Oficina de Prompts: tudo fica no navegador (localStorage); nada é enviado a servidor.
   Este arquivo reúne num só lugar:
     - as chaves que a Oficina guarda (biblioteca, 1001, construtor, gerador, perfil, meus prompts, fluxos, avaliador);
     - o perfil, que preenche campos dos modelos e trechos dos 1001 prompts;
     - "Meus prompts", a coleção pessoal;
     - o backup em arquivo .json (baixar e subir, juntando ou substituindo);
     - o lembrete discreto de backup.
   Formato do arquivo: { app: "learningfly-oficina", formato: 1, exportadoEm, dados: { "<chave>": valor } }.
   Se um dia houver contas de usuário, este mesmo objeto pode ser enviado para a nuvem. */
(function () {
    'use strict';
    const APP = 'learningfly-oficina', FORMATO = 1, MAX_BYTES = 5 * 1024 * 1024;
    /* chave -> descrição (o que aparece no resumo do backup) */
    const CHAVES = {
        'ia.perfil.v1': 'Perfil',
        'ia.meus.v1': 'Meus prompts',
        'ia.1001.v1': '1001 prompts: favoritos e trechos preenchidos',
        'ia.biblioteca.v1': 'Biblioteca: campos preenchidos',
        'ia.fluxos.v1': 'Fluxos: respostas e etapas concluídas',
        'ia.avaliador.v1': 'Avaliador: último prompt analisado',
        'ia.construtor.v1': 'Construtor passo a passo',
        'ia.gerador.v2': 'Gerador de prompts didáticos',
        'jur.pecas.biblioteca.v1': 'Biblioteca de peças jurídicas'
    };
    const META = 'ia.backup.v1';   /* { ultimo: ISO, adiado: ISO } não vai no arquivo */
    const PROIBIDAS = ['__proto__', 'constructor', 'prototype'];

    const ler = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
    const gravar = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
    const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
    const vazio = v => v == null || v === '' || (Array.isArray(v) && !v.length) || (isObj(v) && !Object.keys(v).length);
    const hoje = () => new Date().toISOString();
    const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* copia só dados simples (texto, número, booleano, listas e objetos), sem chaves perigosas */
    function limpar(v, prof) {
        if ((prof || 0) > 12) return null;
        if (v == null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return v;
        if (Array.isArray(v)) return v.map(x => limpar(x, (prof || 0) + 1)).filter(x => x !== undefined);
        if (isObj(v)) { const o = {}; Object.keys(v).forEach(k => { if (!PROIBIDAS.includes(k)) { const x = limpar(v[k], (prof || 0) + 1); if (x !== undefined) o[k] = x; } }); return o; }
        return undefined;
    }
    /* juntar: o que já está no navegador tem prioridade; o arquivo completa o que falta.
       Listas de textos (favoritos) viram união; listas de itens com id (meus prompts) juntam por id, ficando o mais recente. */
    function juntar(atual, novo) {
        if (vazio(atual)) return novo;
        if (vazio(novo)) return atual;
        if (Array.isArray(atual) && Array.isArray(novo)) {
            if (atual.concat(novo).every(x => isObj(x) && x.id != null)) {
                const m = {}; atual.concat(novo).forEach(x => { const o = m[x.id]; if (!o || String(x.atualizado || '') > String(o.atualizado || '')) m[x.id] = x; });
                return Object.values(m);
            }
            return atual.concat(novo.filter(x => !atual.some(y => JSON.stringify(y) === JSON.stringify(x))));
        }
        if (isObj(atual) && isObj(novo)) { const o = Object.assign({}, atual); Object.keys(novo).forEach(k => { o[k] = k in atual ? juntar(atual[k], novo[k]) : novo[k]; }); return o; }
        return atual;
    }

    /* ---------- resumo do que está guardado ---------- */
    function contar(k, v) {
        if (vazio(v)) return 0;
        if (k === 'ia.meus.v1') return (v.itens || []).length;
        if (k === 'ia.perfil.v1') return Object.keys(v.campos || {}).filter(x => String(v.campos[x] || '').trim()).length;
        if (k === 'ia.1001.v1') return (v.fav || []).length + Object.keys(v.vals || {}).length;
        if (k === 'ia.fluxos.v1') return Object.keys(v).length;
        if (v.vals && isObj(v.vals)) return Object.keys(v.vals).filter(x => !vazio(v.vals[x])).length;
        return 1;
    }
    function rotuloContagem(k, n) {
        const u = { 'ia.meus.v1': ['prompt', 'prompts'], 'ia.perfil.v1': ['campo', 'campos'], 'ia.1001.v1': ['item', 'itens'], 'ia.fluxos.v1': ['fluxo', 'fluxos'], 'ia.biblioteca.v1': ['modelo', 'modelos'], 'jur.pecas.biblioteca.v1': ['modelo', 'modelos'] }[k];
        return u ? n + ' ' + (n === 1 ? u[0] : u[1]) : (n ? 'sim' : '');
    }
    function resumo(dados) {
        return Object.keys(CHAVES).map(k => { const n = contar(k, dados[k]); return { chave: k, nome: CHAVES[k], n, texto: rotuloContagem(k, n) }; }).filter(x => x.n);
    }
    const atuais = () => { const d = {}; Object.keys(CHAVES).forEach(k => { const v = ler(k); if (!vazio(v)) d[k] = v; }); return d; };
    const temDados = () => resumo(atuais()).length > 0;

    /* ---------- backup ---------- */
    function exportar() {
        const obj = { app: APP, formato: FORMATO, exportadoEm: hoje(), aviso: 'Arquivo de backup da Oficina de Prompts (learningfly.com.br). Pode conter informações do seu trabalho: guarde com cuidado.', dados: atuais() };
        const nome = 'learningfly-prompts-' + new Date().toISOString().slice(0, 10) + '.json';
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' }));
        a.download = nome; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        const m = ler(META) || {}; m.ultimo = hoje(); gravar(META, m);
        return nome;
    }
    /* lê o arquivo e devolve { ok, erro, dados, resumo, exportadoEm } sem gravar nada */
    function lerArquivo(file) {
        return new Promise(resolve => {
            if (!file) return resolve({ ok: false, erro: 'Nenhum arquivo escolhido.' });
            if (file.size > MAX_BYTES) return resolve({ ok: false, erro: 'O arquivo é grande demais (mais de 5 MB) para ser um backup da Oficina.' });
            const r = new FileReader();
            r.onerror = () => resolve({ ok: false, erro: 'Não foi possível ler o arquivo.' });
            r.onload = () => resolve(validar(String(r.result || '')));
            r.readAsText(file);
        });
    }
    function validar(texto) {
        let obj;
        try { obj = JSON.parse(texto); } catch (e) { return { ok: false, erro: 'O arquivo não é um JSON válido. Ele pode ter sido editado ou estar corrompido.' }; }
        if (!isObj(obj) || obj.app !== APP) return { ok: false, erro: 'Este arquivo não é um backup da Oficina de Prompts.' };
        if (typeof obj.formato !== 'number' || obj.formato > FORMATO) return { ok: false, erro: 'Este backup foi feito por uma versão mais nova do site. Recarregue a página e tente de novo.' };
        const dados = migrar(obj.formato, isObj(obj.dados) ? obj.dados : {});
        const limpos = {};
        Object.keys(dados).forEach(k => { if (CHAVES[k] && (isObj(dados[k]) || Array.isArray(dados[k]))) { const v = limpar(dados[k]); if (!vazio(v)) limpos[k] = v; } });
        const rs = resumo(limpos);
        if (!rs.length) return { ok: false, erro: 'O arquivo é um backup da Oficina, mas está vazio.' };
        return { ok: true, dados: limpos, resumo: rs, exportadoEm: typeof obj.exportadoEm === 'string' ? obj.exportadoEm : '' };
    }
    /* conversões entre formatos: hoje só existe o formato 1 */
    function migrar(formato, dados) { return dados; }
    function importar(dados, modo) {
        Object.keys(dados).forEach(k => {
            if (!CHAVES[k]) return;
            gravar(k, modo === 'substituir' ? dados[k] : juntar(ler(k), dados[k]));
        });
        if (modo === 'substituir') Object.keys(CHAVES).forEach(k => { if (!(k in dados)) gravar(k, null); });
    }
    function apagarTudo() { Object.keys(CHAVES).forEach(k => gravar(k, null)); gravar(META, null); }

    /* ---------- perfil por área ---------- */
    /* Cada área reúne os campos que fazem sentido para um tipo de trabalho. Tudo fica na mesma chave (ia.perfil.v1),
       num objeto plano de campos, então backups antigos continuam valendo.
       bib: ids de campo da Biblioteca (texto ou área), com filtro opcional pelo rótulo; t1001: trechos [entre colchetes].
       local: o campo só preenche nas páginas cuja área principal é a dele (ex.: duração da aula só no Laboratório do Professor). */
    const AREAS = [
        { id: 'geral', titulo: 'Sobre você', icone: 'fa-user', desc: 'Vale para todas as áreas.' },
        { id: 'negocio', titulo: 'Negócio e marketing', icone: 'fa-store', desc: 'Para posts, anúncios, e-mails a clientes e planos de negócio.' },
        { id: 'professor', titulo: 'Professor', icone: 'fa-chalkboard-user', desc: 'Para a Biblioteca, os 1001 prompts e os fluxos do Laboratório do Professor. Descreva a turma sem nomes de alunos.' },
        { id: 'estudos', titulo: 'Estudos', icone: 'fa-graduation-cap', desc: 'Para planos de estudo, revisões, idiomas e concursos.' },
        { id: 'saude', titulo: 'Saúde e psicologia', icone: 'fa-stethoscope', desc: 'Para materiais de orientação e rotinas do serviço. Nunca coloque dados de pacientes.' }
    ];
    const ETAPAS = [['fund1', 'Fundamental I (1º ao 5º)'], ['fund2', 'Fundamental II (6º ao 9º)'], ['medio', 'Ensino Médio'], ['superior', 'Ensino Superior']];
    const PERFIL = [
        { id: 'cidade', area: 'geral', rotulo: 'Cidade e estado', ph: 'Ex.: Londrina, PR', bib: ['cidade', ['onde', /cidade/i]], t1001: ['cidade', 'cidade e estado', 'cidade ou regiao'] },
        { id: 'area', area: 'geral', rotulo: 'Sua área ou profissão', ph: 'Ex.: fisioterapeuta', bib: [['area', /sua [áa]rea/i]], t1001: ['area', 'profissao', 'area de atuacao', 'minha area'] },
        { id: 'cargo', area: 'geral', rotulo: 'Cargo atual ou desejado', ph: 'Ex.: coordenadora de marketing', bib: [], t1001: ['cargo', 'cargo desejado'] },
        { id: 'negocio', area: 'negocio', rotulo: 'Seu negócio ou empresa', ph: 'Ex.: clínica de fisioterapia com 3 profissionais', bib: ['negocio', 'empresa'], t1001: ['negocio', 'empresa', 'meu negocio', 'negocio local', 'tipo de negocio'] },
        { id: 'marca', area: 'negocio', rotulo: 'Nome da marca', ph: 'Ex.: Movimento Fisio', bib: [['marca', /^(?!.*cor)/i]], t1001: ['marca', 'nome da marca'] },
        { id: 'produto', area: 'negocio', rotulo: 'Produto ou serviço principal', ph: 'Ex.: pilates clínico e reabilitação de joelho', bib: [['produto', /^(?!.*compr)/i], 'servico'], t1001: ['produto', 'servico', 'produto ou servico'] },
        { id: 'publico', area: 'negocio', rotulo: 'Público ou cliente ideal', ph: 'Ex.: adultos de 35 a 60 anos com dor crônica', bib: [['publico', /p[úu]blico|para quem|cliente/i]], t1001: ['publico', 'publico-alvo', 'cliente', 'cliente ideal'] },
        { id: 'diferenciais', area: 'negocio', rotulo: 'Diferenciais e provas reais', ph: 'Ex.: atendimento individual; 4,9 de nota em 300 avaliações', bib: ['diferenciais', 'provas'], t1001: ['diferencial', 'diferenciais'] },
        { id: 'tom', area: 'negocio', rotulo: 'Tom de voz da marca', ph: 'Ex.: acolhedor e direto, sem termos técnicos', bib: ['tom'], t1001: ['tom', 'tom de voz'] },
        { id: 'prof_componente', area: 'professor', rotulo: 'Componente ou disciplina que você leciona', ph: 'Ex.: Ciências', bib: [['disciplina', /componente|disciplina/i]], t1001: ['componente', 'disciplina', 'componente curricular'] },
        { id: 'prof_etapa', area: 'professor', rotulo: 'Etapa em que você mais dá aula', tipo: 'select', opcoes: ETAPAS, bib: [], t1001: [], ajuda: 'Abre a Biblioteca e os 1001 prompts do professor já filtrados por esta etapa.' },
        { id: 'prof_turma', area: 'professor', rotulo: 'Turma mais comum (sem nomes)', ph: 'Ex.: 7º ano, 32 alunos, leitura heterogênea', bib: ['turma'], t1001: ['turma'] },
        { id: 'prof_curso', area: 'professor', rotulo: 'Curso, se dá aula no ensino superior', ph: 'Ex.: Enfermagem, 3º período', bib: [['curso', /curso/i]], t1001: ['curso'] },
        { id: 'prof_tempo', area: 'professor', local: true, rotulo: 'Duração da aula', ph: 'Ex.: 1 aula de 50 minutos', bib: [['tempo', /tempo dispon/i], ['duracao', /aula/i]], t1001: ['tempo', 'duracao'] },
        { id: 'prof_recursos', area: 'professor', local: true, rotulo: 'Recursos da sua escola', ph: 'Ex.: quadro, projetor, sem internet na sala', bib: ['recursos', ['materiais', /dispon/i]], t1001: ['recursos', 'recursos disponiveis', 'materiais disponiveis'] },
        { id: 'est_curso', area: 'estudos', rotulo: 'O que você estuda', ph: 'Ex.: Administração, 2º semestre', bib: [], t1001: ['curso', 'curso ou faculdade'] },
        { id: 'est_objetivo', area: 'estudos', rotulo: 'Prova, concurso ou objetivo', ph: 'Ex.: ENEM 2027; concurso do INSS', bib: ['concurso'], t1001: ['prova ou objetivo', 'concurso', 'vestibular', 'exame'] },
        { id: 'est_nivel', area: 'estudos', rotulo: 'Seu nível', ph: 'Ex.: Ensino Médio completo, base fraca em matemática', bib: [['serie', /n[íi]vel/i], ['nivel', /n[íi]vel/i]], t1001: ['nivel', 'meu nivel', 'seu nivel'] },
        { id: 'idioma', area: 'estudos', rotulo: 'Idioma que você estuda', ph: 'Ex.: inglês', bib: ['idioma'], t1001: ['idioma'] },
        { id: 'sau_setor', area: 'saude', rotulo: 'Setor ou serviço em que trabalha', ph: 'Ex.: UBS, equipe de saúde da família', bib: [['setor', /setor/i]], t1001: ['setor', 'servico de saude'] },
        { id: 'sau_base', area: 'saude', rotulo: 'Normas e protocolos que você segue', ph: 'Ex.: protocolos do Ministério da Saúde e do município', bib: [['base', /norma|refer/i]], t1001: [] }
    ];
    /* áreas ativas na página, em ordem de prioridade (a página do professor chama usarAreas(['professor', 'geral'])) */
    let ATIVAS = ['geral', 'negocio', 'estudos', 'saude', 'professor'];
    function usarAreas(lista) { const v = (lista || []).filter(a => AREAS.some(x => x.id === a)); if (v.length) ATIVAS = v; }
    const ativos = () => { const out = []; ATIVAS.forEach((a, i) => PERFIL.forEach(c => { if (c.area === a && (!c.local || i === 0)) out.push(c); })); return out; };
    const perfil = () => { const p = ler('ia.perfil.v1') || {}; return { campos: isObj(p.campos) ? p.campos : {}, auto: p.auto !== false }; };
    function salvarPerfil(p) { gravar('ia.perfil.v1', { campos: p.campos, auto: p.auto, atualizado: hoje() }); }
    const valorPerfil = id => { const v = perfil().campos[id]; return typeof v === 'string' ? v.trim() : ''; };
    /* entre os campos do perfil que servem, prefere o primeiro que tem valor */
    function escolher(cands) { if (!cands.length) return null; const c = perfil().campos; const cheio = cands.find(x => String(c[x.id] || '').trim()); return (cheio || cands[0]).id; }
    /* para um campo da Biblioteca (já preparado pelo kit), devolve o id do perfil que o preenche, ou null */
    function perfilDoCampo(f) {
        if (!f || (f.tipo !== 'texto' && f.tipo !== 'area')) return null;
        return escolher(ativos().filter(p => p.tipo !== 'select' && p.bib.some(b => { const [id, re] = Array.isArray(b) ? b : [b, null]; return id === f.id && (!re || re.test(f.rotulo || '')); })));
    }
    function perfilDoTrecho(t) { const n = norm(t); return escolher(ativos().filter(x => x.t1001.includes(n))); }
    /* etapa de ensino do perfil do professor (fund1, fund2, medio, superior) ou '' */
    const etapaPerfil = () => { const pf = perfil(); const v = pf.campos.prof_etapa; return pf.auto && ETAPAS.some(e => e[0] === v) ? v : ''; };
    /* preenche os campos vazios de um modelo; devolve a lista de ids preenchidos */
    function preencherModelo(model, vals) {
        const pf = perfil(); if (!pf.auto) return [];
        const feitos = [];
        (model.ids || []).forEach(id => {
            const pid = perfilDoCampo(model.F[id]); if (!pid) return;
            const v = String(pf.campos[pid] || '').trim();
            if (v && !String(vals[id] || '').trim()) { vals[id] = v; feitos.push(id); }
        });
        return feitos;
    }

    /* ---------- meus prompts ---------- */
    const meus = () => { const m = ler('ia.meus.v1') || {}; return Array.isArray(m.itens) ? m.itens : []; };
    const salvarMeus = itens => gravar('ia.meus.v1', { itens });
    const novoId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    function guardarPrompt(item) {
        const itens = meus(), agora = hoje();
        const it = { id: novoId(), titulo: String(item.titulo || 'Prompt sem título').slice(0, 140), texto: String(item.texto || ''), pasta: String(item.pasta || ''), nota: String(item.nota || ''), origem: item.origem || { tipo: 'manual' }, criado: agora, atualizado: agora };
        itens.unshift(it); salvarMeus(itens); return it;
    }

    /* ---------- lembrete de backup ---------- */
    const dias = iso => iso ? (Date.now() - Date.parse(iso)) / 864e5 : Infinity;
    /* raiz: caminho até ia/ a partir da página (ex.: '../') */
    function lembrete(raiz) {
        if (!temDados()) return;
        const m = ler(META) || {};
        if (dias(m.ultimo) < 30 || dias(m.adiado) < 7) return;
        const el = document.createElement('div');
        el.className = 'md-lembrete'; el.setAttribute('role', 'status');
        el.innerHTML = '<i class="fa-solid fa-floppy-disk"></i><span>' + (m.ultimo ? 'Faz mais de 30 dias que você não salva uma cópia dos seus dados da Oficina.' : 'Seus prompts, favoritos e perfil ficam só neste navegador. Salve uma cópia em arquivo para não perder.') +
            '</span><a href="' + (raiz || '../') + 'minha-area/#backup">Salvar cópia</a><button type="button" aria-label="Lembrar depois"><i class="fa-solid fa-xmark"></i></button>';
        el.querySelector('button').addEventListener('click', () => { const x = ler(META) || {}; x.adiado = hoje(); gravar(META, x); el.remove(); });
        const main = document.querySelector('main'); if (main) main.prepend(el);
    }

    window.MeusDados = { CHAVES, PERFIL, AREAS, ETAPAS, usarAreas, etapaPerfil, ler, gravar, atuais, resumo, temDados, exportar, lerArquivo, validar, importar, apagarTudo, juntar,
        perfil, salvarPerfil, valorPerfil, perfilDoCampo, perfilDoTrecho, preencherModelo, meus, salvarMeus, guardarPrompt, novoId, lembrete, esc, norm,
        ultimoBackup: () => (ler(META) || {}).ultimo || '' };
})();
