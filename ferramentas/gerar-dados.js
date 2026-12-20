// Gera os arquivos js/dados/<cliente>.js com os dados de cada cliente CRIPTOGRAFADOS.
// Uso:  node ferramentas/gerar-dados.js
// Lê  dados-privados/<cliente>.json  e  dados-privados/senhas.json  (essa pasta NÃO vai para o GitHub).
// Se não existir senha para o cliente, cria uma senha forte nova e guarda em senhas.json.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const raiz = path.join(__dirname, '..'), priv = path.join(raiz, 'dados-privados');
const ITER = 250000, ALFA = 'abcdefghjkmnpqrstuvwxyz23456789';
const b64 = b => Buffer.from(b).toString('base64');
const senhaNova = () => [0, 1, 2].map(() => Array.from(crypto.randomBytes(4), x => ALFA[x % ALFA.length]).join('')).join('-');
const arq = path.join(priv, 'senhas.json');
const senhas = fs.existsSync(arq) ? JSON.parse(fs.readFileSync(arq, 'utf8')) : {};
(async () => {
  for (const f of fs.readdirSync(priv).filter(n => n.endsWith('.json') && n !== 'senhas.json')) {
    const id = f.replace('.json', '');
    if (!senhas[id]) senhas[id] = senhaNova();
    const dados = fs.readFileSync(path.join(priv, f), 'utf8');
    const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
    const m = await crypto.webcrypto.subtle.importKey('raw', Buffer.from(senhas[id]), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.webcrypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    const ct = await crypto.webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, Buffer.from(JSON.stringify(JSON.parse(dados))));
    const env = { v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
    fs.writeFileSync(path.join(raiz, 'js', 'dados', id + '.js'), `/* dados criptografados — só abrem com a senha do cliente */\nwindow.PRE = window.PRE || {};\nwindow.PRE['${id}'] = ${JSON.stringify(env)};\n`);
    console.log('gerado:', id);
  }
  fs.writeFileSync(arq, JSON.stringify(senhas, null, 2));
})();
