/* Perfil 3 — Studio de personal trainer (Ourinhos/SP) */
(function () {
  'use strict';
  const C = window.CALC, U = window.U, f = U.f;
  const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const NOMEST = ['Ocioso', 'Ocupado', 'Bloqueado'];
  const ACOES = ['Aula experimental gratuita para quem nunca treinou no studio', 'Pacote de horário alternativo com desconto (manhã/tarde)', 'Grupos pequenos / semi-personal nos horários vazios', 'Parcerias com empresas, clínicas e nutricionistas', 'Indicação premiada: “traga um amigo”', 'Conteúdo de antes e depois (com autorização do aluno)', 'Google Meu Negócio completo e com avaliações', 'Instagram com rotina semanal (treinos, bastidores, depoimentos)'];

  function horas(S) { const a = Math.max(0, Math.min(23, parseInt(C.num(S.fi.hIni)) || 6)); let b = Math.max(a + 1, Math.min(24, parseInt(C.num(S.fi.hFim)) || 21)); const h = []; for (let i = a; i < b; i++) h.push(i); return h; }

  U.fns.cell = (d, btn) => {
    const k = d.k, v = ((U.get('fi.grade.' + k) | 0) + 1) % 3;
    U.set('fi.grade.' + k, v);
    btn.className = 'cel-g g' + v; btn.textContent = NOMEST[v]; btn.setAttribute('aria-label', btn.getAttribute('data-nome') + ': ' + NOMEST[v]);
    return false; // não redesenha a página inteira
  };
  U.fns.aplicaHoras = () => { };
  U.fns.limpaGrade = () => { U.set('fi.grade', {}); };
  U.fns.todasOciosas = () => { U.set('fi.grade', {}); };

  window.PERFIS['studio-personal'] = {
    id: 'studio-personal', nome: 'Studio de personal trainer', cidade: 'Ourinhos/SP', icone: '🏋️', cor: '#4d7c0f', clara: '#eef5dc',
    exemploNome: 'Studio Movimento Personal', exemploDor: 'Tenho muitos horários vazios durante o dia e poucos alunos.',
    alertaPerfil: 'Lembrete do ramo: o “estoque” do negócio é a <b>hora da agenda</b>. Hora vazia é receita perdida.',
    canais: ['Instagram', 'WhatsApp', 'Google Meu Negócio', 'Indicação de alunos', 'Facebook', 'Parcerias (clínicas, nutricionistas)', 'Panfleto / faixa', 'Site'],
    perfilExtra: [{ k: 'espaco', label: 'Estrutura do studio', ph: 'Ex.: 1 sala, 2 boxes de treino, aparelhos funcionais' }, { k: 'pico', label: 'Horários que costumam lotar', ph: 'Ex.: 6h às 8h e 18h às 20h' }],
    ident: {
      missao: ['Ajudar pessoas a ter saúde, força e disposição com treino individual e acompanhamento de perto.', 'Transformar a rotina de quem treina com atenção individual, segurança e resultado.'],
      visao: ['Ser o studio de personal mais lembrado de Ourinhos, com a agenda sempre bem preenchida.', 'Ter alunos fiéis e uma agenda equilibrada em todos os horários.'],
      valores: ['Cuidado, disciplina, respeito ao ritmo de cada aluno, constância e honestidade.', 'Saúde em primeiro lugar, atenção individual, ética e resultado.'],
      paraQuem: ['Adultos de Ourinhos que querem emagrecer, ganhar saúde ou reabilitar com acompanhamento individual.', 'Pessoas com pouco tempo, que precisam de treino objetivo e horário flexível.'],
      diferencial: ['Atenção individual, treino montado para o objetivo de cada aluno e acompanhamento próximo.', 'Studio reservado e acolhedor, sem filas e sem aglomeração.']
    },
    swot: {
      F: ['Atendimento individual de qualidade', 'Studio próprio e bem localizado', 'Alunos satisfeitos e fiéis', 'Conhecimento técnico do profissional', 'Ambiente reservado e acolhedor', 'Flexibilidade de horários', 'Resultados visíveis dos alunos', 'Equipamentos próprios'],
      W: ['Muitos horários ociosos durante o dia', 'Número reduzido de alunos', 'Pouca divulgação e visibilidade', 'Depende do dono para atender', 'Sem controle de saída (evasão) de alunos', 'Sem pacotes para horários de baixa procura', 'Mesmo ponto há muito tempo, sem novidade', 'Sem aula experimental estruturada'],
      O: ['Pessoas buscando saúde e qualidade de vida', 'Parcerias com nutricionistas e clínicas', 'Grupos pequenos (semi-personal) nos horários vazios', 'Empresas com interesse em bem-estar dos funcionários', 'Instagram e Google pouco explorados', 'Pacotes para horários alternativos', 'Indicação premiada entre alunos', 'Conteúdo de treino para atrair alunos'],
      T: ['Academias com preço mais baixo', 'Treinos online e aplicativos gratuitos', 'Queda de renda das famílias', 'Concorrência de outros personais', 'Desistência dos alunos em meses de calor ou festas', 'Lesões e imprevistos de saúde', 'Aumento do aluguel e custos', 'Sazonalidade (início de ano, férias)']
    },
    garg: {
      m: ['Poucos alunos conhecem ou lembram do studio', 'Horários ociosos sem ação de preenchimento', 'Instagram sem rotina', 'Sem aula experimental estruturada', 'Poucas parcerias com clínicas e nutricionistas', 'Sem programa de indicação', 'Google Meu Negócio incompleto'],
      f: ['Não sei quanto perco com horários vazios', 'Evasão de alunos sem controle', 'Não sei o ponto de equilíbrio em alunos', 'Mensalidade sem reajuste planejado', 'Receita muito dependente de poucos alunos', 'Misturo dinheiro do studio com o pessoal']
    },
    metas: [
      { tipo: 'Marketing', titulo: 'Taxa de ocupação', esp: 'Aumentar a taxa de ocupação da agenda semanal do studio', ind: '% de ocupação da agenda', un: '%', dir: 'max', como: 'Preencher horários ociosos com grupos pequenos e pacotes de horário alternativo' },
      { tipo: 'Marketing', titulo: 'Aulas experimentais por mês', esp: 'Realizar aulas experimentais gratuitas todo mês', ind: 'Nº de aulas experimentais por mês', un: 'aulas', dir: 'max', como: 'Divulgar a aula experimental no Instagram e WhatsApp' },
      { tipo: 'Marketing', titulo: 'Conversão experimental → matrícula', esp: 'Transformar aulas experimentais em novos alunos', ind: '% de experimentais que viram matrícula', un: '%', dir: 'max', como: 'Apresentar plano ao final da experimental e retornar em 48 horas' },
      { tipo: 'Marketing', titulo: 'Novos alunos por mês', esp: 'Aumentar o número de matrículas novas por mês', ind: 'Nº de matrículas novas por mês', un: 'alunos', dir: 'max', como: 'Programa “traga um amigo” e parcerias' },
      { tipo: 'Marketing', titulo: 'Parcerias ativas', esp: 'Fechar parcerias com nutricionistas, clínicas e empresas', ind: 'Nº de parcerias ativas', un: 'parcerias', dir: 'max', como: 'Visitar 2 profissionais por mês com proposta de indicação' },
      { tipo: 'Marketing', titulo: 'Avaliações no Google', esp: 'Conseguir avaliações de alunos no Google Meu Negócio', ind: 'Nº de avaliações no Google', un: 'avaliações', dir: 'max', como: 'Pedir avaliação com link por WhatsApp' },
      { tipo: 'Finanças', titulo: 'Número de alunos ativos', esp: 'Aumentar o número de alunos ativos', ind: 'Nº de alunos ativos', un: 'alunos', dir: 'max', como: 'Acompanhar entradas e saídas todo mês' },
      { tipo: 'Finanças', titulo: 'Evasão máxima (churn)', esp: 'Manter a evasão mensal abaixo do limite definido', ind: '% de alunos que saem por mês', un: '%', dir: 'min', como: 'Contato com o aluno ausente em até 3 dias' },
      { tipo: 'Finanças', titulo: 'Receita mensal', esp: 'Aumentar a receita mensal com mais alunos e horários preenchidos', ind: 'Receita mensal (R$)', un: 'R$', dir: 'max', como: 'Preencher horários ociosos e reajustar mensalidade com planejamento' },
      { tipo: 'Finanças', titulo: 'Horas ociosas por semana', esp: 'Reduzir as horas ociosas da agenda semanal', ind: 'Horas ociosas por semana', un: 'horas', dir: 'min', como: 'Criar turmas e pacotes para os horários vazios' },
      { tipo: 'Finanças', titulo: 'Mensalidade média', esp: 'Rever a mensalidade média com pacotes e reajuste planejado', ind: 'Mensalidade média (R$)', un: 'R$', dir: 'max', como: 'Criar pacotes por frequência semanal' }
    ],
    acoes: [
      { oque: 'Mapear a agenda semanal (ocupado/ocioso)', porque: 'Saber exatamente quais horas estão vazias', como: 'Preencher a grade desta etapa 5', quanto: 'Sem custo' },
      { oque: 'Lançar aula experimental gratuita', porque: 'Porta de entrada para novos alunos', como: 'Divulgar no Instagram e WhatsApp, com vagas limitadas', quanto: 'Sem custo (tempo do personal)' },
      { oque: 'Criar pacote de horário alternativo com desconto', porque: 'Preencher horários ociosos', como: 'Oferecer valor menor para manhã/tarde, para quem tem flexibilidade', quanto: 'Redução de receita por aluno' },
      { oque: 'Montar grupos pequenos (semi-personal)', porque: 'Mais alunos por hora vazia', como: 'Grupos de 2 a 4 pessoas em horários ociosos', quanto: 'Sem custo' },
      { oque: 'Parcerias com nutricionistas e clínicas', porque: 'Indicação qualificada', como: 'Propor indicação mútua e material de apresentação', quanto: 'R$ 100,00 (exemplo)' },
      { oque: 'Programa “traga um amigo”', porque: 'Indicação premiada', como: 'Benefício na mensalidade para quem trouxer aluno', quanto: 'A definir' },
      { oque: 'Rotina de Instagram com antes e depois', porque: 'Visibilidade e confiança (com autorização)', como: '3 publicações por semana', quanto: 'Sem custo' },
      { oque: 'Contato com alunos ausentes', porque: 'Reduzir a evasão', como: 'Mensagem em até 3 dias de falta', quanto: 'Sem custo' },
      { oque: 'Completar o Google Meu Negócio', porque: 'Ser encontrado na busca da cidade', como: 'Fotos, horários, telefone e pedido de avaliações', quanto: 'Sem custo' }
    ],
    ind: ['% de ocupação da agenda', 'Horas ociosas por semana', 'Nº de alunos ativos', 'Nº de aulas experimentais por mês', '% de experimentais que viram matrícula', 'Nº de matrículas novas por mês', '% de alunos que saem por mês', 'Receita mensal (R$)', 'Nº de avaliações no Google'],
    roteiroExtra: { e1: ['Preencher a grade semanal de ocupação com o personal'], e2: ['Simular quanto vale preencher os horários ociosos'], e3: ['Definir a primeira ação para os horários vazios'] },

    init(S) {
      S.fi.hIni = '6'; S.fi.hFim = '21'; S.fi.grade = {};
      U.seedLv(S, 'fi.fixos', ['Aluguel do studio', 'Energia e internet', 'Manutenção de equipamentos', 'Marketing', 'Outros custos fixos']);
    },

    mkt: {
      render(S) {
        const hs = horas(S);
        const head = '<tr><th></th>' + DIAS.map(d => `<th scope="col">${d}</th>`).join('') + '</tr>';
        const rows = hs.map(h => `<tr><th scope="row">${h}h</th>${DIAS.map((d, di) => { const k = di + '-' + h, v = U.get('fi.grade.' + k) | 0; return `<td><button type="button" class="cel-g g${v}" data-a="fn" data-f="cell" data-k="${k}" data-nome="${d} ${h}h" aria-label="${d} ${h}h: ${NOMEST[v]}">${NOMEST[v]}</button></td>`; }).join('')}</tr>`).join('');
        return U.aviso('Foco: <b>completar os horários ociosos</b>. Toque em cada horário para alternar: <b>Ocioso → Ocupado → Bloqueado</b> (almoço, pessoal etc.).') +
          U.bloco('1. Grade semanal de ocupação',
            U.linha(f('fi.hIni', 'Primeira hora do dia', { t: 'n', un: 'h', cls: 'curto', ph: '6' }), f('fi.hFim', 'Fim do expediente (hora)', { t: 'n', un: 'h', cls: 'curto', ph: '21' }), '<div class="campo">' + U.fn('aplicaHoras', 'Aplicar horários', '', '') + '</div>') +
            `<div class="grade-wrap"><table class="grade-tab"><thead>${head}</thead><tbody>${rows}</tbody></table></div>
            <p class="legenda"><span>⬜ Ocioso</span><span>🟩 Ocupado</span><span>⬛ Bloqueado (não conta)</span></p>` + U.out('grade')) +
          U.bloco('2. Receita perdida com horários vazios',
            U.linha(f('mk.valorHora', 'Valor médio da hora-aula', { t: 'n', un: 'R$', ph: 'Ex.: 70,00' }), f('mk.pctPreencher', 'E se eu preencher quanto das horas ociosas?', { t: 'n', un: '%', ph: 'Ex.: 30' })) + U.out('perdida')) +
          U.bloco('3. Ações para completar horários ociosos', U.checklist('mk.acoes', ACOES, 'acoesChk')) +
          U.bloco('4. Funil: contatos → aula experimental → matrícula',
            U.linha(f('mk.contatos', 'Contatos por mês', { t: 'n', ph: 'Ex.: 25' }), f('mk.exp', 'Aulas experimentais por mês', { t: 'n', ph: 'Ex.: 8' }), f('mk.matr', 'Matrículas por mês', { t: 'n', ph: 'Ex.: 3' })) +
            U.linha(f('mk.meta', 'Meta de novos alunos', { t: 'n', ph: 'Ex.: 10' }), f('mk.prazo', 'Em quantos meses?', { t: 'n', ph: 'Ex.: 6' })) + U.out('funil'));
      },
      calc(S) {
        const gr = C.grade(S.fi.grade, DIAS.map((d, i) => i), horas(S));
        const st = C.studio(Object.assign({}, S.fi, S.mk, { fixo: U.soma('fi.fixos') }), gr);
        const o = {};
        o.grade = `<p>Horas disponíveis: <b>${C.int(gr.disp)}</b>/semana · Ocupadas: <b>${C.int(gr.oc)}</b> · Ociosas: <b>${C.int(gr.ocio)}</b>/semana (≈ ${C.fmt(gr.ocioMes, 0)}/mês)</p><p class="destaque">Taxa de ocupação: ${C.pct(gr.taxa)}</p>`;
        let h = `<p>Receita potencial parada: <b>${C.brl(st.parada)}</b> por mês</p>`;
        if (C.ok(st.ganho)) h += `<p class="frase">Se você preencher ${C.int(C.n0(S.mk.pctPreencher))}% das horas ociosas (≈ ${C.fmt(st.horasPreenchidas, 0)} horas/mês), o faturamento sobe ${C.brl(st.ganho)} por mês.</p>`;
        o.perdida = h;
        const fu = C.funil(S.mk.contatos, S.mk.exp, S.mk.matr, S.mk.meta, S.mk.prazo);
        let g = `<p>Contato → experimental: <b>${C.pct(fu.t1)}</b> · Experimental → matrícula: <b>${C.pct(fu.t2)}</b> · Contato → matrícula: <b>${C.pct(fu.tt)}</b></p>`;
        if (C.ok(fu.necessario)) g += `<p class="frase">Para ${C.int(C.num(S.mk.meta))} novos alunos você precisa de cerca de ${C.int(Math.ceil(fu.necessario))} contatos${C.ok(fu.porMes) ? ` (≈ ${C.fmt(fu.porMes, 1)} por mês)` : ''}.</p>`;
        o.funil = g;
        o.acoesChk = `<b>${U.contaChk('mk.acoes', ACOES.length)} de ${ACOES.length}</b> ações em andamento.`;
        return o;
      }
    },

    fin: {
      render() {
        return U.bloco('1. Alunos, mensalidade e evasão',
          U.linha(f('fi.alunos', 'Alunos ativos hoje', { t: 'n', ph: 'Ex.: 14' }), f('fi.mens', 'Mensalidade média', { t: 'n', un: 'R$', ph: 'Ex.: 600,00' }), f('fi.saidas', 'Alunos que saíram no último mês', { t: 'n', ph: 'Ex.: 2' }), f('fi.cv', 'Custo variável por aluno/mês', { t: 'n', un: 'R$', ph: 'Ex.: 0,00', hint: 'Opcional.' })) +
          f('fi.meses', 'Meses médios de permanência do aluno', { t: 'n', cls: 'curto', ph: 'Vazio = calcula pela evasão', hint: 'Se deixar vazio, o site estima por 100 ÷ evasão (%).' }) +
          U.lv('fi.fixos', 'Custos fixos mensais (aluguel, equipamentos, energia, etc.)') + U.out('fin')) +
          U.despesas(['Aluguel do studio', 'Energia, água e internet', 'Equipamentos e manutenção', 'Marketing', 'Auxiliar / pessoal', 'Taxas de cartão e bancos', 'Contador e impostos', 'Despesas financeiras (juros, tarifas)', 'Outras']) +
          U.aviso('Separe o dinheiro do studio do dinheiro pessoal: defina um valor de retirada mensal (pró-labore).');
      },
      calc(S) {
        const gr = C.grade(S.fi.grade, DIAS.map((d, i) => i), horas(S));
        const st = C.studio(Object.assign({}, S.fi, S.mk, { fixo: U.soma('fi.fixos') }), gr);
        let h = `<p>Receita mensal: <b>${C.brl(st.receita)}</b> · Resultado (antes da retirada): <b>${C.brl(st.lucro)}</b></p><p>Evasão (churn) no mês: <b>${C.pct(st.churn)}</b></p>`;
        if (C.ok(st.pe)) h += `<p class="frase">Ponto de equilíbrio: ${C.fmt(Math.ceil(st.pe), 0)} alunos para cobrir os custos fixos.</p>`;
        if (C.ok(st.ltv)) h += `<p class="frase">Cada aluno vale ≈ ${C.brl(st.ltv)} (mensalidade × ${C.fmt(st.mesesPerm, 1)} meses). Reter um aluno vale mais do que parece.</p>`;
        return Object.assign({ fin: h }, U.totais(['fi.fixos']), U.despesasCalc(S, st.receita));
      }
    },

    exemplo() {
      const g = {};
      for (let d = 0; d < 6; d++) for (let h = 6; h <= 20; h++) {
        if (h === 12) g[d + '-' + h] = 2;
        else if (d < 5 && [6, 7, 8, 18, 19].includes(h)) g[d + '-' + h] = 1;
        else if (d === 5 && [7, 8, 9].includes(h)) g[d + '-' + h] = 1;
      }
      return {
        meta: { negocio: 'Studio Movimento Personal (exemplo)', resp: 'Rafael Costa (exemplo)' },
        p: { ramo: 'Studio de personal trainer', tempo: '7 anos', pessoas: '1', end: 'Rua Exemplo, 80 — Ourinhos/SP', cn: { 0: true, 1: true, 3: true }, x_espaco: '1 sala com aparelhos funcionais', x_pico: '6h às 8h e 18h às 20h', dor: 'Tenho muitos horários vazios durante o dia e poucos alunos.' },
        ident: { missao: 'Ajudar pessoas a ter saúde, força e disposição com treino individual e acompanhamento de perto.', visao: 'Ser o studio de personal mais lembrado de Ourinhos, com a agenda bem preenchida.', valores: 'Cuidado, disciplina, constância e honestidade.', paraQuem: 'Adultos de Ourinhos que querem emagrecer ou ganhar saúde, com pouco tempo.', diferencial: 'Atenção individual e treino montado para o objetivo de cada aluno.' },
        swot: { F: U.sw(['Atendimento individual de qualidade', 'Studio próprio e bem localizado', 'Alunos satisfeitos e fiéis', 'Conhecimento técnico do profissional', 'Ambiente reservado']), W: U.sw(['Muitos horários ociosos durante o dia', 'Número reduzido de alunos', 'Pouca divulgação e visibilidade', 'Sem controle de evasão', 'Sem aula experimental estruturada']), O: U.sw(['Parcerias com nutricionistas e clínicas', 'Grupos pequenos nos horários vazios', 'Empresas com interesse em bem-estar', 'Instagram e Google pouco explorados']), T: U.sw(['Academias com preço mais baixo', 'Treinos online gratuitos', 'Queda de renda das famílias', 'Concorrência de outros personais']) },
        cruz: { FO: ['Usar o atendimento individual para fechar parcerias com nutricionistas.', 'Criar semi-personal em horário vazio.'], WO: ['Estruturar a aula experimental e divulgar nas redes.', ''], FT: ['Destacar o atendimento individual contra a academia barata.', ''], WT: ['Controlar a evasão para não perder alunos para a concorrência.', ''] },
        mk: { valorHora: '70,00', pctPreencher: '30', acoes: { 0: true, 2: true, 4: true }, contatos: '25', exp: '8', matr: '3', meta: '10', prazo: '6' },
        fi: { hIni: '6', hFim: '21', grade: g, dsp: [{ n: 'Aluguel do studio', v: '1.800,00', ant: '1.800,00', obs: 'Maior peso: preencher horários ajuda a diluir' }, { n: 'Energia, água e internet', v: '250,00', ant: '230,00', obs: '' }, { n: 'Equipamentos e manutenção', v: '300,00', ant: '120,00', obs: 'Manutenção acima do normal' }, { n: 'Marketing', v: '200,00', ant: '200,00', obs: '' }, { n: 'Auxiliar / pessoal', v: '0,00', ant: '0,00', obs: '' }, { n: 'Taxas de cartão e bancos', v: '180,00', ant: '170,00', obs: '' }, { n: 'Contador e impostos', v: '350,00', ant: '350,00', obs: '' }, { n: 'Despesas financeiras (juros, tarifas)', v: '0,00', ant: '0,00', obs: '' }, { n: 'Outras', v: '150,00', ant: '100,00', obs: '' }], alunos: '14', mens: '600,00', saidas: '2', cv: '', meses: '', fixos: [{ n: 'Aluguel do studio', v: '1.800,00' }, { n: 'Energia e internet', v: '250,00' }, { n: 'Manutenção de equipamentos', v: '300,00' }, { n: 'Marketing', v: '200,00' }, { n: 'Outros custos fixos', v: '350,00' }] },
        gm: U.garg(['Horários ociosos sem ação de preenchimento', 'Sem aula experimental estruturada', 'Instagram sem rotina', 'Sem programa de indicação'], 3),
        gf: U.garg(['Não sei quanto perco com horários vazios', 'Evasão de alunos sem controle', 'Não sei o ponto de equilíbrio em alunos'], 3),
        metas: [
          U.meta({ tipo: 'Marketing', titulo: 'Taxa de ocupação', esp: 'Aumentar a taxa de ocupação da agenda semanal preenchendo horários ociosos', ind: '% de ocupação da agenda', un: '%', at: '33', mt: '55', atg: 'Há horários que podem receber grupos pequenos', rel: 'Hora vazia é receita perdida', gargalo: 'Horários ociosos sem ação de preenchimento', prazo: '2027-06-30', mensal: ['35', '40', '44'], ac: 'Grupos pequenos e pacotes de horário alternativo' }),
          U.meta({ tipo: 'Marketing', titulo: 'Aulas experimentais por mês', esp: 'Realizar aulas experimentais gratuitas todo mês, com divulgação no Instagram', ind: 'Nº de aulas experimentais por mês', un: 'aulas', at: '2', mt: '8', atg: 'Há horários livres para receber experimentais', rel: 'É a porta de entrada para novos alunos', gargalo: 'Sem aula experimental estruturada', prazo: '2027-03-31', mensal: ['4', '6', '8'], ac: 'Divulgar a experimental no Instagram e WhatsApp' }),
          U.meta({ tipo: 'Marketing', titulo: 'Novos alunos por mês', esp: 'Aumentar as matrículas novas por mês com experimental e indicação', ind: 'Nº de matrículas novas por mês', un: 'alunos', at: '1', mt: '4', atg: 'Com 8 experimentais e boa conversão, são 3 a 4 matrículas', rel: 'Mais alunos preenchem a agenda', gargalo: 'Sem programa de indicação', prazo: '2027-06-30', mensal: ['1', '2', '3'], ac: 'Programa traga um amigo' }),
          U.meta({ tipo: 'Finanças', titulo: 'Alunos ativos', esp: 'Aumentar o número de alunos ativos acompanhando entradas e saídas todo mês', ind: 'Nº de alunos ativos', un: 'alunos', at: '14', mt: '24', atg: 'Com 3 a 4 entradas por mês e evasão controlada, chega-se lá', rel: 'Mais alunos aumentam o faturamento', gargalo: 'Não sei quanto perco com horários vazios', prazo: '2027-09-30', mensal: ['14', '16', '17'], ac: 'Planilha mensal de entradas e saídas' }),
          U.meta({ tipo: 'Finanças', titulo: 'Evasão mensal máxima', esp: 'Manter a evasão mensal abaixo de 8%, com contato rápido com alunos ausentes', ind: '% de alunos que saem por mês', un: '%', dir: 'min', at: '14', mt: '8', atg: 'Contato rápido com o aluno ausente reduz a saída', rel: 'Reter aluno custa menos que conquistar', gargalo: 'Evasão de alunos sem controle', prazo: '2027-06-30', mensal: ['12', '10', '9'], ac: 'Mensagem em até 3 dias de falta' }),
          U.meta({ tipo: 'Finanças', titulo: 'Receita mensal', esp: 'Aumentar a receita mensal com mais alunos e horários preenchidos', ind: 'Receita mensal (R$)', un: 'R$', at: '8.400,00', mt: '13.000,00', atg: 'Com 22 alunos e mensalidade de R$ 600,00', rel: 'Cobre custos e aumenta a retirada do dono', gargalo: 'Não sei o ponto de equilíbrio em alunos', prazo: '2027-09-30', mensal: ['8.400,00', '9.600,00', '10.200,00'], ac: 'Preencher horários ociosos' })
        ],
        acoes: [
          U.ac('Mapear a agenda semanal', 'Saber as horas vazias', 'Rafael', 'Este site', '14/12/2026', 'Preencher a grade ocupado/ocioso', 'Sem custo', 'Feito', true),
          U.ac('Lançar aula experimental gratuita', 'Porta de entrada', 'Rafael', 'Instagram e WhatsApp', '10/01/2027', 'Vagas limitadas em horários ociosos', 'Sem custo', 'Fazendo', true),
          U.ac('Pacote de horário alternativo', 'Preencher horários ociosos', 'Rafael', 'Studio', '20/01/2027', 'Desconto para manhã/tarde', 'A definir', 'A fazer', true),
          U.ac('Grupos pequenos (semi-personal)', 'Mais alunos por hora', 'Rafael', 'Studio', '31/01/2027', 'Grupos de 2 a 4 pessoas', 'Sem custo', 'A fazer', true),
          U.ac('Parceria com nutricionistas', 'Indicação qualificada', 'Rafael', 'Ourinhos', 'Fevereiro/2027', 'Propor indicação mútua', 'R$ 100,00', 'A fazer', true),
          U.ac('Programa “traga um amigo”', 'Indicação premiada', 'Rafael', 'Studio', 'Fevereiro/2027', 'Benefício na mensalidade', 'A definir', 'A fazer', false),
          U.ac('Contato com alunos ausentes', 'Reduzir evasão', 'Rafael', 'WhatsApp', 'Já', 'Mensagem em até 3 dias de falta', 'Sem custo', 'Fazendo', false)
        ],
        fim: { data: '2026-12-21', local: 'Ourinhos/SP' }
      };
    }
  };
})();
