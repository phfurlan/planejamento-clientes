/* ==========================================================
   seguranca.js — senha por cliente (criptografia no próprio aparelho)
   AES-256-GCM, chave derivada da senha com PBKDF2 (SHA-256).
   A senha nunca é guardada: só quem sabe a senha consegue abrir os dados.
   ========================================================== */
(function (root) {
  'use strict';
  const enc = new TextEncoder(), dec = new TextDecoder();
  const subtle = (root.crypto || {}).subtle;
  const ITER = 250000;

  function b64(buf) {
    const a = new Uint8Array(buf); let s = '';
    for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192));
    return btoa(s);
  }
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  const SEG = {
    ITER,
    disponivel: !!subtle,
    novoSalt: () => b64(root.crypto.getRandomValues(new Uint8Array(16))),
    // gera a chave a partir da senha
    async derivar(senha, saltB64, iter) {
      const m = await subtle.importKey('raw', enc.encode(senha), 'PBKDF2', false, ['deriveKey']);
      return subtle.deriveKey({ name: 'PBKDF2', salt: unb64(saltB64), iterations: iter || ITER, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    },
    // cifra um objeto; devolve o "envelope" que pode ser guardado em texto
    async cifrar(obj, key, saltB64, iter) {
      const iv = root.crypto.getRandomValues(new Uint8Array(12));
      const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(obj)));
      return { v: 1, iter: iter || ITER, salt: saltB64, iv: b64(iv), ct: b64(ct) };
    },
    // abre um envelope; dá erro se a senha/chave estiver errada
    async decifrar(env, key) {
      const pt = await subtle.decrypt({ name: 'AES-GCM', iv: unb64(env.iv) }, key, unb64(env.ct));
      return JSON.parse(dec.decode(pt));
    },
    // v2: os dados são cifrados com uma chave aleatória (DK); a DK fica guardada "trancada"
    // por cada senha (a do cliente e a do administrador). Qualquer uma das senhas abre.
    async abrirDK(env, senha) {
      for (const w of (env.wraps || [])) {
        try {
          const k = await SEG.derivar(senha, w.salt, env.iter);
          const raw = await subtle.decrypt({ name: 'AES-GCM', iv: unb64(w.iv) }, k, unb64(w.ct));
          return await SEG.importaChave(b64(raw));
        } catch (e) { /* tenta a próxima senha */ }
      }
      throw new Error('senha');
    },
    async cifrarDK(obj, dk, wraps, iter) {
      const e = await SEG.cifrar(obj, dk, '', iter);
      return { v: 2, iter: iter || ITER, wraps, iv: e.iv, ct: e.ct };
    },
    async exportaChave(key) { return b64(await subtle.exportKey('raw', key)); },
    importaChave(k) { return subtle.importKey('raw', unb64(k), { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']); }
  };
  root.SEG = SEG;
  root.PRE = root.PRE || {};
  if (typeof module !== 'undefined' && module.exports) module.exports = SEG;
})(typeof window !== 'undefined' ? window : globalThis);
