// Testes das contas — rode com: node teste/teste-calculos.js
const C = require('../js/calculos.js');
let falhas = 0;
function igual(nome, obtido, esperado, tol) {
  tol = tol == null ? 0.01 : tol;
  const ok = Math.abs(obtido - esperado) <= tol;
  if (!ok) falhas++;
  console.log((ok ? 'OK  ' : 'ERRO') + ' ' + nome + ' → ' + obtido + ' (esperado ' + esperado + ')');
}
// leitura de números
igual('num 1.234,56', C.num('1.234,56'), 1234.56); igual('num 12,5', C.num('12,5'), 12.5); igual('num 1.234', C.num('1.234'), 1234);
console.log('fmt:', C.fmt(1234.5), C.brl(38000), C.pct(33.333), C.fmt(NaN), C.brl(C.div(1, 0)));
// 1. Casa de repouso (fixo 32.000; mens 3.800; cv 700; 11 residentes)
const casa = { leitos: '12', res: '11', mens: '3.800,00', cv: '700,00', fixo: 32000, leitosN: '24', occN: '80', mensN: '4.200,00', aluguelA: '3.500,00', aluguelN: '9.000,00', equipeAdd: '22.000,00', invest: '120.000,00', meses: '12' };
const a = C.casaAtual(casa);
igual('Casa: ponto de equilíbrio = 32000/3100', a.pe, 10.3226, 0.001);
igual('Casa: lucro atual = 41800-32000-7700', a.lucro, 2100);
const s = C.casaSim(casa);
igual('Casa: residentes novos = 24*80%', s.resN, 19.2); igual('Casa: lucro novo', s.lucroN, 7700); igual('Casa: payback = 12 + 120000/5600', s.payback, 33.4286, 0.001);
// 2. Agência
const ag = C.agencia({ vendas: 12, ticket: '4.500,00', com: 8, taxa: 100, fixo: 10000, meta: '12.000,00' });
igual('Agência: receita por venda = 4500*8%+100', ag.recVenda, 460); igual('Agência: receita do mês', ag.receita, 5520); igual('Agência: PE vendas = 10000/460', ag.peVendas, 21.739, 0.001); igual('Agência: vendas p/ meta = 12000/460', ag.vendasMeta, 26.087, 0.001);
// 3. Studio: 6 dias x 15h (6..20), 1 bloqueada por dia (12h), 28 ocupadas
const g = {}; for (let d = 0; d < 6; d++) { g[d + '-12'] = 2; } for (let d = 0; d < 5; d++) [6, 7, 8, 18, 19].forEach(h => g[d + '-' + h] = 1); [7, 8, 9].forEach(h => g['5-' + h] = 1);
const gr = C.grade(g, [0, 1, 2, 3, 4, 5], Array.from({ length: 15 }, (_, i) => 6 + i));
igual('Studio: horas disponíveis = 90-6', gr.disp, 84); igual('Studio: ocupadas', gr.oc, 28); igual('Studio: taxa = 28/84', gr.taxa, 33.333, 0.01); igual('Studio: ociosas/mês = 56*52/12', gr.ocioMes, 242.667, 0.01);
const st = C.studio({ valorHora: '70,00', pctPreencher: 30, alunos: 14, mens: '600,00', saidas: 2, fixo: 2900 }, gr);
igual('Studio: receita perdida = 242,667*70', st.parada, 16986.67, 0.01); igual('Studio: ganho 30%', st.ganho, 5096, 0.01); igual('Studio: PE alunos = 2900/600', st.pe, 4.8333, 0.001); igual('Studio: churn = 2/14', st.churn, 14.2857, 0.001); igual('Studio: LTV = 600*7', st.ltv, 4200, 0.01);
// 4. Lanchonete: X-Burger
const x = C.ficha({ ing: [{ q: '1', pc: '18,00', qc: '6' }, { q: '0,15', pc: '32,00', qc: '1', fc: '1,10' }, { q: '0,04', pc: '44,00', qc: '1' }, { q: '0,05', pc: '8,00', qc: '1', fc: '1,2' }, { q: '0,03', pc: '18,00', qc: '1' }], rend: 1, extras: '1,20', margem: 60, preco: '24,00', cmvMeta: 35 });
igual('Lanchonete: custo/porção X-Burger', x.porcao, 12.26); igual('Lanchonete: preço sugerido = 12,26/0,4', x.sug, 30.65); igual('Lanchonete: CMV = 12,26/24', x.cmv, 51.0833, 0.01);
console.log('  alerta CMV acima da meta:', x.alerta);
const eng = C.engenharia([{ nome: 'X', vendas: 420, mu: 11.74 }, { nome: 'Batata', vendas: 380, mu: 10.9 }, { nome: 'Suco', vendas: 300, mu: 5.65 }, { nome: 'Exec', vendas: 150, mu: 15.02 }]);
console.log('  engenharia:', eng.map(i => i.nome + '=' + i.grupo).join(', '));
const l = C.lanchonete({ fat: '38.000,00', cmv: 38.29, taxas: 4, fixo: 15550, prolabore: 4000 });
igual('Lanchonete: MC% = 100-38,29-4', l.mcPct, 57.71, 0.001); igual('Lanchonete: PE faturamento = 19550/0,5771', l.pe, 33876.8, 1);
// 5. Farmácia
const pr = C.promo({ preco: '50,00', custo: '35,00', desc: 10 });
igual('Farmácia: margem atual', pr.margem, 30); igual('Farmácia: aumento de volume = 10/(30-10)', pr.aumento, 50); igual('Farmácia: nova margem = 20/90', pr.novaMargem, 22.2222, 0.001);
console.log('  desconto >= margem → nunca:', C.promo({ preco: 50, custo: 35, desc: 30 }).nunca);
const pc = C.precoCategoria({ custo: 10, desp: 15, imp: 5, marg: 38 });
igual('Farmácia: preço mínimo = 10/0,80', pc.min, 12.5); igual('Farmácia: preço sugerido = 10/0,42', pc.sug, 23.8095, 0.001);
const cen = C.cenario('185.000,00', 31, -0.5);
igual('Farmácia: cenário provável margem', cen.margem, 30.5); igual('Farmácia: diferença = -925', cen.dif, -925);
igual('Atingido (min): meta 35 / real 38', C.atingido(38, 35, 'min'), 92.105, 0.01);
console.log(falhas ? '\n' + falhas + ' FALHA(S)' : '\nTodas as contas conferem.');
process.exit(falhas ? 1 : 0);
