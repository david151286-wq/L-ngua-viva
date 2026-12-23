// Valida a estrutura do conteúdo e a coerência básica das questões.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = process.cwd();
const ctx = { window: {} };
vm.createContext(ctx);
const core = fs.readFileSync(path.join(root, 'content/00-core.js'), 'utf8');
vm.runInContext(core, ctx);
ctx.LV = ctx.window.LV;
for (const f of fs.readdirSync(path.join(root, 'content')).filter(f => /^\d\d-/.test(f) && f !== '00-core.js').sort()) {
  vm.runInContext(fs.readFileSync(path.join(root, 'content', f), 'utf8'), ctx, { filename: f });
}
const LV = ctx.window.LV;
const errors = [];
const ids = new Set(); const lessonIds = new Set(); let totalLessons = 0; let totalSteps = 0; const typeCount = {};
const req = (cond, msg) => { if (!cond) errors.push(msg); };

req(LV.trilhas.length >= 12, `Esperadas pelo menos 12 trilhas, encontradas ${LV.trilhas.length}`);
const countWords = t => (String(t || '').trim().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
for (const t of LV.trilhas) {
  req(!ids.has(t.id), `Trilha duplicada: ${t.id}`); ids.add(t.id);
  req(t.titulo && t.cor && t.icone && t.descricao, `Trilha incompleta: ${t.id}`);
  req(t.aulas.length >= 4, `Trilha com menos de 4 aulas: ${t.id}`);
  for (const a of t.aulas) {
    totalLessons++;
    req(!lessonIds.has(a.id), `Aula duplicada: ${a.id}`); lessonIds.add(a.id);
    const where = `${t.id}/${a.id}`;
    req(a.titulo && a.resumo && a.aprenda && a.aprenda.length >= 2, `${where}: dados básicos/aprenda`);
    req(a.dica && a.fontes && a.fontes.length >= 2, `${where}: dica ou fontes ausentes`);
    for (const [ci, c] of (a.aprenda || []).entries()) {
      req(c.titulo && c.texto, `${where}: card ${ci} sem título/texto`);
      req(Array.isArray(c.exemplos) && c.exemplos.length >= 2, `${where}: card ${ci} precisa de exemplos`);
      for (const ex of c.exemplos || []) req(ex.texto, `${where}: exemplo sem texto`);
    }
    req(Array.isArray(a.passos) && a.passos.length >= 4, `${where}: menos de 4 passos`);
    for (const [si, p] of (a.passos || []).entries()) {
      totalSteps++; typeCount[p.tipo] = (typeCount[p.tipo] || 0) + 1;
      const w = `${where}/passo ${si + 1}`;
      req(p.enunciado && p.explicacao, `${w}: enunciado/explicação ausente`);
      if (p.tipo === 'choice' || p.tipo === 'cloze') {
        req(Array.isArray(p.opcoes) && p.opcoes.length >= 3, `${w}: opções insuficientes`);
        req(Number.isInteger(p.correta) && p.correta >= 0 && p.correta < p.opcoes.length, `${w}: índice correta inválido`);
        req(new Set(p.opcoes.map(x => x.toLowerCase())).size === p.opcoes.length, `${w}: opções duplicadas`);
        if (p.tipo === 'cloze') req(typeof p.antes === 'string' && typeof p.depois === 'string', `${w}: cloze sem antes/depois`);
      } else if (p.tipo === 'judge') {
        req(typeof p.correta === 'boolean', `${w}: judge sem booleano`);
      } else if (p.tipo === 'order') {
        req(Array.isArray(p.resposta) && p.resposta.length >= 3, `${w}: resposta de ordenação inválida`);
        req(Array.isArray(p.extras) && p.extras.length >= 1, `${w}: extras ausentes`);
        const all = [...p.resposta, ...p.extras];
        req(new Set(all).size === all.length, `${w}: peças repetidas na ordenação`);
      } else if (p.tipo === 'escrita') {
        req(Number.isInteger(p.minPalavras) && p.minPalavras >= 10, `${w}: minPalavras inválido`);
        req(Number.isInteger(p.maxPalavras) && p.maxPalavras > p.minPalavras, `${w}: maxPalavras inválido`);
        req(p.contexto && p.exemplo && p.exemplo.length > 80, `${w}: contexto ou modelo ausente`);
        req(Array.isArray(p.orientacoes) && p.orientacoes.length >= 2, `${w}: orientações insuficientes`);
        req(Array.isArray(p.checklist) && p.checklist.length >= 3, `${w}: checklist insuficiente`);
        req(countWords(p.exemplo) >= p.minPalavras, `${w}: modelo tem menos palavras (${countWords(p.exemplo)}) que o mínimo (${p.minPalavras})`);
        req(countWords(p.exemplo) <= p.maxPalavras + 25, `${w}: modelo excede muito o máximo sugerido (${countWords(p.exemplo)} palavras)`);
      } else errors.push(`${w}: tipo desconhecido ${p.tipo}`);
    }
  }
}
req(!!ctx.window.LV_BIB, 'Biblioteca ausente');
const bib = ctx.window.LV_BIB || {};
req((bib.guias || []).length >= 11, 'Poucos guias na biblioteca');
req((bib.estudiosos || []).length >= 10, 'Poucos estudiosos na biblioteca');
req((bib.referencias || []).length >= 15, 'Poucas referências');
for (const g of bib.guias || []) req(lessonIds.has(g.aula), `Guia ${g.titulo} aponta para aula inexistente: ${g.aula}`);

// Professor Agnaldo: manual do personagem (identidade, psicologia, gestos, falas).
const agnaldo = ctx.window.LV_AGNALDO;
req(!!agnaldo, 'Personagem Professor Agnaldo ausente (content/14-agnaldo.js)');
if (agnaldo) {
  const id = agnaldo.identidade || {};
  req(id.nome === 'Professor Agnaldo Ligeiro', 'Agnaldo: nome inválido');
  req(id.bio && id.bio.length > 80, 'Agnaldo: bio ausente ou curta');
  req(/jaleco/i.test((id.aparencia || '') + ' ' + (id.bio || '')), 'Agnaldo: descrição deve citar o jaleco de professor');
  req(id.bordao && id.missao && id.voz, 'Agnaldo: bordão, missão ou voz ausente');
  req(Array.isArray(agnaldo.principios) && agnaldo.principios.length >= 8, 'Agnaldo: precisa de pelo menos 8 princípios de psicologia');
  for (const p of agnaldo.principios || []) req(p.nome && p.fonte && p.como && p.onde, `Agnaldo: princípio incompleto (${p.nome || '?'})`);
  req(Array.isArray(agnaldo.gestos) && agnaldo.gestos.length >= 4, 'Agnaldo: precisa de pelo menos 4 gestos');
  const gestureIds = new Set((agnaldo.gestos || []).map(g => g.id));
  for (const g of agnaldo.gestos || []) req(g.nome && g.quando && g.psicologia && g.animacao, `Agnaldo: gesto incompleto (${g.id || '?'})`);
  for (const mood of ['aceno', 'dica', 'comemora', 'erro']) req(gestureIds.has(mood), `Agnaldo: gesto sem estado visual correspondente: ${mood}`);
  const short = s => typeof s === 'string' && s.trim().length > 0 && s.length <= 170;
  const banks = [];
  for (const k of ['primeira', 'retorno', 'sequencia', 'voltou', 'completa']) {
    const bank = (agnaldo.saudacoes || {})[k];
    req(Array.isArray(bank) && bank.length >= 2, `Agnaldo: saudação ${k} precisa de pelo menos 2 falas`);
    if (Array.isArray(bank)) { req(bank.every(short), `Agnaldo: saudação ${k} com fala vazia ou longa demais`); banks.push(...bank); }
  }
  const inc = agnaldo.incentivo || {};
  req(Array.isArray(inc.acerto) && inc.acerto.length >= 5, 'Agnaldo: falas de acerto insuficientes');
  if (Array.isArray(inc.acerto)) { req(inc.acerto.every(short), 'Agnaldo: fala de acerto vazia ou longa demais'); banks.push(...inc.acerto); }
  for (const tipo of ['geral', 'choice', 'cloze', 'judge', 'order']) {
    const bank = (inc.erro || {})[tipo];
    req(Array.isArray(bank) && bank.length >= 4, `Agnaldo: falas de erro insuficientes para ${tipo}`);
    if (Array.isArray(bank)) { req(bank.every(short), `Agnaldo: fala de erro (${tipo}) vazia ou longa demais`); banks.push(...bank); }
  }
  req(Array.isArray(inc.escrita) && inc.escrita.length >= 3 && inc.escrita.every(short), 'Agnaldo: falas de escrita insuficientes ou inválidas');
  req(Array.isArray(agnaldo.regrasDeOuro) && agnaldo.regrasDeOuro.length >= 6, 'Agnaldo: regras de ouro insuficientes');
  req(Array.isArray(agnaldo.limites) && agnaldo.limites.length >= 4, 'Agnaldo: limites éticos insuficientes');
  const todos = banks.join(' ').toLowerCase();
  req(/devagar|galho|óculos|rede|preguiça|ligeiro|sempre|agnaldo/i.test(todos), 'Agnaldo: as falas deveriam ter marcas do personagem');
  console.log(`Professor Agnaldo: ${agnaldo.principios.length} princípios, ${agnaldo.gestos.length} gestos, ${banks.length} falas`);
}

console.log(`Trilhas: ${LV.trilhas.length} | Aulas: ${totalLessons} | Questões: ${totalSteps}`);
console.log('Tipos:', JSON.stringify(typeCount));
console.log(`Biblioteca: ${(bib.guias || []).length} guias, ${(bib.estudiosos || []).length} estudiosos, ${(bib.referencias || []).length} referências`);
if (errors.length) { console.error(`\n${errors.length} problema(s):\n- ` + errors.join('\n- ')); process.exit(1); }
console.log('Conteúdo válido.');
