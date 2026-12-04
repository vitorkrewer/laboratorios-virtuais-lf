#!/usr/bin/env python3
"""Validação automática da Oficina de Prompts (ia/), da Biblioteca de peças (juridico/pecas/)
e dos prompts do Laboratório do Professor (professor/).

Roda no GitHub Actions a cada push (.github/workflows/validar-oficina.yml) e também localmente:
    python3 scripts/validar_oficina.py

Confere, sem instalar nada além do Python 3:
  - todos os .json de ia/ e juridico/ abrem;
  - índices da Biblioteca: arquivos, coleções, grupos e níveis;
  - cada modelo: campos, blocos, condições ({{#campo}}, se/senao), práticas, partes, exemplo
    e o prompt montado com o exemplo (sem {{...}} sobrando e sem [trecho] por preencher);
  - links "Estude" e links para capítulos (../livro/#/teoria/capitulo) e para modelos (#m=colecao/modelo);
  - guia de cada modelo da Biblioteca principal (no modelo ou em guias.json);
  - 1001 prompts: quantidade, ids, seções, colchetes e textos repetidos;
  - fluxos: modelos existentes e títulos iguais aos da Biblioteca;
  - Laboratório do Professor: guia e etapas de ensino em cada modelo, 1001 prompts com etapas
    válidas, fluxos ligados à Biblioteca do professor e links #m= das páginas de professor/.
Sai com código 1 se encontrar erro.
"""
import json, re, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ERROS, AVISOS = [], []
def erro(onde, msg): ERROS.append(f'{onde}: {msg}')
def aviso(onde, msg): AVISOS.append(f'{onde}: {msg}')
def rel(p): return str(Path(p).relative_to(RAIZ))

def ler_json(p):
    try:
        return json.loads(Path(p).read_text(encoding='utf-8'))
    except Exception as e:
        erro(rel(p), f'JSON inválido ({e})'); return None

# ---------- livros: capítulos por pasta ----------
LIVROS = {}
for bj in list(RAIZ.glob('*/*/book.js')) + list(RAIZ.glob('*/book.js')):
    txt = bj.read_text(encoding='utf-8')
    LIVROS[bj.parent.name] = dict(re.findall(r"\{\s*id:\s*'([\w-]+)',\s*file:[^}]*?title:\s*'((?:[^'\\\\]|\\\\.)*)'", txt))

# ---------- motor de montagem (o mesmo de ia/oficina/kit.js) ----------
def norm_opt(o):
    if isinstance(o, str): return {'id': o, 'rotulo': o, 'valor': o}
    return {'id': o['id'], 'rotulo': o.get('rotulo') or o['id'], 'valor': o['valor'] if o.get('valor') is not None else (o.get('rotulo') or o['id'])}

def preparar(m, col):
    defs = dict((col or {}).get('campos') or {})
    for c in (m.get('campos') if isinstance(m.get('campos'), list) else []):
        defs[c['id']] = {**defs.get(c['id'], {}), **c}
    if m.get('grupos'): ids = [i for g in m['grupos'] for i in g['campos']]
    elif isinstance(m.get('campos'), list): ids = [c['id'] for c in m['campos']]
    else: ids = list(defs.keys())
    F = {}
    for i in ids:
        if i not in defs: continue
        f = {'id': i, 'tipo': 'texto', **defs[i]}
        if f.get('opcoes'): f['opcoes'] = [norm_opt(o) for o in f['opcoes']]
        F[i] = f
    return F, [i for i in ids if i in F], [i for i in ids if i not in defs]

def efetivo(m, F, ids, vals):
    d = {}
    for i in ids:
        f, own = F[i], vals.get(i)
        de = (m.get('padroes') or {}).get(i, f.get('padrao'))
        if f['tipo'] == 'checks':
            src = own if isinstance(own, list) else (de if isinstance(de, list) else [])
            d[i] = [x for x in src if any(o['id'] == x for o in f['opcoes'])]
        elif f['tipo'] in ('select', 'seg'):
            ok = lambda x: x is not None and any(o['id'] == x for o in f['opcoes'])
            d[i] = own if ok(own) else de if ok(de) else f['opcoes'][0]['id']
        else:
            d[i] = own if own is not None else ''
    return d

