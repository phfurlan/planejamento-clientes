/* ==========================================================
   app.js — núcleo: estado, salvamento, navegação e as 10 etapas
   ========================================================== */
(function () {
  'use strict';
  const C = window.CALC, U = window.U, P = window.PERFIS, esc = U.esc;
  const ORDEM = ['casa-repouso', 'agencia-viagens', 'studio-personal', 'lanchonete', 'farmacia'];
  const CHAVE = id => 'pe-sebrae:' + id;
  const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const $ = s => document.querySelector(s);
  let perfil = null, passo = 1, timer = null;

  /* ---------------- Estado ---------------- */
  const ROTEIRO = {
    e1: ['Explicar o método e combinar horários', '1 · Perfil do negócio', '2 · Identidade estratégica (missão, visão, valores)', '3 · Análise SWOT (FOFA)', '4 · Cruzamento do SWOT', 'Fazer o backup do encontro'],
    e2: ['Rever o que foi feito no encontro 1', '5 · Diagnóstico de marketing', '6 · Diagnóstico financeiro', '7 · Metas SMART de marketing e finanças', 'Fazer o backup do encontro'],
    e3: ['Rever as metas do encontro 2', '8 · Plano de ação 5W2H', '9 · Indicadores e acompanhamento', '10 · Resumo final e entrega', 'Assinaturas e backup final']
  };
  function novoEstado(id) {
    const pf = P[id];
    const S = {
      v: 1, perfil: id, meta: { negocio: '', resp: '', exemplo: false }, p: {}, ident: {},
      swot: { F: [], W: [], O: [], T: [] }, cruz: {}, mk: {}, fi: {}, gm: [], gf: [], metas: [], acoes: [], notas: {}, fim: {},
      rot: { d1: '2026-12-14', d2: '', d3: '2026-12-21' }
    };
    ['e1', 'e2', 'e3'].forEach(e => {
      S.rot[e] = ROTEIRO[e].concat((pf.roteiroExtra && pf.roteiroExtra[e]) || []).map(t => ({ t, ok: false }));
    });
    U.S = S;
    if (pf.init) pf.init(S);
    return S;
  }
  const SEG = window.SEG;
  let ativo = null; // cliente desbloqueado nesta aba: { id, key, salt, iter }

  // junta dados prontos (exemplo ou dados do cliente) por cima de um estado novo
  function mescla(S, ex) {
    Object.keys(ex).forEach(k => {
      S[k] = (S[k] && typeof S[k] === 'object' && !Array.isArray(S[k]) && ex[k] && typeof ex[k] === 'object' && !Array.isArray(ex[k])) ? Object.assign(S[k], ex[k]) : ex[k];
    });
  }
  function envLocal(id) { try { return JSON.parse(localStorage.getItem(CHAVE(id))); } catch (e) { return null; } }
  async function carregaChave(id) {
    if (ativo && ativo.id === id) return ativo;
    try {
      const r = JSON.parse(sessionStorage.getItem('pe-key:' + id) || 'null'), env = envLocal(id);
      if (r && env && env.wraps) return { id, key: await SEG.importaChave(r.k), wraps: env.wraps, iter: env.iter };
    } catch (e) { /* sem chave guardada */ }
    return null;
  }
  async function guardaChave(c) {
    sessionStorage.setItem('pe-key:' + c.id, JSON.stringify({ k: await SEG.exportaChave(c.key) }));
    ativo = c;
  }
  // abre os dados do cliente com a chave desta aba (sem pedir senha de novo)
  async function abrir(id) {
    const c = await carregaChave(id); if (!c) return false;
    try { U.S = await SEG.decifrar(envLocal(id), c.key); ativo = c; return true; }
    catch (e) { sessionStorage.removeItem('pe-key:' + id); return false; }
  }
  // confere a senha (do cliente OU do administrador); na 1ª vez abre os dados prontos do site (criptografados)
  async function entrar(id, senha) {
    if (!SEG.disponivel) return 'Este navegador não permite a proteção por senha. Abra pelo endereço https do site.';
    const local = envLocal(id), pre = window.PRE && window.PRE[id];
    try {
      let S, c;
      if (local && local.wraps) {
        const dk = await SEG.abrirDK(local, senha);
        S = await SEG.decifrar(local, dk); c = { id, key: dk, wraps: local.wraps, iter: local.iter };
      } else {
        if (!pre) return 'Este cliente não tem dados carregados neste site.';
        const dk = await SEG.abrirDK(pre, senha);
        c = { id, key: dk, wraps: pre.wraps, iter: pre.iter };
        if (local && local.ct && local.salt) { // formato antigo (1ª versão): mantém os dados do aparelho
          try { S = await SEG.decifrar(local, await SEG.derivar(senha, local.salt, local.iter)); } catch (e) { S = null; }
        } else if (local && local.perfil && local.meta && !local.meta.exemplo) S = local; // dados sem senha: passa a proteger
        if (!S) { S = novoEstado(id); mescla(S, await SEG.decifrar(pre, dk)); }
      }
      U.S = S; await guardaChave(c); await gravar(); return null;
    } catch (e) { return 'Senha incorreta.'; }
  }
  async function gravar() {
    if (!U.S || !ativo || ativo.id !== U.S.perfil || U.S.meta.exemplo) return;
    localStorage.setItem(CHAVE(U.S.perfil), JSON.stringify(await SEG.cifrarDK(U.S, ativo.key, ativo.wraps, ativo.iter)));
  }
  function salva() {
    if (!U.S) return;
    const el = $('#salvo');
    if (U.S.meta.exemplo) { if (el) { el.textContent = 'Demonstração (não salva)'; el.className = 'salvo'; } atualizaProgresso(); return; }
    if (el) { el.textContent = 'Salvando…'; el.className = 'salvo'; }
    clearTimeout(timer);
    timer = setTimeout(() => {
      gravar().then(() => { if (el) { el.textContent = 'Salvo ✓'; el.className = 'salvo ok'; } atualizaProgresso(); })
        .catch(() => { if (el) { el.textContent = 'ERRO ao salvar! Faça backup.'; el.className = 'salvo erro'; } });
    }, 250);
  }
  function bloquear() {
    if (U.S) sessionStorage.removeItem('pe-key:' + U.S.perfil);
    ativo = null; U.S = null; location.hash = ''; rota();
  }

  /* ---------------- Verificações de "etapa pronta" ---------------- */
  U.problemasMeta = m => {
    const pr = [];
    if (String(m.esp || '').trim().length < 10) pr.push('faltou descrever o que exatamente (Específica)');
    if (!C.tem(m.mt)) pr.push('faltou o número da meta (Mensurável)');
    if (!C.tem(m.at)) pr.push('faltou o valor de hoje (ponto de partida)');
    if (String(m.atg || '').trim().length < 5) pr.push('faltou explicar por que é possível (Atingível)');
    if (String(m.rel || '').trim().length < 5) pr.push('faltou explicar por que importa (Relevante)');
    if (!m.prazo) pr.push('faltou o prazo (Temporal)');
    return pr;
  };
  const FEITO = {
    1: S => !!(S.meta.negocio && S.p.dor),
    2: S => !!(S.ident.missao && S.ident.visao),
    3: S => ['F', 'W', 'O', 'T'].every(q => S.swot[q].some(i => i.t)),
    4: S => Object.keys(S.cruz).some(k => (S.cruz[k] || []).some(Boolean)),
    5: S => S.gm.some(g => g.sel),
    6: S => S.gf.some(g => g.sel),
    7: S => S.metas.length >= 6 && S.metas.every(m => !U.problemasMeta(m).length),
    8: S => S.acoes.some(a => a.oque),
    9: S => S.metas.some(m => (m.mensal || []).some(C.tem)),
    10: S => !!S.fim.data
  };
  const NOMES = ['Roteiro', 'Perfil do negócio', 'Identidade', 'SWOT (FOFA)', 'Cruzamento', 'Marketing', 'Finanças', 'Metas SMART', 'Plano 5W2H', 'Indicadores', 'Resumo final'];
  const progresso = S => { let c = 0; for (let i = 1; i <= 10; i++) if (FEITO[i](S)) c++; return c * 10; };
  function atualizaProgresso() {
    const S = U.S; if (!S || !$('#barra')) return;
    const p = progresso(S);
    $('#barra').style.width = p + '%'; $('#pctTxt').textContent = p + '% preenchido';
    document.querySelectorAll('#menu button').forEach(b => { const n = +b.dataset.n; if (n > 0) b.classList.toggle('feito', FEITO[n](S)); });
  }

  /* ---------------- Navegação ---------------- */
  async function rota() {
    const h = location.hash.replace('#', '').split('/');
    if (h[0] && P[h[0]]) {
      const id = h[0];
      if (!(U.S && U.S.perfil === id)) { if (!(await abrir(id))) { telaSenha(id); return; } }
      perfil = P[id]; const n = parseInt(h[1], 10); passo = isNaN(n) ? 1 : Math.min(10, Math.max(0, n)); telaCliente();
    } else { U.S = null; perfil = null; await telaInicio(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', rota);
  const ir = n => { location.hash = '#' + perfil.id + '/' + n; };

  /* ---------------- Tela inicial ---------------- */
  async function telaInicio() {
    document.body.style.setProperty('--cor', '#1f3a5f'); document.body.style.setProperty('--clara', '#e8eef7');
    const cards = ORDEM.map(id => {
      const pf = P[id]; if (!pf) return '';
      return `<article class="card-perfil" style="--cor:${pf.cor};--clara:${pf.clara}">
        <div class="card-topo"><span class="ic" aria-hidden="true">${pf.icone}</span><div><h2>${esc(pf.nome)}</h2><p>${esc(pf.cidade)}</p></div></div>
        <div class="prog"><div id="pg_${id}" style="width:0"></div></div><p class="prog-t" id="pt_${id}">🔒 Protegido por senha</p>
        <div class="card-btns"><button class="btn" data-open="${id}">🔒 Abrir com senha</button></div>
      </article>`;
    }).join('');
    $('#app').innerHTML = `<header class="topo"><div class="topo-in"><div class="titulo">Planejamento Estratégico · Sebrae-SP</div></div></header>
      <main class="inicio"><h1>Escolha o cliente</h1>
      <p class="privacidade">🔒 <b>Cada cliente tem sua senha (e há uma senha de administrador). Os dados ficam só neste aparelho, criptografados.</b> Faça o backup ao final de cada encontro.</p>
      <div class="cards">${cards}</div>
      <details class="sugest"><summary>Ver exemplo fictício (demonstração — não salva nada)</summary><div class="card-btns">${ORDEM.map(id => `<button class="btn sec" data-exemplo="${id}">${P[id].icone} ${esc(P[id].nome)}</button>`).join('')}</div></details>
      <details class="sugest"><summary>🔑 Acesso do administrador (libera todos os clientes)</summary>
        <div class="campo" style="max-width:420px"><label for="senhaAdm">Senha de administrador</label><input id="senhaAdm" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
        <div class="card-btns"><button class="btn" id="btnAdm">Liberar todos</button></div><p id="msgAdm" class="msg-info" hidden></p></details>
      <div class="ferr"><button class="btn sec" id="impBtn">⬆ Importar backup</button></div>
      <p class="rodape">Consultoria Sebrae “Alcance melhores resultados com planejamento estratégico” · Ourinhos e Fartura/SP · Consultor: Paulo Henrique Furlan (PHCommerce)</p></main>`;
    for (const id of ORDEM) { // mostra o % só dos clientes já abertos nesta aba
      if (!sessionStorage.getItem('pe-key:' + id)) continue;
      try {
        const c = await carregaChave(id); const S = await SEG.decifrar(envLocal(id), c.key); const pr = progresso(S);
        const a = $('#pg_' + id), b = $('#pt_' + id); if (a && b) { a.style.width = pr + '%'; b.textContent = '🔓 Aberto · ' + pr + '% preenchido'; }
      } catch (e) { /* ignora */ }
    }
  }
  function telaSenha(id) {
    const pf = P[id];
    document.body.style.setProperty('--cor', pf.cor); document.body.style.setProperty('--clara', pf.clara);
    $('#app').innerHTML = `<header class="topo"><div class="topo-in"><button class="btn-casa" data-casa="1">← Início</button><div class="titulo">Planejamento Estratégico · Sebrae-SP</div></div></header>
      <main class="inicio"><article class="card-perfil" style="max-width:520px;margin:1.5rem auto">
        <div class="card-topo"><span class="ic" aria-hidden="true">${pf.icone}</span><div><h2>${esc(pf.nome)}</h2><p>🔒 Dados protegidos por senha</p></div></div>
        <div class="campo"><label for="senha">Senha deste cliente</label><input id="senha" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
        <div class="card-btns"><button class="btn" id="btnEntrar" data-id="${id}">Entrar</button></div>
        <p id="msgSenha" class="msg-alerta" hidden></p>
      </article></main>`;
    const i = $('#senha'); if (i) i.focus();
  }
  async function liberaTodos() {
    const i = $('#senhaAdm'), m = $('#msgAdm'), b = $('#btnAdm'); if (!i || !i.value) return;
    b.disabled = true; m.hidden = false; m.className = 'msg-info'; m.textContent = 'Verificando…';
    let n = 0; for (const id of ORDEM) { if (!(await entrar(id, i.value))) n++; }
    U.S = null; ativo = null;
    if (n) { await telaInicio(); } else { b.disabled = false; m.className = 'msg-alerta'; m.textContent = 'Senha de administrador incorreta.'; }
  }
  async function tentaEntrar(id) {
    const i = $('#senha'), m = $('#msgSenha'), b = $('#btnEntrar'); if (!i) return;
    b.disabled = true; m.hidden = false; m.className = 'msg-info'; m.textContent = 'Verificando…';
    const erro = await entrar(id, i.value);
    if (!erro) { rota(); return; }
    b.disabled = false; m.className = 'msg-alerta'; m.textContent = erro; i.select();
  }

  /* ---------------- Tela do cliente ---------------- */
  function telaCliente() {
    const S = U.S, pf = perfil;
    document.body.style.setProperty('--cor', pf.cor); document.body.style.setProperty('--clara', pf.clara);
    const menu = NOMES.map((t, n) => `<button type="button" data-n="${n}" class="${n === passo ? 'ativo' : ''}${n > 0 && FEITO[n](S) ? ' feito' : ''}">${n === 0 ? '📅 ' : n + '. '}${t}</button>`).join('');
    $('#app').innerHTML = `<header class="topo"><div class="topo-in"><button class="btn-casa" data-casa="1">← Início</button><div class="titulo">Planejamento Estratégico · Sebrae-SP</div><button class="btn-casa" data-bloquear="1">🔒 Bloquear</button></div></header>
      <div class="cli-bar"><span aria-hidden="true">${pf.icone}</span> <b>${esc(S.meta.negocio || pf.nome)}</b> <span class="peq">· ${esc(pf.nome)} · ${esc(pf.cidade)}</span></div>
      ${S.meta.exemplo ? `<div class="faixa-exemplo">⚠ EXEMPLO FICTÍCIO — dados inventados só para demonstração (nada é salvo). <button class="btn sec peq-btn" data-limpa-ex="1">Sair do exemplo</button></div>` : ''}
      <div class="progresso"><div class="prog"><div id="barra" style="width:0"></div></div><span id="pctTxt"></span></div>
      <div class="layout"><nav id="menu" class="menu" aria-label="Etapas">${menu}</nav>
      <main id="conteudo" class="conteudo"></main></div>
      <div class="ferr"><button class="btn sec" data-ferr="bk">⬇ Exportar backup (.json)</button><button class="btn sec" data-ferr="imp">⬆ Importar backup</button><button class="btn sec" data-ferr="print">🖨 Imprimir / Salvar PDF</button><button class="btn sec" data-ferr="zap">💬 Compartilhar resumo no WhatsApp</button><button class="btn perigo" data-ferr="limpa">🗑 Limpar este cliente</button></div>`;
    renderPasso();
    const ativo = $('#menu .ativo'); if (ativo && ativo.scrollIntoView) ativo.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  function renderPasso(manterRolagem) {
    const y = window.scrollY;
    const S = U.S;
    let h = '';
    const R = [rRoteiro, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10][passo];
    h += `<h1>${passo === 0 ? 'Roteiro dos 3 encontros' : passo + '. ' + NOMES[passo]}</h1>` + R();
    if (passo > 0 && passo < 10) h += `<section class="notas">${U.f('notas.' + passo, 'Anotações do consultor (não saem na impressão)', { t: 'area', rows: 3, ph: 'Escreva aqui o que for importante desta etapa…' })}</section>`;
    h += `<div class="nav-rodape">${passo > 0 ? `<button class="btn sec" data-go="${passo - 1}">← Anterior</button>` : '<span></span>'}${passo < 10 ? `<button class="btn" data-go="${passo + 1}">Próxima →</button>` : ''}</div>`;
    $('#conteudo').innerHTML = h;
    calcula(); atualizaProgresso();
    if (manterRolagem) window.scrollTo(0, y);
  }
  function calcula() {
    const S = U.S; let o = {};
    if (passo === 5 && perfil.mkt.calc) o = perfil.mkt.calc(S);
    if (passo === 6 && perfil.fin.calc) o = perfil.fin.calc(S);
    if (passo === 7) o = calcMetas(S);
    if (passo === 9) o = calcInd(S);
    if (passo === 3) o = calcSwot(S);
    U.aplica(o);
  }

  /* ---------------- Etapa 0: Roteiro ---------------- */
  function rRoteiro() {
    const S = U.S;
    const bloco = (e, n, titulo, datas) => `<section class="cartao"><h2>Encontro ${n} (≈4h) — ${titulo}</h2>
      ${U.f('rot.d' + n, 'Data do encontro', { t: 'date', cls: 'curto' })}
      ${S.rot[e].map((it, i) => `<div class="rot-item"><label class="chk"><input type="checkbox" data-k="rot.${e}.${i}.ok" data-t="b"${it.ok ? ' checked' : ''}><span class="sr">Feito</span></label>${U.cel('rot.' + e + '.' + i + '.t', 'Item do roteiro')}${U.del('rot.' + e, i)}</div>`).join('')}
      ${U.push('rot.' + e, { t: '', ok: false }, '+ Adicionar item')}</section>`;
    return U.aviso('Período da consultoria: <b>14 a 21/12/2026</b> · 12 horas por cliente, em 3 encontros. Você pode editar, marcar e acrescentar itens.') +
      bloco('e1', 1, 'Conhecer e diagnosticar (etapas 1 a 4)') + bloco('e2', 2, 'Definir rumo e metas (etapas 5 a 7)') + bloco('e3', 3, 'Plano de ação e acompanhamento (etapas 8 a 10 + entrega)') +
      `<p class="dica">Dica: ao final de cada encontro, use o botão “Exportar backup” lá embaixo.</p>`;
  }

  /* ---------------- Etapa 1: Perfil ---------------- */
  function r1() {
    const pf = perfil;
    const canais = pf.canais.map((c, i) => U.chk('p.cn.' + i, c)).join('');
    const extra = (pf.perfilExtra || []).map(x => U.f('p.x_' + x.k, x.label, { ph: x.ph, t: x.t || 't', rows: 2 })).join('');
    return (pf.alertaPerfil ? U.aviso(pf.alertaPerfil) : '') +
      U.linha(U.f('meta.negocio', 'Nome do negócio', { ph: 'Ex.: ' + pf.exemploNome }), U.f('meta.resp', 'Nome do responsável', { ph: 'Ex.: nome do dono(a)' })) +
      U.linha(U.f('p.ramo', 'Ramo de atividade', { ph: pf.nome }), U.f('p.tempo', 'Tempo de atuação', { ph: 'Ex.: 8 anos' }), U.f('p.pessoas', 'Nº de pessoas que trabalham', { t: 'n', ph: 'Ex.: 6' })) +
      U.f('p.end', 'Endereço / cidade', { ph: 'Rua, número, bairro — ' + pf.cidade }) + extra +
      `<fieldset class="campo"><legend>Canais que usa hoje para ser encontrado</legend><div class="lista-chk">${canais}</div></fieldset>` +
      U.f('p.outrosCanais', 'Outros canais', { ph: 'Ex.: rádio local, faixa na fachada' }) +
      U.f('p.dor', 'Principal dor do negócio, em uma frase', { t: 'area', rows: 2, ph: pf.exemploDor });
  }

  /* ---------------- Etapa 2: Identidade ---------------- */
  function r2() {
    const ex = perfil.ident;
    const painel = U.ui.exId ? `<div class="cartao exemplos"><h3>Exemplos do ramo (clique em “Usar” e depois ajuste)</h3>${['missao', 'visao', 'valores', 'paraQuem', 'diferencial'].map(k => `<h4>${{ missao: 'Missão', visao: 'Visão', valores: 'Valores', paraQuem: 'Para quem vendemos', diferencial: 'Nosso diferencial' }[k]}</h4>` + ex[k].map((t, i) => `<div class="ex-lin"><span>${esc(t)}</span>${U.fn('usarId', 'Usar', `data-k="${k}" data-i="${i}"`, 'sec peq-btn')}</div>`).join('')).join('')}</div>` : '';
    return U.aviso('O consultor redige junto com o dono. Frases curtas bastam.') +
      `<div class="barra-acao">${U.fn('verEx', U.ui.exId ? 'Esconder exemplos do ramo' : '💡 Ver exemplos do ramo')}</div>` + painel +
      U.f('ident.missao', 'Missão — por que o negócio existe? O que faz, para quem e como?', { t: 'area', ph: ex.missao[0] }) +
      U.f('ident.visao', 'Visão — onde queremos estar em 3 a 5 anos?', { t: 'area', ph: ex.visao[0] }) +
      U.f('ident.valores', 'Valores — 3 a 5 palavras que guiam as decisões', { t: 'area', rows: 2, ph: ex.valores[0] }) +
      U.f('ident.paraQuem', 'Para quem vendemos?', { t: 'area', rows: 2, ph: ex.paraQuem[0] }) +
      U.f('ident.diferencial', 'Nosso diferencial — por que nos escolhem?', { t: 'area', rows: 2, ph: ex.diferencial[0] });
  }
  U.fns.verEx = () => { U.ui.exId = !U.ui.exId; };
  U.fns.usarId = d => { U.set('ident.' + d.k, perfil.ident[d.k][+d.i]); };

  /* ---------------- Etapa 3: SWOT ---------------- */
  const QUAD = { F: ['Forças', 'dentro do negócio, ajuda', 'forca'], W: ['Fraquezas', 'dentro do negócio, atrapalha', 'fraqueza'], O: ['Oportunidades', 'fora do negócio, ajuda', 'oport'], T: ['Ameaças', 'fora do negócio, atrapalha', 'ameaca'] };
  function r3() {
    const S = U.S;
    return U.aviso('Marque com ⭐ até <b>3 itens mais importantes</b> de cada quadrante. Clique nas sugestões para adicioná-las.') +
      `<div class="swot">${['F', 'W', 'O', 'T'].map(q => {
        const L = S.swot[q], tem = new Set(L.map(i => i.t));
        return `<section class="quad ${QUAD[q][2]}"><h2>${QUAD[q][0]} <small>${QUAD[q][1]}</small></h2>
          ${L.map((it, i) => `<div class="sw-item"><button type="button" class="estrela${it.top ? ' on' : ''}" data-a="fn" data-f="topo" data-q="${q}" data-i="${i}" aria-pressed="${!!it.top}" aria-label="Marcar como importante">${it.top ? '★' : '☆'}</button>${U.cel('swot.' + q + '.' + i + '.t', QUAD[q][0] + ' ' + (i + 1))}${U.del('swot.' + q, i)}</div>`).join('')}
          ${U.push('swot.' + q, { t: '', top: false }, '+ Novo item')}
          <div class="aviso-top" data-out="top-${q}"></div>
          <details class="sugest"><summary>Sugestões do ramo</summary><div class="chips">${perfil.swot[q].filter(t => !tem.has(t)).map((t, i) => U.chip('addSw', t, `data-q="${q}" data-i="${perfil.swot[q].indexOf(t)}"`)).join('') || '<small>Todas já adicionadas.</small>'}</div></details></section>`;
      }).join('')}</div>`;
  }
  U.fns.addSw = d => { U.S.swot[d.q].push({ t: perfil.swot[d.q][+d.i], top: false }); };
  U.fns.topo = d => {
    const L = U.S.swot[d.q], it = L[+d.i];
    if (!it.top && L.filter(x => x.top).length >= 3) { alert('Já há 3 itens marcados neste quadrante. Desmarque um para escolher outro.'); return; }
    it.top = !it.top;
  };
  function calcSwot(S) { const o = {}; ['F', 'W', 'O', 'T'].forEach(q => { const n = S.swot[q].filter(i => i.top).length; o['top-' + q] = `${n}/3 marcados como mais importantes`; }); return o; }

  /* ---------------- Etapa 4: Cruzamento ---------------- */
  function top3(q) { const L = U.S.swot[q].filter(i => i.t); const t = L.filter(i => i.top); return (t.length ? t : L).slice(0, 3).map(i => i.t); }
  function r4() {
    const C4 = [['FO', 'Estratégia OFENSIVA', 'Forças × Oportunidades', 'Como usar o que somos bons para aproveitar o que o mercado oferece?', 'F', 'O'],
      ['WO', 'Estratégia de REFORÇO', 'Fraquezas × Oportunidades', 'O que precisamos melhorar para não perder as oportunidades?', 'W', 'O'],
      ['FT', 'Estratégia de DEFESA', 'Forças × Ameaças', 'Como usar nossas forças para nos proteger das ameaças?', 'F', 'T'],
      ['WT', 'Estratégia de SOBREVIVÊNCIA', 'Fraquezas × Ameaças', 'O que fazer para reduzir fraquezas que as ameaças podem agravar?', 'W', 'T']];
    return U.aviso('Para cada cruzamento, escreva <b>1 a 2 ideias</b> de estratégia. Os itens ⭐ do SWOT aparecem como lembrete.') +
      `<div class="cruz">${C4.map(c => `<section class="cartao"><h2>${c[1]}</h2><p class="sub">${c[2]}</p><p>${c[3]}</p>
        <div class="lembra"><div><b>${QUAD[c[4]][0]}:</b><ul>${top3(c[4]).map(t => `<li>${esc(t)}</li>`).join('') || '<li>—</li>'}</ul></div><div><b>${QUAD[c[5]][0]}:</b><ul>${top3(c[5]).map(t => `<li>${esc(t)}</li>`).join('') || '<li>—</li>'}</ul></div></div>
        ${U.f('cruz.' + c[0] + '.0', 'Ideia 1', { t: 'area', rows: 2, ph: 'Ex.: ...' })}${U.f('cruz.' + c[0] + '.1', 'Ideia 2 (opcional)', { t: 'area', rows: 2 })}</section>`).join('')}</div>`;
  }

  /* ---------------- Etapas 5 e 6: módulos do perfil + gargalos ---------------- */
  function gargalos(path, sugestoes, titulo) {
    const L = U.get(path) || [], tem = new Set(L.map(g => g.t));
    const n = L.filter(g => g.sel).length;
    return `<section class="cartao gargalo"><h2>${titulo}</h2><p>Marque <b>até 3</b> gargalos principais (${n}/3 marcados).</p>
      ${L.map((g, i) => `<div class="sw-item"><label class="chk"><input type="checkbox" data-a="garg" data-p="${path}" data-i="${i}"${g.sel ? ' checked' : ''}><span class="sr">Marcar gargalo</span></label>${U.cel(path + '.' + i + '.t', 'Gargalo ' + (i + 1))}${U.del(path, i)}</div>`).join('')}
      ${U.push(path, { t: '', sel: false }, '+ Novo gargalo')}
      <details class="sugest"><summary>Sugestões do ramo</summary><div class="chips">${sugestoes.filter(t => !tem.has(t)).map(t => U.chip('addGarg', t, `data-p="${path}" data-i="${sugestoes.indexOf(t)}"`)).join('') || '<small>Todas já adicionadas.</small>'}</div></details></section>`;
  }
  U.fns.addGarg = d => { const L = U.get(d.p); const base = d.p === 'gm' ? perfil.garg.m : perfil.garg.f; L.push({ t: base[+d.i], sel: false }); };
  function r5() { return perfil.mkt.render(U.S) + gargalos('gm', perfil.garg.m, 'Principais gargalos de marketing'); }
  function r6() { return perfil.fin.render(U.S) + gargalos('gf', perfil.garg.f, 'Principais gargalos financeiros'); }

  /* ---------------- Etapa 7: Metas SMART ---------------- */
  function opcoesGargalo() {
    const S = U.S;
    return [{ v: '', t: '— escolha o gargalo que esta meta resolve —' }].concat(S.gm.filter(g => g.sel && g.t).map(g => ({ v: g.t, t: '[Marketing] ' + g.t })), S.gf.filter(g => g.sel && g.t).map(g => ({ v: g.t, t: '[Finanças] ' + g.t })));
  }
  function r7() {
    const S = U.S;
    const nm = S.metas.filter(m => m.tipo === 'Marketing').length, nf = S.metas.filter(m => m.tipo === 'Finanças').length;
    const cards = S.metas.map((m, i) => `<section class="cartao meta tipo-${m.tipo === 'Marketing' ? 'mk' : 'fi'}"><div class="meta-topo"><h2>Meta ${i + 1} · ${m.tipo}</h2>${U.del('metas', i, 'Remover meta')}</div>
      ${U.linha(U.f('metas.' + i + '.tipo', 'Tipo', { t: 'sel', opts: ['Marketing', 'Finanças'], cls: 'curto' }), U.f('metas.' + i + '.titulo', 'Nome curto da meta', { ph: 'Ex.: Visitas agendadas por mês' }))}
      ${U.f('metas.' + i + '.gargalo', 'Gargalo que esta meta resolve', { t: 'sel', opts: opcoesGargalo().concat(m.gargalo && !opcoesGargalo().some(o => o.v === m.gargalo) ? [{ v: m.gargalo, t: m.gargalo }] : []) })}
      ${U.f('metas.' + i + '.esp', 'E · Específica — o que exatamente vamos fazer/alcançar?', { t: 'area', rows: 2, ph: 'Ex.: Aumentar as visitas agendadas de famílias interessadas' })}
      ${U.linha(U.f('metas.' + i + '.ind', 'M · Como medir (indicador)', { ph: 'Ex.: nº de visitas por mês', list: 'dl-ind' }), U.f('metas.' + i + '.un', 'Unidade', { ph: 'Ex.: visitas, R$, %', cls: 'curto' }))}
      ${U.linha(U.f('metas.' + i + '.at', 'Valor de hoje', { t: 'n', cls: 'curto' }), U.f('metas.' + i + '.mt', 'M · Valor da meta (número)', { t: 'n', cls: 'curto' }), U.f('metas.' + i + '.dir', 'Melhor é…', { t: 'sel', opts: [{ v: 'max', t: 'Quanto MAIOR, melhor' }, { v: 'min', t: 'Quanto MENOR, melhor' }] }))}
      ${U.f('metas.' + i + '.atg', 'A · Atingível — por que é possível?', { t: 'area', rows: 2, ph: 'Ex.: Já fizemos metade disso em outro mês' })}
      ${U.f('metas.' + i + '.rel', 'R · Relevante — por que importa para o negócio?', { t: 'area', rows: 2, ph: 'Ex.: Mais visitas geram mais contratos' })}
      ${U.f('metas.' + i + '.prazo', 'T · Prazo', { t: 'date', cls: 'curto' })}
      <div class="res check" data-out="sm-${i}"></div></section>`).join('');
    const sug = perfil.metas.map((m, i) => U.chip('addMeta', `[${m.tipo === 'Marketing' ? 'Mkt' : 'Fin'}] ${m.titulo}`, `data-i="${i}"`)).join('');
    return U.aviso('Mínimo sugerido: <b>3 metas de marketing + 3 metas de finanças</b>, cada uma ligada a um gargalo das etapas 5 e 6.') +
      `<div class="placar" data-out="placar"></div>${cards}
      <div class="barra-acao">${U.push('metas', U.meta({ tipo: 'Marketing' }), '+ Meta de Marketing', '')} ${U.push('metas', U.meta({ tipo: 'Finanças' }), '+ Meta de Finanças', '')}</div>
      <details class="sugest" open><summary>Sugestões de metas prontas do ramo (clique para adicionar e depois ajuste)</summary><div class="chips">${sug}</div></details>
      <datalist id="dl-ind">${perfil.ind.map(t => `<option value="${esc(t)}">`).join('')}</datalist>`;
  }
  U.fns.addMeta = d => { const m = perfil.metas[+d.i]; U.S.metas.push(U.meta({ tipo: m.tipo, titulo: m.titulo, esp: m.esp, ind: m.ind, un: m.un, dir: m.dir, ac: m.como })); };
  function calcMetas(S) {
    const o = {};
    S.metas.forEach((m, i) => {
      const pr = U.problemasMeta(m), ex = [];
      if (!m.gargalo) ex.push('não está ligada a nenhum gargalo');
      const ok = pr.length === 0;
      o['sm-' + i] = `<b class="sem ${ok ? 'verde' : (pr.length <= 2 ? 'amarelo' : 'vermelho')}">● ${ok ? 'Meta SMART completa ✓' : 'Falta completar'}</b>${pr.length ? '<ul>' + pr.map(p => `<li>${p}</li>`).join('') + '</ul>' : ''}${ex.length ? `<small>Atenção: ${ex.join('; ')}.</small>` : ''}`;
    });
    const nm = S.metas.filter(m => m.tipo === 'Marketing').length, nf = S.metas.filter(m => m.tipo === 'Finanças').length;
    o.placar = `Marketing: <b>${nm}</b>/3 · Finanças: <b>${nf}</b>/3 ${nm >= 3 && nf >= 3 ? '✓' : ''}`;
    return o;
  }

  /* ---------------- Etapa 8: 5W2H ---------------- */
  const STATUS = ['A fazer', 'Fazendo', 'Feito'];
  function r8() {
    const S = U.S;
    const cards = S.acoes.map((a, i) => `<section class="cartao acao st-${STATUS.indexOf(a.status)}"><div class="meta-topo"><h2>Ação ${i + 1}</h2>${U.del('acoes', i, 'Remover ação')}</div>
      ${U.f('acoes.' + i + '.oque', 'O quê (What)', { ph: 'O que será feito?' })}${U.f('acoes.' + i + '.porque', 'Por quê (Why)', { ph: 'Qual o motivo / meta?' })}
      ${U.linha(U.f('acoes.' + i + '.quem', 'Quem (Who)', { ph: 'Responsável' }), U.f('acoes.' + i + '.onde', 'Onde (Where)', { ph: 'Local / canal' }), U.f('acoes.' + i + '.quando', 'Quando (When)', { ph: 'Data ou período' }))}
      ${U.f('acoes.' + i + '.como', 'Como (How)', { t: 'area', rows: 2, ph: 'Passo a passo' })}
      ${U.linha(U.f('acoes.' + i + '.quanto', 'Quanto custa (How much)', { ph: 'Ex.: R$ 150,00 ou “sem custo”' }), U.f('acoes.' + i + '.status', 'Situação', { t: 'sel', opts: STATUS, cls: 'curto' }))}
      ${U.chk('acoes.' + i + '.p30', 'Entra nos “próximos 30 dias” (máx. 5)')}</section>`).join('');
    const sug = perfil.acoes.map((a, i) => U.chip('addAcao', a.oque, `data-i="${i}"`)).join('');
    return U.aviso('Use o botão azul para gerar uma linha para cada meta da etapa 7, e depois complete quem, quanto e quando.') +
      `<div class="barra-acao">${U.fn('gerarAcoes', '⚡ Gerar ações a partir das metas', '', '')} ${U.push('acoes', U.ac('', '', '', '', '', '', '', 'A fazer', false), '+ Ação em branco')}</div>
      <p class="dica" data-out="resumo-acoes"></p>${cards}
      <details class="sugest" open><summary>Sugestões de ações do ramo (clique para adicionar)</summary><div class="chips">${sug}</div></details>`;
  }
  U.fns.addAcao = d => { const a = perfil.acoes[+d.i]; U.S.acoes.push(U.ac(a.oque, a.porque, '', '', '', a.como, a.quanto, 'A fazer', false)); };
  U.fns.gerarAcoes = () => {
    const S = U.S; let n = 0;
    if (!S.metas.length) { alert('Cadastre as metas na etapa 7 primeiro.'); return; }
    S.metas.forEach(m => {
      if (S.acoes.some(a => a.ref === m.id)) return;
      const a = U.ac('Executar para a meta: ' + (m.titulo || m.esp || 'meta'), m.rel || 'Atingir a meta definida', '', '', m.prazo ? new Date(m.prazo + 'T12:00:00').toLocaleDateString('pt-BR') : '', m.ac || '', '', 'A fazer', false);
      a.ref = m.id; S.acoes.push(a); n++;
    });
    if (!n) alert('Todas as metas já têm uma ação gerada.');
  };

  /* ---------------- Etapa 9: Indicadores ---------------- */
  function r9() {
    const S = U.S;
    if (!S.metas.length) return U.aviso('Cadastre as metas na etapa 7 para acompanhar aqui.');
    return U.aviso('Todo mês, digite o valor <b>realizado</b>. O site calcula o % atingido e o semáforo: <b>verde ≥ 100%</b>, <b>amarelo 70–99%</b>, <b>vermelho &lt; 70%</b>.') +
      S.metas.map((m, i) => `<section class="cartao"><h2>${esc(m.titulo || 'Meta ' + (i + 1))} <small>· ${m.tipo}</small></h2>
        ${U.linha(U.f('metas.' + i + '.ind', 'Indicador', { list: 'dl-ind', ph: 'Ex.: nº de visitas/mês' }), U.f('metas.' + i + '.at', 'Valor atual', { t: 'n', cls: 'curto' }), U.f('metas.' + i + '.mt', 'Valor-meta', { t: 'n', cls: 'curto' }))}
        <p class="dica">${m.dir === 'min' ? 'Quanto menor, melhor.' : 'Quanto maior, melhor.'} Unidade: ${esc(m.un || '—')}</p>
        <div class="tab-rol"><table class="tab-ind"><thead><tr><th>Mês/2027</th>${MESES.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>
        <tr><th>Realizado</th>${MESES.map((x, k) => `<td>${U.cel('metas.' + i + '.mensal.' + k, 'Realizado em ' + x, { t: 'n' })}</td>`).join('')}</tr>
        <tr><th>% atingido</th>${MESES.map((x, k) => `<td data-out="pc-${i}-${k}">—</td>`).join('')}</tr>
        <tr><th>Semáforo</th>${MESES.map((x, k) => `<td data-out="sm9-${i}-${k}">—</td>`).join('')}</tr></tbody></table></div>
        <div data-out="gr-${i}"></div></section>`).join('') + `<datalist id="dl-ind">${perfil.ind.map(t => `<option value="${esc(t)}">`).join('')}</datalist>`;
  }
  function calcInd(S) {
    const o = {};
    S.metas.forEach((m, i) => {
      const vals = [];
      for (let k = 0; k < 12; k++) {
        const r = (m.mensal || [])[k];
        const p = C.tem(r) ? C.atingido(r, m.mt, m.dir) : NaN;
        vals.push(p);
        o['pc-' + i + '-' + k] = C.ok(p) ? C.fmt(p, 0) + '%' : '—';
        o['sm9-' + i + '-' + k] = C.ok(p) ? `<span class="pt ${C.semaforo(p)}" title="${C.semaforo(p)}"></span><span class="sr">${C.semaforo(p)}</span>` : '—';
      }
      o['gr-' + i] = U.barras(vals, MESES, 'Percentual atingido por mês');
    });
    return o;
  }

  /* ---------------- Etapa 10: Resumo final ---------------- */
  function r10() {
    const S = U.S;
    return U.aviso('Esta é a página de entrega. Use <b>Imprimir / Salvar PDF</b> (A4) no rodapé. Defina a data e marque as ações dos próximos 30 dias na etapa 8.') +
      U.linha(U.f('fim.data', 'Data da entrega', { t: 'date', cls: 'curto' }), U.f('fim.local', 'Local', { ph: 'Ex.: Ourinhos/SP' })) +
      `<div class="folha">${resumoHtml(S)}</div>`;
  }
  const dt = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('pt-BR') : '—';
  function p30(S) {
    let L = S.acoes.filter(a => a.oque && a.p30);
    if (!L.length) L = S.acoes.filter(a => a.oque && a.status !== 'Feito');
    return L.slice(0, 5);
  }
  function resumoHtml(S) {
    const pf = P[S.perfil], t = x => esc(x || '—');
    const sw = q => { const L = S.swot[q].filter(i => i.t); const tp = L.filter(i => i.top); return (tp.length ? tp : L.slice(0, 3)).map(i => `<li>${esc(i.t)}</li>`).join('') || '<li>—</li>'; };
    const metas = S.metas.length ? S.metas.map((m, i) => `<tr><td>${i + 1}</td><td>${m.tipo}</td><td>${t(m.titulo)}<br><small>${esc(m.esp)}</small></td><td>${esc(m.at || '—')} → <b>${esc(m.mt || '—')}</b> ${esc(m.un)}</td><td>${dt(m.prazo)}</td></tr>`).join('') : '<tr><td colspan="5">—</td></tr>';
    const acoes = S.acoes.filter(a => a.oque).map((a, i) => `<tr><td>${t(a.oque)}</td><td>${t(a.porque)}</td><td>${t(a.quem)}</td><td>${t(a.onde)}</td><td>${t(a.quando)}</td><td>${t(a.como)}</td><td>${t(a.quanto)}</td><td>${a.status}</td></tr>`).join('') || '<tr><td colspan="8">—</td></tr>';
    const ind = S.metas.map(m => { let ult = NaN; (m.mensal || []).forEach(r => { if (C.tem(r)) ult = C.atingido(r, m.mt, m.dir); }); return `<tr><td>${t(m.ind || m.titulo)}</td><td>${esc(m.at || '—')}</td><td>${esc(m.mt || '—')}</td><td>${C.ok(ult) ? C.fmt(ult, 0) + '%' : '—'}</td></tr>`; }).join('') || '<tr><td colspan="4">—</td></tr>';
    const garg = (L) => L.filter(g => g.sel && g.t).map(g => `<li>${esc(g.t)}</li>`).join('') || '<li>—</li>';
    const prox = p30(S).map((a, i) => `<li><b>${esc(a.oque)}</b> — ${t(a.quem)}, ${t(a.quando)}</li>`).join('') || '<li>—</li>';
    return `<div class="rs"><div class="rs-cab"><div><div class="rs-sup">Planejamento Estratégico · Sebrae-SP</div><h1>${t(S.meta.negocio || pf.nome)}</h1><p>${esc(pf.nome)} · ${esc(pf.cidade)} · Responsável: ${t(S.meta.resp)}</p></div></div>
      ${S.meta.exemplo ? '<p class="rs-ex">EXEMPLO FICTÍCIO</p>' : ''}
      <h2>1. Identidade estratégica</h2><table class="rs-t"><tr><th>Missão</th><td>${t(S.ident.missao)}</td></tr><tr><th>Visão</th><td>${t(S.ident.visao)}</td></tr><tr><th>Valores</th><td>${t(S.ident.valores)}</td></tr><tr><th>Para quem vendemos</th><td>${t(S.ident.paraQuem)}</td></tr><tr><th>Diferencial</th><td>${t(S.ident.diferencial)}</td></tr></table>
      <h2>2. SWOT resumido (itens mais importantes)</h2><div class="rs-sw"><div><b>Forças</b><ul>${sw('F')}</ul></div><div><b>Fraquezas</b><ul>${sw('W')}</ul></div><div><b>Oportunidades</b><ul>${sw('O')}</ul></div><div><b>Ameaças</b><ul>${sw('T')}</ul></div></div>
      <h2>3. Gargalos priorizados</h2><div class="rs-sw"><div><b>Marketing</b><ul>${garg(S.gm)}</ul></div><div><b>Finanças</b><ul>${garg(S.gf)}</ul></div></div>
      <h2>4. Metas SMART</h2><table class="rs-t grade"><thead><tr><th>#</th><th>Tipo</th><th>Meta</th><th>De → Para</th><th>Prazo</th></tr></thead><tbody>${metas}</tbody></table>
      <h2>5. Plano de ação 5W2H</h2><table class="rs-t grade peq"><thead><tr><th>O quê</th><th>Por quê</th><th>Quem</th><th>Onde</th><th>Quando</th><th>Como</th><th>Quanto</th><th>Situação</th></tr></thead><tbody>${acoes}</tbody></table>
      <h2>6. Indicadores</h2><table class="rs-t grade"><thead><tr><th>Indicador</th><th>Atual</th><th>Meta</th><th>Último % atingido</th></tr></thead><tbody>${ind}</tbody></table>
      <h2>7. Próximos 30 dias</h2><ol>${prox}</ol>
      <div class="rs-ass"><p>${t(S.fim.local)}, ${dt(S.fim.data)}</p><div class="ass"><div><span></span>Paulo Henrique Furlan<br><small>Consultor Sebrae-SP</small></div><div><span></span>${t(S.meta.resp)}<br><small>Cliente</small></div></div></div></div>`;
  }

  /* ---------------- Ferramentas: backup, imprimir, WhatsApp, limpar ---------------- */
  function baixa(nome, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  async function exportar() {
    const S = U.S;
    if (S.meta.exemplo || !ativo) { alert('O exemplo de demonstração não tem backup.'); return; }
    const env = await SEG.cifrarDK(S, ativo.key, ativo.wraps, ativo.iter);
    baixa(`backup-${S.perfil}-${new Date().toISOString().slice(0, 10)}.json`, { app: 'pe-sebrae', versao: 2, perfil: S.perfil, enc: env });
  }
  function importar(arq) {
    const rd = new FileReader();
    rd.onload = async () => {
      try {
        const j = JSON.parse(rd.result);
        if (j.app !== 'pe-sebrae' || !j.enc || !P[j.perfil]) throw new Error('arquivo');
        const senha = prompt('Digite a senha deste cliente (ou a de administrador) para abrir o backup:'); if (!senha) return;
        const key = await SEG.abrirDK(j.enc, senha);
        const S = await SEG.decifrar(j.enc, key);
        if (localStorage.getItem(CHAVE(j.perfil)) && !confirm('Isto vai SUBSTITUIR os dados atuais deste cliente neste aparelho. Continuar?')) return;
        U.S = S; await guardaChave({ id: j.perfil, key, wraps: j.enc.wraps, iter: j.enc.iter }); await gravar();
        alert('Backup importado com sucesso!');
        location.hash = '#' + j.perfil + '/1'; rota();
      } catch (e) { alert('Não consegui abrir: senha incorreta, ou o arquivo não é um backup (com senha) deste site. Nada foi alterado.'); }
    };
    rd.readAsText(arq);
  }
  function imprimir() {
    $('#impressao').innerHTML = `<div class="folha">${resumoHtml(U.S)}</div>`;
    window.print();
  }
  function zap() {
    const S = U.S, pf = P[S.perfil];
    let t = `*Planejamento Estratégico – ${S.meta.negocio || pf.nome}*\n${S.meta.resp ? 'Responsável: ' + S.meta.resp + '\n' : ''}${S.meta.exemplo ? '(EXEMPLO FICTÍCIO)\n' : ''}\n*METAS*\n`;
    S.metas.forEach((m, i) => { t += `${i + 1}. [${m.tipo}] ${m.titulo || m.esp}: de ${m.at || '?'} para ${m.mt || '?'} ${m.un || ''}${m.prazo ? ' até ' + dt(m.prazo) : ''}\n`; });
    t += '\n*PLANO DE AÇÃO*\n';
    S.acoes.filter(a => a.oque).forEach(a => { t += `• ${a.oque} — ${a.quem || 'quem?'} — ${a.quando || 'quando?'} (${a.status})\n`; });
    t += '\n_Sebrae-SP · Consultor Paulo Henrique Furlan_';
    window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener,noreferrer');
  }
  async function limpar(msgSimples) {
    if (U.S.meta.exemplo) { U.S = null; location.hash = ''; rota(); return; } // exemplo só existe na tela: basta sair
    const nome = U.S.meta.negocio || P[U.S.perfil].nome;
    if (!confirm(`Apagar TODOS os dados de "${nome}" neste aparelho?`)) return;
    if (!msgSimples && !confirm('Tem certeza? Isso não pode ser desfeito. Se não fez o backup, cancele e faça agora.')) return;
    const id = U.S.perfil; novoEstado(id); await gravar(); passo = 1; location.hash = '#' + id + '/1'; telaCliente();
  }
  // exemplo fictício: fica só na memória da tela, nunca é gravado
  function carregaExemplo(id) {
    const S = novoEstado(id); mescla(S, P[id].exemplo()); S.meta.exemplo = true; U.S = S;
    location.hash = '#' + id + '/1'; rota();
  }

  /* ---------------- Eventos (um só ouvinte para a página toda) ---------------- */
  document.addEventListener('input', e => {
    const el = e.target;
    const k = el.dataset.k; if (!k || !U.S) return;
    let v;
    if (el.dataset.t === 'b') v = el.checked;
    else if (el.dataset.t === 'n') { const l = el.value.replace(/[^0-9.,]/g, ''); if (l !== el.value) el.value = l; v = l; }
    else v = el.value;
    U.set(k, v); salva(); calcula();
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.a === 'garg') { // marcar gargalo (limite 3)
      const L = U.get(el.dataset.p), i = +el.dataset.i;
      if (el.checked && L.filter(g => g.sel).length >= 3) { el.checked = false; alert('Já há 3 gargalos marcados. Desmarque um para escolher outro.'); return; }
      L[i].sel = el.checked; salva(); renderPasso(true); return;
    }
    if (el.dataset.k === 'metas.tipo' || /^metas\.\d+\.(tipo|gargalo)$/.test(el.dataset.k || '') || /\.status$/.test(el.dataset.k || '')) { renderPasso(true); }
    if (/^acoes\.\d+\.p30$/.test(el.dataset.k || '') && el.checked && U.S.acoes.filter(a => a.p30).length > 5) { U.set(el.dataset.k, false); alert('Máximo de 5 ações nos próximos 30 dias.'); renderPasso(true); }
    if (el.id === 'arqImp' && el.files[0]) { importar(el.files[0]); el.value = ''; }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.open) { location.hash = '#' + d.open + '/1'; return; }
    if (d.exemplo) { carregaExemplo(d.exemplo); return; }
    if (d.casa) { U.S = null; location.hash = ''; return; }
    if (d.limpaEx) { limpar(true); return; }
    if (d.go !== undefined) { ir(+d.go); return; }
    if (b.parentElement && b.parentElement.id === 'menu') { ir(+d.n); return; }
    if (b.id === 'btnAdm') { liberaTodos(); return; }
    if (b.id === 'btnEntrar') { tentaEntrar(d.id); return; }
    if (d.bloquear) { bloquear(); return; }
    if (b.id === 'impBtn') { $('#arqImp').click(); return; }
    if (d.ferr) { ({ bk: exportar, imp: () => $('#arqImp').click(), print: imprimir, zap, limpa: () => limpar(false) })[d.ferr](); return; }
    if (d.a === 'push') { const L = U.get(d.p); if (!Array.isArray(L)) U.set(d.p, []); U.get(d.p).push(JSON.parse(d.v)); salva(); renderPasso(true); }
    else if (d.a === 'del') { const L = U.get(d.p); L.splice(+d.i, 1); salva(); renderPasso(true); }
    else if (d.a === 'fn') { if (U.fns[d.f]) { const r = U.fns[d.f](d, b); salva(); if (r === false) calcula(); else renderPasso(true); } }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'senha') { const b = $('#btnEntrar'); if (b) b.click(); }
    if (e.key === 'Enter' && e.target.id === 'senhaAdm') { const b = $('#btnAdm'); if (b) b.click(); } });
  document.addEventListener('DOMContentLoaded', () => { rota(); });
  U.recalc = calcula; window.PE = { rota, resumoHtml, novoEstado };
})();
