/* Perfil 1 — Casa de repouso (Ourinhos/SP) */
(function () {
  'use strict';
  const C = window.CALC, U = window.U, f = U.f, esc = U.esc;
  const VIS = ['Google Meu Negócio completo (endereço, horário, telefone, descrição)', 'Fotos atuais e bonitas do espaço (quartos, jardim, refeitório)', 'Depoimentos de famílias (com autorização)', 'Parcerias com geriatras, hospitais, clínicas e assistentes sociais', 'Visitas guiadas com horário marcado para as famílias', 'Conteúdo educativo para famílias no Instagram (cuidados, rotina, dicas)', 'Resposta rápida no WhatsApp (combinar um tempo máximo de resposta)'];
  const LIC = ['Conferir exigências de licença de funcionamento e vigilância sanitária para o novo endereço', 'Conferir exigências para ampliação da capacidade (espaço, acessibilidade, segurança contra incêndio)', 'Conversar com o contador sobre o novo contrato e o enquadramento do negócio', 'Pedir mais de um orçamento para reforma e adequações', 'Planejar como comunicar a mudança às famílias dos residentes atuais'];

  U.fns.cnt = () => {};

  window.PERFIS['casa-repouso'] = {
    id: 'casa-repouso', nome: 'Casa de repouso', cidade: 'Ourinhos/SP', icone: '🏡', cor: '#0b6670', clara: '#e0f0f1',
    exemploNome: 'Casa de Repouso Bem Viver', exemploDor: 'Espaço pequeno: não consigo receber mais residentes e poucas famílias nos conhecem.',
    alertaPerfil: 'Lembrete do ramo: quem decide a contratação costuma ser a <b>família</b> (filhos e parentes) e o fator principal é a <b>confiança</b>.',
    canais: ['Instagram', 'WhatsApp', 'Google Meu Negócio', 'Indicação de famílias', 'Indicação de médicos/hospitais', 'Facebook', 'Site', 'Panfleto / rádio local'],
    perfilExtra: [{ k: 'leitos', label: 'Capacidade atual (nº de leitos)', ph: 'Ex.: 12', t: 't' }, { k: 'decide', label: 'Quem costuma decidir a contratação?', ph: 'Ex.: filhos, em conjunto com o médico' }],
    ident: {
      missao: ['Cuidar com respeito, carinho e segurança de pessoas idosas, oferecendo tranquilidade às suas famílias.', 'Oferecer um lar acolhedor, com cuidado profissional e atenção individual a cada residente.'],
      visao: ['Ser a casa de repouso mais confiável da região, reconhecida pelas famílias pela qualidade do cuidado.', 'Em 5 anos, atender o dobro de residentes em um espaço maior, mantendo o cuidado próximo.'],
      valores: ['Respeito, carinho, transparência, segurança e responsabilidade.', 'Dignidade, confiança, cuidado, ética e comunicação aberta com as famílias.'],
      paraQuem: ['Famílias de Ourinhos e região que precisam de cuidado diário para um idoso e querem segurança.', 'Filhos que trabalham e não conseguem dar o cuidado integral que o pai ou a mãe precisa.'],
      diferencial: ['Equipe pequena e dedicada, com atenção individual e comunicação frequente com a família.', 'Ambiente familiar, com rotina, alimentação caseira e acompanhamento de saúde.']
    },
    swot: {
      F: ['Equipe dedicada e que conhece cada residente', 'Atendimento acolhedor e humanizado', 'Reputação positiva entre famílias atuais', 'Alimentação caseira de qualidade', 'Boa localização para visitas das famílias', 'Tempo de mercado e experiência do dono', 'Ambiente familiar, não parece "hospital"', 'Comunicação próxima com os familiares'],
      W: ['Espaço físico limitado, sem como crescer', 'Pouca divulgação e baixa visibilidade online', 'Depende de indicação boca a boca', 'Sem controle claro dos custos por residente', 'Poucos registros de depoimentos e fotos', 'Equipe pequena para atender mais residentes', 'Sem rotina de contato com médicos e hospitais', 'Resposta ao WhatsApp depende de uma só pessoa'],
      O: ['Envelhecimento da população na região', 'Famílias buscando alternativa segura ao cuidado em casa', 'Parcerias com médicos, hospitais e assistentes sociais', 'Google Meu Negócio e redes sociais ainda pouco explorados', 'Possibilidade de mudar para um espaço maior', 'Poucas casas de repouso bem divulgadas na cidade', 'Serviços adicionais (day care, fisioterapia, respiro)', 'Conteúdo educativo para famílias no Instagram'],
      T: ['Concorrência de casas com mais estrutura', 'Aumento de custos (equipe, alimentação, energia)', 'Exigências de licenças e fiscalização', 'Dificuldade de contratar e manter cuidadores', 'Receio das famílias em "deixar" o idoso', 'Avaliações negativas podem se espalhar rápido', 'Inadimplência de mensalidades', 'Mudança de endereço pode afastar famílias atuais']
    },
    garg: {
      m: ['Poucas famílias conhecem a casa', 'Poucos contatos chegando pelo WhatsApp e Instagram', 'Visitas agendadas que não viram contrato', 'Sem parceria ativa com médicos e hospitais', 'Perfil no Google incompleto e sem avaliações', 'Falta de fotos e depoimentos para gerar confiança', 'Resposta lenta às famílias interessadas'],
      f: ['Não sei o custo real por residente', 'Não sei quantos residentes preciso para cobrir os custos', 'Capacidade limitada trava o crescimento do faturamento', 'Falta de reserva para investir na mudança', 'Mensalidades sem reajuste planejado', 'Inadimplência sem acompanhamento', 'Custos fixos misturados com gastos pessoais']
    },
    metas: [
      { tipo: 'Marketing', titulo: 'Visitas agendadas por mês', esp: 'Aumentar o número de famílias que agendam visita guiada na casa', ind: 'Nº de visitas agendadas por mês', un: 'visitas', dir: 'max', como: 'Divulgar visita guiada no Instagram e Google; responder o WhatsApp em até 1 hora' },
      { tipo: 'Marketing', titulo: 'Taxa de conversão visita → contrato', esp: 'Transformar mais visitas em contratos com roteiro de visita e acompanhamento', ind: '% de visitas que viram contrato', un: '%', dir: 'max', como: 'Criar roteiro de visita; ligar para a família em 48 horas após a visita' },
      { tipo: 'Marketing', titulo: 'Parcerias ativas', esp: 'Fechar parcerias de indicação com geriatras, clínicas e assistentes sociais', ind: 'Nº de parcerias ativas', un: 'parcerias', dir: 'max', como: 'Visitar 2 profissionais por semana e deixar material de apresentação' },
      { tipo: 'Marketing', titulo: 'Avaliações no Google', esp: 'Conseguir avaliações de famílias satisfeitas no Google Meu Negócio', ind: 'Nº de avaliações no Google', un: 'avaliações', dir: 'max', como: 'Pedir avaliação às famílias com um link por WhatsApp' },
      { tipo: 'Marketing', titulo: 'Contatos novos por mês', esp: 'Aumentar os contatos de famílias interessadas (WhatsApp, telefone, Instagram)', ind: 'Nº de contatos novos por mês', un: 'contatos', dir: 'max', como: 'Publicar 2 conteúdos educativos por semana para famílias' },
      { tipo: 'Marketing', titulo: 'Publicações educativas', esp: 'Manter rotina de conteúdo educativo para famílias no Instagram', ind: 'Nº de publicações por mês', un: 'posts', dir: 'max', como: 'Montar calendário mensal de temas e gravar com a equipe' },
      { tipo: 'Finanças', titulo: 'Taxa de ocupação', esp: 'Manter a casa com todos os leitos ocupados', ind: '% de ocupação dos leitos', un: '%', dir: 'max', como: 'Acompanhar leitos livres toda semana e acionar lista de espera' },
      { tipo: 'Finanças', titulo: 'Custo por residente', esp: 'Levantar e controlar o custo variável por residente', ind: 'Custo variável por residente (R$)', un: 'R$', dir: 'min', como: 'Registrar gastos com alimentação, higiene e saúde por residente' },
      { tipo: 'Finanças', titulo: 'Faturamento mensal', esp: 'Aumentar o faturamento com mais residentes e reajuste planejado', ind: 'Faturamento mensal (R$)', un: 'R$', dir: 'max', como: 'Planejar reajuste anual e ocupar novos leitos' },
      { tipo: 'Finanças', titulo: 'Reserva para a mudança', esp: 'Formar reserva para investir na mudança de espaço', ind: 'Valor da reserva (R$)', un: 'R$', dir: 'max', como: 'Separar mensalmente um valor fixo em conta própria da empresa' },
      { tipo: 'Finanças', titulo: 'Inadimplência', esp: 'Reduzir mensalidades pagas em atraso', ind: '% de mensalidades em atraso', un: '%', dir: 'min', como: 'Enviar lembrete antes do vencimento e combinar prazo com a família' }
    ],
    acoes: [
      { oque: 'Completar o perfil no Google Meu Negócio', porque: 'Famílias pesquisam no Google antes de ligar', como: 'Cadastrar endereço, horário, telefone, descrição e 10 fotos', quanto: 'Sem custo' },
      { oque: 'Fazer sessão de fotos do espaço', porque: 'Fotos geram confiança nas famílias', como: 'Fotografar quartos, refeitório e jardim com luz natural, com autorização dos residentes', quanto: 'Sem custo (celular)' },
      { oque: 'Coletar depoimentos de famílias', porque: 'Prova social aumenta a confiança', como: 'Pedir uma frase e autorização por escrito para divulgar', quanto: 'Sem custo' },
      { oque: 'Visitar geriatras e clínicas para parceria', porque: 'Médicos são fonte de indicação confiável', como: 'Levar folder simples e convidar para conhecer a casa', quanto: 'R$ 150,00 de impressão (exemplo)' },
      { oque: 'Criar roteiro padrão de visita guiada', porque: 'Visita bem conduzida converte mais', como: 'Definir percurso, perguntas à família e material para levar', quanto: 'Sem custo' },
      { oque: 'Publicar conteúdo educativo para famílias', porque: 'Mostra conhecimento e atrai contatos', como: '2 publicações por semana com dicas de cuidado', quanto: 'Sem custo' },
      { oque: 'Responder o WhatsApp em até 1 hora', porque: 'Rapidez passa segurança', como: 'Definir revezamento de quem responde e mensagem pronta', quanto: 'Sem custo' },
      { oque: 'Levantar custo por residente e ponto de equilíbrio', porque: 'Base para decidir a mudança', como: 'Preencher a etapa 6 deste site com o contador', quanto: 'Sem custo' },
      { oque: 'Orçar o novo espaço e checar licenças', porque: 'Planejar a mudança sem surpresas', como: 'Visitar imóveis e consultar órgãos sobre exigências', quanto: 'A definir' }
    ],
    ind: ['Nº de contatos novos por mês', 'Nº de visitas agendadas por mês', '% de visitas que viram contrato', 'Nº de novos residentes por mês', '% de ocupação dos leitos', 'Faturamento mensal (R$)', 'Nº de parcerias ativas', 'Nº de avaliações no Google', 'Custo variável por residente (R$)'],
    roteiroExtra: { e1: ['Levantar capacidade atual e quem decide a contratação'], e2: ['Preencher funil de captação e simulador de mudança de espaço'], e3: ['Definir quem é responsável por cada ação'] },

    init(S) {
      U.seedLv(S, 'fi.fixos', ['Equipe (salários e encargos)', 'Aluguel', 'Alimentação', 'Energia, água e gás', 'Higiene e limpeza', 'Outros custos fixos']);
    },

    mkt: {
      render() {
        return U.aviso('Foco: fazer mais famílias <b>conhecerem</b> a casa e <b>confiarem</b>. Veja onde o funil “trava”.') +
          U.bloco('1. Funil: contatos → visitas agendadas → contratos',
            U.linha(f('mk.contatos', 'Contatos de famílias por mês', { t: 'n', ph: 'Ex.: 30' }), f('mk.visitas', 'Visitas agendadas por mês', { t: 'n', ph: 'Ex.: 12' }), f('mk.contratos', 'Novos contratos por mês', { t: 'n', ph: 'Ex.: 2' })) +
            U.linha(f('mk.meta', 'Meta de novos residentes', { t: 'n', ph: 'Ex.: 8' }), f('mk.prazo', 'Em quantos meses?', { t: 'n', ph: 'Ex.: 12' })) + U.out('funil')) +
          U.bloco('2. Checklist de visibilidade e confiança', U.checklist('mk.vis', VIS, 'vis') + f('mk.parc', 'Nº de parcerias ativas hoje', { t: 'n', cls: 'curto', ph: '0' }));
      },
      calc(S) {
        const fu = C.funil(S.mk.contatos, S.mk.visitas, S.mk.contratos, S.mk.meta, S.mk.prazo);
        let h = `<p>Contato → visita: <b>${C.pct(fu.t1)}</b> · Visita → contrato: <b>${C.pct(fu.t2)}</b> · Contato → contrato: <b>${C.pct(fu.tt)}</b></p>`;
        if (C.ok(fu.necessario)) h += `<p class="frase">Para ${C.int(C.num(S.mk.meta))} novos residentes você precisa de cerca de <b>${C.int(Math.ceil(fu.necessario))} contatos</b>${C.ok(fu.porMes) ? ` (≈ ${C.fmt(fu.porMes, 1)} por mês)` : ''}.</p>`;
        else h += '<p>Preencha contatos, visitas, contratos e a meta para ver quantos contatos são necessários.</p>';
        if (C.ok(fu.t1) && C.ok(fu.t2)) h += `<p>${fu.t1 < fu.t2 ? 'O funil trava mais <b>no contato → visita</b>: melhore a resposta e o convite para visitar.' : 'O funil trava mais <b>na visita → contrato</b>: melhore o roteiro de visita e o acompanhamento da família.'}</p>`;
        const n = U.contaChk('mk.vis', VIS.length);
        return { funil: h, vis: `<b>${n} de ${VIS.length}</b> itens de visibilidade prontos.` };
      }
    },

    fin: {
      render() {
        return U.bloco('1. Situação atual e ponto de equilíbrio',
          U.linha(f('fi.leitos', 'Capacidade atual (leitos)', { t: 'n', ph: 'Ex.: 12' }), f('fi.res', 'Residentes hoje', { t: 'n', ph: 'Ex.: 11' }), f('fi.mens', 'Mensalidade média', { t: 'n', un: 'R$', ph: 'Ex.: 3.800,00' }), f('fi.cv', 'Custo variável por residente/mês', { t: 'n', un: 'R$', ph: 'Ex.: 700,00', hint: 'Alimentação, fraldas, medicamentos, higiene…' })) +
          U.lv('fi.fixos', 'Custos fixos mensais (equipe, aluguel, alimentação, energia, etc.)') + U.out('atual')) +
          U.bloco('2. Simulador: mudança de espaço / dobrar a capacidade',
            U.aviso('Preencha como seria a casa nova. O site calcula lucro, investimento e payback.') +
            U.linha(f('fi.leitosN', 'Novo nº de leitos', { t: 'n', ph: 'Ex.: 24' }), f('fi.occN', 'Ocupação esperada depois de estabilizar', { t: 'n', un: '%', ph: 'Ex.: 80' }), f('fi.mensN', 'Mensalidade futura', { t: 'n', un: 'R$', ph: 'Ex.: 4.200,00' })) +
            U.linha(f('fi.aluguelA', 'Aluguel atual (já incluso nos custos fixos)', { t: 'n', un: 'R$', ph: 'Ex.: 3.500,00' }), f('fi.aluguelN', 'Novo aluguel mensal', { t: 'n', un: 'R$', ph: 'Ex.: 9.000,00', hint: 'Se for comprar, deixe 0 e coloque o valor no investimento.' }), f('fi.equipeAdd', 'Custo adicional de equipe/mês', { t: 'n', un: 'R$', ph: 'Ex.: 22.000,00' })) +
            U.linha(f('fi.invest', 'Investimento em reforma/mudança', { t: 'n', un: 'R$', ph: 'Ex.: 120.000,00' }), f('fi.meses', 'Tempo para ocupar (meses)', { t: 'n', ph: 'Ex.: 12' })) + U.out('sim')) +
          U.despesas(['Equipe (salários e encargos)', 'Alimentação', 'Medicamentos e saúde', 'Higiene, limpeza e fraldas', 'Aluguel', 'Energia, água e gás', 'Manutenção', 'Serviços (contador, lavanderia)', 'Marketing', 'Impostos e taxas', 'Despesas financeiras (juros, tarifas)', 'Outras']) +
          U.bloco('3. Lista de conferência: licenças e exigências (sem parecer legal)', U.aviso('Apenas lembretes para conferir com os órgãos competentes e o contador. <b>Isto não é parecer legal.</b>', 'legal') + U.checklist('fi.lic', LIC, 'lic'), false);
      },
      calc(S) {
        const F = S.fi, p = Object.assign({}, F, { fixo: U.soma('fi.fixos') });
        const a = C.casaAtual(p), s = C.casaSim(p);
        let h = `<p>Faturamento: <b>${C.brl(a.receita)}</b> · Ocupação: <b>${C.pct(a.ocup)}</b> · Lucro mensal: <b>${C.brl(a.lucro)}</b></p><p>Margem por residente: <b>${C.brl(a.margemRes)}</b></p>`;
        if (C.ok(a.pe)) h += `<p class="frase">Você precisa de ${C.fmt(Math.ceil(a.pe), 0)} residentes para cobrir os custos (${C.pct(a.peOcup, 0)} da capacidade).</p>`;
        else h += '<p>Preencha mensalidade, custo variável e custos fixos para ver o ponto de equilíbrio.</p>';
        let sm = '';
        if (C.ok(s.lucroN)) {
          sm = `<p>Residentes projetados: <b>${C.fmt(s.resN, 1)}</b> · Faturamento: <b>${C.brl(s.receitaN)}</b> · Custos fixos novos: <b>${C.brl(s.fixoN)}</b></p><p class="destaque">Lucro projetado: ${C.brl(s.lucroN)}/mês (hoje: ${C.brl(a.lucro)})</p><p>Ganho mensal sobre hoje: <b>${C.brl(s.ganho)}</b> · Investimento total: <b>${C.brl(s.invest)}</b></p>`;
          if (C.ok(s.peN)) sm += `<p>Novo ponto de equilíbrio: <b>${C.fmt(Math.ceil(s.peN), 0)} residentes</b></p>`;
          sm += C.ok(s.payback) ? `<p class="frase">Payback: ≈ ${C.fmt(s.payback, 0)} meses (inclui o tempo para ocupar).</p>` : '<p class="frase">Payback: não se paga com estes números.</p>';
          sm += s.alertas.map(x => `<div class="msg-alerta">⚠ ${esc(x)}</div>`).join('');
        } else sm = '<p>Preencha os dados atuais e os da casa nova para ver o resultado.</p>';
        return Object.assign({ atual: h, sim: sm, lic: `<b>${U.contaChk('fi.lic', LIC.length)} de ${LIC.length}</b> itens conferidos.` }, U.totais(['fi.fixos']), U.despesasCalc(S, a.receita));
      }
    },

    exemplo() {
      const base = { negocio: 'Casa de Repouso Bem Viver (exemplo)', resp: 'Maria Souza (exemplo)' };
      return {
        meta: base,
        p: { ramo: 'Casa de repouso para idosos', tempo: '9 anos', pessoas: '7', end: 'Rua Exemplo, 100 — Ourinhos/SP', cn: { 0: true, 1: true, 3: true }, x_leitos: '12', x_decide: 'Filhos, com orientação do médico', dor: 'Espaço pequeno: não consigo receber mais residentes e poucas famílias nos conhecem.' },
        ident: { missao: 'Cuidar com respeito, carinho e segurança de pessoas idosas, dando tranquilidade às suas famílias.', visao: 'Em 5 anos, atender o dobro de residentes em um espaço maior, mantendo o cuidado próximo.', valores: 'Respeito, carinho, transparência e segurança.', paraQuem: 'Famílias de Ourinhos e região que precisam de cuidado diário para um idoso.', diferencial: 'Equipe pequena e dedicada, com atenção individual e contato frequente com a família.' },
        swot: { F: U.sw(['Equipe dedicada e que conhece cada residente', 'Atendimento acolhedor e humanizado', 'Reputação positiva entre famílias atuais', 'Alimentação caseira de qualidade', 'Boa localização para visitas']), W: U.sw(['Espaço físico limitado, sem como crescer', 'Pouca divulgação e baixa visibilidade online', 'Depende de indicação boca a boca', 'Sem controle claro dos custos por residente', 'Poucas fotos e depoimentos']), O: U.sw(['Envelhecimento da população na região', 'Parcerias com médicos e hospitais', 'Google Meu Negócio e redes pouco explorados', 'Possibilidade de mudar para espaço maior']), T: U.sw(['Concorrência de casas com mais estrutura', 'Aumento de custos (equipe e alimentação)', 'Exigências de licenças e fiscalização', 'Dificuldade de manter cuidadores']) },
        cruz: { FO: ['Usar o atendimento acolhedor para fechar parcerias com geriatras e hospitais.', 'Mostrar a equipe dedicada em conteúdo educativo para famílias.'], WO: ['Completar o Google Meu Negócio e coletar fotos e depoimentos.', ''], FT: ['Usar a boa reputação para manter famílias e reduzir a rotatividade.', ''], WT: ['Levantar custos por residente para enfrentar o aumento de custos.', 'Planejar a mudança de espaço com checagem de licenças.'] },
        mk: { contatos: '30', visitas: '12', contratos: '2', meta: '8', prazo: '12', vis: { 0: true, 3: true }, parc: '1' },
        fi: { leitos: '12', dsp: [{ n: 'Equipe (salários e encargos)', v: '18.000,00', ant: '17.500,00', obs: 'Horas extras subiram?' }, { n: 'Alimentação', v: '6.000,00', ant: '5.600,00', obs: 'Comparar fornecedores' }, { n: 'Medicamentos e saúde', v: '1.800,00', ant: '1.700,00', obs: '' }, { n: 'Higiene, limpeza e fraldas', v: '1.900,00', ant: '1.700,00', obs: '' }, { n: 'Aluguel', v: '3.500,00', ant: '3.500,00', obs: '' }, { n: 'Energia, água e gás', v: '1.800,00', ant: '1.600,00', obs: '' }, { n: 'Manutenção', v: '900,00', ant: '400,00', obs: 'Gasto fora do normal' }, { n: 'Serviços (contador, lavanderia)', v: '700,00', ant: '700,00', obs: '' }, { n: 'Marketing', v: '0,00', ant: '0,00', obs: 'Não investe hoje' }, { n: 'Impostos e taxas', v: '1.100,00', ant: '1.100,00', obs: '' }, { n: 'Despesas financeiras (juros, tarifas)', v: '600,00', ant: '300,00', obs: 'Juros de cheque especial?' }, { n: 'Outras', v: '500,00', ant: '500,00', obs: '' }], res: '11', mens: '3.800,00', cv: '700,00', fixos: [{ n: 'Equipe (salários e encargos)', v: '18.000,00' }, { n: 'Aluguel', v: '3.500,00' }, { n: 'Alimentação', v: '6.000,00' }, { n: 'Energia, água e gás', v: '1.800,00' }, { n: 'Higiene e limpeza', v: '1.200,00' }, { n: 'Outros custos fixos', v: '1.500,00' }], leitosN: '24', occN: '80', mensN: '4.200,00', aluguelA: '3.500,00', aluguelN: '9.000,00', equipeAdd: '22.000,00', invest: '120.000,00', meses: '12', lic: { 0: true } },
        gm: U.garg(['Poucas famílias conhecem a casa', 'Visitas agendadas que não viram contrato', 'Perfil no Google incompleto e sem avaliações', 'Sem parceria ativa com médicos e hospitais'], 3),
        gf: U.garg(['Não sei o custo real por residente', 'Capacidade limitada trava o crescimento do faturamento', 'Falta de reserva para investir na mudança'], 3),
        metas: [
          U.meta({ tipo: 'Marketing', titulo: 'Visitas agendadas por mês', esp: 'Aumentar as visitas agendadas de famílias interessadas, com divulgação no Google e Instagram', ind: 'Nº de visitas agendadas por mês', un: 'visitas', at: '12', mt: '20', atg: 'Já chegamos a 15 visitas em um mês de campanha de indicação', rel: 'Mais visitas geram mais contratos', gargalo: 'Poucas famílias conhecem a casa', prazo: '2027-06-30', mensal: ['13', '15', '16'], ac: 'Divulgar visita guiada; responder WhatsApp em 1 hora' }),
          U.meta({ tipo: 'Marketing', titulo: 'Conversão visita → contrato', esp: 'Elevar a taxa de conversão das visitas com roteiro padrão e acompanhamento em 48 horas', ind: '% de visitas que viram contrato', un: '%', at: '17', mt: '25', atg: 'Com roteiro e retorno rápido, a conversão melhora', rel: 'Cada contrato novo é receita recorrente', gargalo: 'Visitas agendadas que não viram contrato', prazo: '2027-06-30', mensal: ['17', '20', '22'], ac: 'Criar roteiro de visita; ligar para a família em 48h' }),
          U.meta({ tipo: 'Marketing', titulo: 'Parcerias ativas', esp: 'Fechar parcerias de indicação com geriatras, clínicas e assistentes sociais', ind: 'Nº de parcerias ativas', un: 'parcerias', at: '1', mt: '5', atg: 'Duas visitas por semana a profissionais da cidade', rel: 'Indicação profissional gera confiança', gargalo: 'Sem parceria ativa com médicos e hospitais', prazo: '2027-09-30', mensal: ['1', '2', '2'], ac: 'Visitar 2 profissionais por semana' }),
          U.meta({ tipo: 'Finanças', titulo: 'Custo variável por residente', esp: 'Levantar e controlar o custo variável por residente mês a mês', ind: 'Custo variável por residente (R$)', un: 'R$', dir: 'min', at: '700,00', mt: '650,00', atg: 'Há margem para negociar compras de alimentação e higiene', rel: 'Reduz custo e melhora a margem por residente', gargalo: 'Não sei o custo real por residente', prazo: '2027-06-30', mensal: ['700,00', '690,00', '670,00'], ac: 'Registrar gastos por residente' }),
          U.meta({ tipo: 'Finanças', titulo: 'Faturamento mensal', esp: 'Aumentar o faturamento mensal com ocupação total e reajuste planejado', ind: 'Faturamento mensal (R$)', un: 'R$', at: '41.800,00', mt: '45.600,00', atg: 'Com 12 residentes e reajuste de mensalidade, é possível', rel: 'Aumenta o lucro e a reserva para a mudança', gargalo: 'Capacidade limitada trava o crescimento do faturamento', prazo: '2027-06-30', mensal: ['41.800,00', '44.000,00', '45.600,00'], ac: 'Ocupar todos os leitos e planejar reajuste' }),
          U.meta({ tipo: 'Finanças', titulo: 'Reserva para a mudança', esp: 'Formar reserva mensal em conta separada para investir na mudança de espaço', ind: 'Valor da reserva (R$)', un: 'R$', at: '0', mt: '30.000,00', atg: 'Separar R$ 2.500,00 por mês durante 12 meses', rel: 'Reduz a necessidade de financiamento', gargalo: 'Falta de reserva para investir na mudança', prazo: '2027-12-31', mensal: ['2.500,00', '5.000,00', '7.500,00'], ac: 'Separar valor fixo todo mês' })
        ],
        acoes: [
          U.ac('Completar o perfil no Google Meu Negócio', 'Famílias pesquisam no Google antes de ligar', 'Maria', 'Google', '10/01/2027', 'Cadastrar horário, telefone, descrição e 10 fotos', 'Sem custo', 'Feito', true),
          U.ac('Sessão de fotos do espaço', 'Fotos geram confiança', 'Filha da Maria', 'Na casa', '15/01/2027', 'Fotografar quartos, refeitório e jardim, com autorização', 'Sem custo', 'Fazendo', true),
          U.ac('Coletar depoimentos de famílias', 'Prova social', 'Maria', 'WhatsApp', '31/01/2027', 'Pedir uma frase e autorização por escrito', 'Sem custo', 'A fazer', true),
          U.ac('Visitar geriatras e clínicas', 'Indicação profissional', 'Maria', 'Ourinhos', 'Fevereiro/2027', 'Levar folder e convidar para conhecer a casa', 'R$ 150,00', 'A fazer', true),
          U.ac('Roteiro padrão de visita guiada', 'Converter mais visitas', 'Maria e enfermeira', 'Na casa', '20/01/2027', 'Definir percurso, perguntas e material', 'Sem custo', 'A fazer', true),
          U.ac('Planilha de custo por residente', 'Saber o custo real', 'Contador', 'Escritório', '28/02/2027', 'Registrar gastos por residente todo mês', 'Sem custo', 'A fazer', false),
          U.ac('Orçar o novo espaço e checar licenças', 'Planejar a mudança', 'Maria', 'Ourinhos', '30/04/2027', 'Visitar imóveis e consultar órgãos competentes', 'A definir', 'A fazer', false)
        ],
        fim: { data: '2026-12-21', local: 'Ourinhos/SP' }
      };
    }
  };
})();