def compositor(F, D):
    label = lambda i: '[' + (re.sub(r' \(opcional\)$', '', F[i]['rotulo']) if i in F else i) + ']'
    def opt(f, i): return next((o for o in f['opcoes'] if o['id'] == i), None)
    def linhas(i): return [s for s in (re.sub(r'^[-*•]\s*', '', x.strip()) for x in re.split(r'\n+', str(D.get(i) or ''))) if s]
    def verdade(cond):
        i, _, o = cond.partition('=')
        f, v = F.get(i), D.get(i)
        if not f: return False
        if o: return o in v if isinstance(v, list) else v == o
        if isinstance(v, list): return len(v) > 0
        if f['tipo'] in ('select', 'seg'): op = opt(f, v); return bool(op and str(op['valor']).strip())
        return str(v or '').strip() != ''
    def valor(i, filt):
        f = F.get(i)
        if not f: return '{{' + i + '}}'
        v = D.get(i)
        if f['tipo'] == 'checks':
            its = [o['rotulo'] if filt == 'rotulo' else o['valor'] for o in (opt(f, x) for x in (v or [])) if o]
            if not its: return label(i)
            if filt == 'lista': return '\n'.join('- ' + s for s in its)
            if filt == 'lista2': return '\n'.join('  - ' + s for s in its)
            return ', '.join(its[:-1]) + ' e ' + its[-1] if len(its) > 1 else its[0]
        if f['tipo'] in ('select', 'seg'):
            o = opt(f, v); return (o['rotulo'] if filt == 'rotulo' else o['valor']) if o else label(i)
        if filt in ('lista', 'lista2'):
            l = linhas(i); return '\n'.join(('  - ' if filt == 'lista2' else '- ') + s for s in l) if l else label(i)
        s = str(v or '').strip(); return s or label(i)
    def render(t):
        prev = None
        while prev != t:
            prev = t
            t = re.sub(r'\{\{([#^])([\w-]+(?:=[\w-]+)?)\}\}([\s\S]*?)\{\{/\2\}\}', lambda m: m.group(3) if (m.group(1) == '#') == verdade(m.group(2)) else '', t)
        t = re.sub(r'\{\{([\w-]+)(?:\|(\w+))?\}\}', lambda m: valor(m.group(1), m.group(2)), t)
        return re.sub(r'\n{3,}', '\n\n', re.sub(r'[ \t]+\n', '\n', t)).strip()
    return render, verdade

