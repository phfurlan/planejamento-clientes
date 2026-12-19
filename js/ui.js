/* ==========================================================
   ui.js — pecinhas de tela usadas por todos os perfis
   (campos, listas, gráficos). Não tem regra de negócio.
   ========================================================== */
(function () {
  'use strict';
  const C = window.CALC;
  const U = window.U = { S: null, fns: {}, ui: {} };

  const esc = U.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Lê e grava valores no estado usando um "caminho" (ex.: "fi.fixos.0.v") */
  U.get = (p, o) => { let x = o || U.S; for (const k of p.split('.')) { if (x == null) return ''; x = x[k]; } return x == null ? '' : x; };
  U.set = (p, v) => {
    const ks = p.split('.'); let x = U.S;
    for (let i = 0; i < ks.length - 1; i++) {
      const k = ks[i];
      if (x[k] == null || typeof x[k] !== 'object') x[k] = /^\d+$/.test(ks[i + 1]) ? [] : {};
      x = x[k];
    }
    x[ks[ks.length - 1]] = v;
  };
  U.uid = () => Math.random().toString(36).slice(2, 9);

  /* ---------- Campos ---------- */
  // t: 't' texto | 'n' número | 'area' texto longo | 'date' | 'sel' lista (opts)
  U.f = (path, label, o) => {
    o = o || {};
    const v = U.get(path), id = 'f_' + path.replace(/\W/g, '_');
    let inner;
    if (o.t === 'area') inner = `<textarea id="${id}" data-k="${path}" rows="${o.rows || 3}" placeholder="${esc(o.ph || '')}">${esc(v)}</textarea>`;
    else if (o.t === 'sel') {
      inner = `<select id="${id}" data-k="${path}">` + (o.opts || []).map(op => {
        const ov = typeof op === 'object' ? op.v : op, ot = typeof op === 'object' ? op.t : op;
        return `<option value="${esc(ov)}"${String(ov) === String(v) ? ' selected' : ''}>${esc(ot)}</option>`;
      }).join('') + '</select>';
    } else {
      const num = o.t === 'n';
      inner = `<input id="${id}" data-k="${path}" data-t="${o.t || 't'}" type="${o.t === 'date' ? 'date' : 'text'}"${num ? ' inputmode="decimal" autocomplete="off"' : ''}${o.list ? ` list="${o.list}"` : ''} value="${esc(v)}" placeholder="${esc(o.ph || (num ? '0' : ''))}">`;
    }
    return `<div class="campo ${o.cls || ''}"><label for="${id}">${esc(label)}${o.un ? ` <small>(${esc(o.un)})</small>` : ''}</label>${inner}${o.hint ? `<small class="dica">${esc(o.hint)}</small>` : ''}</div>`;
  };
  U.chk = (path, label, cls) => `<label class="chk ${cls || ''}"><input type="checkbox" data-k="${path}" data-t="b"${U.get(path) === true ? ' checked' : ''}><span>${esc(label)}</span></label>`;
  // campo solto, para dentro de tabelas
  U.cel = (path, aria, o) => {
    o = o || {};
    return `<input class="cel" data-k="${path}" data-t="${o.t || 't'}" type="text"${o.t === 'n' ? ' inputmode="decimal" autocomplete="off"' : ''} value="${esc(U.get(path))}" aria-label="${esc(aria)}" placeholder="${esc(o.ph || '')}">`;
  };
  U.linha = (...x) => `<div class="linha">${x.join('')}</div>`;
  U.bloco = (titulo, html, aberto) => `<details class="bloco"${aberto === false ? '' : ' open'}><summary>${titulo}</summary><div class="corpo-bloco">${html}</div></details>`;
  U.aviso = (html, cls) => `<div class="aviso ${cls || ''}">${html}</div>`;
  U.out = (id, cls) => `<div class="res ${cls || ''}" data-out="${esc(id)}" aria-live="polite"></div>`;
  U.o = id => `<b data-out="${esc(id)}">—</b>`;
  U.btn = (label, attrs, cls) => `<button type="button" class="btn ${cls || ''}" ${attrs}>${label}</button>`;
  U.push = (path, v, label, cls) => U.btn(label, `data-a="push" data-p="${path}" data-v="${esc(JSON.stringify(v))}"`, cls || 'sec');
  U.del = (path, i, label) => `<button type="button" class="btn-x" data-a="del" data-p="${path}" data-i="${i}" aria-label="${esc(label || 'Remover')}" title="${esc(label || 'Remover')}">✕</button>`;
  U.fn = (nome, label, extra, cls) => `<button type="button" class="btn ${cls || 'sec'}" data-a="fn" data-f="${nome}" ${extra || ''}>${label}</button>`;
  U.chip = (nome, label, extra) => `<button type="button" class="chip" data-a="fn" data-f="${nome}" ${extra || ''}>+ ${esc(label)}</button>`;

  /* ---------- Lista "nome + valor em R$" com total ---------- */
  U.lv = (path, titulo, o) => {
    o = o || {};
    const L = U.get(path) || [];
    const rows = L.map((r, i) => `<div class="lv-row">${U.cel(path + '.' + i + '.n', 'Nome', { ph: o.phN || 'Descrição' })}${U.cel(path + '.' + i + '.v', 'Valor em reais', { t: 'n', ph: '0,00' })}${U.del(path, i)}</div>`).join('');
    return `<div class="lv"><h4>${esc(titulo)}</h4>${rows}${U.push(path, { n: '', v: '' }, '+ Adicionar linha')}<div class="total">Total: <b data-out="tot-${path}">—</b></div></div>`;
  };
  U.soma = path => (U.get(path) || []).reduce((s, r) => s + C.n0(r.v), 0);
  U.totais = paths => { const o = {}; paths.forEach(p => { o['tot-' + p] = C.brl(U.soma(p)); }); return o; };
  U.seedLv = (S, path, nomes) => { U.S = S; if (!Array.isArray(U.get(path)) || !U.get(path).length) U.set(path, nomes.map(n => ({ n, v: '' }))); };

  /* ---------- Checklist com contador ---------- */
  U.checklist = (path, itens, id) => `<div class="lista-chk">${itens.map((t, i) => U.chk(path + '.' + i, t)).join('')}</div><div class="res" data-out="${id}"></div>`;
  U.contaChk = (path, n) => { let c = 0; for (let i = 0; i < n; i++) if (U.get(path + '.' + i) === true) c++; return c; };

  /* ---------- Semáforo e gráfico de barras em SVG ---------- */
  U.sem = p => { const s = C.semaforo(p); const t = { verde: 'Verde', amarelo: 'Amarelo', vermelho: 'Vermelho' }[s]; return s ? `<span class="sem ${s}">● ${t}</span>` : '<span class="sem">—</span>'; };
  U.barras = (valores, rotulos, titulo) => {
    const W = 640, H = 190, pad = 28, n = valores.length, bw = (W - pad * 2) / n;
    const max = Math.max(120, ...valores.filter(C.ok));
    const y = v => H - 30 - (v / max) * (H - 60);
    let g = `<line x1="${pad}" x2="${W - pad}" y1="${y(100)}" y2="${y(100)}" stroke="#333" stroke-dasharray="4 3"/><text x="${W - pad}" y="${y(100) - 4}" font-size="11" text-anchor="end" fill="#333">meta 100%</text>`;
    valores.forEach((v, i) => {
      const x = pad + i * bw + bw * 0.15, w = bw * 0.7;
      if (C.ok(v)) {
        const cor = { verde: '#1b7f3b', amarelo: '#d9a400', vermelho: '#c0392b' }[C.semaforo(v)];
        g += `<rect x="${x}" y="${y(v)}" width="${w}" height="${H - 30 - y(v)}" fill="${cor}" rx="3"/><text x="${x + w / 2}" y="${y(v) - 4}" font-size="11" text-anchor="middle" fill="#111">${Math.round(v)}%</text>`;
      }
      g += `<text x="${x + w / 2}" y="${H - 12}" font-size="11" text-anchor="middle" fill="#333">${rotulos[i]}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(titulo || 'Gráfico de barras')}" class="grafico">${g}</svg>`;
  };

  /* ---------- Atalhos para montar exemplos ---------- */
  U.sw = (lista, nTop) => lista.map((t, i) => ({ t, top: i < (nTop == null ? 2 : nTop) }));
  U.garg = (lista, nSel) => lista.map((t, i) => ({ t, sel: i < (nSel == null ? 2 : nSel) }));
  U.meta = o => Object.assign({ id: U.uid(), tipo: 'Marketing', titulo: '', esp: '', ind: '', un: '', at: '', mt: '', dir: 'max', atg: '', rel: '', gargalo: '', prazo: '', ac: '', mensal: [] }, o);
  U.ac = (oque, porque, quem, onde, quando, como, quanto, status, p30) => ({ id: U.uid(), oque, porque, quem, onde, quando, como, quanto, status: status || 'A fazer', p30: !!p30 });


  /* ---------- Despesas por categoria (usado na etapa Finanças de todos os perfis) ---------- */
  U.despesas = (cats) => {
    let L = U.get('fi.dsp');
    if (!Array.isArray(L) || !L.length) { U.set('fi.dsp', cats.map(n => ({ n, v: '', ant: '', obs: '' }))); L = U.get('fi.dsp'); }
    const rows = L.map((r, i) => `<tr><td>${U.cel('fi.dsp.' + i + '.n', 'Categoria')}</td><td>${U.cel('fi.dsp.' + i + '.v', 'Valor deste mês', { t: 'n', ph: '0,00' })}</td><td>${U.cel('fi.dsp.' + i + '.ant', 'Valor do mês anterior', { t: 'n', ph: '0,00' })}</td><td data-out="dpp-${i}">—</td><td data-out="dpv-${i}">—</td><td>${U.cel('fi.dsp.' + i + '.obs', 'Possível problema', { ph: 'Ex.: subiu, dá p/ negociar?' })}</td><td>${U.del('fi.dsp', i)}</td></tr>`).join('');
    return U.bloco('Despesas por categoria (para achar onde está o problema)',
      U.aviso('Liste <b>todas as despesas do mês, por categoria</b> (olhe extrato, notas e caderno). O site mostra o peso de cada uma na receita e destaca as <b>3 maiores</b>. Use o mês anterior para ver o que <b>subiu</b>. <small>Esta lista é para o retrato geral; não some com os custos fixos acima.</small>') +
      U.f('fi.dspReceita', 'Receita total do mês (um único valor)', { t: 'n', un: 'R$', cls: 'curto', ph: 'Ex.: 38.000,00', hint: 'Se deixar vazio, usa a receita calculada nesta etapa.' }) +
      `<div class="tab-rol"><table class="tab-dados"><thead><tr><th>Categoria</th><th>Este mês (R$)</th><th>Mês anterior (R$)</th><th>% da receita</th><th>Variação</th><th>Possível problema / ideia</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` +
      `<div class="barra-acao">${U.push('fi.dsp', { n: '', v: '', ant: '', obs: '' }, '+ Categoria')}</div>` + U.out('dsp') +
      '<p class="dica">Perguntas para cada categoria grande: está proporcional ao faturamento? Dá para negociar ou trocar de fornecedor? Está pago por algo que não uso? Tem gasto pessoal misturado?</p>');
  };
  // receita = faturamento/receita do mês (número) usada como base dos percentuais
  U.despesasCalc = (S, receita) => {
    const L = (S.fi && S.fi.dsp) || [], o = {};
    if (C.tem(S.fi && S.fi.dspReceita)) receita = C.num(S.fi.dspReceita);
    const total = L.reduce((t, r) => t + C.n0(r.v), 0), totalAnt = L.reduce((t, r) => t + C.n0(r.ant), 0);
    const top = L.map((r, i) => ({ i, v: C.n0(r.v) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 3).map(x => x.i);
    L.forEach((r, i) => {
      const v = C.n0(r.v), ant = C.n0(r.ant), pr = C.ok(receita) && receita > 0 ? v / receita * 100 : NaN;
      o['dpp-' + i] = C.ok(pr) && v > 0 ? (top.includes(i) ? '<b class="sem vermelho">▲ ' + C.pct(pr) + '</b>' : C.pct(pr)) : '—';
      const var_ = ant > 0 && v > 0 ? (v - ant) / ant * 100 : NaN;
      o['dpv-' + i] = C.ok(var_) ? `<span class="sem ${var_ > 0 ? 'vermelho' : 'verde'}">${var_ > 0 ? '↑' : '↓'} ${C.fmt(Math.abs(var_), 1)}%</span>` : '—';
    });
    let h = `<p>Total de despesas: <b>${C.brl(total)}</b>${totalAnt > 0 ? ' (mês anterior: ' + C.brl(totalAnt) + ')' : ''}`;
    if (C.ok(receita) && receita > 0) h += ` · Receita/faturamento: <b>${C.brl(receita)}</b> · Despesas = <b>${C.pct(total / receita * 100)}</b> da receita · Sobra: <b>${C.brl(receita - total)}</b>`;
    h += '</p>';
    if (top.length) h += `<p class="frase">Onde mais pesa: ${top.map(i => (L[i].n || 'categoria ' + (i + 1)) + (C.ok(receita) && receita > 0 ? ' (' + C.pct(C.n0(L[i].v) / receita * 100) + ')' : '')).join(', ')}.</p>`;
    const subiu = L.filter(r => C.n0(r.ant) > 0 && C.n0(r.v) > C.n0(r.ant)).sort((a, b) => (C.n0(b.v) - C.n0(b.ant)) - (C.n0(a.v) - C.n0(a.ant))).slice(0, 3);
    if (subiu.length) h += `<div class="msg-info">Subiu mais que no mês anterior: ${subiu.map(r => (r.n || 'categoria') + ' (+' + C.brl(C.n0(r.v) - C.n0(r.ant)) + ')').join('; ')}.</div>`;
    if (C.ok(receita) && receita > 0 && total > receita) h += '<div class="msg-alerta">⚠ As despesas estão maiores que a receita do mês.</div>';
    o.dsp = total > 0 ? h : '';
    return o;
  };

  /* ---------- Atualiza os resultados na tela (elementos com data-out) ---------- */
  U.aplica = o => {
    document.querySelectorAll('[data-out]').forEach(el => {
      const k = el.getAttribute('data-out');
      if (Object.prototype.hasOwnProperty.call(o, k)) el.innerHTML = o[k];
    });
  };
})();
