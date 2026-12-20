# Planejamento Estratégico · Clientes de Ourinhos e Fartura

Site simples (sem login, sem servidor) para preencher **junto com o dono do negócio**, durante os 3 encontros da consultoria Sebrae-SP.

## Como abrir
Dê dois cliques em `index.html`. Funciona no Chrome/Edge do notebook. No celular/tablet, use o endereço publicado no GitHub Pages.

## Como usar
1. Na tela inicial, escolha o cliente (casa de repouso, agência de viagens, studio de personal, lanchonete ou farmácia).
2. Digite o nome do negócio e do responsável e clique em **Abrir**.
3. Siga as etapas no menu (1 a 10). A aba **Roteiro** tem os 3 encontros com checklist.
4. O site salva sozinho (aparece **Salvo ✓**).
5. **Carregar exemplo** mostra um cliente fictício completo, para demonstrar “como fica pronto”.

## Botões lá embaixo, em cada cliente
- **Exportar backup (.json)**: baixa um arquivo com tudo. Faça ao final de cada encontro.
- **Importar backup**: devolve os dados de um arquivo de backup.
- **Imprimir / Salvar PDF**: página A4 do resumo final.
- **Compartilhar resumo no WhatsApp**: texto com metas e plano de ação.
- **Limpar este cliente**: apaga tudo (pede confirmação duas vezes).

## Senha por cliente (privacidade)
- Cada cliente abre só com a **sua senha**. Os dados ficam **criptografados** (AES-256) no navegador deste aparelho; nada é enviado a servidor.
- Os dados iniciais (nome, responsável, endereço, necessidade) vêm **criptografados** dentro do site e só abrem com a senha do cliente. CPF, CNPJ, telefone e e-mail das ordens de serviço **não** foram colocados.
- O botão **🔒 Bloquear** fecha o cliente; fechar a aba também. O **backup (.json)** também é criptografado e pede a senha para importar.
- **Senha de administrador:** abre qualquer cliente (na tela inicial, “🔑 Acesso do administrador” libera todos de uma vez). Fica só em `dados-privados/senhas.json`.
- **Não existe “esqueci a senha”**: sem a senha os dados não abrem. Guarde as senhas em lugar seguro.
- Os dados prontos e as senhas ficam na pasta `dados-privados/` (fora do GitHub). Para alterar: edite o `.json` do cliente e rode `node ferramentas/gerar-dados.js`, depois publique.
- Se trocar de aparelho ou limpar o navegador, use o backup. O “exemplo fictício” da tela inicial não grava nada.

## Arquivos
- `index.html` — página única
- `css/estilo.css` — visual
- `js/calculos.js` — todas as contas
- `js/ui.js` — campos e peças de tela
- `js/app.js` — núcleo (salvar, menu, as 10 etapas, backup, impressão)
- `js/perfis/*.js` — um arquivo por cliente (sugestões, simuladores, exemplo)
- `teste/teste-calculos.js` — confere as contas (`node teste/teste-calculos.js`)

## Publicar no GitHub Pages (só quando quiser)
```
cd planejamento-clientes
git init
git add .
git commit -m "Planejamento estratégico clientes"
gh repo create planejamento-clientes --public --source=. --push
gh api -X POST repos/SEU-USUARIO/planejamento-clientes/pages -f "source[branch]=main" -f "source[path]=/"
```
O endereço fica: `https://SEU-USUARIO.github.io/planejamento-clientes/`

## Avisos
- Reforma tributária: o site **não traz alíquotas nem prazos**; os campos são para o dono/contador preencherem.
- Medicamentos: preço regulado (CMED) e propaganda (Anvisa) devem ser conferidos.
- Casa de repouso: o checklist de licenças é só lembrete, não é parecer legal.