# ---------- Biblioteca ----------
def validar_biblioteca(dados_dir, nome, partes, marcadores, praticas, exigir_guia, guias):
    idx_p = dados_dir / 'indice.json'
    idx = ler_json(idx_p)
    if not idx: return {}
    niveis = {n['id'] for n in idx.get('niveis', [])}
    etapas = {e['id'] for e in idx.get('etapas', [])}
    cols_idx = idx.get('colecoes', [])
    ids_col = [c['id'] for c in cols_idx]
    for d in {x for x in ids_col if ids_col.count(x) > 1}: erro(rel(idx_p), f'coleção repetida: {d}')
    grupos = idx.get('grupos', [])
    em_grupo = set()
    for g in grupos:
        for c in g.get('colecoes', []):
            if c not in ids_col: erro(rel(idx_p), f'grupo "{g["id"]}" cita coleção inexistente "{c}"')
            em_grupo.add(c)
    if grupos:
        for c in ids_col:
            if c not in em_grupo: aviso(rel(idx_p), f'coleção "{c}" fora de qualquer grupo')
    modelos = {}
    marc_up = [m.upper() for m in marcadores]
    is_marker = lambda x: any(x.upper().startswith(m) for m in marc_up)
    is_paste = lambda x: re.match(r'^(COLE|COLAR|colar|cole)\b', x) is not None
    for ci in cols_idx:
        p = dados_dir / ci['arquivo']
        if not p.exists(): erro(rel(idx_p), f'arquivo inexistente: {ci["arquivo"]}'); continue
        col = ler_json(p)
        if not col: continue
        if col.get('id') != ci['id']: erro(rel(p), f'id da coleção "{col.get("id")}" diferente do índice "{ci["id"]}"')
        perm = col.get('praticas') or [x['id'] for x in praticas]
        for pid in perm:
            if pid not in {x['id'] for x in praticas}: erro(rel(p), f'prática desconhecida "{pid}"')
        vistos = set()
        for m in col.get('modelos', []):
            onde = f'{rel(p)} › {m.get("id")}'
            if m.get('id') in vistos: erro(onde, 'id repetido na coleção')
            vistos.add(m.get('id'))
            modelos[f'{ci["id"]}/{m["id"]}'] = m
            if niveis and m.get('nivel') not in niveis: erro(onde, f'nível inválido "{m.get("nivel")}"')
            if etapas:
                me = m.get('etapas') or col.get('etapas') or []
                if not me: erro(onde, 'modelo sem etapas de ensino')
                for x in me:
                    if x not in etapas: erro(onde, f'etapa inválida "{x}"')
            F, ids, sem_def = preparar(m, col)
            for i in sem_def: erro(onde, f'campo "{i}" sem definição')
            for i in F:
                if F[i]['tipo'] in ('select', 'seg', 'checks') and not F[i].get('opcoes'): erro(onde, f'campo "{i}" sem opções')
            # blocos e referências
            textos = [b.get('texto', '') for b in m.get('blocos', [])]
            for b in m.get('blocos', []):
                if b.get('parte', 'tarefa') not in partes: erro(onde, f'parte desconhecida "{b.get("parte")}"')
                for k in ('se', 'senao'):
                    if b.get(k): textos.append('{{#' + b[k] + '}}{{/' + b[k] + '}}')
            for t in textos:
                for c in re.findall(r'\{\{[#^/]?([\w-]+)(?:=([\w-]+))?(?:\|\w+)?\}\}', t):
                    i, o = c
                    if i not in F: erro(onde, f'referência a campo inexistente "{i}"'); continue
                    if o and F[i].get('opcoes') and not any(x['id'] == o for x in F[i]['opcoes']): erro(onde, f'condição "{i}={o}": opção inexistente')
            for k in list((m.get('praticasPadrao') or {}).keys()) + list((m.get('praticas') or {}).keys()):
                if k not in {x['id'] for x in praticas}: erro(onde, f'prática desconhecida "{k}"')
            # exemplo
            ex = m.get('exemplo') or {}
            for k, v in ex.items():
                if k not in F: erro(onde, f'exemplo usa campo inexistente "{k}"'); continue
                f = F[k]
                if f['tipo'] in ('select', 'seg') and not any(o['id'] == v for o in f['opcoes']): erro(onde, f'exemplo: "{v}" não é opção de "{k}"')
                if f['tipo'] == 'checks' and (not isinstance(v, list) or any(not any(o['id'] == x for o in f['opcoes']) for x in v)): erro(onde, f'exemplo: valor inválido em "{k}"')
            obrig = m.get('obrigatorios') or [i for i in ids if F[i].get('obrigatorio')]
            D = efetivo(m, F, ids, ex)
            for i in obrig:
                v = D.get(i)
                if (not v) if isinstance(v, list) else not str(v or '').strip(): erro(onde, f'exemplo não preenche o campo essencial "{i}"')
            render, verdade = compositor(F, D)
            prat_txt = []
            pm = {**(col.get('praticasModelo') or {}), **(m.get('praticas') or {})}
            pp = {**(col.get('praticasPadrao') or {}), **(m.get('praticasPadrao') or {})}
            for pr in praticas:
                if pr['id'] not in (m.get('praticasPermitidas') or perm) or pm.get(pr['id']) is False: continue
                ov = pm.get(pr['id'])
                ligado = ov == 'sempre' or (isinstance(ov, dict) and ov.get('sempre')) or pp.get(pr['id'], pr.get('padrao'))
                if ligado: prat_txt.append(ov if isinstance(ov, str) and ov != 'sempre' else (ov.get('texto') if isinstance(ov, dict) and ov.get('texto') else pr['bloco']))
            texto = []
            for b in m.get('blocos', []):
                if b.get('se') and not verdade(b['se']): continue
                if b.get('senao') and verdade(b['senao']): continue
                texto.append(render(b.get('texto', '')))
            texto += [render(t) for t in prat_txt]
            final = '\n\n'.join(texto)
            if '{{' in final or '}}' in final: erro(onde, 'prompt montado com o exemplo ainda tem {{...}}')
            pend = [x for x in re.findall(r'\[([^\]\n]{1,90})\]', final) if not is_marker(x) and not is_paste(x)]
            if pend: erro(onde, 'prompt montado com o exemplo tem trechos sem preencher: ' + ', '.join('[' + x + ']' for x in pend[:4]))
            # estude e guia
            es = m.get('estude')
            if es: checar_link(onde, es.get('href', ''), es.get('titulo'))
            if exigir_guia and not m.get('guia') and f'{ci["id"]}/{m["id"]}' not in guias: erro(onde, 'modelo sem guia (campo "guia" ou guias.json)')
            g = m.get('guia') or guias.get(f'{ci["id"]}/{m["id"]}')
            if g and (not g.get('quando') or not g.get('adaptar') or not g.get('erros')): erro(onde, 'guia incompleto (quando, adaptar, erros)')
    print(f'  {nome}: {len(cols_idx)} coleções, {len(modelos)} modelos')
    return modelos

