/* Perfil 2 — Agência de viagens (Ourinhos/SP) */
(function () {
  'use strict';
  const C = window.CALC, U = window.U, f = U.f;
  const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const SAZ = ['Férias escolares e verão', 'Carnaval', 'Preparar feriados prolongados', 'Páscoa e feriado de Tiradentes', 'Dia das Mães · Feriado do Trabalhador', 'Dia dos Namorados · Corpus Christi', 'Férias escolares de julho', 'Dia dos Pais', 'Semana da Pátria (feriado 7/9)', 'Dia das Crianças · feriado 12/10', 'Black Friday · feriados de novembro', 'Natal e Réveillon · viagens de fim de ano'];
  const CAN = ['Instagram com postagens e stories toda semana', 'WhatsApp Business com catálogo de pacotes', 'Lista de transmissão do WhatsApp para clientes antigos', 'Google Meu Negócio completo e com avaliações', 'Parcerias com empresas, escolas e igrejas', 'Programa de indicação (benefício para quem indica)', 'Base de clientes antigos organizada (nome, contato, última viagem)'];

  window.PERFIS['agencia-viagens'] = {
    id: 'agencia-viagens', nome: 'Agência de viagens', cidade: 'Ourinhos/SP', icone: '✈️', cor: '#c2570c', clara: '#fdeee0',
    exemploNome: 'Agência Horizonte Viagens', exemploDor: 'Poucos clientes novos fora da temporada e muita dependência de indicação.',
    alertaPerfil: 'Lembrete do ramo: a venda é <b>sazonal</b>, o ganho vem de <b>comissão/taxa por pacote</b> e depende muito de <b>indicação, WhatsApp e redes sociais</b>.',
    canais: ['Instagram', 'WhatsApp', 'Google Meu Negócio', 'Indicação de clientes', 'Facebook', 'Ponto físico', 'Site', 'Parcerias com empresas/escolas'],
    perfilExtra: [{ k: 'operadoras', label: 'Principais operadoras/fornecedores com quem trabalha', ph: 'Ex.: 3 operadoras e 2 companhias aéreas' }, { k: 'nicho', label: 'Tipo de viagem que mais vende', ph: 'Ex.: pacotes nacionais, excursões, cruzeiros' }],
    ident: {
      missao: ['Realizar o sonho de viajar com segurança, atendimento próximo e roteiros que cabem no bolso.', 'Cuidar de todos os detalhes da viagem para que o cliente só aproveite.'],
      visao: ['Ser a agência de referência em Ourinhos e região, lembrada por quem pensa em viajar.', 'Crescer a carteira de clientes fiéis e ter viagens em grupo com data fechada o ano todo.'],
      valores: ['Confiança, transparência, atendimento humano, segurança e pontualidade.', 'Honestidade nos preços, cuidado e compromisso com o combinado.'],
      paraQuem: ['Famílias, casais e grupos de Ourinhos e região que querem viajar sem se preocupar com a organização.', 'Empresas, escolas e igrejas que organizam viagens em grupo.'],
      diferencial: ['Atendimento presencial e por WhatsApp, com acompanhamento antes, durante e depois da viagem.', 'Conhecimento dos clientes e roteiros pensados para o perfil de cada grupo.']
    },
    swot: {
      F: ['Atendimento próximo e de confiança', 'Ponto físico conhecido na cidade', 'Clientes fiéis que voltam e indicam', 'Conhecimento dos destinos e fornecedores', 'Acompanhamento do cliente antes e depois da viagem', 'Flexibilidade para montar roteiros sob medida', 'Tempo de mercado na cidade', 'Boa relação com as operadoras'],
      W: ['Divulgação irregular nas redes sociais', 'Dependência de indicação', 'Base de clientes antigos desorganizada', 'Vendas concentradas em poucos meses', 'Não sabe o custo de cada venda', 'Pouco uso de anúncios e do Google', 'Poucos pacotes próprios ou de nicho', 'Sem acompanhamento de metas de vendas'],
      O: ['Pessoas buscando experiências e viagens em grupo', 'Reativar clientes antigos pelo WhatsApp', 'Parcerias com empresas, escolas e igrejas', 'Roteiros de grupo com data fechada', 'Instagram e Google ainda pouco explorados', 'Datas sazonais com apelo de venda', 'Parcerias com hotéis e operadoras', 'Pacotes de nicho (religioso, terceira idade, formaturas)'],
      T: ['Vendas online diretas de operadoras e plataformas', 'Variação do dólar e dos preços de passagens', 'Cancelamentos e remarcações', 'Concorrência de agências online', 'Queda de renda das famílias', 'Clientes comparando preço na internet', 'Mudanças em regras e prazos dos fornecedores', 'Instabilidade em períodos de crise']
    },
    garg: {
      m: ['Poucos clientes novos fora da alta temporada', 'Dependência de indicação', 'Instagram parado ou sem rotina', 'Base de clientes antigos não é reativada', 'Muitos orçamentos que não viram venda', 'Não aproveita datas sazonais com campanhas', 'Sem parcerias com empresas, escolas e igrejas'],
      f: ['Não sei a receita real da agência por venda', 'Não sei quantas vendas preciso para pagar os custos', 'Receita concentrada em poucos meses', 'Confusão entre o valor do pacote e a receita da agência', 'Sem meta mensal de faturamento', 'Custos fixos altos em meses fracos']
    },
    metas: [
      { tipo: 'Marketing', titulo: 'Leads por mês', esp: 'Aumentar o número de pessoas que pedem orçamento (WhatsApp, Instagram, loja)', ind: 'Nº de leads por mês', un: 'leads', dir: 'max', como: 'Publicar roteiros no Instagram 3 vezes por semana e usar lista de transmissão' },
      { tipo: 'Marketing', titulo: 'Conversão orçamento → venda', esp: 'Aumentar a taxa de orçamentos que viram venda com retorno em até 24 horas', ind: '% de orçamentos que viram venda', un: '%', dir: 'max', como: 'Padronizar a resposta de orçamento e o retorno após 24 horas' },
      { tipo: 'Marketing', titulo: 'Reativação de clientes antigos', esp: 'Contatar clientes antigos com campanha de reativação', ind: 'Nº de clientes antigos reativados', un: 'clientes', dir: 'max', como: 'Organizar a base e enviar mensagem personalizada por WhatsApp' },
      { tipo: 'Marketing', titulo: 'Campanhas sazonais feitas', esp: 'Realizar campanhas nas datas sazonais planejadas no calendário', ind: 'Nº de campanhas sazonais realizadas', un: 'campanhas', dir: 'max', como: 'Preencher o calendário anual e preparar cada campanha com 30 dias de antecedência' },
      { tipo: 'Marketing', titulo: 'Parcerias com grupos', esp: 'Fechar parcerias com empresas, escolas e igrejas para viagens em grupo', ind: 'Nº de parcerias ativas', un: 'parcerias', dir: 'max', como: 'Levar proposta de viagem de grupo a 2 instituições por mês' },
      { tipo: 'Marketing', titulo: 'Indicações recebidas', esp: 'Criar programa de indicação e medir as indicações', ind: 'Nº de indicações por mês', un: 'indicações', dir: 'max', como: 'Oferecer benefício a quem indicar e registrar a origem de cada cliente' },
      { tipo: 'Finanças', titulo: 'Vendas por mês', esp: 'Aumentar o número de vendas fechadas por mês', ind: 'Nº de vendas por mês', un: 'vendas', dir: 'max', como: 'Acompanhar vendas toda semana contra a meta' },
      { tipo: 'Finanças', titulo: 'Receita da agência por mês', esp: 'Alcançar a meta de receita da agência (comissão + taxas), separada do valor dos pacotes', ind: 'Receita da agência por mês (R$)', un: 'R$', dir: 'max', como: 'Lançar comissão e taxa de cada venda em planilha própria' },
      { tipo: 'Finanças', titulo: 'Margem média por venda', esp: 'Aumentar a comissão/taxa média por venda com pacotes de melhor margem', ind: 'Receita média por venda (R$)', un: 'R$', dir: 'max', como: 'Priorizar pacotes e fornecedores com melhor margem' },
      { tipo: 'Finanças', titulo: 'Custos fixos', esp: 'Manter os custos fixos mensais sob controle', ind: 'Custos fixos mensais (R$)', un: 'R$', dir: 'min', como: 'Revisar custos fixos a cada trimestre' },
      { tipo: 'Finanças', titulo: 'Receita em meses fracos', esp: 'Aumentar a receita nos meses de baixa temporada', ind: 'Receita média em meses fracos (R$)', un: 'R$', dir: 'max', como: 'Criar campanhas e roteiros de grupo para a baixa temporada' }
    ],
    acoes: [
      { oque: 'Organizar a base de clientes antigos', porque: 'Clientes antigos compram de novo', como: 'Planilha com nome, telefone, última viagem e destino de interesse', quanto: 'Sem custo' },
      { oque: 'Campanha de reativação por WhatsApp', porque: 'Venda mais barata que conquistar cliente novo', como: 'Mensagem personalizada com sugestão de roteiro', quanto: 'Sem custo' },
      { oque: 'Calendário anual de campanhas', porque: 'Antecipar datas sazonais', como: 'Marcar o que será divulgado em cada mês nesta etapa', quanto: 'Sem custo' },
      { oque: 'Criar roteiro de grupo com data fechada', porque: 'Venda de várias pessoas de uma vez', como: 'Escolher destino, fornecedores, preço e prazo de inscrição', quanto: 'A definir' },
      { oque: 'Ativar WhatsApp Business com catálogo', porque: 'Facilita o orçamento e a divulgação', como: 'Cadastrar pacotes com foto e preço de partida', quanto: 'Sem custo' },
      { oque: 'Rotina de Instagram (3 posts por semana)', porque: 'Visibilidade e confiança', como: 'Fotos de destinos, depoimentos e avisos de vagas', quanto: 'Sem custo' },
      { oque: 'Propor viagens a empresas, escolas e igrejas', porque: 'Parcerias geram grupos', como: 'Apresentar proposta e condição especial para grupos', quanto: 'Sem custo' },
      { oque: 'Programa de indicação', porque: 'Indicação é o principal canal', como: 'Oferecer um benefício a quem indicar um amigo que viaje', quanto: 'A definir' },
      { oque: 'Planilha de vendas e receita da agência', porque: 'Separar receita do valor dos pacotes', como: 'Registrar valor do pacote, comissão e taxa por venda', quanto: 'Sem custo' }
    ],
    ind: ['Nº de leads por mês', 'Nº de orçamentos enviados', '% de orçamentos que viram venda', 'Nº de vendas por mês', 'Receita da agência por mês (R$)', 'Ticket médio dos pacotes (R$)', 'Nº de clientes antigos reativados', 'Nº de indicações por mês', 'Custo por lead (R$)'],
    roteiroExtra: { e1: ['Entender a sazonalidade: quais meses vendem mais e menos'], e2: ['Preencher o calendário anual de campanhas'], e3: ['Combinar uma planilha mensal de vendas e receita da agência'] },

    init(S) {
      U.seedLv(S, 'fi.fixos', ['Aluguel', 'Salários e encargos', 'Sistemas e internet', 'Contador', 'Marketing e redes sociais', 'Outros custos fixos']);
    },

    mkt: {
      render() {
        const cal = MES.map((m, i) => `<div class="cal-mes"><div><b>${m}</b><small>${SAZ[i]}</small></div>${U.cel('mk.cal.' + i, 'Campanha de ' + m, { ph: 'Ex.: campanha de roteiros de férias' })}</div>`).join('');
        return U.aviso('Foco: vender o <b>ano inteiro</b>, não só na alta temporada.') +
          U.bloco('1. Calendário anual de sazonalidade (marque as campanhas)', cal) +
          U.bloco('2. Checklist de canais', U.checklist('mk.can', CAN, 'can')) +
          U.bloco('3. Funil: leads → orçamentos → vendas',
            U.linha(f('mk.leads', 'Leads por mês (pedidos de contato)', { t: 'n', ph: 'Ex.: 60' }), f('mk.orc', 'Orçamentos enviados por mês', { t: 'n', ph: 'Ex.: 40' }), f('mk.vend', 'Vendas fechadas por mês', { t: 'n', ph: 'Ex.: 12' })) +
            U.linha(f('mk.anuncio', 'Investimento em anúncios por mês', { t: 'n', un: 'R$', ph: 'Ex.: 300,00', hint: 'Deixe vazio se não anuncia.' }), f('mk.meta', 'Meta de vendas por mês', { t: 'n', ph: 'Ex.: 20' })) + U.out('funil'));
      },
      calc(S) {
        const M = S.mk, fu = C.funil(M.leads, M.orc, M.vend, M.meta, 1);
        let h = `<p>Lead → orçamento: <b>${C.pct(fu.t1)}</b> · Orçamento → venda: <b>${C.pct(fu.t2)}</b> · Lead → venda: <b>${C.pct(fu.tt)}</b></p>`;
        const inv = C.num(M.anuncio);
        if (C.ok(inv) && inv > 0) h += `<p>Custo por lead: <b>${C.brl(C.div(inv, C.num(M.leads)))}</b> · Custo por venda: <b>${C.brl(C.div(inv, C.num(M.vend)))}</b></p>`;
        if (C.ok(fu.necessario)) h += `<p class="frase">Para ${C.int(C.num(M.meta))} vendas por mês você precisa de cerca de ${C.int(Math.ceil(fu.necessario))} leads por mês.</p>`;
        return { funil: h, can: `<b>${U.contaChk('mk.can', CAN.length)} de ${CAN.length}</b> canais em dia.` };
      }
    },

    fin: {
      render() {
        return U.aviso('<b>Atenção:</b> o valor do pacote NÃO é receita da agência. A receita é só a <b>comissão + taxa de serviço</b>.', 'alerta') +
          U.bloco('1. Vendas, comissão e custos',
            U.linha(f('fi.vendas', 'Vendas por mês', { t: 'n', ph: 'Ex.: 12' }), f('fi.ticket', 'Valor médio do pacote (ticket)', { t: 'n', un: 'R$', ph: 'Ex.: 4.500,00' }), f('fi.com', 'Comissão/margem média', { t: 'n', un: '%', ph: 'Ex.: 8' }), f('fi.taxa', 'Taxa de serviço média por venda', { t: 'n', un: 'R$', ph: 'Ex.: 100,00' })) +
            U.lv('fi.fixos', 'Custos fixos mensais') + f('fi.meta', 'Meta de receita da agência por mês', { t: 'n', un: 'R$', ph: 'Ex.: 12.000,00', cls: 'curto' }) + U.out('res')) + U.despesas(['Salários e encargos', 'Aluguel', 'Sistemas e internet', 'Contador e impostos', 'Marketing e anúncios', 'Taxas de cartão e bancos', 'Energia e água', 'Despesas financeiras (juros, tarifas)', 'Outras']);
      },
      calc(S) {
        const a = C.agencia(Object.assign({}, S.fi, { fixo: U.soma('fi.fixos') }));
        let h = `<p>Valor total vendido em pacotes: <b>${C.brl(a.giro)}</b> <small>(não é receita)</small></p><p class="destaque">Receita da agência: ${C.brl(a.receita)} /mês · Receita por venda: ${C.brl(a.recVenda)}</p><p>Resultado do mês (receita − custos fixos): <b>${C.brl(a.lucro)}</b></p>`;
        if (C.ok(a.peVendas)) h += `<p class="frase">Ponto de equilíbrio: ${C.fmt(Math.ceil(a.peVendas), 0)} vendas por mês (≈ ${C.brl(a.peValor)} em pacotes vendidos).</p>`;
        if (C.ok(a.vendasMeta)) h += `<p class="frase">Para a meta de receita você precisa de ${C.fmt(Math.ceil(a.vendasMeta), 0)} vendas por mês${C.ok(a.extras) ? ` — ou seja, ${C.fmt(Math.ceil(a.extras), 0)} vendas a mais que hoje` : ''}.</p>`;
        return Object.assign({ res: h }, U.totais(['fi.fixos']), U.despesasCalc(S, a.receita));
      }
    },

    exemplo() {
      return {
        meta: { negocio: 'Agência Horizonte Viagens (exemplo)', resp: 'Carlos Lima (exemplo)', exemplo: true },
        p: { ramo: 'Agência de viagens', tempo: '6 anos', pessoas: '3', end: 'Rua Exemplo, 250 — Ourinhos/SP', cn: { 1: true, 5: true, 3: true }, x_operadoras: '3 operadoras e 2 companhias aéreas', x_nicho: 'Pacotes nacionais e excursões', dor: 'Poucos clientes novos fora da temporada e muita dependência de indicação.' },
        ident: { missao: 'Realizar o sonho de viajar com segurança, atendimento próximo e roteiros que cabem no bolso.', visao: 'Ser a agência de referência em Ourinhos e região e ter viagens em grupo com data fechada o ano todo.', valores: 'Confiança, transparência, atendimento humano e segurança.', paraQuem: 'Famílias, casais e grupos de Ourinhos e região; empresas, escolas e igrejas.', diferencial: 'Atendimento presencial e por WhatsApp, com acompanhamento antes, durante e depois da viagem.' },
        swot: { F: U.sw(['Atendimento próximo e de confiança', 'Ponto físico conhecido na cidade', 'Clientes fiéis que voltam e indicam', 'Conhecimento dos destinos e fornecedores', 'Roteiros sob medida']), W: U.sw(['Divulgação irregular nas redes sociais', 'Dependência de indicação', 'Base de clientes antigos desorganizada', 'Vendas concentradas em poucos meses', 'Não sabe o custo de cada venda']), O: U.sw(['Viagens em grupo com data fechada', 'Reativar clientes antigos pelo WhatsApp', 'Parcerias com empresas, escolas e igrejas', 'Instagram e Google pouco explorados']), T: U.sw(['Vendas diretas online de operadoras', 'Variação do dólar e preços das passagens', 'Cancelamentos e remarcações', 'Concorrência de agências online']) },
        cruz: { FO: ['Usar a confiança dos clientes fiéis para vender roteiros de grupo.', 'Pedir indicação em troca de benefício.'], WO: ['Organizar a base de clientes antigos e reativar por WhatsApp.', ''], FT: ['Valorizar o atendimento presencial frente às agências online.', ''], WT: ['Planejar campanhas na baixa temporada para reduzir a dependência de poucos meses.', ''] },
        mk: { cal: { 0: 'Roteiros de férias', 5: 'Dia dos Namorados: pacotes para casais', 6: 'Férias de julho', 10: 'Black Friday de pacotes', 11: 'Réveillon' }, can: { 1: true, 3: true }, leads: '60', orc: '40', vend: '12', anuncio: '300,00', meta: '20' },
        fi: { vendas: '12', dsp: [{ n: 'Salários e encargos', v: '2.500,00', ant: '2.500,00', obs: '' }, { n: 'Aluguel', v: '1.200,00', ant: '1.200,00', obs: '' }, { n: 'Sistemas e internet', v: '300,00', ant: '300,00', obs: '' }, { n: 'Contador e impostos', v: '400,00', ant: '400,00', obs: '' }, { n: 'Marketing e anúncios', v: '300,00', ant: '200,00', obs: 'Medir retorno dos anúncios' }, { n: 'Taxas de cartão e bancos', v: '250,00', ant: '180,00', obs: 'Negociar taxa' }, { n: 'Energia e água', v: '150,00', ant: '150,00', obs: '' }, { n: 'Despesas financeiras (juros, tarifas)', v: '120,00', ant: '120,00', obs: '' }, { n: 'Outras', v: '200,00', ant: '350,00', obs: '' }], ticket: '4.500,00', com: '8', taxa: '100,00', fixos: [{ n: 'Aluguel', v: '1.200,00' }, { n: 'Salários e encargos', v: '2.500,00' }, { n: 'Sistemas e internet', v: '300,00' }, { n: 'Contador', v: '400,00' }, { n: 'Marketing e redes sociais', v: '300,00' }, { n: 'Outros custos fixos', v: '200,00' }], meta: '8.000,00' },
        gm: U.garg(['Poucos clientes novos fora da alta temporada', 'Base de clientes antigos não é reativada', 'Muitos orçamentos que não viram venda', 'Instagram parado ou sem rotina'], 3),
        gf: U.garg(['Receita concentrada em poucos meses', 'Sem meta mensal de faturamento', 'Confusão entre o valor do pacote e a receita da agência'], 3),
        metas: [
          U.meta({ tipo: 'Marketing', titulo: 'Leads por mês', esp: 'Aumentar os pedidos de orçamento por WhatsApp, Instagram e loja', ind: 'Nº de leads por mês', un: 'leads', at: '60', mt: '90', atg: 'Com Instagram em rotina e lista de transmissão, é possível', rel: 'Mais leads geram mais vendas', gargalo: 'Poucos clientes novos fora da alta temporada', prazo: '2027-06-30', mensal: ['62', '70', '78'], ac: 'Publicar 3x por semana no Instagram' }),
          U.meta({ tipo: 'Marketing', titulo: 'Conversão orçamento → venda', esp: 'Aumentar a taxa de orçamentos que viram venda com retorno em até 24 horas', ind: '% de orçamentos que viram venda', un: '%', at: '30', mt: '40', atg: 'Responder rápido e fazer retorno padronizado melhora o resultado', rel: 'Vende mais sem gastar mais com divulgação', gargalo: 'Muitos orçamentos que não viram venda', prazo: '2027-06-30', mensal: ['30', '33', '36'], ac: 'Padronizar a resposta de orçamento' }),
          U.meta({ tipo: 'Marketing', titulo: 'Clientes antigos reativados', esp: 'Contatar a base de clientes antigos com campanha de reativação por WhatsApp', ind: 'Nº de clientes antigos reativados', un: 'clientes', at: '0', mt: '30', atg: 'A base tem mais de 300 contatos organizáveis', rel: 'Venda mais barata que conquistar cliente novo', gargalo: 'Base de clientes antigos não é reativada', prazo: '2027-06-30', mensal: ['4', '10', '15'], ac: 'Organizar base e enviar mensagens' }),
          U.meta({ tipo: 'Finanças', titulo: 'Receita da agência por mês', esp: 'Atingir a meta de receita da agência (comissão + taxas), separada do valor dos pacotes', ind: 'Receita da agência por mês (R$)', un: 'R$', at: '5.520,00', mt: '8.000,00', atg: 'Exige mais vendas e roteiros de grupo', rel: 'Cobre os custos fixos com folga', gargalo: 'Sem meta mensal de faturamento', prazo: '2027-12-31', mensal: ['5.520,00', '6.800,00', '7.500,00'], ac: 'Planilha de vendas e receita' }),
          U.meta({ tipo: 'Finanças', titulo: 'Vendas por mês', esp: 'Aumentar o número de vendas fechadas por mês', ind: 'Nº de vendas por mês', un: 'vendas', at: '12', mt: '20', atg: 'Com mais leads e conversão, o número é possível', rel: 'Principal base da receita', gargalo: 'Receita concentrada em poucos meses', prazo: '2027-12-31', mensal: ['12', '14', '15'], ac: 'Acompanhar vendas toda semana' }),
          U.meta({ tipo: 'Finanças', titulo: 'Receita em meses fracos', esp: 'Aumentar a receita da agência nos meses de baixa temporada', ind: 'Receita média em meses fracos (R$)', un: 'R$', at: '3.000,00', mt: '6.000,00', atg: 'Roteiros de grupo com data fechada ajudam', rel: 'Reduz a dependência da alta temporada', gargalo: 'Receita concentrada em poucos meses', prazo: '2027-12-31', mensal: ['3.000,00', '3.600,00', '4.200,00'], ac: 'Criar roteiros de grupo para a baixa temporada' })
        ],
        acoes: [
          U.ac('Organizar a base de clientes antigos', 'Clientes antigos compram de novo', 'Carlos', 'Planilha', '15/01/2027', 'Nome, telefone, última viagem e destino de interesse', 'Sem custo', 'Feito', true),
          U.ac('Campanha de reativação por WhatsApp', 'Venda mais barata', 'Carlos', 'WhatsApp', '31/01/2027', 'Mensagem personalizada com roteiro sugerido', 'Sem custo', 'Fazendo', true),
          U.ac('Calendário anual de campanhas', 'Antecipar datas sazonais', 'Carlos', 'Agência', '10/01/2027', 'Preencher meses e preparar com 30 dias de antecedência', 'Sem custo', 'Feito', true),
          U.ac('Roteiro de grupo com data fechada', 'Vender várias pessoas de uma vez', 'Carlos', 'Operadora parceira', '28/02/2027', 'Definir destino, preço e prazo de inscrição', 'A definir', 'A fazer', true),
          U.ac('Rotina de Instagram (3 posts/semana)', 'Visibilidade', 'Atendente', 'Instagram', '08/01/2027', 'Fotos de destinos e depoimentos', 'Sem custo', 'Fazendo', true),
          U.ac('Propor viagens a empresas e igrejas', 'Parcerias geram grupos', 'Carlos', 'Ourinhos', 'Março/2027', 'Apresentar proposta com condição para grupos', 'Sem custo', 'A fazer', false),
          U.ac('Planilha de vendas e receita da agência', 'Separar receita do valor do pacote', 'Contador', 'Escritório', '31/01/2027', 'Registrar pacote, comissão e taxa por venda', 'Sem custo', 'A fazer', false)
        ],
        fim: { data: '2026-12-21', local: 'Ourinhos/SP' }
      };
    }
  };
})();
