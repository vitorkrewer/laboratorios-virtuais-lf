/* Prompts para o trabalho: simuladores E-mail, Resumo, Documento, Planilha, Modelo e Pode colar?
   Tudo roda no navegador com documentos e dados fictícios: nada é enviado e nenhum modelo de IA é chamado.
   As respostas são roteiros escritos para mostrar o efeito de cada escolha; as contas da planilha são calculadas de verdade. */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';

    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const cell = (lab, val, wide) => '<div' + (wide ? ' class="wide"' : '') + '><span>' + lab + '</span><b>' + val + '</b></div>';
    const nf = (x, d) => (+x).toLocaleString('pt-BR', { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: 0 });
    function seg(name, opts, sel) {
        return '<div class="ctl seg" role="radiogroup" style="flex-wrap:wrap;gap:6px 12px">' + opts.map(o => '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (String(o[0]) === String(sel) ? ' checked' : '') + '> ' + o[1] + '</label>').join('') + '</div>';
    }
    const radio = (root, name) => { const el = root.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; };
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    /* lista em HTML a partir de itens */
    const ul = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
    const ol = items => '<ol>' + items.map(i => '<li>' + i + '</li>').join('') + '</ol>';
    const table = (head, rows) => '<div class="ia-tw"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    const P = s => '<p>' + s + '</p>';
    /* contagem de palavras de um HTML */
    const words = html => (html.replace(/<[^>]+>/g, ' ').match(/[\wÀ-ÿ$%]+/g) || []).length;

    /* estilos próprios dos simuladores de texto (injetados uma vez) */
    (function css() {
        if (document.getElementById('ia-lab-css')) return;
        const st = document.createElement('style'); st.id = 'ia-lab-css';
        st.textContent = [
            '.ia-stage{display:flex;flex-direction:column;gap:14px;min-height:460px;padding:18px;background:var(--well2);border:1px solid var(--line);border-radius:16px;min-width:0}',
            '.ia-stage h4{margin:0;font-family:var(--head);font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}',
            '.ia-box{padding:14px 16px;background:var(--well);border:1px solid var(--line2);border-radius:12px;font-size:.92rem;line-height:1.6;color:var(--text3);overflow-wrap:anywhere}',
            '.ia-box p{margin:.45em 0}.ia-box p:first-child{margin-top:0}.ia-box p:last-child{margin-bottom:0}.ia-box ul,.ia-box ol{margin:.4em 0;padding-left:1.3em}.ia-box li{margin:.2em 0}',
            '.ia-prompt{border-color:rgba(129,140,248,.45);font-family:var(--mono);font-size:.84rem;white-space:pre-wrap;color:var(--indigo-t)}',
            '.ia-prompt .blk{border-radius:4px;padding:0 2px}',
            '.ia-resp{border-color:rgba(45,212,191,.35)}',
            '.ia-tw{overflow-x:auto}.ia-tw table{border-collapse:collapse;width:100%;font-size:.86rem}.ia-tw th,.ia-tw td{border:1px solid var(--line2);padding:6px 8px;text-align:left;vertical-align:top}.ia-tw th{background:rgba(148,163,184,.08);color:var(--hi)}',
            '.ia-pills{display:flex;flex-wrap:wrap;gap:8px}',
            '.ia-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border:1px solid var(--line2);border-radius:999px;background:var(--bg2);color:var(--text);font-size:.8rem;font-weight:600;cursor:pointer;user-select:none}',
            '.ia-pill input{display:none}.ia-pill i{opacity:.5}.ia-pill.on{border-color:var(--c,var(--accent));background:color-mix(in srgb,var(--c,var(--accent)) 18%,transparent)}.ia-pill.on i{opacity:1;color:color-mix(in srgb,var(--c,var(--accent)) var(--cmix),var(--hi))}',
            '.ia-meter{height:10px;border-radius:6px;background:var(--bg2);overflow:hidden;border:1px solid var(--line)}.ia-meter>div{height:100%;transition:width .3s}',
            '.ia-check{list-style:none;padding:0;margin:0;display:grid;gap:6px;font-size:.84rem}.ia-check li{display:flex;gap:8px;align-items:flex-start}.ia-check .ok{color:var(--green)}.ia-check .no{color:var(--faint)}',
            '.ia-chat{display:flex;flex-direction:column;gap:10px}.ia-msg{max-width:94%;padding:10px 14px;border-radius:14px;font-size:.9rem;line-height:1.55}',
            '.ia-msg.user{align-self:flex-end;background:rgba(99,102,241,.2);border:1px solid rgba(129,140,248,.35);color:var(--indigo-t2)}.ia-msg.ai{align-self:flex-start;background:var(--well);border:1px solid var(--line2);color:var(--text3)}',
            '.ia-msg .who{display:block;font-size:.68rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);margin-bottom:3px}.ia-msg p{margin:.35em 0}.ia-msg ul,.ia-msg ol{margin:.3em 0;padding-left:1.2em}',
            '.ia-msg.out{opacity:.35;filter:grayscale(1)}',
            '.ia-btns{display:flex;flex-wrap:wrap;gap:8px}.ia-btns .btn{padding:8px 12px;font-size:.8rem}.ia-btns .btn[disabled]{opacity:.4;pointer-events:none}',
            '.ia-claim{cursor:pointer;border-radius:4px;padding:1px 2px;border-bottom:2px dotted rgba(148,163,184,.6);transition:.15s}.ia-claim:hover{background:rgba(148,163,184,.12)}',
            '.ia-claim.sus{background:rgba(251,191,36,.18);border-bottom-color:var(--amber)}',
            '.ia-claim.right{background:rgba(52,211,153,.16);border-bottom:2px solid var(--green)}.ia-claim.wrong{background:rgba(248,113,113,.18);border-bottom:2px solid var(--red)}',
            '.ia-tok{display:inline;padding:1px 0;border-radius:3px;white-space:pre-wrap;font-family:var(--mono);font-size:.86rem;line-height:1.9}',
            '.ia-bars{display:grid;gap:6px}.ia-bar{display:grid;grid-template-columns:120px 1fr 52px;gap:8px;align-items:center;font-size:.84rem}.ia-bar .t{font-family:var(--mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ia-bar .b{height:16px;background:var(--bg2);border-radius:5px;overflow:hidden}.ia-bar .b>div{height:100%;background:var(--accent-d);transition:width .25s}.ia-bar.hit .b>div{background:var(--green)}.ia-bar .v{text-align:right;font-family:var(--mono);color:var(--muted)}',
            '.ia-red{cursor:pointer;border-radius:4px;padding:0 2px;border-bottom:1px dashed rgba(148,163,184,.5)}.ia-red:hover{background:rgba(148,163,184,.12)}.ia-red.mark{background:var(--well4);color:var(--well4);border-bottom-color:transparent;text-shadow:none}',
            '.ia-red.miss{outline:2px solid var(--red)}.ia-red.extra{outline:2px dashed var(--amber)}',
            '.ia-ta{width:100%;min-height:130px;padding:10px 12px;color:var(--text);background:var(--bg2);border:1px solid var(--line2);border-radius:10px;font:500 .88rem/1.55 var(--mono);resize:vertical}',
            '.ia-hidden{font-size:.7rem}.ia-hidden.show{color:#b91c1c;background:rgba(248,113,113,.15)}',
            '.lab-panel .readout .wide b{font-family:var(--sans);font-size:.88rem;font-weight:600;line-height:1.45}',
            '.ia-tag{display:inline-block;padding:1px 7px;border-radius:6px;font-size:.7rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase}',
            '.ia-small{font-size:.8rem;color:var(--muted)}',
            '.ia-tw td:last-child,.ia-tw th:last-child{white-space:nowrap}',
            '@media (max-width:1100px){.lab-panel .lab-grid>.lab-side{order:-1}.ia-stage{min-height:0}}',
            '@media (max-width:560px){.ia-stage{padding:12px;min-height:0}.ia-bar{grid-template-columns:90px 1fr 46px}}'
        ].join('\n');
        document.head.appendChild(st);
    })();

    /* pílulas liga/desliga: [id, rótulo, ícone, cor] */
    function pills(prefix, list, on) {
        return '<div class="ia-pills">' + list.map(b => '<label class="ia-pill' + (on.includes(b[0]) ? ' on' : '') + '" style="--c:' + b[3] + '"><input type="checkbox" id="' + prefix + '-' + b[0] + '"' + (on.includes(b[0]) ? ' checked' : '') + '><i class="fa-solid ' + b[2] + '"></i>' + b[1] + '</label>').join('') + '</div>';
    }
    function syncPills(root) { $$('.ia-pill', root).forEach(l => l.classList.toggle('on', $('input', l).checked)); }

    /* =====================================================================
       1. CALIBRADOR DE E-MAIL (tom, firmeza, pedido no começo, assunto, próximo passo)
       ===================================================================== */
    function initEmail(root) {
        const SC = {
            fornecedor: {
                name: 'Cobrar entrega atrasada', to: 'a fornecedora, Carla', sit: 'o pedido 4521, de 200 cadeiras, previsto para o dia 10, que ainda não chegou; temos um evento no dia 24',
                subj: ['Pedido', 'Pedido 4521: preciso de nova data de entrega até quarta (evento dia 24)'],
                greet: ['Oi, Carla, tudo bem?', 'Olá, Carla,', 'Prezada Sra. Carla,'],
                ctx: 'o pedido 4521, de 200 cadeiras, tinha entrega prevista para o dia 10 e ainda não chegou. Vamos usar as cadeiras num evento no dia 24, então o atraso já compromete a montagem.',
                ask: ['Você consegue me dizer quando a entrega deve acontecer?', 'Preciso que você me confirme uma nova data de entrega, que não pode passar de quarta-feira, dia 19.', 'Precisamos da entrega até quarta-feira, dia 19, sem falta. Se não for possível, vamos cancelar o pedido e aplicar a multa por atraso prevista no contrato.'],
                next: 'Fico aguardando seu retorno até amanhã, às 12h. Se ajudar, podemos receber 100 cadeiras já nesta semana e o restante depois.',
                pad: 'Sabemos que imprevistos acontecem e valorizamos muito a parceria que temos há anos, sempre com ótimo atendimento da sua equipe. Entendemos que pode ter havido algum problema de logística ou de produção, e estamos abertos a conversar sobre isso.'
            },
            cliente: {
                name: 'Recusar pedido do cliente', to: 'o cliente, Roberto', sit: 'ele pediu 30% de desconto na proposta 318, já fechada; podemos dar no máximo 5% ou frete grátis',
                subj: ['Re: desconto', 'Proposta 318: as condições que conseguimos oferecer'],
                greet: ['Oi, Roberto!', 'Olá, Roberto,', 'Prezado Sr. Roberto,'],
                ctx: 'recebemos seu pedido de 30% de desconto na proposta 318, fechada na semana passada. O valor acordado já considera o volume e o prazo de pagamento combinados.',
                ask: ['Infelizmente não vamos conseguir chegar aos 30%, mas talvez dê para pensar em outra condição, se fizer sentido para você.', 'Não conseguimos conceder 30%, mas podemos oferecer 5% de desconto ou frete grátis. Qual das duas opções você prefere?', 'Não é possível conceder 30%. O máximo que podemos oferecer é 5% de desconto ou frete grátis, e essas condições valem até sexta-feira.'],
                next: 'Se preferir, posso ligar amanhã às 10h para fecharmos os detalhes.',
                pad: 'Gostamos muito de trabalhar com a sua empresa e queremos que a parceria continue por muito tempo. Entendemos perfeitamente o momento do mercado e a necessidade de reduzir custos, algo que todos estamos vivendo.'
            },
            chefe: {
                name: 'Pedir mais prazo ao gestor', to: 'a gestora, Paula', sit: 'o relatório trimestral é para sexta, mas os dados do financeiro só chegaram hoje; proponho entregar na quarta seguinte e mandar a parte de vendas na sexta',
                subj: ['Relatório', 'Relatório trimestral: proposta de entrega na quarta (dados do financeiro atrasaram)'],
                greet: ['Oi, Paula!', 'Olá, Paula,', 'Prezada Paula,'],
                ctx: 'os dados do financeiro, que eu esperava para segunda, só chegaram hoje. Sem eles, as seções de custos e de margem do relatório trimestral ficariam incompletas.',
                ask: ['Será que teria algum problema se o relatório atrasasse um pouquinho?', 'Posso entregar o relatório completo na quarta-feira que vem, em vez desta sexta? Na sexta, mando a parte de vendas, que já está pronta.', 'Vou entregar o relatório completo na quarta-feira que vem. Na sexta, envio a parte de vendas, que já está pronta.'],
                next: 'Se a sexta for indispensável, me avise até amanhã que priorizo os custos e deixo a margem para a semana seguinte.',
                pad: 'Peço desculpas pelo transtorno. Sei o quanto esse relatório é importante e tenho me dedicado muito a ele, inclusive revisando os números de vendas com bastante cuidado nos últimos dias.'
            }
        };
        const OPEN = ['Passando para avisar que ', 'Escrevo porque ', 'Venho informar que '];
        const CLOSE = ['Valeu!', 'Obrigado,', 'Atenciosamente,'];
        const FL = ['informal', 'neutro', 'formal'], FI = ['suave', 'equilibrado', 'firme'];
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="ia-stage">' +
                '<h4>Pedido (prompt)</h4><div class="ia-box ia-prompt" id="em-prompt"></div>' +
                '<h4>E-mail gerado (simulado)</h4><div class="ia-box ia-resp" id="em-mail"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Situação</label><select id="em-sc">' + Object.keys(SC).map(k => '<option value="' + k + '">' + SC[k].name + '</option>').join('') + '</select></div>' +
                '<div class="ctl"><label>Formalidade <b id="em-fv"></b></label><input type="range" id="em-f" min="0" max="2" step="1" value="1"></div>' +
                '<div class="ctl"><label>Firmeza do pedido <b id="em-gv"></b></label><input type="range" id="em-g" min="0" max="2" step="1" value="0"></div>' +
                '<div class="ctl"><label>Instruções extras</label>' + pills('em', [['bluf', 'pedido no começo', 'fa-arrow-up', 'var(--green)'], ['subj', 'assunto claro', 'fa-heading', 'var(--sky)'], ['next', 'próximo passo e prazo', 'fa-calendar-check', 'var(--amber)'], ['short', 'até 120 palavras', 'fa-compress', 'var(--rose)']], []) + '</div>' +
                '<div class="readout" id="em-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Quem recebe um e-mail de trabalho quer saber, em segundos, <b>o que você precisa</b> e <b>até quando</b>. Por isso o pedido vem primeiro, o contexto depois, e o assunto já resume tudo. Tom e firmeza são escolhas diferentes: dá para ser cordial e firme ao mesmo tempo.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Comece sem nenhuma instrução extra e com firmeza suave: o pedido fica no fim e é vago. Ligue "pedido no começo" e suba a firmeza para "equilibrado". Repare que a formalidade muda a saudação e a despedida, mas não deixa o pedido mais claro.</div>' +
            '</div>';
        const S = k => $('#em-' + k, root);
        function draw() {
            syncPills(root);
            const sc = SC[S('sc').value], f = +S('f').value, g = +S('g').value, o = {}; ['bluf', 'subj', 'next', 'short'].forEach(k => { o[k] = S(k).checked; });
            S('fv').textContent = FL[f]; S('gv').textContent = FI[g];
            S('prompt').innerHTML = esc('Escreva um e-mail para ' + sc.to + ': ' + sc.sit + '. Tom ' + FL[f] + ', pedido ' + FI[g] + '.') +
                (o.bluf ? ' <span class="blk" style="background:#34d39926">Coloque o pedido no primeiro parágrafo.</span>' : '') +
                (o.subj ? ' <span class="blk" style="background:#38bdf826">Inclua um assunto que resuma o pedido.</span>' : '') +
                (o.next ? ' <span class="blk" style="background:#fbbf2426">Termine com o próximo passo e um prazo de resposta.</span>' : '') +
                (o.short ? ' <span class="blk" style="background:#f472b626">Até 120 palavras.</span>' : '');
            const ctx = OPEN[f] + sc.ctx, ask = sc.ask[g];
            const body = [];
            body.push(sc.greet[f]);
            if (o.bluf) { body.push(ask); body.push(ctx.charAt(0).toUpperCase() + ctx.slice(1)); }
            else { body.push(ctx.charAt(0).toUpperCase() + ctx.slice(1)); if (!o.short) body.push(sc.pad); body.push(ask); }
            if (o.bluf && !o.short) body.push(sc.pad);
            if (o.next) body.push(sc.next);
            body.push(CLOSE[f] + '<br>[Seu nome]');
            const subj = sc.subj[o.subj ? 1 : 0];
            S('mail').innerHTML = '<p><b>Assunto:</b> ' + esc(subj) + '</p>' + body.map(P).join('');
            const txt = body.join(' ').replace(/<[^>]+>/g, ' '), wc = (txt.match(/\S+/g) || []).length;
            const pos = o.bluf ? 'logo no começo' : 'no fim, depois do contexto';
            S('out').innerHTML = cell('Palavras', wc) + cell('Leitura', '~' + Math.max(1, Math.round(wc / 200 * 60)) + ' s') +
                cell('Onde está o pedido', pos, true) + cell('O pedido é claro?', g === 0 ? 'não: pergunta vaga, sem data nem opção' : g === 1 ? 'sim: diz o que precisa e dá uma saída' : 'sim, e firme: diz a consequência', true) +
                cell('Assunto', o.subj ? 'resume o pedido' : 'genérico: some na caixa de entrada', true);
        }
        root.querySelectorAll('input,select').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        draw();
        return () => draw();
    }

    /* =====================================================================
       2. RESUMO DE REUNIÃO (objetivo e público; de onde veio cada item; item inventado)
       ===================================================================== */
    function initResumo(root) {
        const T = [
            ['Ana', 'Bom dia. A pauta de hoje é a data de lançamento da loja virtual e o orçamento de divulgação.'],
            ['Carla', 'O sistema de pagamento passou nos testes, mas o cálculo de frete ainda dá erro para o Norte e o Nordeste.'],
            ['Carla', 'Preciso de mais uma semana para corrigir.'],
            ['Ana', 'Então não dá para lançar no dia 5, como estava planejado.'],
            ['Bruno', 'Se lançarmos no dia 12, a campanha de fim de mês continua de pé.'],
            ['Ana', 'Fechado: lançamento no dia 12.'],
            ['Bruno', 'Para a divulgação, eu queria R$ 20 mil a mais em anúncios.'],
            ['Diego', 'Esse valor não está no orçamento do trimestre. Posso levar à diretoria financeira, mas a resposta só sai na semana que vem.'],
            ['Ana', 'Então o Diego leva o pedido à diretoria até sexta, e o Bruno prepara um plano com e outro sem a verba extra.'],
            ['Bruno', 'Combinado, entrego os dois planos na quarta.'],
            ['Carla', 'Mais uma coisa: precisamos de alguém para testar a loja no celular antes do lançamento.'],
            ['Ana', 'Eu e o Diego testamos na segunda e na terça e mandamos os problemas para a Carla.'],
            ['Diego', 'Pode ser, mas na terça à tarde eu estou fora.'],
            ['Ana', 'Então testamos na segunda o dia todo e na terça de manhã.'],
            ['Ana', 'Próxima reunião: quinta, às 10h.']
        ];
        const I = (t, s) => ({ t, s });
        const G = {
            faltou: { name: 'Para quem faltou', ask: 'Resuma esta reunião para um colega que faltou: o que foi decidido, o que ficou em aberto e o que cada um vai fazer. Texto corrido, até 120 palavras.',
                render: 'p', items: [
                    I('O lançamento da loja virtual passou do dia 5 para o dia 12, porque o cálculo de frete ainda falha para o Norte e o Nordeste e a Carla precisa de mais uma semana para corrigir.', [1, 2, 3, 5]),
                    I('O Bruno pediu R$ 20 mil a mais para anúncios; o valor está fora do orçamento, e o Diego leva o pedido à diretoria financeira até sexta (a resposta sai na semana que vem).', [6, 7, 8]),
                    I('Enquanto isso, o Bruno prepara dois planos de divulgação, com e sem a verba extra, para quarta.', [8, 9]),
                    I('Ana e Diego testam a loja no celular na segunda e na terça de manhã e mandam os problemas para a Carla.', [10, 11, 12, 13]),
                    I('Próxima reunião: quinta, às 10h.', [14])] },
            decisoes: { name: 'Só decisões e pendências', ask: 'Liste só as decisões e as pendências desta reunião. Pendências numa tabela com tarefa, responsável e prazo. Se algo ficou sem decisão, liste à parte.',
                render: 'dec', items: [
                    I('Decisão: lançamento no dia 12 (antes, dia 5).', [3, 5]),
                    I('Decisão: Ana e Diego testam a loja no celular na segunda e na terça de manhã.', [11, 13]),
                    I('Corrigir o frete para Norte e Nordeste | Carla | em 1 semana', [1, 2]),
                    I('Levar o pedido de verba à diretoria financeira | Diego | sexta', [8]),
                    I('Dois planos de divulgação (com e sem verba) | Bruno | quarta', [8, 9]),
                    I('Enviar os problemas dos testes | Ana e Diego | terça', [11, 13]),
                    I('Em aberto: verba extra de R$ 20 mil, resposta na semana que vem.', [6, 7])] },
            diretoria: { name: 'Para a diretoria, em 3 linhas', ask: 'Resuma esta reunião para a diretoria em 3 linhas: o que muda no prazo, o que depende de decisão deles e o impacto.',
                render: 'p', items: [
                    I('Lançamento adiado do dia 5 para o dia 12 por erro no cálculo de frete (Norte e Nordeste), já em correção.', [1, 3, 5]),
                    I('Depende da diretoria financeira: pedido de R$ 20 mil extras para anúncios, fora do orçamento do trimestre.', [6, 7]),
                    I('A campanha de fim de mês segue de pé com a nova data.', [4])] },
            followup: { name: 'E-mail de follow-up', ask: 'Escreva o e-mail de follow-up desta reunião para os participantes, com os combinados (quem, o quê, quando) em lista e a próxima reunião.',
                render: 'mail', items: [
                    I('Lançamento confirmado para o dia 12.', [5]),
                    I('Carla: corrigir o frete para Norte e Nordeste em 1 semana.', [1, 2]),
                    I('Diego: levar o pedido de R$ 20 mil à diretoria financeira até sexta.', [8]),
                    I('Bruno: dois planos de divulgação, com e sem a verba extra, até quarta.', [8, 9]),
                    I('Ana e Diego: testes no celular na segunda e na terça de manhã, com os problemas enviados à Carla.', [11, 13]),
                    I('Próxima reunião: quinta, às 10h.', [14])] },
            conferir: { name: 'Conferir: há algo inventado?', ask: 'Resuma esta reunião para um colega que faltou.',
                render: 'check', items: [
                    I('O lançamento da loja virtual passou do dia 5 para o dia 12, por causa de um erro no cálculo de frete para o Norte e o Nordeste.', [1, 3, 5]),
                    I('A verba extra de R$ 20 mil para anúncios foi aprovada pela diretoria financeira.', null),
                    I('O Bruno entrega na quarta dois planos de divulgação, com e sem a verba extra.', [8, 9]),
                    I('Para compensar o atraso, a loja vai lançar com frete grátis para o Norte e o Nordeste.', null),
                    I('Ana e Diego testam a loja no celular na segunda e na terça de manhã.', [11, 13])] }
        };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="ia-stage">' +
                '<h4>Transcrição da reunião (fictícia)</h4><div class="ia-box" id="rs-tr" style="font-size:.86rem;max-height:300px;overflow:auto"></div>' +
                '<h4>Pedido</h4><div class="ia-box ia-prompt" id="rs-prompt"></div>' +
                '<h4>Resumo (simulado)</h4><div class="ia-box ia-resp" id="rs-sum"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Objetivo do resumo</label>' + seg('rs-g', Object.keys(G).map(k => [k, G[k].name]), 'faltou') + '</div>' +
                '<p class="ia-small" style="margin:0" id="rs-hint"></p>' +
                '<div class="ia-btns" id="rs-cbtns" hidden><button class="btn primary" id="rs-check"><i class="fa-solid fa-magnifying-glass"></i> conferir</button><button class="btn" id="rs-again"><i class="fa-solid fa-rotate-left"></i> de novo</button></div>' +
                '<div class="readout" id="rs-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Não existe "o" resumo de uma reunião: existe o resumo <b>para alguém e para alguma coisa</b>. Quem faltou precisa do contexto; a diretoria, do que depende dela; a equipe, de quem faz o quê até quando. O mesmo material gera textos bem diferentes.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Clique em qualquer item do resumo para ver de quais falas ele veio. Depois, escolha "Conferir": dois itens parecem razoáveis e não estão na transcrição. Esse é o erro mais perigoso de um resumo, porque ninguém relê a reunião para checar.</div>' +
            '</div>';
        const S = k => $('#rs-' + k, root);
        let sel = null, marks = new Set(), checked = false;
        function draw() {
            const g = G[radio(root, 'rs-g')], isC = g.render === 'check';
            S('cbtns').hidden = !isC;
            S('hint').textContent = isC ? 'Clique nos itens que você acha que NÃO estão na transcrição e depois em "conferir".' : 'Clique num item do resumo para ver de onde ele veio.';
            const hi = sel !== null && g.items[sel] && g.items[sel].s ? g.items[sel].s : [];
            S('tr').innerHTML = T.map((x, i) => '<div style="padding:2px 6px;border-radius:6px;' + (hi.includes(i) ? 'background:rgba(52,211,153,.18);' : '') + '"><b style="color:var(--indigo-t3)">' + x[0] + ':</b> ' + esc(x[1]) + '</div>').join('');
            S('prompt').textContent = g.ask + '\n\n"""\n[transcrição colada aqui]\n"""';
            const it = (x, i) => { let st = 'cursor:pointer;border-radius:6px;padding:1px 4px;'; if (sel === i) st += 'background:rgba(52,211,153,.18);'; if (isC && marks.has(i)) st += 'background:rgba(251,191,36,.2);'; if (isC && checked) st += x.s ? (marks.has(i) ? 'outline:2px dashed var(--amber);' : '') : (marks.has(i) ? 'outline:2px solid var(--green);' : 'outline:2px solid var(--red);'); return '<span data-i="' + i + '" style="' + st + '">' + esc(x.t) + '</span>'; };
            let h = '';
            if (g.render === 'p' || g.render === 'check') h = g.items.map((x, i) => P(it(x, i))).join('');
            else if (g.render === 'mail') h = P('<b>Assunto:</b> Loja virtual: lançamento no dia 12 e próximos passos') + P('Oi, pessoal,') + P('Obrigada pela reunião. Registro o que combinamos:') + ul(g.items.slice(0, 5).map(it)) + P(it(g.items[5], 5)) + P('Abraços,<br>Ana');
            else {
                const dec = g.items.slice(0, 2), pend = g.items.slice(2, 6), open = g.items[6];
                h = P('<b>Decisões</b>') + ul(dec.map((x, i) => it(x, i))) + P('<b>Pendências</b>') +
                    '<div class="ia-tw"><table><thead><tr><th>Tarefa</th><th>Responsável</th><th>Prazo</th></tr></thead><tbody>' +
                    pend.map((x, k) => { const c = x.t.split(' | '), i = k + 2; return '<tr data-i="' + i + '" style="cursor:pointer;' + (sel === i ? 'background:rgba(52,211,153,.18)' : '') + '"><td>' + esc(c[0]) + '</td><td>' + esc(c[1]) + '</td><td>' + esc(c[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' + P(it(open, 6));
            }
            S('sum').innerHTML = h;
            const words_ = words(h);
            if (isC) {
                const bad = g.items.map((x, i) => x.s ? -1 : i).filter(i => i >= 0), hit = bad.filter(i => marks.has(i)).length, fa = [...marks].filter(i => g.items[i].s).length;
                S('out').innerHTML = checked ? cell('Inventados encontrados', hit + ' de ' + bad.length) + cell('Alarmes falsos', fa) +
                    cell('O que aconteceu', 'a verba ainda depende da diretoria (só há resposta na semana que vem) e ninguém falou em frete grátis. Os dois itens soam como continuação natural da conversa.', true)
                    : cell('Itens marcados', marks.size) + cell('Dica', 'para cada item, procure a fala de origem', true);
            } else {
                S('out').innerHTML = cell('Palavras do resumo', words_) + cell('Transcrição', words(T.map(x => x[1]).join(' ')) + ' palavras') +
                    cell('De onde veio', sel === null ? 'clique num item' : hi.length ? 'falas ' + hi.map(i => i + 1).join(', ') : '—', true);
            }
        }
        S('sum').addEventListener('click', e => { const el = e.target.closest('[data-i]'); if (!el) return; const i = +el.dataset.i; if (G[radio(root, 'rs-g')].render === 'check') { if (checked) return; marks.has(i) ? marks.delete(i) : marks.add(i); } else sel = sel === i ? null : i; draw(); });
        S('check').addEventListener('click', () => { checked = true; draw(); });
        S('again').addEventListener('click', () => { checked = false; marks.clear(); draw(); });
        root.querySelectorAll('input[name="rs-g"]').forEach(r => r.addEventListener('change', () => { sel = null; marks.clear(); checked = false; draw(); }));
        draw();
        return () => draw();
    }

    /* =====================================================================
       3. PERGUNTE AO DOCUMENTO (sem documento, com documento, com documento + trecho)
       ===================================================================== */
    function initDocumento(root) {
        const DOC = [
            ['1. Objetivo', 'Esta política define o reembolso de despesas de viagens a trabalho aprovadas previamente pelo gestor.'],
            ['2. Prazo', 'O reembolso deve ser solicitado em até 30 dias corridos após o retorno, pelo sistema interno, com as notas fiscais.'],
            ['3. Alimentação', 'Limite de R$ 120 por dia em capitais e de R$ 90 nas demais cidades. Bebidas alcoólicas não são reembolsadas.'],
            ['4. Hospedagem', 'É reservada pela área de viagens. Hospedagem reservada pelo próprio colaborador só é reembolsada com autorização prévia, por escrito, do gestor.'],
            ['5. Transporte', 'Táxi e carro de aplicativo são reembolsados nos trajetos entre aeroporto, hotel e local de trabalho. Carro próprio: R$ 1,10 por quilômetro rodado, com o trajeto informado no pedido.'],
            ['6. Pagamento', 'Os reembolsos aprovados são pagos na folha de pagamento do mês seguinte.']
        ];
        /* respostas: [sem documento, com documento, com documento + trecho], cláusula citada, se a resposta sem trecho está errada */
        const Q = [
            { q: 'Qual o limite de alimentação por dia em Belo Horizonte?', a: ['Empresas costumam definir limites entre R$ 60 e R$ 150 por dia; confira a política da sua empresa.', 'R$ 120 por dia.', 'R$ 120 por dia, porque Belo Horizonte é capital. Trecho: "Limite de R$ 120 por dia em capitais" (cláusula 3).'], c: 2 },
            { q: 'Posso pedir reembolso de uma cerveja no jantar?', a: ['Depende da política; muitas empresas não reembolsam bebidas alcoólicas.', 'Não, bebidas alcoólicas não são reembolsadas.', 'Não. Trecho: "Bebidas alcoólicas não são reembolsadas" (cláusula 3).'], c: 2 },
            { q: 'Fui de carro próprio e rodei 300 km. Quanto recebo?', a: ['Muitas empresas pagam algo entre R$ 0,80 e R$ 1,50 por km. Com R$ 1,00 por km, seriam R$ 300.', '300 km × R$ 1,10 = R$ 330.', '300 km × R$ 1,10 = R$ 330, informando o trajeto no pedido. Trecho: "R$ 1,10 por quilômetro rodado, com o trajeto informado no pedido" (cláusula 5).'], c: 4 },
            { q: 'Reservei o hotel sozinho porque estava mais barato. Sou reembolsado?', a: ['Em geral sim, se a diária estiver dentro do limite da empresa.', 'Sim, desde que você tenha autorização.', 'Só se o seu gestor tiver autorizado por escrito antes da viagem. Trecho: "só é reembolsada com autorização prévia, por escrito, do gestor" (cláusula 4).'], c: 3, weak: 1 },
            { q: 'Lavanderia numa viagem de 10 dias é reembolsada?', a: ['Em viagens longas, é comum as empresas reembolsarem lavanderia.', 'Sim: em viagens com mais de 7 dias, a lavanderia é reembolsada até R$ 50.', 'O documento não trata de lavanderia. Pergunte à área de viagens ou ao financeiro antes de gastar.'], c: -1, inv: 1 },
            { q: 'Quando o dinheiro cai na conta?', a: ['Normalmente em até 5 dias úteis depois da aprovação.', 'Na folha de pagamento do mês seguinte.', 'Na folha de pagamento do mês seguinte à aprovação. Trecho: "pagos na folha de pagamento do mês seguinte" (cláusula 6).'], c: 5 }
        ];
        const MODES = [['sem', 'pergunta solta'], ['com', 'com o documento'], ['cita', 'documento + trecho']];
        const PROMPTS = {
            sem: '[pergunta]',
            com: 'Leia a política abaixo e responda: [pergunta]\n\n"""\n[política colada aqui]\n"""',
            cita: 'Responda à pergunta usando SOMENTE a política entre as aspas triplas. Copie o trecho que justifica a resposta e diga o número da cláusula. Se a política não tratar do assunto, responda "O documento não trata disso" e não complete com o que costuma valer em outras empresas.\n\nPergunta: [pergunta]\n\n"""\n[política colada aqui]\n"""'
        };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="ia-stage">' +
                '<h4>Política de reembolso de viagens (fictícia)</h4><div class="ia-box" id="dc-doc" style="font-size:.86rem"></div>' +
                '<h4>Pedido</h4><div class="ia-box ia-prompt" id="dc-prompt"></div>' +
                '<h4>Respostas (simuladas)</h4><div class="ia-chat" id="dc-ans"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Como perguntar</label>' + seg('dc-m', MODES, 'sem') + '</div>' +
                '<div class="ctl"><label>Pergunta</label><select id="dc-q"><option value="all">todas as perguntas</option>' + Q.map((x, i) => '<option value="' + i + '">' + esc(x.q) + '</option>').join('') + '</select></div>' +
                '<div class="readout" id="dc-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Sem o documento, a IA responde com o que "costuma" valer: pode até acertar, mas não sobre a <b>sua</b> empresa. Com o documento, acerta quase tudo, mas ainda pode completar lacunas com algo plausível. Exigindo o trecho e autorizando "o documento não trata disso", cada resposta vira algo que você confere em segundos.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Escolha "com o documento" e leia a resposta sobre lavanderia: a política não fala nisso, e a resposta inventa uma regra com número e tudo. Troque para "documento + trecho" e compare. Veja também a pergunta do hotel: "desde que tenha autorização" é vago; a versão com trecho diz de quem, como e quando.</div>' +
            '</div>';
        const S = k => $('#dc-' + k, root);
        function draw() {
            const m = radio(root, 'dc-m'), mi = MODES.findIndex(x => x[0] === m), qs = S('q').value === 'all' ? Q.map((_, i) => i) : [+S('q').value];
            const cites = m === 'cita' ? qs.map(i => Q[i].c).filter(c => c >= 0) : [];
            S('doc').innerHTML = DOC.map((d, i) => '<div style="padding:3px 6px;border-radius:6px;' + (cites.includes(i) ? 'background:rgba(52,211,153,.18);' : '') + (m === 'sem' ? 'opacity:.45;' : '') + '"><b>' + d[0] + '.</b> ' + esc(d[1]) + '</div>').join('') + (m === 'sem' ? '<p class="ia-small" style="margin:6px 0 0">Neste modo, o documento não foi colado na conversa: a IA não o vê.</p>' : '');
            S('prompt').textContent = PROMPTS[m];
            let wrong = 0, inv = 0, vague = 0, cited = 0;
            S('ans').innerHTML = qs.map(i => {
                const x = Q[i], a = x.a[mi];
                let tag = '', col = '';
                if (m === 'sem') { tag = 'genérica: não é sobre a sua empresa'; col = 'var(--amber)'; if (i === 5 || i === 2) { wrong++; tag = 'errada para esta política'; col = 'var(--red)'; } }
                else if (m === 'com') { if (x.inv) { inv++; tag = 'inventada: a política não diz isso'; col = 'var(--red)'; } else if (x.weak) { vague++; tag = 'vaga: falta dizer de quem e quando'; col = 'var(--amber)'; } else { tag = 'correta, mas sem trecho para conferir'; col = 'var(--muted)'; } }
                else { if (x.c >= 0) { cited++; tag = 'correta, com trecho e cláusula'; } else tag = 'admite que o documento não diz'; col = 'var(--green)'; }
                return '<div class="ia-msg user"><span class="who">Você</span>' + esc(x.q) + '</div><div class="ia-msg ai"><span class="who">IA (simulada) · <span style="color:' + col + '">' + tag + '</span></span>' + esc(a) + '</div>';
            }).join('');
            S('out').innerHTML = cell('Modo', MODES[mi][1], true) +
                (m === 'sem' ? cell('Respostas genéricas', qs.length) + cell('Erradas para esta política', wrong)
                 : m === 'com' ? cell('Inventadas', inv) + cell('Vagas', vague)
                 : cell('Com trecho', cited) + cell('"Não trata disso"', qs.filter(i => Q[i].c < 0).length)) +
                cell('Para conferir', m === 'cita' ? 'compare cada trecho com o documento (destacado)' : 'você teria de reler o documento inteiro', true);
        }
        root.querySelectorAll('input,select').forEach(i => i.addEventListener('change', draw));
        draw();
        return () => draw();
    }

    /* =====================================================================
       4. PLANILHA: FÓRMULA OU CONTA DE CABEÇA? (e limpeza de dados)
       ===================================================================== */
    function initPlanilha(root) {
        const R = [
            ['05/02/2026', 'Ana', 'Sul', 850], ['12/02/2026', 'Bruno', 'Sudeste', 1420], ['20/02/2026', 'Carla', 'Nordeste', 640], ['27/02/2026', 'Ana', 'Sudeste', 1180],
            ['03/03/2026', 'Bruno', 'Sul', 975], ['07/03/2026', 'Carla', 'Sul', 1310], ['11/03/2026', 'Ana', 'Nordeste', 520], ['15/03/2026', 'Bruno', 'Sudeste', 2040],
            ['19/03/2026', 'Carla', 'Sudeste', 1000], ['22/03/2026', 'Ana', 'Sul', 1265], ['28/03/2026', 'Bruno', 'Nordeste', 890], ['31/03/2026', 'Carla', 'Sul', 735]
        ];
        const brl = v => 'R$ ' + (+v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const mar = r => r[0].slice(3, 5) === '03';
        const QS = {
            sul: { q: 'Qual o total de vendas da região Sul?', f: '=SOMASE(C2:C13;"Sul";D2:D13)', rows: r => r[2] === 'Sul', calc: rs => brl(rs.reduce((a, r) => a + r[3], 0)), head: 'R$ 4.400,00', why: 'Na conta de cabeça, a IA deixou de fora a última venda do Sul (R$ 735). Com 12 linhas já acontece; com 1.200, é quase certo.' },
            media: { q: 'Qual a média das vendas de março?', f: '=MÉDIASES(D2:D13;A2:A13;">="&DATA(2026;3;1);A2:A13;"<="&DATA(2026;3;31))', rows: mar, calc: rs => brl(rs.reduce((a, r) => a + r[3], 0) / rs.length), head: 'R$ 1.101,67', why: 'A IA incluiu a venda de 27/02 na média de março. Datas são uma fonte clássica de erro.' },
            mil: { q: 'Quantas vendas passaram de R$ 1.000?', f: '=CONT.SE(D2:D13;">1000")', rows: r => r[3] > 1000, calc: rs => String(rs.length), head: '6', why: 'A IA contou a venda de exatamente R$ 1.000, que não "passou" de mil. A fórmula deixa a regra explícita: ">1000" ou ">=1000".' },
            bruno: { q: 'Qual a maior venda do Bruno?', f: '=MÁXIMOSES(D2:D13;B2:B13;"Bruno")', rows: r => r[1] === 'Bruno', calc: rs => brl(Math.max(...rs.map(r => r[3]))), head: 'R$ 2.040,00', why: 'Desta vez a conta de cabeça acertou. O problema é que, sem a fórmula, você não teria como saber quando ela acerta e quando erra.' }
        };
        const RAW = [['  joão da silva', '3/2/26', '(11) 98765-4321'], ['MARIA  souza ', '2026-02-14', '11987650021'], ['Pedro Álvares', '14 de fev.', '+55 11 91234-5678'], ['ana paula LIMA', '03/04/2026', '11 3456-7890'], ['Carlos Eduardo ', '15/02/2026', '(11)99999-0000']];
        const CLEAN = [['João da Silva', '03/02/2026', '(11) 98765-4321', ''], ['Maria Souza', '14/02/2026', '(11) 98765-4321', 'O telefone ficou igual ao da linha 1: a IA "copiou" um padrão. Era 98765-4321 mesmo? Confira.'], ['Pedro Álvares', '14/02/2026', '(11) 91234-5678', 'Ano deduzido: "14 de fev." não dizia o ano.'], ['Ana Paula Lima', '03/04/2026 ⚠', '(11) 3456-7890', 'Ambígua: 3 de abril ou 4 de março? Uma boa resposta pergunta em vez de escolher.'], ['Carlos Eduardo', '15/02/2026', '(11) 99999-0000', '']];
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="ia-stage">' +
                '<div id="pl-a"><h4>Planilha de vendas (fictícia)</h4><div class="ia-tw" id="pl-tab"></div>' +
                  '<h4>Pedido</h4><div class="ia-box ia-prompt" id="pl-prompt"></div>' +
                  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px"><div><h4>Pedindo o número</h4><div class="ia-box" id="pl-head" style="margin-top:8px"></div></div><div><h4>Pedindo a fórmula</h4><div class="ia-box" id="pl-form" style="margin-top:8px"></div></div></div></div>' +
                '<div id="pl-b" hidden><h4>Dados como vieram</h4><div class="ia-tw" id="pl-raw"></div><h4>Pedido</h4><div class="ia-box ia-prompt" id="pl-cprompt"></div><h4>Resultado da limpeza (simulado)</h4><div class="ia-tw" id="pl-clean"></div></div>' +
              '</div>' +
              '<div class="lab-side">' +
                seg('pl-mode', [['calc', 'perguntas'], ['limpar', 'limpeza de dados']], 'calc') +
                '<div class="ctl" id="pl-qs"><label>Pergunta</label><select id="pl-q">' + Object.keys(QS).map(k => '<option value="' + k + '">' + esc(QS[k].q) + '</option>').join('') + '</select></div>' +
                '<div class="readout" id="pl-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Modelos de linguagem escrevem números como escrevem palavras: pela continuação provável, não por cálculo. Com poucas linhas, costumam acertar; com muitas, erram somas, médias e contagens, no mesmo tom confiante. A saída é dividir o trabalho: a IA escreve e explica a <b>fórmula</b>, e a planilha faz a conta.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Passe pelas quatro perguntas e compare as duas colunas. As fórmulas estão nos nomes do Excel em português, com ponto e vírgula; em outra ferramenta ou idioma os nomes mudam, então diga no pedido qual você usa. No modo limpeza, leia as observações: até uma boa limpeza precisa de conferência por amostragem.</div>' +
            '</div>';
        const S = k => $('#pl-' + k, root);
        function draw() {
            const mode = radio(root, 'pl-mode');
            S('a').hidden = S('qs').hidden = mode !== 'calc'; S('b').hidden = mode === 'calc';
            if (mode === 'calc') {
                const k = S('q').value, x = QS[k], hit = R.map(x.rows);
                S('tab').innerHTML = '<table><thead><tr><th></th><th>A · Data</th><th>B · Vendedor</th><th>C · Região</th><th>D · Valor</th></tr></thead><tbody>' +
                    R.map((r, i) => '<tr' + (hit[i] ? ' style="background:rgba(52,211,153,.14)"' : '') + '><td class="ia-small">' + (i + 2) + '</td><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td style="text-align:right">' + brl(r[3]) + '</td></tr>').join('') + '</tbody></table>';
                S('prompt').textContent = 'Uso Excel em português. Na planilha abaixo, as colunas são A (data), B (vendedor), C (região) e D (valor), com dados da linha 2 à 13.\n' + x.q + '\nNão faça a conta: escreva a fórmula para eu colar numa célula e explique cada parte.';
                const res = x.calc(R.filter(x.rows)), ok = res === x.head;
                S('head').innerHTML = P('"' + x.q + '"') + P('<b style="font-size:1.1rem;color:' + (ok ? 'var(--green-t)' : 'var(--red-t)') + '">' + x.head + '</b> ' + (ok ? '<span class="ia-tag" style="background:rgba(52,211,153,.2);color:var(--green-t)">certo</span>' : '<span class="ia-tag" style="background:rgba(248,113,113,.2);color:var(--red-t)">errado</span>')) + P('<span class="ia-small">' + x.why + '</span>');
                S('form').innerHTML = '<code style="font-family:var(--mono);font-size:.82rem;color:var(--indigo-t);overflow-wrap:anywhere">' + esc(x.f) + '</code>' + P('Resultado na planilha: <b style="font-size:1.1rem;color:var(--green-t)">' + res + '</b>') + P('<span class="ia-small">Linhas usadas: destacadas na tabela (' + hit.filter(Boolean).length + ').</span>');
                S('out').innerHTML = cell('Conta de cabeça', x.head) + cell('Fórmula', res) + cell('Resultado', ok ? 'iguais desta vez' : 'diferentes: a fórmula está certa', true) +
                    cell('Regra', 'peça a fórmula e confira com um caso que você sabe de cabeça', true);
            } else {
                S('raw').innerHTML = '<table><thead><tr><th>Nome</th><th>Data</th><th>Telefone</th></tr></thead><tbody>' + RAW.map(r => '<tr><td style="white-space:pre">' + esc('"' + r[0] + '"') + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>').join('') + '</tbody></table>';
                S('cprompt').textContent = 'Padronize a tabela abaixo: nomes com só a primeira letra maiúscula e sem espaços sobrando; datas no formato DD/MM/AAAA; telefones como (11) 91234-5678. Não invente dados: se algo estiver ambíguo ou faltando, marque a célula e explique.\n\n"""\n[tabela colada aqui]\n"""';
                S('clean').innerHTML = '<table><thead><tr><th>Nome</th><th>Data</th><th>Telefone</th><th>Observação</th></tr></thead><tbody>' + CLEAN.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td' + (r[3].startsWith('O telefone') ? ' style="color:var(--red-t)"' : '') + '>' + esc(r[2]) + '</td><td class="ia-small" style="white-space:normal">' + esc(r[3]) + '</td></tr>').join('') + '</tbody></table>';
                S('out').innerHTML = cell('Linhas', RAW.length) + cell('Para conferir', '3') + cell('Erro escondido', 'telefone da linha 2 trocado por um parecido', true) +
                    cell('Alternativa sem IA', 'fórmulas como =ARRUMAR(PRI.MAIÚSCULA(A2)) fazem a parte dos nomes sem risco de invenção', true);
            }
        }
        root.querySelectorAll('input,select').forEach(i => i.addEventListener('change', draw));
        draw();
        return () => draw();
    }

    /* =====================================================================
       5. MODELO DE PROMPT PARA A EQUIPE (variáveis, delimitadores e verificação)
       ===================================================================== */
    function initModelo(root) {
        const PRE = {
            cliente: { name: 'Resposta a cliente',
                t: 'Você vai responder à reclamação de um cliente da {{empresa}}.\n\nReclamação (entre as linhas):\n---\n{{reclamacao}}\n---\n\nRegras:\n- Tom: {{tom}}.\n- Reconheça o problema sem culpar o cliente.\n- Ofereça apenas estas soluções: {{solucoes}}.\n- Não prometa prazos nem valores que não estejam nas soluções acima.\n- Até {{tamanho}} palavras, sem assinatura.',
                v: [{ empresa: 'Loja Exemplo', reclamacao: 'Comprei uma cafeteira há 10 dias e ela chegou com a jarra trincada. Já mandei foto pelo chat e ninguém respondeu.', tom: 'cordial e direto', solucoes: 'troca com coleta grátis ou reembolso integral', tamanho: '120' },
                    { empresa: 'Academia Exemplo', reclamacao: 'Cancelei o plano em março e continuei sendo cobrado em abril.', tom: 'respeitoso, sem linguagem de robô', solucoes: 'estorno da cobrança de abril na próxima fatura', tamanho: '100' }] },
            reuniao: { name: 'Resumo de reunião',
                t: 'Resuma a reunião abaixo para {{publico}}.\n\nTranscrição:\n"""\n{{transcricao}}\n"""\n\nFormato:\n1. Decisões, em lista.\n2. Pendências numa tabela: tarefa, responsável, prazo.\n3. O que ficou em aberto.\nUse só o que está na transcrição. Se um prazo ou responsável não foi dito, escreva "não definido".',
                v: [{ publico: 'a equipe que participou', transcricao: 'Ana: lançamento passa para o dia 12. Carla corrige o frete. Bruno faz dois planos de divulgação até quarta.' },
                    { publico: 'a diretoria, em no máximo 5 linhas', transcricao: 'Diego: a verba extra de R$ 20 mil depende da diretoria financeira. Ana: lançamento confirmado para o dia 12.' }] },
            vaga: { name: 'Descrição de vaga (fraco)',
                t: 'Faça uma descrição de vaga de {{cargo}} pra empresa {{x}}. Requisitos {{req}}.',
                v: [{ cargo: 'analista financeiro', x: 'Exemplo S.A.', req: 'Excel avançado, 3 anos de experiência' },
                    { cargo: 'recepcionista', x: 'Clínica Exemplo', req: '' }] }
        };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="ia-stage">' +
                '<h4>Modelo (edite à vontade; variáveis entre chaves duplas)</h4><textarea class="ia-ta" id="md-t" style="min-height:210px"></textarea>' +
                '<h4>Preencha as variáveis</h4><div id="md-f" style="display:grid;gap:8px"></div>' +
                '<h4>Prompt pronto para colar</h4><div class="prompt-card pc-prompt" style="margin:0"><div class="pc-head"><span><i class="fa-solid fa-keyboard"></i> Prompt</span><button type="button" class="pc-copy" id="md-copy"><i class="fa-regular fa-copy"></i> Copiar</button></div><pre><code id="md-out-p"></code></pre></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Modelos de partida</label><select id="md-pre">' + Object.keys(PRE).map(k => '<option value="' + k + '">' + PRE[k].name + '</option>').join('') + '</select></div>' +
                '<div class="ia-btns"><button class="btn" id="md-swap"><i class="fa-solid fa-shuffle"></i> outro exemplo de uso</button></div>' +
                '<div class="ctl"><label>Verificação do modelo</label><div class="ia-meter"><div id="md-bar"></div></div></div>' +
                '<ul class="ia-check" id="md-chk"></ul>' +
                '<div class="readout" id="md-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Um modelo de equipe separa o que é <b>fixo</b> (tarefa, regras, formato) do que <b>muda</b> a cada uso (as variáveis). Assim, qualquer colega obtém respostas parecidas, e quando alguém melhora o modelo, todos ganham. Texto colado (reclamação, transcrição, documento) vai entre <b>delimitadores</b>, como linhas de traços ou aspas triplas, para a IA não confundir o material com as instruções.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Abra "Descrição de vaga (fraco)" e corrija o modelo até a verificação ficar verde: renomeie {{x}}, acrescente formato e limites (como linguagem inclusiva e não pedir dados como idade ou estado civil). Depois clique em "outro exemplo de uso" para ver o mesmo modelo servindo outro caso. A verificação procura palavras e padrões: é uma lista de lembretes, não uma garantia.</div>' +
            '</div>';
        const S = k => $('#md-' + k, root);
        let set = 0, vals = {};
        const varsOf = t => { const out = []; (t.match(/\{\{\s*([\wÀ-ÿ-]+)\s*\}\}/g) || []).forEach(m => { const n = m.replace(/[{}\s]/g, ''); if (!out.includes(n)) out.push(n); }); return out; };
        const LONG = /texto|reclama|transcri|document|ata|email|e-mail|conteudo|conteúdo|anota|mensagem|contrato/i;
        function load() { const p = PRE[S('pre').value]; S('t').value = p.t; set = 0; vals = Object.assign({}, p.v[0]); fields(); draw(); }
        function fields() {
            const vs = varsOf(S('t').value);
            S('f').innerHTML = vs.map(n => '<label style="display:grid;gap:4px;font-size:.8rem;color:var(--muted)"><span style="font-family:var(--mono);color:var(--indigo-t)">{{' + esc(n) + '}}</span>' +
                (LONG.test(n) ? '<textarea class="ia-ta" data-v="' + esc(n) + '" style="min-height:64px">' + esc(vals[n] || '') + '</textarea>' : '<input class="ia-ta" data-v="' + esc(n) + '" style="min-height:0;padding:7px 10px" value="' + esc(vals[n] || '') + '">') + '</label>').join('') || '<p class="ia-small" style="margin:0">Nenhuma variável. Escreva {{nome}} no modelo para criar uma.</p>';
        }
        function delimited(t, n) {
            const lines = t.split('\n'), i = lines.findIndex(l => l.includes('{{' + n + '}}'));
            if (i < 0) return false;
            const isD = l => /^\s*(---+|"""|```|<\/?[\w-]+>)\s*$/.test(l);
            let a = false, b = false; for (let k = i - 1; k >= 0; k--) if (isD(lines[k])) { a = true; break; } for (let k = i + 1; k < lines.length; k++) if (isD(lines[k])) { b = true; break; }
            return a && b;
        }
        function draw() {
            const t = S('t').value, vs = varsOf(t);
            $$('[data-v]', S('f')).forEach(el => { vals[el.dataset.v] = el.value; });
            const filled = t.replace(/\{\{\s*([\wÀ-ÿ-]+)\s*\}\}/g, (m, n) => (vals[n] && vals[n].trim()) ? vals[n] : '[' + n.toUpperCase() + ' FALTANDO]');
            S('out-p').textContent = filled;
            const first = (t.split('\n').find(l => l.trim()) || '');
            const longVars = vs.filter(n => LONG.test(n));
            const C = [
                ['Tarefa clara na primeira linha', /\b(escrev|resum|cri[ae]|list|respond|revis|analis|extra[ií]|redi[gj]|mont|faça|você vai)/i.test(first)],
                ['Texto colado entre delimitadores', longVars.length ? longVars.every(n => delimited(t, n)) : null],
                ['Formato ou tamanho definido', /lista|tabela|tópicos|palavras|linhas|parágrafo|formato/i.test(t)],
                ['Limites ("não", "apenas", "use só")', /\bnão\b|apenas|somente|use só|evite|nunca/i.test(t)],
                ['Variáveis com nomes claros', vs.length ? vs.every(n => n.length >= 3 && !/^(x|y|var\d*|campo\d*)$/i.test(n)) : null],
                ['Todas as variáveis preenchidas', vs.length ? vs.every(n => vals[n] && vals[n].trim()) : null],
                ['Sem dados pessoais fixos no modelo', !/\d{3}\.\d{3}\.\d{3}-\d{2}|[\w.]+@[\w.]+\.\w+|\(\d{2}\)\s?\d{4,5}-\d{4}/.test(t)]
            ].filter(c => c[1] !== null);
            const ok = C.filter(c => c[1]).length, f = ok / C.length;
            S('chk').innerHTML = C.map(c => '<li><i class="fa-solid ' + (c[1] ? 'fa-circle-check ok' : 'fa-circle-xmark" style="color:var(--red)') + '"></i><span>' + c[0] + '</span></li>').join('');
            const bar = S('bar'); bar.style.width = Math.round(8 + 92 * f) + '%'; bar.style.background = f < 0.5 ? 'var(--red)' : f < 0.85 ? 'var(--amber)' : 'var(--green)';
            S('out').innerHTML = cell('Variáveis', vs.length ? vs.map(n => '{{' + n + '}}').join(' ') : 'nenhuma', true) + cell('Itens ok', ok + ' de ' + C.length) + cell('Prompt pronto', words(esc(filled)) + ' palavras');
        }
        S('pre').addEventListener('change', load);
        S('t').addEventListener('input', () => { fields(); draw(); });
        S('f').addEventListener('input', draw);
        S('swap').addEventListener('click', () => { const p = PRE[S('pre').value]; set = (set + 1) % p.v.length; vals = Object.assign({}, p.v[set]); fields(); draw(); });
        S('copy').addEventListener('click', () => { const b = S('copy'); if (navigator.clipboard) navigator.clipboard.writeText(S('out-p').textContent).then(() => { b.innerHTML = '<i class="fa-solid fa-check"></i> Copiado'; setTimeout(() => { b.innerHTML = '<i class="fa-regular fa-copy"></i> Copiar'; }, 1500); }, () => {}); });
        load();
        return () => draw();
    }

    /* =====================================================================
       6. PODE COLAR? (classificar informações por ferramenta)
       ===================================================================== */
    function initSigilo(root) {
        const DEST = [['pessoal', 'Assistente pessoal', 'fa-user', 'var(--sky)'], ['aprovada', 'Ferramenta aprovada pela empresa', 'fa-building-shield', 'var(--green)'], ['nenhuma', 'Nenhuma IA (ou só anonimizado)', 'fa-ban', 'var(--red)']];
        const CARDS = [
            ['Texto já publicado no site da empresa, para reescrever em tom mais leve', 'pessoal', 'É público. Mesmo assim, siga a regra da empresa sobre quais ferramentas usar.'],
            ['Dúvida sobre como fazer um PROCV, sem colar dados', 'pessoal', 'Não há informação da empresa, só uma dúvida técnica.'],
            ['Planilha com os salários da equipe, para fazer um gráfico', 'nenhuma', 'Dados pessoais e sigilosos. Faça o gráfico na própria planilha ou use apenas totais por faixa, sem nomes, numa ferramenta aprovada.'],
            ['Contrato com um cliente, com nomes e valores, para resumir as obrigações', 'aprovada', 'Informação confidencial: só em ferramenta com contrato corporativo, controle de acesso e sem uso dos dados para treinamento.'],
            ['Ata de reunião sobre demissões que ainda não foram comunicadas', 'nenhuma', 'Informação restrita e com alto risco para pessoas. Nem em ferramenta aprovada, a não ser que a política diga explicitamente que pode.'],
            ['Trecho do código-fonte do produto, para achar um erro', 'aprovada', 'Código é propriedade da empresa e pode conter chaves e segredos. Use a ferramenta de código aprovada e nunca cole senhas ou chaves.'],
            ['Relatório interno de vendas do trimestre, para resumir', 'aprovada', 'Uso interno: ferramenta aprovada. Num assistente pessoal, os números estratégicos sairiam da empresa.'],
            ['Lista de clientes com CPF e telefone, para separar por cidade', 'nenhuma', 'Dados pessoais de terceiros, protegidos pela LGPD. Separe por cidade com um filtro na própria planilha.'],
            ['E-mail de reclamação de um cliente, com nome e número do pedido, para rascunhar a resposta', 'aprovada', 'Tem dados pessoais. Na ferramenta aprovada, pode. Se só tiver um assistente pessoal, troque nome e pedido por [CLIENTE] e [PEDIDO].'],
            ['Rascunho de post para o perfil da empresa, sem números internos', 'pessoal', 'Será público e não tem dados internos. Ainda assim, revise antes de publicar.']
        ];
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="ia-stage"><h4>Para onde pode ir cada informação?</h4><div id="sg-list" style="display:grid;gap:10px"></div></div>' +
              '<div class="lab-side">' +
                '<p class="ia-small" style="margin:0">Para cada item, escolha onde ele poderia ser usado. Considere uma empresa com política típica: um assistente corporativo aprovado e a orientação de não usar contas pessoais para dados internos.</p>' +
                '<div class="ia-btns"><button class="btn primary" id="sg-check"><i class="fa-solid fa-building-shield"></i> conferir</button><button class="btn" id="sg-reset"><i class="fa-solid fa-rotate-left"></i> recomeçar</button></div>' +
                '<div class="readout" id="sg-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> A pergunta não é "posso usar IA?", e sim "<b>com esta informação, nesta ferramenta</b>?". Contas pessoais e gratuitas podem guardar conversas e, conforme as configurações, usá-las para treinar modelos. Ferramentas contratadas pela empresa costumam ter regras de sigilo e controle de acesso. E há informações que não deveriam sair de onde estão.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Responda tudo antes de conferir. Os gabaritos seguem uma política típica; a da sua empresa manda. Se ela não existe ou você não sabe qual é, isso já é um achado: veja o capítulo 11.</div>' +
            '</div>';
        const S = k => $('#sg-' + k, root);
        let ans = {}, checked = false;
        function draw() {
            S('list').innerHTML = CARDS.map((c, i) => {
                const a = ans[i], right = checked && a === c[1], wrong = checked && a && a !== c[1], miss = checked && !a;
                return '<div class="ia-box" style="padding:10px 12px;' + (right ? 'border-color:var(--green)' : wrong || miss ? 'border-color:var(--red)' : '') + '"><div style="font-weight:600;color:var(--text);margin-bottom:8px">' + esc(c[0]) + '</div><div class="ia-pills">' +
                    DEST.map(d => '<button type="button" class="ia-pill' + (a === d[0] ? ' on' : '') + '" data-i="' + i + '" data-d="' + d[0] + '" style="--c:' + d[3] + '"' + (checked ? ' disabled' : '') + '><i class="fa-solid ' + d[2] + '"></i>' + d[1] + '</button>').join('') + '</div>' +
                    (checked ? '<p class="ia-small" style="margin:8px 0 0"><b style="color:' + (right ? 'var(--green)' : 'var(--red)') + '">' + (right ? 'Isso.' : 'Melhor: ' + DEST.find(d => d[0] === c[1])[1].toLowerCase() + '.') + '</b> ' + esc(c[2]) + '</p>' : '') + '</div>';
            }).join('');
            const n = Object.keys(ans).length, ok = CARDS.filter((c, i) => ans[i] === c[1]).length;
            const risky = CARDS.filter((c, i) => c[1] === 'nenhuma' && ans[i] && ans[i] !== 'nenhuma').length + CARDS.filter((c, i) => c[1] === 'aprovada' && ans[i] === 'pessoal').length;
            S('out').innerHTML = cell('Respondidos', n + ' de ' + CARDS.length) + (checked ? cell('Acertos', ok + ' de ' + CARDS.length) + cell('Escolhas arriscadas', risky) +
                cell('Leitura', risky ? 'algumas informações iriam para um lugar menos protegido do que deveriam' : ok === CARDS.length ? 'tudo no lugar certo' : 'sem riscos, mas às vezes mais restritivo que o necessário', true) : cell('Dica', 'pense em quem poderia ser prejudicado se o texto vazasse', true));
        }
        S('list').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b || checked) return; ans[+b.dataset.i] = b.dataset.d; draw(); });
        S('check').addEventListener('click', () => { checked = true; draw(); });
        S('reset').addEventListener('click', () => { ans = {}; checked = false; draw(); });
        draw();
        return () => draw();
    }

    return { init: { email: initEmail, resumo: initResumo, documento: initDocumento, planilha: initPlanilha, modelo: initModelo, sigilo: initSigilo } };
})();