LINK_CAP = re.compile(r'\.\./([\w-]+)/#/teoria/([\w-]+)')
def checar_link(onde, href, titulo=None):
    m = LINK_CAP.search(href)
    if not m: return
    livro, cap = m.groups()
    if livro not in LIVROS: erro(onde, f'link para livro inexistente: {href}')
    elif cap not in LIVROS[livro]: erro(onde, f'link para capítulo inexistente: {href}')
    elif titulo and titulo != LIVROS[livro][cap].replace("\\'", "'"): erro(onde, f'título "{titulo}" diferente do capítulo "{LIVROS[livro][cap]}"')

def validar_1001(p, nome):
    d = ler_json(p) if p.exists() else None
    if not d: return
    sec = {s['id']: s for s in d.get('secoes', [])}
    etapas = {e['id'] for e in d.get('etapas', [])}
    ps = d.get('prompts', [])
    if len(ps) != 1001: erro(rel(p), f'são {len(ps)} prompts, e não 1001')
    ids, txts = set(), set()
    for x in ps:
        if x['id'] in ids: erro(rel(p), f'id repetido {x["id"]}')
        ids.add(x['id'])
        if x['s'] not in sec: erro(rel(p), f'{x["id"]}: seção inexistente "{x["s"]}"')
        if x['p'].count('[') != x['p'].count(']') or re.search(r'\[[^\]]*\[', x['p']): erro(rel(p), f'{x["id"]}: colchetes desbalanceados')
        if x['p'] in txts: erro(rel(p), f'{x["id"]}: texto repetido')
        txts.add(x['p'])
        if etapas:
            if not x.get('e'): erro(rel(p), f'{x["id"]}: sem etapas de ensino')
            for e in x.get('e') or []:
                if e not in etapas: erro(rel(p), f'{x["id"]}: etapa inválida "{e}"')
    for s in sec.values():
        n = sum(1 for x in ps if x['s'] == s['id'])
        if n != s.get('n'): erro(rel(p), f'seção "{s["id"]}": contagem {s.get("n")} diferente de {n}')
    print(f'  {nome}: {len(ps)} em {len(sec)} seções' + (f', {len(etapas)} etapas' if etapas else ''))

