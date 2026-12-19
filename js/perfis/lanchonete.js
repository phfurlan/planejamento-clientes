/* Perfil 4 — Lanchonete "Clube da Esquina Botequim" (Fartura/SP) */
(function () {
  'use strict';
  const C = window.CALC, U = window.U, f = U.f, esc = U.esc;
  const PROC = [
    ['Compras e recebimento', ['Lista de compras baseada no estoque mínimo', 'Cotação com pelo menos 2 fornecedores', 'Conferência de quantidade, qualidade e validade no recebimento', 'Registro das notas e prazos de pagamento']],
    ['Estoque (PEPS e validade)', ['Organização por PEPS (primeiro que entra, primeiro que sai)', 'Etiqueta de validade nos produtos abertos', 'Contagem de estoque periódica', 'Registro de perdas e desperdício']],
    ['Produção padronizada', ['Receitas e porções padronizadas (ficha técnica)', 'Pesagem/medição dos ingredientes', 'Planejamento da produção do dia', 'Controle de armazenamento e temperatura']],
    ['Atendimento e caixa', ['Roteiro de atendimento padronizado', 'Cardápio atualizado com os preços corretos', 'Conferência da comanda com o pedido', 'Caixa da empresa separado do dinheiro do dono']],
    ['Higiene e limpeza', ['Rotina de limpeza por turno, com responsável', 'Higiene pessoal e uniforme da equipe', 'Limpeza periódica de coifa, gordura e equipamentos', 'Descarte correto de lixo e óleo usado']],
    ['Fechamento diário', ['Conferência do caixa (sangria e fechamento)', 'Registro das vendas do dia por forma de pagamento', 'Conferência do estoque crítico', 'Desligar equipamentos e checar o local']]
  ];
  const NOVO_ING = { n: '', u: '', q: '', pc: '', qc: '', fc: '' };
  const NOVO_PROD = () => ({ nome: '', rend: '1', extras: '', margem: '65', preco: '', vendas: '', ing: [Object.assign({}, NOVO_ING)] });

  U.fns.gerarProc = () => {
    const S = U.S; let n = 0;
    PROC.forEach((g, gi) => g[1].forEach((t, ii) => {
      const k = gi + '_' + ii, it = (S.fi.proc || {})[k];
      if (it && it.s === 'nao' && !S.acoes.some(a => a.ref === 'proc-' + k)) {
        const a = U.ac('Implantar: ' + t, 'Processo interno ainda não existe (' + g[0] + ')', it.r || '', 'Lanchonete', '', 'Definir responsável, frequência (' + (it.fr || 'a combinar') + ') e passo a passo', 'Sem custo', 'A fazer', false);
        a.ref = 'proc-' + k; S.acoes.push(a); n++;
      }
    }));
    alert(n ? n + ' ação(ões) criada(s) na etapa 8 (Plano 5W2H).' : 'Nenhum item novo marcado como “Não fazemos”.');
  };

  function metaTrack(id, label, un) {
    return U.linha(f('mk.' + id + 'M', label + ' — meta', { t: 'n', un }), f('mk.' + id + 'R', label + ' — realizado', { t: 'n', un }), `<div class="campo"><label>Situação</label><div data-out="mk-${id}">—</div></div>`);
  }

  window.PERFIS['lanchonete'] = {
    id: 'lanchonete', nome: 'Lanchonete / botequim', cidade: 'Fartura/SP', icone: '🍔', cor: '#8c1c2f', clara: '#f8e6e9',
    exemploNome: 'Botequim da Esquina', exemploDor: 'Vendo bem, mas no fim do mês o dinheiro não sobra e não sei o lucro de cada lanche.',
    alertaPerfil: 'Lembrete do ramo: o marketing digital já foi trabalhado. Aqui o foco é <b>financeiro</b>: ficha técnica, CMV, margem e processos internos.',
    canais: ['Instagram', 'WhatsApp', 'iFood / apps de entrega', 'Google Meu Negócio', 'Indicação / boca a boca', 'Ponto físico', 'Cardápio digital / QR Code', 'Facebook'],
    perfilExtra: [{ k: 'cardapio', label: 'Itens principais do cardápio', ph: 'Ex.: lanches, porções, pratos e bebidas' }, { k: 'servico', label: 'Como atende', ph: 'Ex.: salão, balcão, entrega' }],
    ident: {
      missao: ['Servir comida de qualidade, com preço justo e atendimento acolhedor, no clima de botequim da cidade.', 'Ser o ponto de encontro de Fartura, com sabor caseiro e bom atendimento.'],
      visao: ['Ser a lanchonete mais querida da cidade, com lucro saudável e gestão organizada.', 'Ter um negócio organizado, que dá lucro e funciona sem depender de uma só pessoa.'],
      valores: ['Sabor, higiene, honestidade, atendimento acolhedor e organização.', 'Qualidade, respeito ao cliente, trabalho em equipe e responsabilidade.'],
      paraQuem: ['Moradores de Fartura e região: famílias, trabalhadores e jovens que querem comer bem e pagar justo.', 'Clientes de todas as idades que buscam lanche, porção e bebida gelada.'],
      diferencial: ['Sabor caseiro, ambiente descontraído e atendimento de quem conhece o cliente pelo nome.', 'Receitas próprias e preço justo no clima de botequim.']
    },
    swot: {
      F: ['Sabor e receitas conhecidas na cidade', 'Ponto bem localizado', 'Atendimento acolhedor', 'Marketing digital já trabalhado', 'Clientes fiéis', 'Cardápio variado', 'Equipe que conhece a rotina', 'Ambiente descontraído'],
      W: ['Não conhece o custo de cada produto', 'Preços definidos sem ficha técnica', 'Mistura o dinheiro da empresa com o do dono', 'Processos internos pouco padronizados', 'Controle de estoque fraco, com desperdício', 'Não sabe o ponto de equilíbrio', 'Sem fluxo de caixa organizado', 'Depende do dono para decidir tudo'],
      O: ['Ajustar preços com base em ficha técnica', 'Engenharia de cardápio para destacar os mais lucrativos', 'Combos e promoções calculadas', 'Delivery e retirada no balcão', 'Parcerias com empresas próximas', 'Redução de desperdício', 'Eventos e datas comemorativas', 'Fidelização de clientes com cadastro'],
      T: ['Aumento no preço dos insumos', 'Concorrência de outros lanches e apps', 'Taxas de cartão e aplicativos', 'Clientes sensíveis a preço', 'Fiscalização sanitária', 'Dificuldade de manter funcionários', 'Sazonalidade de movimento', 'Queda de renda dos moradores']
    },
    garg: {
      m: ['Pouco acompanhamento do número de pedidos por dia', 'Ticket médio baixo', 'Poucas avaliações no Google', 'Crescimento de seguidores parado', 'Promoções sem cálculo de resultado', 'Pouco aproveitamento do cardápio digital'],
      f: ['Não sei o custo real de cada produto', 'Preços sem base em ficha técnica', 'CMV acima do ideal', 'Dinheiro da empresa misturado com o do dono', 'Não sei o ponto de equilíbrio', 'Desperdício e estoque sem controle', 'Fluxo de caixa sem registro']
    },
    metas: [
      { tipo: 'Marketing', titulo: 'Pedidos por dia', esp: 'Acompanhar e aumentar a média de pedidos por dia', ind: 'Nº médio de pedidos por dia', un: 'pedidos', dir: 'max', como: 'Registrar pedidos diariamente e criar ação nos dias mais fracos' },
      { tipo: 'Marketing', titulo: 'Ticket médio', esp: 'Aumentar o valor médio gasto por cliente com combos e sugestão no atendimento', ind: 'Ticket médio (R$)', un: 'R$', dir: 'max', como: 'Treinar equipe para sugerir bebida e acompanhamento; criar combos' },
      { tipo: 'Marketing', titulo: 'Avaliações no Google', esp: 'Aumentar o número de avaliações no Google', ind: 'Nº de avaliações no Google', un: 'avaliações', dir: 'max', como: 'Pedir avaliação com QR Code no balcão' },
      { tipo: 'Marketing', titulo: 'Seguidores no Instagram', esp: 'Manter o crescimento de seguidores do Instagram do botequim', ind: 'Nº de seguidores', un: 'seguidores', dir: 'max', como: 'Acompanhar mensalmente; manter rotina já criada' },
      { tipo: 'Marketing', titulo: 'Clientes cadastrados', esp: 'Cadastrar clientes para avisar de promoções por WhatsApp', ind: 'Nº de clientes cadastrados', un: 'clientes', dir: 'max', como: 'Pedir o WhatsApp no pagamento e enviar novidades' },
      { tipo: 'Marketing', titulo: 'Vendas de combos', esp: 'Aumentar a participação de combos calculados nas vendas', ind: '% de vendas em combos', un: '%', dir: 'max', como: 'Calcular combos pela ficha técnica e destacar no cardápio' },
      { tipo: 'Finanças', titulo: 'CMV geral', esp: 'Reduzir o CMV geral para a meta definida', ind: 'CMV geral (%)', un: '%', dir: 'min', como: 'Revisar fichas, fornecedores e porções' },
      { tipo: 'Finanças', titulo: 'Produtos com ficha técnica', esp: 'Cadastrar a ficha técnica dos produtos mais vendidos', ind: 'Nº de produtos com ficha técnica', un: 'fichas', dir: 'max', como: 'Cadastrar 2 produtos por semana nesta ferramenta' },
      { tipo: 'Finanças', titulo: 'Margem de contribuição', esp: 'Aumentar a margem de contribuição geral', ind: 'Margem de contribuição (%)', un: '%', dir: 'max', como: 'Ajustar preços dos itens “burro de carga” e reduzir desperdício' },
      { tipo: 'Finanças', titulo: 'Fluxo de caixa registrado', esp: 'Registrar o fluxo de caixa todos os dias', ind: 'Dias do mês com caixa registrado', un: 'dias', dir: 'max', como: 'Fechamento diário com planilha ou caderno' },
      { tipo: 'Finanças', titulo: 'Pró-labore definido', esp: 'Definir e retirar um pró-labore fixo, separando o dinheiro da empresa', ind: 'Meses com pró-labore fixo retirado', un: 'meses', dir: 'max', como: 'Combinar o valor com o contador e fazer a retirada em data fixa' },
      { tipo: 'Finanças', titulo: 'Desperdício', esp: 'Reduzir perdas por validade e preparo excessivo', ind: 'Perdas do mês (R$)', un: 'R$', dir: 'min', como: 'PEPS, etiquetas de validade e produção planejada' }
    ],
    acoes: [
      { oque: 'Cadastrar a ficha técnica dos 5 produtos mais vendidos', porque: 'Saber o custo e a margem real', como: 'Usar a ficha técnica desta ferramenta com as notas de compra', quanto: 'Sem custo' },
      { oque: 'Revisar preços dos itens com CMV acima da meta', porque: 'Proteger a margem', como: 'Comparar preço praticado com o sugerido e ajustar em etapas', quanto: 'Sem custo' },
      { oque: 'Fazer engenharia de cardápio', porque: 'Destacar o que dá lucro', como: 'Classificar produtos em estrela, burro de carga, quebra-cabeça e abacaxi', quanto: 'Sem custo' },
      { oque: 'Definir pró-labore e separar contas', porque: 'Separar dinheiro da empresa e do dono', como: 'Combinar valor com o contador e abrir conta PJ, se ainda não houver', quanto: 'Sem custo' },
      { oque: 'Implantar o fechamento diário do caixa', porque: 'Controle e segurança', como: 'Conferir caixa e registrar vendas do dia', quanto: 'Sem custo' },
      { oque: 'Implantar PEPS e etiqueta de validade', porque: 'Reduzir desperdício', como: 'Etiquetar e organizar o estoque', quanto: 'R$ 50,00 (etiquetas, exemplo)' },
      { oque: 'Cotar insumos com 2 fornecedores', porque: 'Reduzir o custo dos ingredientes', como: 'Comparar preço, prazo e qualidade', quanto: 'Sem custo' },
      { oque: 'Criar combos calculados', porque: 'Aumentar o ticket médio sem perder margem', como: 'Calcular margem do combo pela ficha técnica', quanto: 'Sem custo' },
      { oque: 'Planilha de fluxo de caixa do mês', porque: 'Saber o saldo real', como: 'Registrar entradas e saídas diariamente', quanto: 'Sem custo' }
    ],
    ind: ['CMV geral (%)', 'Margem de contribuição (%)', 'Faturamento mensal (R$)', 'Nº médio de pedidos por dia', 'Ticket médio (R$)', 'Nº de produtos com ficha técnica', 'Perdas do mês (R$)', 'Nº de avaliações no Google', 'Nº de seguidores'],
    roteiroExtra: { e1: ['Levantar notas de compra e itens mais vendidos'], e2: ['Cadastrar fichas técnicas dos principais produtos'], e3: ['Definir responsáveis pelos processos internos'] },

    init(S) {
      S.fi.cmvMeta = '35'; S.fi.prod = [NOVO_PROD()]; S.fi.proc = {};
      U.seedLv(S, 'fi.fixos', ['Aluguel', 'Funcionários (salários e encargos)', 'Energia', 'Gás', 'Contador', 'Outras despesas fixas']);
      U.seedLv(S, 'fi.ent', ['Vendas no balcão/salão', 'Vendas por cartão/aplicativos']);
      U.seedLv(S, 'fi.sai', ['Fornecedores', 'Despesas fixas', 'Taxas de cartão/app', 'Retirada do dono (pró-labore)']);
    },

    mkt: {
      render() {
        return U.aviso('O marketing digital já foi trabalhado. Aqui é só <b>acompanhar metas</b>.') +
          U.bloco('Acompanhamento de metas de marketing',
            metaTrack('ped', 'Pedidos por dia', 'pedidos') + metaTrack('ticket', 'Ticket médio', 'R$') + metaTrack('aval', 'Avaliações no Google', 'nº') + metaTrack('seg', 'Seguidores', 'nº'));
      },
      calc(S) {
        const o = {};
        ['ped', 'ticket', 'aval', 'seg'].forEach(k => { const p = C.atingido(S.mk[k + 'R'], S.mk[k + 'M'], 'max'); o['mk-' + k] = C.ok(p) ? U.sem(p) + ' ' + C.fmt(p, 0) + '%' : '—'; });
        return o;
      }
    },

    fin: {
      render(S) {
        const prods = S.fi.prod.map((p, i) => `<details class="bloco" ${i === 0 ? 'open' : ''}><summary>🍽 Ficha ${i + 1}: ${esc(p.nome || 'novo produto')}</summary><div class="corpo-bloco">
          ${U.linha(f('fi.prod.' + i + '.nome', 'Nome do produto/prato', { ph: 'Ex.: X-Burger da casa' }), f('fi.prod.' + i + '.rend', 'Rendimento (porções)', { t: 'n', cls: 'curto', ph: '1' }), f('fi.prod.' + i + '.extras', 'Custos extras', { t: 'n', un: 'R$', cls: 'curto', hint: 'Embalagem, gás…', ph: '0,00' }))}
          <h4>Ingredientes</h4>
          ${(p.ing || []).map((g, k) => `<div class="cartao"><div class="meta-topo">${U.cel('fi.prod.' + i + '.ing.' + k + '.n', 'Ingrediente', { ph: 'Ingrediente' })}${U.del('fi.prod.' + i + '.ing', k)}</div>${U.linha(f('fi.prod.' + i + '.ing.' + k + '.u', 'Unidade', { cls: 'curto', ph: 'kg, un, L' }), f('fi.prod.' + i + '.ing.' + k + '.q', 'Quantidade usada', { t: 'n', cls: 'curto' }), f('fi.prod.' + i + '.ing.' + k + '.pc', 'Preço de compra (R$)', { t: 'n', cls: 'curto' }), f('fi.prod.' + i + '.ing.' + k + '.qc', 'Qtd. comprada', { t: 'n', cls: 'curto' }), f('fi.prod.' + i + '.ing.' + k + '.fc', 'Fator de correção (perda)', { t: 'n', cls: 'curto', ph: '1', hint: 'Vazio = 1 (sem perda)' }))}</div>`).join('')}
          ${U.push('fi.prod.' + i + '.ing', NOVO_ING, '+ Ingrediente')}
          ${U.linha(f('fi.prod.' + i + '.margem', 'Margem desejada sobre o preço', { t: 'n', un: '%', cls: 'curto', ph: '65' }), f('fi.prod.' + i + '.preco', 'Preço praticado hoje', { t: 'n', un: 'R$', cls: 'curto' }), f('fi.prod.' + i + '.vendas', 'Vendas por mês (unidades)', { t: 'n', cls: 'curto' }))}
          ${U.out('fx-' + i)}<div class="barra-acao">${U.del('fi.prod', i, 'Remover este produto')} <small>Remover ficha</small></div></div></details>`).join('');
        const grupos = PROC.map((g, gi) => `<h4>${g[0]}</h4>` + g[1].map((t, ii) => { const k = gi + '_' + ii; return `<div class="cartao"><b>${esc(t)}</b>${U.linha(f('fi.proc.' + k + '.s', 'Fazemos?', { t: 'sel', opts: [{ v: '', t: '—' }, { v: 'sim', t: 'Sim, fazemos' }, { v: 'parcial', t: 'Mais ou menos' }, { v: 'nao', t: 'Não fazemos' }], cls: 'curto' }), f('fi.proc.' + k + '.r', 'Responsável', { ph: 'Quem?' }), f('fi.proc.' + k + '.fr', 'Frequência', { ph: 'Ex.: diária', cls: 'curto' }))}</div>`; }).join('')).join('');
        return U.bloco('1. Ficha técnica de produtos (principal módulo)',
          U.aviso('O custo é calculado por: <b>preço de compra ÷ quantidade comprada × quantidade usada × fator de correção</b>. Alerta vermelho se o CMV passar da meta.') +
          f('fi.cmvMeta', 'Meta de CMV (custo da mercadoria vendida)', { t: 'n', un: '%', cls: 'curto', ph: '35' }) + prods +
          `<div class="barra-acao">${U.push('fi.prod', NOVO_PROD(), '+ Novo produto')}</div>` + U.out('rank')) +
          U.bloco('2. Engenharia de cardápio simples', U.aviso('Use as <b>vendas por mês</b> e o <b>preço praticado</b> de cada ficha. O site separa em Estrela, Burro de carga, Quebra-cabeça e Abacaxi.') + '<div data-out="eng" class="cardapio"></div>') +
          U.bloco('3. Finanças do mês',
            U.linha(f('fi.fat', 'Faturamento mensal', { t: 'n', un: 'R$', ph: 'Ex.: 38.000,00' }), f('fi.cmv', 'CMV geral', { t: 'n', un: '%', ph: 'Vazio = calcula pelas fichas' }), f('fi.taxas', 'Taxas de cartão/app', { t: 'n', un: '% do fat.', ph: 'Ex.: 4' })) +
            U.lv('fi.fixos', 'Despesas fixas (aluguel, funcionários, energia, gás, etc.)') + f('fi.prolabore', 'Pró-labore do dono (retirada fixa)', { t: 'n', un: 'R$', cls: 'curto', ph: 'Ex.: 4.000,00' }) + U.out('fin') +
            '<h3>Fluxo de caixa simples do mês</h3>' + U.lv('fi.ent', 'Entradas do mês') + U.lv('fi.sai', 'Saídas do mês') + U.out('caixa')) +
          U.despesas(['Insumos e mercadorias (compras)', 'Funcionários (salários e encargos)', 'Aluguel', 'Energia', 'Gás', 'Taxas de cartão e aplicativos', 'Embalagens e descartáveis', 'Manutenção', 'Marketing', 'Limpeza e higiene', 'Contador e impostos', 'Desperdício e perdas', 'Outras']) +
          U.bloco('5. Processos internos (checklists)', U.aviso('Marque o que já fazem. Itens “Não fazemos” viram ações no plano 5W2H.') + grupos + `<div class="barra-acao">${U.fn('gerarProc', '⚡ Gerar ações 5W2H dos itens “Não fazemos”', '', '')}</div>` + U.out('procRes'), false);
      },
      calc(S) {
        const F = S.fi, o = {}, meta = F.cmvMeta;
        const itens = [];
        let somaCusto = 0, somaVenda = 0;
        F.prod.forEach((p, i) => {
          const r = C.ficha(Object.assign({}, p, { cmvMeta: meta }));
          let h = `<p>Custo total: <b>${C.brl(r.custoTotal)}</b> · <b>Custo por porção: ${C.brl(r.porcao)}</b></p><p>Preço sugerido: <b>${C.brl(r.sug)}</b>${C.ok(r.markup) ? ` (markup ${C.fmt(r.markup, 2)}×)` : ''}</p>`;
          if (C.ok(r.margemReal)) { h += `<p>Margem real: <b>${C.pct(r.margemReal)}</b> · CMV: <b>${C.pct(r.cmv)}</b> · Lucro por unidade: <b>${C.brl(r.lucroUn)}</b></p>`; h += r.alerta ? `<div class="msg-alerta">⚠ CMV acima da meta de ${C.pct(C.num(meta), 0)} — revise ingredientes, porção ou preço.</div>` : '<div class="msg-ok">✓ CMV dentro da meta.</div>'; }
          o['fx-' + i] = h;
          const v = C.num(p.vendas);
          itens.push({ nome: p.nome || 'Produto ' + (i + 1), vendas: v, mu: r.lucroUn, margem: r.margemReal, cmv: r.cmv, porcao: r.porcao, preco: C.num(p.preco) });
          if (C.ok(v) && C.ok(r.porcao) && C.ok(C.num(p.preco))) { somaCusto += r.porcao * v; somaVenda += C.num(p.preco) * v; }
        });
        const rk = itens.filter(i => C.ok(i.margem)).sort((a, b) => b.margem - a.margem);
        o.rank = rk.length ? `<h3>Ranking de margem</h3><div class="tab-rol"><table class="tab-dados"><thead><tr><th>#</th><th>Produto</th><th>Preço</th><th>Custo/porção</th><th>Margem</th><th>CMV</th></tr></thead><tbody>${rk.map((i, k) => `<tr><td>${k + 1}</td><td>${esc(i.nome)}</td><td>${C.brl(i.preco)}</td><td>${C.brl(i.porcao)}</td><td>${C.pct(i.margem)}</td><td class="${i.cmv > C.num(meta) ? 'sem vermelho' : ''}">${C.pct(i.cmv)}</td></tr>`).join('')}</tbody></table></div>` : '';
        const eng = C.engenharia(itens);
        o.eng = eng.length ? eng.map(i => `<div class="grupo-eng"><b>${esc(i.nome)}</b> — ${{ 'Estrela': '⭐', 'Burro de carga': '🫏', 'Quebra-cabeça': '🧩', 'Abacaxi': '🍍' }[i.grupo]} <b>${i.grupo}</b><br><small>${C.ENG_TEXTO[i.grupo]}</small></div>`).join('') : '<p>Preencha vendas por mês e preço praticado nas fichas.</p>';
        const cmvCalc = somaVenda > 0 ? somaCusto / somaVenda * 100 : NaN;
        const cmvUsado = C.tem(F.cmv) ? C.num(F.cmv) : cmvCalc;
        const r = C.lanchonete({ fat: F.fat, cmv: cmvUsado, taxas: F.taxas, fixo: U.soma('fi.fixos'), prolabore: F.prolabore });
        let h = `<p>CMV geral usado: <b>${C.pct(cmvUsado)}</b>${!C.tem(F.cmv) && C.ok(cmvCalc) ? ' <small>(calculado pelas fichas)</small>' : ''} · Margem de contribuição: <b>${C.pct(r.mcPct)}</b> (${C.brl(r.mc)})</p><p>Despesas fixas + pró-labore: <b>${C.brl(r.fixoTot)}</b></p>`;
        if (C.ok(r.pe)) h += `<p class="frase">Ponto de equilíbrio: você precisa faturar ${C.brl(r.pe)} por mês para cobrir tudo${C.ok(r.folga) ? ` (faturamento atual está ${r.folga >= 0 ? C.pct(r.folga, 0) + ' acima' : C.pct(-r.folga, 0) + ' abaixo'})` : ''}.</p><p class="destaque">Lucro estimado do mês: ${C.brl(r.lucro)}</p>`;
        o.fin = h;
        const ent = U.soma('fi.ent'), sai = U.soma('fi.sai');
        o.caixa = `<p>Entradas: <b>${C.brl(ent)}</b> · Saídas: <b>${C.brl(sai)}</b></p><p class="destaque">Saldo do mês: ${C.brl(ent - sai)}</p>`;
        let n = 0, nao = 0; PROC.forEach((g, gi) => g[1].forEach((t, ii) => { const it = (F.proc || {})[gi + '_' + ii]; if (it && it.s === 'sim') n++; if (it && it.s === 'nao') nao++; }));
        o.procRes = `<b>${n}</b> processos em dia · <b>${nao}</b> “não fazemos”.`;
        return Object.assign(o, U.totais(['fi.fixos', 'fi.ent', 'fi.sai']), U.despesasCalc(S, C.num(F.fat)));
      }
    },

    exemplo() {
      const ing = (n, u, q, pc, qc, fc) => ({ n, u, q, pc, qc, fc: fc || '' });
      return {
        meta: { negocio: 'Botequim da Esquina (exemplo)', resp: 'Antônio Alves (exemplo)' },
        p: { ramo: 'Lanchonete / botequim', tempo: '4 anos', pessoas: '6', end: 'Rua Exemplo, 15 — Fartura/SP', cn: { 0: true, 1: true, 3: true, 5: true }, x_cardapio: 'Lanches, porções, pratos executivos e bebidas', x_servico: 'Salão, balcão e entrega', dor: 'Vendo bem, mas no fim do mês o dinheiro não sobra e não sei o lucro de cada lanche.' },
        ident: { missao: 'Servir comida de qualidade, com preço justo e atendimento acolhedor, no clima de botequim da cidade.', visao: 'Ser a lanchonete mais querida de Fartura, com lucro saudável e gestão organizada.', valores: 'Sabor, higiene, honestidade e organização.', paraQuem: 'Moradores de Fartura e região: famílias, trabalhadores e jovens.', diferencial: 'Sabor caseiro, ambiente descontraído e atendimento de quem conhece o cliente pelo nome.' },
        swot: { F: U.sw(['Sabor e receitas conhecidas na cidade', 'Ponto bem localizado', 'Atendimento acolhedor', 'Marketing digital já trabalhado', 'Clientes fiéis']), W: U.sw(['Não conhece o custo de cada produto', 'Mistura dinheiro da empresa com o do dono', 'Processos internos pouco padronizados', 'Controle de estoque fraco, com desperdício', 'Não sabe o ponto de equilíbrio']), O: U.sw(['Ajustar preços com base em ficha técnica', 'Engenharia de cardápio', 'Combos calculados', 'Redução de desperdício']), T: U.sw(['Aumento no preço dos insumos', 'Concorrência de apps e outros lanches', 'Taxas de cartão e aplicativos', 'Dificuldade de manter funcionários']) },
        cruz: { FO: ['Usar o sabor conhecido para vender combos calculados.', 'Destacar no cardápio os itens estrela.'], WO: ['Fazer fichas técnicas para ajustar preços.', ''], FT: ['Usar a fidelidade dos clientes para ajustar preços aos poucos diante do aumento dos insumos.', ''], WT: ['Controlar estoque e desperdício para suportar o aumento dos custos.', 'Separar o dinheiro do dono do da empresa.'] },
        mk: { pedM: '90', pedR: '75', ticketM: '30,00', ticketR: '27,00', avalM: '120', avalR: '95', segM: '3.000', segR: '2.800' },
        fi: {
          cmvMeta: '35',
          dsp: [{ n: 'Insumos e mercadorias (compras)', v: '14.500,00', ant: '13.200,00', obs: 'Subiu mais que as vendas: revisar fichas' }, { n: 'Funcionários (salários e encargos)', v: '9.000,00', ant: '9.000,00', obs: '' }, { n: 'Aluguel', v: '3.500,00', ant: '3.500,00', obs: '' }, { n: 'Energia', v: '1.100,00', ant: '1.000,00', obs: '' }, { n: 'Gás', v: '600,00', ant: '550,00', obs: '' }, { n: 'Taxas de cartão e aplicativos', v: '1.520,00', ant: '1.400,00', obs: 'Negociar taxas' }, { n: 'Embalagens e descartáveis', v: '700,00', ant: '600,00', obs: '' }, { n: 'Manutenção', v: '300,00', ant: '150,00', obs: '' }, { n: 'Marketing', v: '400,00', ant: '400,00', obs: '' }, { n: 'Limpeza e higiene', v: '350,00', ant: '340,00', obs: '' }, { n: 'Contador e impostos', v: '450,00', ant: '450,00', obs: '' }, { n: 'Desperdício e perdas', v: '900,00', ant: '600,00', obs: 'Perdas subiram: controlar validade' }, { n: 'Outras', v: '600,00', ant: '500,00', obs: '' }], prod: [
            { nome: 'X-Burger da casa', rend: '1', extras: '1,20', margem: '60', preco: '24,00', vendas: '420', ing: [ing('Pão de hambúrguer', 'un', '1', '18,00', '6'), ing('Carne moída', 'kg', '0,15', '32,00', '1', '1,10'), ing('Queijo mussarela', 'kg', '0,04', '44,00', '1'), ing('Tomate e alface', 'kg', '0,05', '8,00', '1', '1,2'), ing('Maionese da casa', 'kg', '0,03', '18,00', '1')] },
            { nome: 'Porção de batata frita', rend: '4', extras: '1,00', margem: '70', preco: '14,00', vendas: '380', ing: [ing('Batata', 'kg', '1', '7,00', '1', '1,3'), ing('Óleo', 'L', '0,2', '9,00', '1'), ing('Sal e temperos', 'kg', '0,1', '5,00', '1')] },
            { nome: 'Suco natural 400 ml', rend: '5', extras: '3,00', margem: '75', preco: '8,00', vendas: '300', ing: [ing('Laranja', 'kg', '2,5', '3,50', '1')] },
            { nome: 'Prato executivo de frango', rend: '1', extras: '1,50', margem: '65', preco: '22,00', vendas: '150', ing: [ing('Arroz', 'kg', '0,15', '6,00', '1'), ing('Feijão', 'kg', '0,12', '8,00', '1'), ing('Filé de frango', 'kg', '0,2', '14,00', '1', '1,15'), ing('Salada', 'kg', '0,05', '8,00', '1')] }
          ],
          fat: '38.000,00', cmv: '', taxas: '4', prolabore: '4.000,00',
          fixos: [{ n: 'Aluguel', v: '3.500,00' }, { n: 'Funcionários (salários e encargos)', v: '9.000,00' }, { n: 'Energia', v: '1.100,00' }, { n: 'Gás', v: '600,00' }, { n: 'Contador', v: '450,00' }, { n: 'Outras despesas fixas', v: '900,00' }],
          ent: [{ n: 'Vendas no balcão/salão', v: '22.000,00' }, { n: 'Vendas por cartão/aplicativos', v: '16.000,00' }],
          sai: [{ n: 'Fornecedores', v: '14.500,00' }, { n: 'Despesas fixas', v: '15.550,00' }, { n: 'Taxas de cartão/app', v: '1.520,00' }, { n: 'Retirada do dono (pró-labore)', v: '4.000,00' }],
          proc: { '0_0': { s: 'parcial', r: 'Antônio', fr: 'semanal' }, '1_0': { s: 'nao', r: 'Cozinheira', fr: 'diária' }, '1_1': { s: 'nao', r: 'Cozinheira', fr: 'diária' }, '2_0': { s: 'nao', r: 'Antônio', fr: 'sempre' }, '3_3': { s: 'nao', r: 'Antônio', fr: 'diária' }, '5_0': { s: 'sim', r: 'Caixa', fr: 'diária' } }
        },
        gm: U.garg(['Ticket médio baixo', 'Poucas avaliações no Google', 'Promoções sem cálculo de resultado'], 2),
        gf: U.garg(['Não sei o custo real de cada produto', 'CMV acima do ideal', 'Dinheiro da empresa misturado com o do dono', 'Desperdício e estoque sem controle'], 3),
        metas: [
          U.meta({ tipo: 'Marketing', titulo: 'Ticket médio', esp: 'Aumentar o valor médio gasto por cliente com combos e sugestão da equipe', ind: 'Ticket médio (R$)', un: 'R$', at: '27,00', mt: '32,00', atg: 'Combos de lanche + bebida elevam o valor por pedido', rel: 'Mais faturamento sem aumentar o número de clientes', gargalo: 'Ticket médio baixo', prazo: '2027-06-30', mensal: ['27,50', '29,00', '30,50'], ac: 'Treinar equipe e criar combos' }),
          U.meta({ tipo: 'Marketing', titulo: 'Avaliações no Google', esp: 'Aumentar as avaliações no Google com QR Code no balcão', ind: 'Nº de avaliações no Google', un: 'avaliações', at: '95', mt: '200', atg: 'Pedir avaliação no pagamento', rel: 'Mais confiança de novos clientes', gargalo: 'Poucas avaliações no Google', prazo: '2027-09-30', mensal: ['105', '125', '150'], ac: 'QR Code no balcão' }),
          U.meta({ tipo: 'Marketing', titulo: 'Pedidos por dia', esp: 'Aumentar a média de pedidos por dia, acompanhando por planilha', ind: 'Nº médio de pedidos por dia', un: 'pedidos', at: '75', mt: '90', atg: 'Ações nos dias mais fracos', rel: 'Mais movimento aumenta o faturamento', gargalo: 'Promoções sem cálculo de resultado', prazo: '2027-06-30', mensal: ['78', '82', '86'], ac: 'Registrar pedidos todo dia' }),
          U.meta({ tipo: 'Finanças', titulo: 'CMV geral', esp: 'Reduzir o CMV geral para 35% revisando fichas, fornecedores e porções', ind: 'CMV geral (%)', un: '%', dir: 'min', at: '38', mt: '35', atg: 'A ficha técnica mostra onde há margem para ajustar', rel: 'Cada ponto de CMV reduzido vira lucro', gargalo: 'CMV acima do ideal', prazo: '2027-06-30', mensal: ['38', '37', '36'], ac: 'Revisar fichas e fornecedores' }),
          U.meta({ tipo: 'Finanças', titulo: 'Produtos com ficha técnica', esp: 'Cadastrar a ficha técnica dos produtos mais vendidos', ind: 'Nº de produtos com ficha técnica', un: 'fichas', at: '4', mt: '15', atg: 'Cadastrar 2 produtos por semana', rel: 'Base para fixar preços', gargalo: 'Não sei o custo real de cada produto', prazo: '2027-03-31', mensal: ['8', '12', '15'], ac: 'Cadastrar 2 fichas por semana' }),
          U.meta({ tipo: 'Finanças', titulo: 'Pró-labore fixo', esp: 'Retirar um pró-labore fixo em data certa, separando o dinheiro da empresa', ind: 'Meses com pró-labore fixo retirado', un: 'meses', at: '0', mt: '6', atg: 'O resultado do mês comporta a retirada combinada', rel: 'Organiza as finanças pessoais e da empresa', gargalo: 'Dinheiro da empresa misturado com o do dono', prazo: '2027-06-30', mensal: ['1', '2', '3'], ac: 'Combinar valor com o contador' })
        ],
        acoes: [
          U.ac('Cadastrar a ficha técnica dos 5 produtos mais vendidos', 'Saber custo e margem real', 'Antônio', 'Cozinha', '15/01/2027', 'Usar este site com as notas de compra', 'Sem custo', 'Feito', true),
          U.ac('Revisar preço dos itens com CMV acima da meta', 'Proteger a margem', 'Antônio', 'Cardápio', '31/01/2027', 'Comparar preço atual com o sugerido', 'Sem custo', 'Fazendo', true),
          U.ac('Fazer engenharia de cardápio', 'Destacar o que dá lucro', 'Antônio', 'Cardápio', '20/01/2027', 'Classificar os produtos', 'Sem custo', 'A fazer', true),
          U.ac('Definir pró-labore e separar contas', 'Separar dinheiro', 'Antônio e contador', 'Escritório', '10/01/2027', 'Combinar valor fixo de retirada', 'Sem custo', 'A fazer', true),
          U.ac('Implantar PEPS e etiqueta de validade', 'Reduzir desperdício', 'Cozinheira', 'Cozinha', '31/01/2027', 'Etiquetar e organizar o estoque', 'R$ 50,00', 'A fazer', true),
          U.ac('Cotar insumos com 2 fornecedores', 'Reduzir custo', 'Antônio', 'Fartura', 'Fevereiro/2027', 'Comparar preço, prazo e qualidade', 'Sem custo', 'A fazer', false),
          U.ac('Criar combos calculados', 'Aumentar ticket médio', 'Antônio', 'Cardápio', 'Fevereiro/2027', 'Calcular margem do combo pela ficha', 'Sem custo', 'A fazer', false)
        ],
        fim: { data: '2026-12-21', local: 'Fartura/SP' }
      };
    }
  };
})();
