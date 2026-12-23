// Gera conteudo.json (somente dados) a partir dos arquivos content/*.js.
// Uso: node scripts/build-conteudo.mjs  -> escreve conteudo/conteudo.json
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dirContent = path.join(root, 'content');
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
const arquivos = fs.readdirSync(dirContent).filter(f => /^\d+-.*\.js$/.test(f)).sort();
for (const f of arquivos) {
  vm.runInContext(fs.readFileSync(path.join(dirContent, f), 'utf8'), ctx, { filename: f });
}
const LV = ctx.LV;
if (!LV || !Array.isArray(LV.trilhas)) throw new Error('Nenhuma trilha encontrada');
const versaoSrc = fs.readFileSync(path.join(dirContent, 'versao.js'), 'utf8');
const versao = (versaoSrc.match(/versao:\s*'([^']+)'/) || [])[1];
if (!versao) throw new Error('Versão não encontrada em content/versao.js');
const saida = { app: 'lingua-viva', versao, geradoEm: new Date().toISOString(), trilhas: LV.trilhas };
fs.mkdirSync(path.join(root, 'conteudo'), { recursive: true });
fs.writeFileSync(path.join(root, 'conteudo', 'conteudo.json'), JSON.stringify(saida));
console.log(`conteudo.json gerado: versão ${versao}, ${LV.trilhas.length} trilhas`);