def validar_fluxos(p, mods, nome):
    d = ler_json(p) if p.exists() else None
    if not d: return
    vistos = set()
    for f in d.get('fluxos', []):
        if f['id'] in vistos: erro(rel(p), f'fluxo repetido {f["id"]}')
        vistos.add(f['id'])
        for e in f.get('etapas', []):
            m = mods.get(e['modelo'])
            if not m: erro(rel(p), f'{f["id"]}: modelo inexistente "{e["modelo"]}"')
            elif m.get('titulo') != e.get('titulo'): erro(rel(p), f'{f["id"]}: título da etapa "{e.get("titulo")}" diferente do modelo "{m.get("titulo")}"')
    print(f'  {nome}: {len(vistos)}')

def main():
    print('Validando a Oficina de Prompts…')
    for p in list(RAIZ.glob('ia/**/*.json')) + list(RAIZ.glob('juridico/**/*.json')) + list(RAIZ.glob('professor/dados/**/*.json')): ler_json(p)
    meta = ler_json(RAIZ / 'ia/dados/modelos/partes.json') or {}
    partes, marcadores = set((meta.get('partes') or {}).keys()), meta.get('marcadores') or []
    praticas = (ler_json(RAIZ / 'ia/dados/modelos/praticas.json') or {}).get('praticas', [])
    guias = ler_json(RAIZ / 'ia/dados/modelos/guias.json') or {}
    for k, v in (meta.get('partes') or {}).items():
        if v.get('estude'): checar_link(f'ia/dados/modelos/partes.json › {k}', v['estude']['href'], v['estude'].get('titulo'))
    mods = validar_biblioteca(RAIZ / 'ia/dados/modelos', 'Biblioteca principal', partes, marcadores, praticas, True, guias)
    for k in guias:
        if k not in mods: erro('ia/dados/modelos/guias.json', f'guia de modelo inexistente "{k}"')
    if (RAIZ / 'juridico/dados/pecas/indice.json').exists():
        validar_biblioteca(RAIZ / 'juridico/dados/pecas', 'Biblioteca de peças', partes, marcadores, praticas, False, {})

    validar_1001(RAIZ / 'ia/dados/1001/prompts.json', '1001 prompts')
    validar_fluxos(RAIZ / 'ia/dados/fluxos.json', mods, 'Fluxos')

    # Laboratório do Professor
    pmods = {}
    if (RAIZ / 'professor/dados/modelos/indice.json').exists():
        pmods = validar_biblioteca(RAIZ / 'professor/dados/modelos', 'Biblioteca do professor', partes, marcadores, praticas, True, {})
        validar_1001(RAIZ / 'professor/dados/1001.json', '1001 prompts do professor')
        validar_fluxos(RAIZ / 'professor/dados/fluxos.json', pmods, 'Fluxos do professor')

    # links em páginas e scripts
    n = 0
    arqs = [(a, mods) for a in list(RAIZ.glob('ia/**/*.html')) + list(RAIZ.glob('ia/**/*.js')) + list(RAIZ.glob('ia/dados/**/*.json'))]
    arqs += [(a, pmods) for a in list(RAIZ.glob('professor/**/*.html')) + list(RAIZ.glob('professor/*/*.js')) + list(RAIZ.glob('professor/dados/**/*.json'))]
    for arq, base in arqs:
        t = arq.read_text(encoding='utf-8')
        for mm in LINK_CAP.finditer(t): checar_link(rel(arq), mm.group(0)); n += 1
        for mm in re.finditer(r'((?:\.\./)*(?:ia/|professor/)?)biblioteca/#m=([\w-]+/[\w-]+)', t):
            alvo = mods if 'ia/' in mm.group(1) else pmods if 'professor/' in mm.group(1) else base
            if mm.group(2) not in alvo: erro(rel(arq), f'link para modelo inexistente #m={mm.group(2)}')
            n += 1
    print(f'  Links conferidos: {n}')

    for a in AVISOS: print('AVISO  ' + a)
    for e in ERROS: print('ERRO   ' + e)
    if ERROS:
        print(f'\n{len(ERROS)} erro(s). Corrija antes de publicar.'); sys.exit(1)
    print('\nTudo certo.')

if __name__ == '__main__':
    main()
