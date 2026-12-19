/* Perfil 5 — Farmácia (Fartura/SP) */
(function () {
  'use strict';
  const C = window.CALC, U = window.U, f = U.f, esc = U.esc;
  const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const REF = ['Conversar com o contador sobre o impacto no regime tributário da empresa', 'Revisar o cadastro de produtos (NCM) e o sistema de gestão e emissão de notas', 'Mapear os produtos por tipo de tributação', 'Revisar preços e margens com o novo cenário', 'Atenção ao fluxo de caixa e aos prazos de recebimento', 'Treinar a equipe sobre as mudanças'];
  const FID = ['Cadastro de clientes com WhatsApp e aniversário', 'Programa de pontos ou cartão fidelidade', 'Lembrete de recompra para medicamentos de uso contínuo (com autorização do cliente)', 'Campanhas sazonais de perfumaria e higiene (sem divulgar medicamentos)', 'Serviços farmacêuticos (aferição de pressão, glicemia, orientação) conforme a regra aplicável', 'Atendimento por WhatsApp com entrega local'];
  const CATS = ['Medicamentos de marca', 'Genéricos e similares', 'Perfumaria e higiene', 'Dermocosméticos', 'Outros'];
  const NOVA_CAT = { n: '', mf: '', rf: '', mm: '', rm: '' };

  function track(id, label, un) {
    return U.linha(f('mk.' + id + 'M', label + ' — meta', { t: 'n', un }), f('mk.' + id + 'R', label + ' — realizado', { t: 'n', un }), `<div class="campo"><label>Situação</label><div data-out="mk-${id}">—</div></div>`);
  }

  window.PERFIS['farmacia'] = {
    id: 'farmacia', nome: 'Farmácia', cidade: 'Fartura/SP', icone: '💊', cor: '#0a7d5a', clara: '#e0f4ec',
    exemploNome: 'Farmácia Saúde Viva', exemploDor: 'Vendo bem, mas quero acompanhar metas e não perder margem com descontos e mudanças de impostos.',
    alertaPerfil: 'Lembrete do ramo: a farmácia já tem estrutura e ferramentas. O foco é <b>metas, rentabilidade, precificação, promoções e preparação para a reforma tributária</b>.',
    canais: ['Instagram', 'WhatsApp', 'Google Meu Negócio', 'Indicação / boca a boca', 'Entrega local', 'Programa de fidelidade', 'Facebook', 'Ponto físico'],
    perfilExtra: [{ k: 'sistema', label: 'Sistema de gestão que usa hoje', ph: 'Ex.: sistema de farmácia com emissão de notas' }, { k: 'contador', label: 'Quem cuida da contabilidade', ph: 'Ex.: escritório de contabilidade da cidade' }],
    ident: {
      missao: ['Cuidar da saúde e do bem-estar da comunidade com atendimento responsável, preço justo e orientação de confiança.', 'Ser a farmácia de confiança da família, com atendimento próximo e responsável.'],
      visao: ['Ser a farmácia mais lembrada de Fartura, com crescimento sustentável e margem saudável.', 'Crescer com rentabilidade, metas acompanhadas e equipe preparada para as mudanças do setor.'],
      valores: ['Responsabilidade, ética, cuidado, confiança e atendimento humano.', 'Honestidade, respeito ao cliente, conhecimento e compromisso com a saúde.'],
      paraQuem: ['Famílias de Fartura e região que buscam medicamentos, perfumaria e orientação de confiança.', 'Clientes de uso contínuo e pessoas que valorizam o atendimento próximo.'],
      diferencial: ['Atendimento próximo, conhecimento do cliente e orientação responsável.', 'Estrutura comercial organizada, com variedade e entrega local.']
    },
    swot: {
      F: ['Estrutura comercial já organizada', 'Sistema de gestão em funcionamento', 'Atendimento próximo e confiável', 'Clientes de uso contínuo fiéis', 'Boa variedade de produtos', 'Equipe treinada', 'Localização conhecida', 'Relacionamento com fornecedores'],
      W: ['Metas definidas de forma pouco mensurável', 'Revisão de preços sem rotina', 'Promoções sem cálculo do efeito na margem', 'Pouco acompanhamento por categoria', 'Dependência de poucos produtos de giro', 'Equipe ainda não preparada para a reforma tributária', 'Pouca divulgação de serviços e perfumaria', 'Cadastro de clientes incompleto'],
      O: ['Acompanhamento de metas por categoria', 'Fidelização com cadastro e programa de pontos', 'Serviços farmacêuticos como diferencial', 'Venda de perfumaria e dermocosméticos com mais margem', 'Entrega por WhatsApp', 'Parcerias com consultórios e clínicas locais', 'Revisão periódica de preços', 'Preparação antecipada para a reforma tributária'],
      T: ['Grandes redes e descontos agressivos', 'Preço regulado de medicamentos limita margem', 'Mudanças da reforma tributária', 'Aumento de custos e dos preços de fornecedores', 'Concorrência de apps e vendas online', 'Inadimplência em vendas a prazo', 'Falta de produto por problemas de fornecimento', 'Regras sanitárias e de publicidade']
    },
    garg: {
      m: ['Poucos clientes cadastrados para fidelizar', 'Ticket médio abaixo do possível', 'Baixa recompra de uso contínuo acompanhada', 'Perfumaria e dermocosméticos pouco divulgados', 'Serviços farmacêuticos pouco comunicados', 'Pouca presença no Google e WhatsApp'],
      f: ['Metas mensais sem acompanhamento por categoria', 'Preços sem revisão periódica', 'Promoções que reduzem a margem sem cálculo', 'Margem bruta oscilando', 'Despreparo para a reforma tributária', 'Capital de giro apertado em meses fortes']
    },
    metas: [
      { tipo: 'Marketing', titulo: 'Clientes cadastrados', esp: 'Aumentar o número de clientes cadastrados com WhatsApp para fidelização', ind: 'Nº de clientes cadastrados', un: 'clientes', dir: 'max', como: 'Pedir cadastro no balcão e oferecer benefício simples' },
      { tipo: 'Marketing', titulo: 'Ticket médio', esp: 'Aumentar o ticket médio com venda sugestiva e perfumaria', ind: 'Ticket médio (R$)', un: 'R$', dir: 'max', como: 'Treinar a equipe em venda sugestiva e organizar vitrines' },
      { tipo: 'Marketing', titulo: 'Recompra de uso contínuo', esp: 'Aumentar clientes de uso contínuo com lembrete de recompra autorizado', ind: 'Nº de clientes em lembrete de recompra', un: 'clientes', dir: 'max', como: 'Cadastrar com autorização e avisar por WhatsApp' },
      { tipo: 'Marketing', titulo: 'Vendas de dermocosméticos', esp: 'Aumentar as vendas de dermocosméticos com orientação e exposição', ind: 'Faturamento de dermocosméticos (R$)', un: 'R$', dir: 'max', como: 'Treinar equipe, organizar a gôndola e fazer ações sazonais' },
      { tipo: 'Marketing', titulo: 'Serviços farmacêuticos', esp: 'Divulgar e acompanhar os serviços farmacêuticos oferecidos', ind: 'Nº de atendimentos de serviços por mês', un: 'atendimentos', dir: 'max', como: 'Comunicar no balcão e no WhatsApp, conforme regras aplicáveis' },
      { tipo: 'Marketing', titulo: 'Avaliações no Google', esp: 'Aumentar as avaliações no Google', ind: 'Nº de avaliações no Google', un: 'avaliações', dir: 'max', como: 'QR Code no balcão e pedido de avaliação' },
      { tipo: 'Finanças', titulo: 'Faturamento mensal', esp: 'Atingir a meta de faturamento mensal por categoria', ind: 'Faturamento mensal (R$)', un: 'R$', dir: 'max', como: 'Acompanhar o painel de metas toda semana' },
      { tipo: 'Finanças', titulo: 'Margem bruta', esp: 'Manter a margem bruta mínima definida', ind: 'Margem bruta (%)', un: '%', dir: 'max', como: 'Revisar preços e controlar descontos' },
      { tipo: 'Finanças', titulo: 'Revisão de preços', esp: 'Revisar a precificação por categoria periodicamente', ind: 'Nº de categorias revisadas no trimestre', un: 'categorias', dir: 'max', como: 'Usar a calculadora de precificação deste site' },
      { tipo: 'Finanças', titulo: 'Promoções calculadas', esp: 'Calcular o efeito de toda promoção sobre a margem antes de lançar', ind: '% de promoções calculadas antes do lançamento', un: '%', dir: 'max', como: 'Usar o simulador de promoção' },
      { tipo: 'Finanças', titulo: 'Preparação para a reforma tributária', esp: 'Concluir o checklist de preparação com o contador', ind: 'Nº de itens do checklist concluídos', un: 'itens', dir: 'max', como: 'Marcar o checklist de reforma tributária com o contador' },
      { tipo: 'Finanças', titulo: 'Atendimentos por mês', esp: 'Aumentar o número de atendimentos mensais', ind: 'Nº de atendimentos por mês', un: 'atendimentos', dir: 'max', como: 'Acompanhar o fluxo de clientes e ações sazonais' }
    ],
    acoes: [
      { oque: 'Definir metas por categoria (faturamento, ticket, margem)', porque: 'Acompanhamento mensurável', como: 'Preencher o painel de metas na etapa 6', quanto: 'Sem custo' },
      { oque: 'Revisar a precificação por categoria', porque: 'Proteger a rentabilidade', como: 'Usar a calculadora com custo, despesas, impostos e margem', quanto: 'Sem custo' },
      { oque: 'Criar regra interna de desconto com simulação', porque: 'Evitar vender mais ganhando menos', como: 'Usar o simulador de promoção antes de cada campanha', quanto: 'Sem custo' },
      { oque: 'Reunião com o contador sobre a reforma tributária', porque: 'Preparar o negócio', como: 'Levar o checklist e anotar as orientações', quanto: 'Conforme combinado com o contador' },
      { oque: 'Revisar cadastro de produtos e sistema de gestão', porque: 'Adequar às mudanças', como: 'Conferir com o fornecedor do sistema e o contador', quanto: 'A definir' },
      { oque: 'Cadastro de clientes com WhatsApp', porque: 'Fidelização', como: 'Pedir cadastro no balcão com autorização para contato', quanto: 'Sem custo' },
      { oque: 'Treinar equipe em venda sugestiva', porque: 'Aumentar o ticket médio', como: 'Reunião mensal e metas por atendente', quanto: 'Sem custo' },
      { oque: 'Acompanhar o painel de metas toda semana', porque: 'Corrigir rota rápido', como: 'Reunião de 15 minutos na segunda-feira', quanto: 'Sem custo' },
      { oque: 'Campanha sazonal de perfumaria e higiene', porque: 'Aumentar o ticket com maior margem', como: 'Planejar datas comemorativas, sem divulgar medicamentos', quanto: 'A definir' }
    ],
    ind: ['Faturamento mensal (R$)', 'Nº de atendimentos por mês', 'Ticket médio (R$)', 'Margem bruta (%)', 'Nº de clientes cadastrados', 'Nº de clientes em lembrete de recompra', 'Faturamento de dermocosméticos (R$)', 'Nº de itens do checklist concluídos', 'Nº de avaliações no Google'],
    roteiroExtra: { e1: ['Entender as categorias e as metas atuais'], e2: ['Simular promoção/desconto e rever a precificação por categoria'], e3: ['Combinar uma data de reunião com o contador sobre a reforma tributária'] },

    init(S) {
      S.fi.cat = CATS.map(n => ({ n, mf: '', rf: '', mm: '', rm: '' }));
      S.fi.mes = {}; S.fi.pc = {}; S.fi.promo = {}; S.fi.rt = {};
    },

    mkt: {
      render() {
        return U.aviso('<b>Propaganda de medicamentos tem regras da Anvisa; confirme antes de divulgar.</b> As metas abaixo são de fidelização e ticket médio.', 'alerta') +
          U.bloco('1. Acompanhamento de metas de marketing', track('ticket', 'Ticket médio', 'R$') + track('cad', 'Clientes cadastrados', 'nº') + track('rec', 'Clientes em lembrete de recompra', 'nº') + track('serv', 'Atendimentos de serviços farmacêuticos', 'nº/mês')) +
          U.bloco('2. Checklist de fidelização', U.checklist('mk.fid', FID, 'fid'));
      },
      calc(S) {
        const o = {};
        ['ticket', 'cad', 'rec', 'serv'].forEach(k => { const p = C.atingido(S.mk[k + 'R'], S.mk[k + 'M'], 'max'); o['mk-' + k] = C.ok(p) ? U.sem(p) + ' ' + C.fmt(p, 0) + '%' : '—'; });
        o.fid = `<b>${U.contaChk('mk.fid', FID.length)} de ${FID.length}</b> ações de fidelização prontas.`;
        return o;
      }
    },

    fin: {
      render(S) {
        const F = S.fi;
        const cats = F.cat.map((c, i) => `<tr><td>${U.cel('fi.cat.' + i + '.n', 'Categoria')}</td><td>${U.cel('fi.cat.' + i + '.mf', 'Meta de faturamento', { t: 'n' })}</td><td>${U.cel('fi.cat.' + i + '.rf', 'Faturamento realizado', { t: 'n' })}</td><td data-out="cf-${i}">—</td><td>${U.cel('fi.cat.' + i + '.mm', 'Meta de margem', { t: 'n' })}</td><td>${U.cel('fi.cat.' + i + '.rm', 'Margem realizada', { t: 'n' })}</td><td data-out="cm-${i}">—</td><td>${U.del('fi.cat', i, 'Remover categoria')}</td></tr>`).join('');
        const preco = F.cat.map((c, i) => `<tr><th scope="row">${esc(c.n || 'Categoria ' + (i + 1))}</th><td>${U.cel('fi.pc.' + i + '.custo', 'Custo', { t: 'n' })}</td><td>${U.cel('fi.pc.' + i + '.desp', 'Despesas %', { t: 'n' })}</td><td>${U.cel('fi.pc.' + i + '.imp', 'Impostos %', { t: 'n' })}</td><td>${U.cel('fi.pc.' + i + '.marg', 'Margem desejada %', { t: 'n' })}</td><td data-out="pm-${i}">—</td><td data-out="ps-${i}">—</td></tr>`).join('');
        const meses = MESES.map((m, k) => `<tr><th scope="row">${m}/2027</th><td>${U.cel('fi.mes.' + k + '.fat', 'Faturamento', { t: 'n' })}</td><td data-out="mf-${k}">—</td><td>${U.cel('fi.mes.' + k + '.at', 'Atendimentos', { t: 'n' })}</td><td data-out="ma-${k}">—</td><td data-out="mt-${k}">—</td><td>${U.cel('fi.mes.' + k + '.mg', 'Margem bruta %', { t: 'n' })}</td><td data-out="mm-${k}">—</td></tr>`).join('');
        return U.bloco('1. Painel de metas por categoria',
          U.aviso('Digite a <b>meta do mês</b> e o <b>realizado</b>. Semáforo: verde ≥ 100%, amarelo 70–99%, vermelho &lt; 70%. As categorias podem ser editadas.') +
          `<div class="tab-rol"><table class="tab-dados"><thead><tr><th>Categoria</th><th>Meta fat. (R$)</th><th>Realizado (R$)</th><th>Situação</th><th>Meta margem %</th><th>Margem real %</th><th>Situação</th><th></th></tr></thead><tbody>${cats}</tbody></table></div>
          <div class="barra-acao">${U.push('fi.cat', NOVA_CAT, '+ Categoria')}</div>` +
          U.linha(f('fi.mAt', 'Meta de atendimentos do mês', { t: 'n', cls: 'curto' }), f('fi.rAt', 'Atendimentos realizados', { t: 'n', cls: 'curto' }), f('fi.mMg', 'Meta de margem bruta geral', { t: 'n', un: '%', cls: 'curto' })) + U.out('painel')) +
          U.bloco('2. Acompanhamento mensal 2027 (geral)', `<p class="dica">A meta mensal vem do painel acima (faturamento, atendimentos e margem geral).</p><div class="tab-rol"><table class="tab-dados"><thead><tr><th>Mês</th><th>Faturamento (R$)</th><th>% da meta</th><th>Atendimentos</th><th>% da meta</th><th>Ticket médio</th><th>Margem bruta %</th><th>% da meta</th></tr></thead><tbody>${meses}</tbody></table></div>`, false) +
          U.bloco('3. Precificação por categoria',
            U.aviso('<b>Atenção:</b> alguns medicamentos têm preço regulado. Confira a tabela e o <b>preço máximo permitido (CMED)</b> para produtos regulados. Use nos campos de impostos os percentuais informados pelo seu contador.', 'alerta') +
            `<div class="tab-rol"><table class="tab-dados"><thead><tr><th>Categoria</th><th>Custo (R$)</th><th>Despesas %</th><th>Impostos %</th><th>Margem desejada %</th><th>Preço mínimo</th><th>Preço sugerido</th></tr></thead><tbody>${preco}</tbody></table></div><p class="dica">Preço mínimo cobre custo, despesas e impostos (sem lucro). Preço sugerido inclui a margem desejada. Margens sobre o preço de venda.</p>`) +
          U.bloco('4. Simulador de promoção / desconto',
            U.aviso('Descubra <b>quanto a mais é preciso vender</b> para ganhar o mesmo lucro em R$ depois de um desconto.') +
            U.linha(f('fi.promo.preco', 'Preço de venda', { t: 'n', un: 'R$', ph: 'Ex.: 50,00' }), f('fi.promo.custo', 'Custo do produto', { t: 'n', un: 'R$', ph: 'Ex.: 35,00' }), f('fi.promo.desc', 'Desconto oferecido', { t: 'n', un: '%', ph: 'Ex.: 10' })) +
            f('fi.promo.margem', 'Ou informe só a margem atual (%) se não souber o custo', { t: 'n', cls: 'curto', un: '%', ph: 'Ex.: 30' }) + U.out('promo')) +
          U.despesas(['Mercadorias (compras)', 'Equipe (salários e encargos)', 'Aluguel', 'Energia e internet', 'Impostos', 'Taxas de cartão', 'Marketing', 'Sistema de gestão', 'Contador', 'Perdas e produtos vencidos', 'Despesas financeiras (juros, tarifas)', 'Outras']) +
          U.bloco('5. Preparação para a Reforma Tributária',
            U.aviso('<b>Confirme valores, alíquotas e datas atualizados com seu contador ou fonte oficial.</b> Este checklist não traz regras nem alíquotas.', 'legal') + U.checklist('fi.ref', REF, 'ref') +
            f('fi.rt.nota', 'Anotações do contador (campo livre)', { t: 'area', rows: 3, ph: 'Escreva aqui o que o contador orientar' }) +
            '<h4>Cenários: impacto estimado na margem</h4>' +
            U.linha(f('fi.rt.fat', 'Faturamento mensal de referência', { t: 'n', un: 'R$' }), f('fi.rt.mg', 'Margem bruta atual', { t: 'n', un: '%' })) +
            ['o', 'p', 's'].map(k => U.linha(f('fi.rt.' + k, { o: 'Otimista', p: 'Provável', s: 'Pessimista' }[k] + ': tamanho do impacto na margem', { t: 'n', un: 'pontos %', ph: 'Ex.: 1' }), f('fi.rt.' + k + 's', 'É um…', { t: 'sel', opts: [{ v: '', t: k === 'o' ? 'Ganho de margem' : 'Perda de margem' }, { v: k === 'o' ? 'perda' : 'ganho', t: k === 'o' ? 'Perda de margem' : 'Ganho de margem' }], cls: 'curto' }))).join('') + U.out('cenarios'), false);
      },
      calc(S) {
        const F = S.fi, o = {};
        let metaT = 0, realT = 0, mgPond = 0, mgBase = 0;
        F.cat.forEach((c, i) => {
          const pf = C.atingido(c.rf, c.mf, 'max'), pm = C.atingido(c.rm, c.mm, 'max');
          o['cf-' + i] = C.ok(pf) ? U.sem(pf) + ' ' + C.fmt(pf, 0) + '%' : '—';
          o['cm-' + i] = C.ok(pm) ? U.sem(pm) + ' ' + C.fmt(pm, 0) + '%' : '—';
          metaT += C.n0(c.mf); realT += C.n0(c.rf);
          if (C.tem(c.rm) && C.tem(c.rf)) { mgPond += C.n0(c.rm) * C.n0(c.rf); mgBase += C.n0(c.rf); }
        });
        const pt = C.atingido(realT, metaT, 'max'), mgReal = mgBase > 0 ? mgPond / mgBase : NaN, pa = C.atingido(F.rAt, F.mAt, 'max');
        const ticketR = C.div(realT, C.num(F.rAt)), ticketM = C.div(metaT, C.num(F.mAt));
        o.painel = `<p>Faturamento total: <b>${C.brl(realT)}</b> de ${C.brl(metaT)} ${C.ok(pt) ? U.sem(pt) + ' ' + C.fmt(pt, 0) + '%' : ''}</p><p>Margem bruta ponderada do realizado: <b>${C.pct(mgReal)}</b>${C.tem(F.mMg) ? ' (meta ' + C.pct(C.num(F.mMg)) + ')' : ''} · Atendimentos: ${C.ok(pa) ? U.sem(pa) + ' ' + C.fmt(pa, 0) + '%' : '—'}</p><p>Ticket médio realizado: <b>${C.brl(ticketR)}</b> · Ticket médio da meta: <b>${C.brl(ticketM)}</b></p>`;
        for (let k = 0; k < 12; k++) {
          const m = (F.mes || {})[k] || {};
          const pf = C.atingido(m.fat, metaT, 'max'), pa2 = C.atingido(m.at, F.mAt, 'max'), pm = C.atingido(m.mg, F.mMg, 'max');
          o['mf-' + k] = C.ok(pf) ? U.sem(pf) + ' ' + C.fmt(pf, 0) + '%' : '—';
          o['ma-' + k] = C.ok(pa2) ? U.sem(pa2) + ' ' + C.fmt(pa2, 0) + '%' : '—';
          o['mt-' + k] = C.brl(C.div(C.num(m.fat), C.num(m.at)));
          o['mm-' + k] = C.ok(pm) ? U.sem(pm) + ' ' + C.fmt(pm, 0) + '%' : '—';
        }
        F.cat.forEach((c, i) => { const r = C.precoCategoria((F.pc || {})[i] || {}); o['pm-' + i] = C.brl(r.min); o['ps-' + i] = C.brl(r.sug); });
        // promoção
        const pr = C.promo(F.promo || {});
        let h = '<p>Preencha preço e custo (ou só a margem) e o desconto.</p>';
        if (pr.ok) {
          h = `<p>Margem atual: <b>${C.pct(pr.margem)}</b> · Desconto: <b>${C.pct(pr.desc)}</b> · Nova margem sobre o preço com desconto: <b>${C.pct(pr.novaMargem)}</b></p>`;
          if (pr.nunca) h += '<div class="msg-alerta">⚠ O desconto é igual ou maior que a margem: vender mais NUNCA compensa — cada venda dá lucro zero ou prejuízo.</div>';
          else h += `<p class="frase">Com ${C.fmt(pr.desc, 0)}% de desconto numa margem de ${C.fmt(pr.margem, 0)}%, é preciso vender ${C.fmt(pr.aumento, 0)}% mais unidades para ganhar o mesmo.</p>`;
        }
        o.promo = h;
        Object.assign(o, U.despesasCalc(S, realT));
        o.ref = `<b>${U.contaChk('fi.ref', REF.length)} de ${REF.length}</b> itens concluídos.`;
        // cenários
        const base = C.num((F.rt || {}).fat), mg = C.num((F.rt || {}).mg);
        const R = F.rt || {};
        const mk = (k, padrao) => { const x = C.num(R[k]); if (!C.ok(x)) return NaN; const inv = R[k + 's'] ? true : false; const sinal = padrao * (inv ? -1 : 1); return sinal * x; };
        const cen = [['Otimista', mk('o', 1)], ['Provável', mk('p', -1)], ['Pessimista', mk('s', -1)]];
        o.cenarios = C.ok(base) && C.ok(mg) ? `<div class="tab-rol"><table class="tab-dados"><thead><tr><th>Cenário</th><th>Impacto (pontos %)</th><th>Margem resultante</th><th>Lucro bruto/mês</th><th>Diferença/mês</th></tr></thead><tbody>${cen.map(c => { const r = C.cenario(base, mg, c[1]); return `<tr><td>${c[0]}</td><td>${C.ok(c[1]) ? C.fmt(c[1], 1) : '—'}</td><td>${C.pct(r.margem)}</td><td>${C.brl(r.lucro)}</td><td class="${r.dif < 0 ? 'sem vermelho' : 'sem verde'}">${C.brl(r.dif)}</td></tr>`; }).join('')}</tbody></table></div><p class="dica">Valores informados por você: o site não sugere alíquotas nem prazos.</p>` : '<p>Preencha o faturamento de referência e a margem atual.</p>';
        return o;
      }
    },

    exemplo() {
      const cat = (n, mf, rf, mm, rm) => ({ n, mf, rf, mm, rm });
      return {
        meta: { negocio: 'Farmácia Saúde Viva (exemplo)', resp: 'Helena Prado (exemplo)' },
        p: { ramo: 'Farmácia', tempo: '12 anos', pessoas: '9', end: 'Rua Exemplo, 300 — Fartura/SP', cn: { 1: true, 2: true, 3: true, 4: true }, x_sistema: 'Sistema de gestão com emissão de notas', x_contador: 'Escritório de contabilidade local', dor: 'Vendo bem, mas quero acompanhar metas e não perder margem com descontos e mudanças de impostos.' },
        ident: { missao: 'Cuidar da saúde e do bem-estar da comunidade com atendimento responsável, preço justo e orientação de confiança.', visao: 'Ser a farmácia mais lembrada de Fartura, com crescimento sustentável e margem saudável.', valores: 'Responsabilidade, ética, cuidado e confiança.', paraQuem: 'Famílias de Fartura e região, em especial clientes de uso contínuo.', diferencial: 'Atendimento próximo, orientação responsável e entrega local.' },
        swot: { F: U.sw(['Estrutura comercial já organizada', 'Sistema de gestão em funcionamento', 'Atendimento próximo e confiável', 'Clientes de uso contínuo fiéis', 'Equipe treinada']), W: U.sw(['Metas pouco mensuráveis', 'Revisão de preços sem rotina', 'Promoções sem cálculo da margem', 'Pouco acompanhamento por categoria', 'Equipe não preparada para a reforma tributária']), O: U.sw(['Fidelização com cadastro e pontos', 'Serviços farmacêuticos', 'Perfumaria e dermocosméticos com mais margem', 'Entrega por WhatsApp']), T: U.sw(['Grandes redes com descontos agressivos', 'Preço regulado limita a margem', 'Mudanças da reforma tributária', 'Aumento dos preços de fornecedores']) },
        cruz: { FO: ['Usar o cadastro de clientes de uso contínuo para fidelizar com lembrete de recompra.', 'Ampliar perfumaria e dermocosméticos com a equipe treinada.'], WO: ['Criar painel de metas por categoria para aproveitar as oportunidades de margem.', ''], FT: ['Usar a fidelidade dos clientes e o atendimento para competir com as redes sem entrar em guerra de preço.', ''], WT: ['Calcular toda promoção e preparar a equipe e o sistema para a reforma tributária.', ''] },
        mk: { ticketM: '33,00', ticketR: '31,00', cadM: '3.000', cadR: '2.100', recM: '400', recR: '250', servM: '120', servR: '70', fid: { 0: true, 2: true } },
        fi: {
          dsp: [{ n: 'Mercadorias (compras)', v: '128.000,00', ant: '124.000,00', obs: 'Acompanhar prazo e preço dos fornecedores' }, { n: 'Equipe (salários e encargos)', v: '21.000,00', ant: '21.000,00', obs: '' }, { n: 'Aluguel', v: '4.500,00', ant: '4.500,00', obs: '' }, { n: 'Energia e internet', v: '2.200,00', ant: '2.000,00', obs: '' }, { n: 'Impostos', v: '9.500,00', ant: '9.200,00', obs: 'Confirmar enquadramento com o contador' }, { n: 'Taxas de cartão', v: '3.700,00', ant: '3.500,00', obs: 'Negociar taxas' }, { n: 'Marketing', v: '800,00', ant: '800,00', obs: '' }, { n: 'Sistema de gestão', v: '600,00', ant: '600,00', obs: '' }, { n: 'Contador', v: '900,00', ant: '900,00', obs: '' }, { n: 'Perdas e produtos vencidos', v: '1.800,00', ant: '1.100,00', obs: 'Vencidos subiram: revisar estoque' }, { n: 'Despesas financeiras (juros, tarifas)', v: '700,00', ant: '650,00', obs: '' }, { n: 'Outras', v: '500,00', ant: '500,00', obs: '' }],
          cat: [cat('Medicamentos de marca', '60.000,00', '54.000,00', '22', '21'), cat('Genéricos e similares', '70.000,00', '66.000,00', '38', '36'), cat('Perfumaria e higiene', '30.000,00', '31.000,00', '35', '33'), cat('Dermocosméticos', '25.000,00', '20.000,00', '42', '40'), cat('Outros', '15.000,00', '14.000,00', '30', '29')],
          mAt: '6.000', rAt: '5.500', mMg: '33',
          mes: { 0: { fat: '185.000,00', at: '5.500', mg: '31' }, 1: { fat: '190.000,00', at: '5.600', mg: '31,5' }, 2: { fat: '198.000,00', at: '5.800', mg: '32' } },
          pc: { 0: { custo: '30,00', desp: '15', imp: '5', marg: '22' }, 1: { custo: '10,00', desp: '15', imp: '5', marg: '38' }, 2: { custo: '8,00', desp: '15', imp: '5', marg: '35' }, 3: { custo: '40,00', desp: '15', imp: '5', marg: '42' } },
          promo: { preco: '50,00', custo: '35,00', desc: '10', margem: '' },
          ref: { 0: true, 1: true },
          rt: { nota: 'Marcar reunião com o contador para janeiro.', fat: '185.000,00', mg: '31', o: '1', p: '0,5', s: '2' }
        },
        gm: U.garg(['Poucos clientes cadastrados para fidelizar', 'Ticket médio abaixo do possível', 'Baixa recompra de uso contínuo acompanhada'], 3),
        gf: U.garg(['Metas mensais sem acompanhamento por categoria', 'Promoções que reduzem a margem sem cálculo', 'Despreparo para a reforma tributária'], 3),
        metas: [
          U.meta({ tipo: 'Marketing', titulo: 'Clientes cadastrados', esp: 'Aumentar os clientes cadastrados com WhatsApp e autorização de contato', ind: 'Nº de clientes cadastrados', un: 'clientes', at: '2.100', mt: '3.000', atg: 'Pedir cadastro em todo atendimento', rel: 'Base para fidelizar e lembrar recompra', gargalo: 'Poucos clientes cadastrados para fidelizar', prazo: '2027-06-30', mensal: ['2.250', '2.450', '2.650'], ac: 'Pedir cadastro no balcão' }),
          U.meta({ tipo: 'Marketing', titulo: 'Ticket médio', esp: 'Aumentar o ticket médio com venda sugestiva e perfumaria', ind: 'Ticket médio (R$)', un: 'R$', at: '31,00', mt: '33,00', atg: 'Treinar a equipe e organizar vitrines', rel: 'Aumenta o faturamento sem depender de mais clientes', gargalo: 'Ticket médio abaixo do possível', prazo: '2027-06-30', mensal: ['31,50', '32,00', '32,50'], ac: 'Treinar equipe em venda sugestiva' }),
          U.meta({ tipo: 'Marketing', titulo: 'Recompra de uso contínuo', esp: 'Aumentar os clientes em lembrete de recompra autorizado', ind: 'Nº de clientes em lembrete de recompra', un: 'clientes', at: '250', mt: '400', atg: 'Cadastrar clientes de uso contínuo existentes', rel: 'Recompra previsível e fidelização', gargalo: 'Baixa recompra de uso contínuo acompanhada', prazo: '2027-09-30', mensal: ['280', '320', '350'], ac: 'Cadastrar com autorização' }),
          U.meta({ tipo: 'Finanças', titulo: 'Faturamento mensal', esp: 'Atingir a meta de faturamento mensal acompanhando o painel por categoria', ind: 'Faturamento mensal (R$)', un: 'R$', at: '185.000,00', mt: '200.000,00', atg: 'Meta por categoria revisada toda semana', rel: 'Principal base de resultado', gargalo: 'Metas mensais sem acompanhamento por categoria', prazo: '2027-06-30', mensal: ['185.000,00', '190.000,00', '198.000,00'], ac: 'Reunião semanal de 15 minutos' }),
          U.meta({ tipo: 'Finanças', titulo: 'Margem bruta', esp: 'Manter a margem bruta geral em pelo menos 33%, controlando descontos', ind: 'Margem bruta (%)', un: '%', at: '31', mt: '33', atg: 'Revisão de preços e promoções calculadas', rel: 'Rentabilidade é o objetivo, não só vender mais', gargalo: 'Promoções que reduzem a margem sem cálculo', prazo: '2027-06-30', mensal: ['31', '31,5', '32'], ac: 'Simulador de promoção' }),
          U.meta({ tipo: 'Finanças', titulo: 'Preparação para a reforma tributária', esp: 'Concluir os 6 itens do checklist de preparação com o contador', ind: 'Nº de itens do checklist concluídos', un: 'itens', at: '2', mt: '6', atg: 'Um item por mês com o contador', rel: 'Evitar surpresas na margem e no fluxo de caixa', gargalo: 'Despreparo para a reforma tributária', prazo: '2027-06-30', mensal: ['2', '3', '4'], ac: 'Reunião com o contador' })
        ],
        acoes: [
          U.ac('Definir metas por categoria', 'Acompanhamento mensurável', 'Helena', 'Farmácia', '10/01/2027', 'Preencher o painel de metas deste site', 'Sem custo', 'Feito', true),
          U.ac('Regra interna de desconto com simulação', 'Evitar perder margem', 'Helena', 'Farmácia', '20/01/2027', 'Usar o simulador antes de toda promoção', 'Sem custo', 'Fazendo', true),
          U.ac('Revisar a precificação por categoria', 'Proteger a rentabilidade', 'Helena e contador', 'Escritório', '31/01/2027', 'Usar a calculadora do site', 'Sem custo', 'A fazer', true),
          U.ac('Reunião com o contador sobre a reforma tributária', 'Preparar o negócio', 'Helena', 'Escritório contábil', 'Janeiro/2027', 'Levar o checklist e anotar as orientações', 'Conforme combinado', 'A fazer', true),
          U.ac('Cadastro de clientes com WhatsApp', 'Fidelização', 'Balconistas', 'Balcão', 'Já', 'Pedir cadastro com autorização', 'Sem custo', 'Fazendo', true),
          U.ac('Treinar a equipe em venda sugestiva', 'Aumentar ticket médio', 'Helena', 'Farmácia', 'Fevereiro/2027', 'Reunião mensal e metas por atendente', 'Sem custo', 'A fazer', false),
          U.ac('Campanha sazonal de perfumaria e higiene', 'Ticket com maior margem', 'Helena', 'Instagram e balcão', 'Março/2027', 'Planejar datas sem divulgar medicamentos', 'R$ 300,00', 'A fazer', false)
        ],
        fim: { data: '2026-12-21', local: 'Fartura/SP' }
      };
    }
  };
})();
