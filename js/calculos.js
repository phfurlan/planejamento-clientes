/* ==========================================================
   calculos.js — todas as contas do site (funções puras).
   Funciona no navegador (window.CALC) e no Node (para testes).
   Regra geral: quando falta dado, a função devolve NaN e a tela mostra "—".
   ========================================================== */
(function (root) {
  'use strict';
  const C = {};

  /* ---------- Leitura e formatação de números (padrão brasileiro) ---------- */
  // Aceita "1.234,56", "1234,56", "1234.56", "R$ 10", "12%"; devolve NaN se vazio.
  C.num = function (v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    if (v == null) return NaN;
    let s = String(v).trim().replace(/R\$|%|\s/g, '');
    if (s === '') return NaN;
    if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    const n = parseFloat(s);
    return isFinite(n) ? n : NaN;
  };
  C.n0 = v => { const n = C.num(v); return isNaN(n) ? 0 : Math.max(0, n); }; // vazio vira 0; negativo vira 0
  C.tem = v => !isNaN(C.num(v));
  C.ok = n => typeof n === 'number' && isFinite(n);
  C.fmt = (n, d) => {
    if (!C.ok(n)) return '—';
    d = d == null ? 2 : d;
    return n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  C.brl = n => C.ok(n) ? 'R$ ' + C.fmt(n, 2) : '—';
  C.pct = (n, d) => C.ok(n) ? C.fmt(n, d == null ? 1 : d) + '%' : '—';
  C.int = n => C.ok(n) ? C.fmt(n, 0) : '—';
  C.div = (a, b) => (C.ok(a) && C.ok(b) && b !== 0) ? a / b : NaN;

  /* ---------- Semáforo: verde >= 100%, amarelo 70–99%, vermelho < 70% ---------- */
  C.semaforo = p => !C.ok(p) ? '' : (p >= 100 ? 'verde' : (p >= 70 ? 'amarelo' : 'vermelho'));
  // % atingido de uma meta. dir = 'max' (quanto maior melhor) ou 'min' (quanto menor melhor)
  C.atingido = function (real, meta, dir) {
    const r = C.num(real), m = C.num(meta);
    if (!C.ok(r) || !C.ok(m)) return NaN;
    if (dir === 'min') { if (r <= 0) return m <= 0 ? 100 : NaN; return m / r * 100; }
    return m === 0 ? NaN : r / m * 100;
  };

  /* ---------- Ponto de equilíbrio genérico ---------- */
  // fixo / (receita por unidade − custo variável por unidade)
  C.pontoEquilibrio = function (fixo, receitaUn, cvUn) {
    const m = receitaUn - (cvUn || 0);
    return (C.ok(fixo) && C.ok(m) && m > 0) ? fixo / m : NaN;
  };

  /* ---------- Funil (contatos → etapa 2 → etapa 3) ---------- */
  C.funil = function (a, b, c, meta, meses) {
    a = C.num(a); b = C.num(b); c = C.num(c);
    const t1 = C.div(b, a) * 100, t2 = C.div(c, b) * 100, tt = C.div(c, a) * 100;
    const r = { t1, t2, tt, necessario: NaN, porMes: NaN };
    const m = C.num(meta);
    if (C.ok(m) && C.ok(tt) && tt > 0) {
      r.necessario = m / (tt / 100);
      const ms = C.num(meses);
      if (C.ok(ms) && ms > 0) r.porMes = r.necessario / ms;
    }
    return r;
  };

  /* ---------- Desconto/promoção (farmácia) ---------- */
  // margens sobre o preço. aumento de volume = desconto / (margem − desconto)
  C.promo = function (p) {
    const preco = C.num(p.preco), custo = C.num(p.custo);
    let margem = (C.ok(preco) && C.ok(custo) && preco > 0) ? (preco - custo) / preco * 100 : C.num(p.margem);
    const desc = C.num(p.desc);
    const r = { margem, desc, novaMargem: NaN, aumento: NaN, nunca: false, ok: false };
    if (!C.ok(margem) || !C.ok(desc)) return r;
    r.ok = true;
    r.novaMargem = margem - desc === 0 ? 0 : (margem - desc) / (100 - desc) * 100; // margem sobre o novo preço
    if (desc >= margem) { r.nunca = true; return r; }
    r.aumento = desc / (margem - desc) * 100;
    return r;
  };

  /* ---------- Precificação por categoria (farmácia) ---------- */
  C.precoCategoria = function (p) {
    const custo = C.num(p.custo), d = C.n0(p.desp) / 100, i = C.n0(p.imp) / 100, m = C.n0(p.marg) / 100;
    const r = { min: NaN, sug: NaN };
    if (!C.ok(custo)) return r;
    if (1 - d - i > 0) r.min = custo / (1 - d - i);
    if (1 - d - i - m > 0) r.sug = custo / (1 - d - i - m);
    return r;
  };

  /* ---------- Casa de repouso ---------- */
  C.casaAtual = function (p) {
    const leitos = C.num(p.leitos), res = C.num(p.res), mens = C.num(p.mens), cv = C.n0(p.cv), fixo = C.num(p.fixo);
    const r = {};
    r.ocup = C.div(res, leitos) * 100;
    r.receita = C.ok(res) && C.ok(mens) ? res * mens : NaN;
    r.custoVar = C.ok(res) ? res * cv : NaN;
    r.lucro = C.ok(r.receita) && C.ok(fixo) ? r.receita - fixo - r.custoVar : NaN;
    r.margemRes = C.ok(mens) ? mens - cv : NaN;
    r.pe = C.pontoEquilibrio(fixo, mens, cv); // nº de residentes
    r.peOcup = C.div(r.pe, leitos) * 100;
    return r;
  };
  C.casaSim = function (p) {
    const a = C.casaAtual(p);
    const fixo = C.num(p.fixo), cv = C.n0(p.cv);
    const leitosN = C.num(p.leitosN), occN = C.num(p.occN), mensN = C.num(p.mensN);
    const alA = C.n0(p.aluguelA), alN = C.n0(p.aluguelN), equipe = C.n0(p.equipeAdd), invest = C.n0(p.invest), meses = C.n0(p.meses);
    const r = { atual: a, alertas: [] };
    r.resN = C.ok(leitosN) && C.ok(occN) ? leitosN * occN / 100 : NaN;
    r.receitaN = C.ok(r.resN) && C.ok(mensN) ? r.resN * mensN : NaN;
    r.fixoN = C.ok(fixo) ? fixo - alA + alN + equipe : NaN;
    r.lucroN = C.ok(r.receitaN) && C.ok(r.fixoN) ? r.receitaN - r.fixoN - r.resN * cv : NaN;
    r.ganho = C.ok(r.lucroN) && C.ok(a.lucro) ? r.lucroN - a.lucro : NaN;
    r.peN = C.pontoEquilibrio(r.fixoN, mensN, cv);
    r.invest = invest;
    r.payback = NaN;
    if (C.ok(r.ganho)) {
      if (r.ganho <= 0) r.alertas.push('Com estes números a mudança NÃO aumenta o lucro mensal. Revise mensalidade, custos ou ocupação.');
      else r.payback = meses + invest / r.ganho; // tempo para ocupar + tempo para recuperar o investimento
    }
    const res = C.num(p.res);
    r.novosPorMes = (C.ok(r.resN) && C.ok(res) && meses > 0) ? (r.resN - res) / meses : NaN;
    if (C.ok(occN) && occN > 90) r.alertas.push('Ocupação esperada acima de 90% é difícil de sustentar. Considere um cenário mais prudente.');
    if (C.ok(occN) && occN > 100) r.alertas.push('Ocupação não pode passar de 100%.');
    if (C.ok(r.novosPorMes) && r.novosPorMes > 0 && meses > 0) r.alertas.push('Isso exige ' + C.fmt(r.novosPorMes, 1) + ' novo(s) residente(s) por mês. Confira se o funil de captação sustenta esse ritmo.');
    if (C.ok(r.resN) && C.ok(res) && r.resN < res) r.alertas.push('O número de residentes projetado é menor que o atual.');
    return r;
  };

  /* ---------- Agência de viagens ---------- */
  C.agencia = function (p) {
    const vendas = C.num(p.vendas), ticket = C.num(p.ticket), com = C.n0(p.com), taxa = C.n0(p.taxa), fixo = C.num(p.fixo), meta = C.num(p.meta);
    const r = {};
    r.recVenda = C.ok(ticket) ? ticket * com / 100 + taxa : NaN; // receita da agência por venda
    r.giro = C.ok(vendas) && C.ok(ticket) ? vendas * ticket : NaN; // valor total dos pacotes (NÃO é receita)
    r.receita = C.ok(vendas) && C.ok(r.recVenda) ? vendas * r.recVenda : NaN;
    r.lucro = C.ok(r.receita) && C.ok(fixo) ? r.receita - fixo : NaN;
    r.peVendas = r.recVenda > 0 ? C.div(fixo, r.recVenda) : NaN;
    r.peValor = C.ok(r.peVendas) && C.ok(ticket) ? r.peVendas * ticket : NaN;
    r.vendasMeta = r.recVenda > 0 ? C.div(meta, r.recVenda) : NaN;
    r.extras = C.ok(r.vendasMeta) && C.ok(vendas) ? Math.max(0, r.vendasMeta - vendas) : NaN;
    r.giroMeta = C.ok(r.vendasMeta) && C.ok(ticket) ? r.vendasMeta * ticket : NaN;
    return r;
  };

  /* ---------- Studio de personal: grade semanal ---------- */
  // grade: objeto "dia-hora" -> 0 ocioso, 1 ocupado, 2 bloqueado
  C.grade = function (g, dias, horas) {
    let disp = 0, oc = 0;
    dias.forEach(d => horas.forEach(h => {
      const v = (g && g[d + '-' + h]) | 0;
      if (v === 2) return;
      disp++;
      if (v === 1) oc++;
    }));
    const ocio = disp - oc;
    return { disp, oc, ocio, taxa: disp > 0 ? oc / disp * 100 : NaN, ocioMes: ocio * 52 / 12, ocMes: oc * 52 / 12, dispMes: disp * 52 / 12 };
  };
  C.studio = function (p, gr) {
    const valorHora = C.num(p.valorHora), pct = C.n0(p.pctPreencher);
    const r = { gr };
    r.parada = C.ok(valorHora) ? gr.ocioMes * valorHora : NaN; // receita potencial parada por mês
    r.ganho = C.ok(r.parada) ? r.parada * pct / 100 : NaN;
    r.horasPreenchidas = gr.ocioMes * pct / 100;
    const alunos = C.num(p.alunos), mens = C.num(p.mens), saidas = C.num(p.saidas), cv = C.n0(p.cv), fixo = C.num(p.fixo);
    r.receita = C.ok(alunos) && C.ok(mens) ? alunos * mens : NaN;
    r.lucro = C.ok(r.receita) && C.ok(fixo) ? r.receita - fixo - alunos * cv : NaN;
    r.churn = C.div(saidas, alunos) * 100;
    r.pe = C.pontoEquilibrio(fixo, mens, cv);
    let meses = C.num(p.meses);
    if (!(C.ok(meses) && meses > 0) && C.ok(r.churn) && r.churn > 0) meses = 100 / r.churn;
    r.mesesPerm = C.ok(meses) && meses > 0 ? meses : NaN;
    r.ltv = C.ok(mens) && C.ok(r.mesesPerm) ? mens * r.mesesPerm : NaN;
    return r;
  };

  /* ---------- Lanchonete: ficha técnica ---------- */
  C.ficha = function (f) {
    let custoIng = 0;
    (f.ing || []).forEach(i => {
      const q = C.n0(i.q), pc = C.n0(i.pc), qc = C.n0(i.qc);
      let fc = C.num(i.fc); if (!C.ok(fc) || fc <= 0) fc = 1; // fator de correção (perda); 1 = sem perda
      if (qc > 0) custoIng += pc / qc * q * fc;
    });
    const extras = C.n0(f.extras), rend = C.num(f.rend), margem = C.num(f.margem), preco = C.num(f.preco), meta = C.num(f.cmvMeta);
    const r = { custoIng, custoTotal: custoIng + extras };
    r.porcao = C.ok(rend) && rend > 0 ? r.custoTotal / rend : NaN;
    r.sug = (C.ok(margem) && margem >= 0 && margem < 100 && C.ok(r.porcao)) ? r.porcao / (1 - margem / 100) : NaN;
    r.markup = C.div(r.sug, r.porcao);
    r.margemReal = (C.ok(preco) && preco > 0 && C.ok(r.porcao)) ? (preco - r.porcao) / preco * 100 : NaN;
    r.cmv = (C.ok(preco) && preco > 0 && C.ok(r.porcao)) ? r.porcao / preco * 100 : NaN;
    r.lucroUn = C.ok(preco) && C.ok(r.porcao) ? preco - r.porcao : NaN;
    r.alerta = C.ok(r.cmv) && C.ok(meta) && r.cmv > meta;
    return r;
  };
  // Engenharia de cardápio: itens [{nome, vendas, mu}] (mu = lucro em R$ por unidade)
  C.engenharia = function (itens) {
    const v = itens.filter(i => C.ok(i.vendas) && i.vendas > 0 && C.ok(i.mu));
    if (!v.length) return [];
    const totV = v.reduce((s, i) => s + i.vendas, 0);
    const limPop = 0.7 * totV / v.length;
    const margMed = v.reduce((s, i) => s + i.mu * i.vendas, 0) / totV;
    return v.map(i => {
      const pop = i.vendas >= limPop, mg = i.mu >= margMed;
      const grupo = pop && mg ? 'Estrela' : (pop ? 'Burro de carga' : (mg ? 'Quebra-cabeça' : 'Abacaxi'));
      return Object.assign({}, i, { pop, mg, grupo });
    });
  };
  C.ENG_TEXTO = {
    'Estrela': 'Vende bem e dá lucro: mantenha, destaque no cardápio e proteja a qualidade.',
    'Burro de carga': 'Vende muito, mas lucra pouco: tente reduzir custo ou subir o preço aos poucos.',
    'Quebra-cabeça': 'Dá lucro, mas vende pouco: divulgue, sugira no atendimento e ofereça em combos.',
    'Abacaxi': 'Vende pouco e lucra pouco: reformule a receita ou considere tirar do cardápio.'
  };
  C.lanchonete = function (p) {
    const fat = C.num(p.fat), cmv = C.num(p.cmv), taxas = C.n0(p.taxas), fixo = C.num(p.fixo), prolabore = C.n0(p.prolabore);
    const r = {};
    r.mcPct = C.ok(cmv) ? 100 - cmv - taxas : NaN;           // margem de contribuição em % do faturamento
    r.mc = C.ok(fat) && C.ok(r.mcPct) ? fat * r.mcPct / 100 : NaN;
    const fixoTot = C.ok(fixo) ? fixo + prolabore : NaN;
    r.fixoTot = fixoTot;
    r.pe = r.mcPct > 0 ? fixoTot / (r.mcPct / 100) : NaN;    // faturamento mínimo para empatar
    r.lucro = C.ok(r.mc) && C.ok(fixoTot) ? r.mc - fixoTot : NaN;
    r.folga = C.ok(fat) && C.ok(r.pe) ? (fat - r.pe) / fat * 100 : NaN;
    return r;
  };

  /* ---------- Farmácia: cenários da reforma tributária ---------- */
  // impacto em pontos percentuais de margem; devolve lucro estimado
  C.cenario = function (fat, margem, impacto) {
    fat = C.num(fat); margem = C.num(margem); impacto = C.num(impacto);
    if (!C.ok(fat) || !C.ok(margem) || !C.ok(impacto)) return { margem: NaN, lucro: NaN, dif: NaN };
    const m = margem + impacto, base = fat * margem / 100, l = fat * m / 100;
    return { margem: m, lucro: l, dif: l - base };
  };

  root.CALC = C;
  root.PERFIS = root.PERFIS || {};
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
