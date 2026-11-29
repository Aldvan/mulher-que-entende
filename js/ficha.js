// Fichinha de casa (para quem fez) e ficha anônima (para quem aplica o teste), em PDF ou Word.
import { CONCEPT_LABEL, ROUNDS, FINAL_PHRASES, PROFILES, ASK_BEFORE, WORDS } from './content.js?v=13';

const fmtDate = d => new Date(d).toLocaleDateString('pt-BR');
const mark = x => !x ? 'não fez' : x.correct ? 'acertou' : (x.answer === -1 ? 'não sabia' : 'errou');

// ---------- conteúdo ----------
export function homeSheet(data) {
  const pre = data.pre.filter(a => a.correct).length, post = data.post.filter(a => a.correct).length;
  const prof = data.profile && PROFILES.find(p => p.key === data.profile.result);
  const review = data.post.filter(a => !a.correct).map(a => CONCEPT_LABEL[a.concept]);
  const words = (data.words || []).map(id => WORDS.find(w => w.id === id)).filter(Boolean);
  const S = [];
  S.push({ h: 'Meu resultado', p: [`Antes do treino: ${pre} de 5. Depois do treino: ${post} de 5. Tempo: cerca de ${data.durationMin || '?'} minutos.`],
    table: [['Conceito', 'Antes', 'Depois'], ...Object.keys(CONCEPT_LABEL).map(c => [CONCEPT_LABEL[c], mark(data.pre.find(x => x.concept === c)), mark(data.post.find(x => x.concept === c))])] });
  S.push({ h: 'O que eu aprendi, em uma frase', list: ROUNDS.map(R => `${CONCEPT_LABEL[R.concept]}: ${FINAL_PHRASES[R.concept]}`) });
  S.push({ h: 'As analogias da Lina (e onde elas param)', list: ROUNDS.map(R => `${CONCEPT_LABEL[R.concept]}: ${strip(R.analogy)} ${strip(R.limit)}`) });
  if (prof) S.push({ h: 'Meu perfil de investidora', p: [`Perfil ${prof.name}. ${prof.text}`, 'Isso é um exercício de autoconhecimento, não uma recomendação de investimento.'] });
  S.push({ h: 'O que vi no simulador', p: ['Dividir o dinheiro entre real e dólar diminuiu a distância entre o melhor e o pior cenário. No cenário em que tudo vai mal, ainda houve perda: diversificar reduz o risco, não elimina. Números inventados.'] });
  if (data.teach) S.push({ h: 'Meu recado, com as minhas palavras', p: [`“${data.teach}”`] });
  if (words.length) S.push({ h: `Palavras novas que eu aprendi (${words.length})`, list: words.map(w => `${w.term}: ${w.def}`) });
  S.push({ h: 'Perguntas que eu faço antes de investir', list: ASK_BEFORE });
  S.push({ h: 'Minha tarefinha de casa', check: [
    'Explicar para alguém da minha casa, em 1 minuto, o que é uma cota tokenizada e o que ela não garante.',
    'Cartão de cenário: “a cota fica igual em dólar e o dólar cai 10%”. Escrever o que acontece com o saldo em reais e por quê.',
    'Pegar qualquer propaganda de investimento e procurar: onde está o regulamento, quando posso resgatar, quais são os custos e quem guarda.',
    review.length ? `Revisar no glossário (botão Aa): ${review.join(', ')}.` : 'Escolher uma palavra nova da lista acima e explicar com um exemplo meu.',
    'Lembrar: ninguém pede a minha frase de recuperação. Promessa de lucro garantido é sinal de golpe.',
  ] });
  return { title: 'Minha fichinha de casa', sub: `Mulher que Entende · Sala Secreta 21h30 · ${fmtDate(data.finishedAt || Date.now())}`, sections: S,
    foot: 'Experiência educativa do Hacklab Glina 2026. Personagens, ofertas e números são fictícios. Não é recomendação de investimento nem promessa de rentabilidade. Fontes: CVM / Portal do Investidor.' };
}

export function testerSheet(data, extra) {
  const pre = data.pre.filter(a => a.correct).length, post = data.post.filter(a => a.correct).length;
  const firstTry = Object.keys(CONCEPT_LABEL).map(c => { const r = data.rounds[c]; return [CONCEPT_LABEL[c], !r ? 'não fez' : r.firstTry ? 'acertou de primeira' : r.retry ? 'acertou na 2ª situação' : 'errou as duas'] ; });
  return { title: `Ficha anônima · ${data.code || 'P??'}`, sub: `Teste com participante · ${fmtDate(data.finishedAt || Date.now())} · sem nome e sem dados financeiros`, sections: [
    { h: 'Resumo', p: [`Código: ${data.code || 'P??'}. Tempo gasto: ${data.durationMin || '?'} min. Aquecimento (antes): ${pre}/5. Prova final (depois): ${post}/5.${data.continuedAfter15 ? ' Pediu para continuar depois dos 15 minutos.' : ''}`] },
    { h: 'Respostas antes e depois, por conceito', table: [['Conceito', 'Antes', 'Depois'], ...Object.keys(CONCEPT_LABEL).map(c => [CONCEPT_LABEL[c], mark(data.pre.find(x => x.concept === c)), mark(data.post.find(x => x.concept === c))])] },
    { h: 'Pergunta do dia nas rodadas', table: [['Conceito', 'Resultado'], ...firstTry] },
    { h: 'Explicação com as próprias palavras', p: [data.teach ? `“${data.teach}”` : '(não registrada)', `Autoavaliação marcada: ${(data.selfCheck || []).map(k => ({ direito: 'direito/documentos', naogarante: 'o que não garante', pergunta: 'risco ou pergunta' })[k]).join(', ') || 'nenhum item'}.`] },
    { h: 'Dificuldade observada', p: [extra.difficulty || '(preencher)'] },
    { h: 'Ajuste feito na experiência', p: [extra.adjust || '(preencher)'] },
  ], foot: 'Não publique nome nem informação financeira de voluntárias. Ficha do Hacklab Glina 2026 · Mulher que Entende.' };
}

const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/^Limite da analogia:\s*/i, 'Limite: ');

// ---------- PDF (jsPDF, em vendor/) ----------
let jspdfP = null;
function loadJsPDF() {
  if (window.jspdf) return Promise.resolve(window.jspdf);
  return jspdfP ||= new Promise((ok, bad) => { const s = document.createElement('script'); s.src = 'vendor/jspdf.umd.min.js'; s.onload = () => ok(window.jspdf); s.onerror = bad; document.head.appendChild(s); });
}
const clean = s => String(s).replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, '-').replace(/…/g, '...').replace(/[^\x00-\xFF]/g, '');

export async function downloadPDF(doc, filename) {
  const { jsPDF } = await loadJsPDF();
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, M = 16, CW = W - 2 * M; let y = 0;
  const green = [42, 143, 106], navy = [11, 20, 38], rose = [217, 138, 160];
  const header = () => {
    pdf.setFillColor(...navy); pdf.rect(0, 0, W, 30, 'F');
    pdf.setFillColor(...green); pdf.rect(0, 30, W, 1.6, 'F');
    pdf.setTextColor(255, 255, 255); pdf.setFont('times', 'bold'); pdf.setFontSize(20); pdf.text(clean(doc.title), M, 15);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9.5); pdf.setTextColor(200, 215, 230); pdf.text(clean(doc.sub), M, 23);
    y = 40;
  };
  const need = h => { if (y + h > 282) { pdf.addPage(); y = 18; } };
  const para = (t, size = 10.5, color = [30, 34, 51], indent = 0) => {
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(size); pdf.setTextColor(...color);
    const lines = pdf.splitTextToSize(clean(t), CW - indent);
    for (const ln of lines) { need(5.2); pdf.text(ln, M + indent, y); y += 5.0; }
    y += 1.2;
  };
  header();
  if (doc.title.startsWith('Minha')) { pdf.setFont('helvetica', 'normal'); pdf.setFontSize(10.5); pdf.setTextColor(30, 34, 51); pdf.text('Nome (opcional): ______________________________', M, y); y += 9; }
  for (const s of doc.sections) {
    need(14);
    pdf.setFillColor(...rose); pdf.rect(M, y - 4, 1.4, 6, 'F');
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(12.5); pdf.setTextColor(...navy); pdf.text(clean(s.h), M + 4, y + 0.6); y += 7.5;
    (s.p || []).forEach(t => para(t));
    (s.list || []).forEach(t => { need(5.2); pdf.setFillColor(...green); pdf.circle(M + 2, y - 1.3, 0.9, 'F'); para(t, 10.5, [30, 34, 51], 6); });
    (s.check || []).forEach(t => { need(6); pdf.setDrawColor(...green); pdf.setLineWidth(0.5); pdf.rect(M + 0.5, y - 3.6, 4, 4); para(t, 10.5, [30, 34, 51], 8); y += 0.6; });
    if (s.table) {
      const cols = s.table[0].length, cw = CW / cols;
      s.table.forEach((row, r) => {
        need(7);
        if (r === 0) { pdf.setFillColor(238, 247, 242); pdf.rect(M, y - 4.6, CW, 6.6, 'F'); }
        pdf.setFont('helvetica', r === 0 ? 'bold' : 'normal'); pdf.setFontSize(10); pdf.setTextColor(30, 34, 51);
        row.forEach((c, k) => pdf.text(clean(c), M + 2 + k * cw, y));
        pdf.setDrawColor(220, 226, 232); pdf.setLineWidth(0.2); pdf.line(M, y + 2, M + CW, y + 2);
        y += 6.6;
      });
      y += 2;
    }
    y += 3;
  }
  need(16); pdf.setDrawColor(200, 205, 215); pdf.line(M, y, M + CW, y); y += 5;
  para(doc.foot, 8.5, [110, 118, 135]);
  pdf.save(filename);
}

// ---------- Word (.doc em HTML, abre no Word, Google Docs e LibreOffice) ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function downloadDoc(doc, filename) {
  const body = doc.sections.map(s => `<h2>${esc(s.h)}</h2>` +
    (s.p || []).map(t => `<p>${esc(t)}</p>`).join('') +
    (s.list ? `<ul>${s.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '') +
    (s.check ? s.check.map(t => `<p>☐ ${esc(t)}</p>`).join('') : '') +
    (s.table ? `<table>${s.table.map((r, i) => `<tr>${r.map(c => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>` : '')).join('');
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(doc.title)}</title>
<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#1e2233}h1{font-family:Georgia,serif;color:#0b1426;margin:0}.sub{color:#2a8f6a;margin-top:2pt}h2{color:#0b1426;border-left:4pt solid #d98aa0;padding-left:6pt;margin-top:16pt;font-size:13pt}table{border-collapse:collapse;width:100%}th{background:#eef7f2;text-align:left}th,td{border:1px solid #dce2e8;padding:4pt 6pt}.foot{color:#6e7687;font-size:8.5pt;margin-top:18pt;border-top:1px solid #ccc;padding-top:6pt}</style></head>
<body><h1>${esc(doc.title)}</h1><p class="sub">${esc(doc.sub)}</p>${doc.title.startsWith('Minha') ? '<p>Nome (opcional): ______________________________</p>' : ''}${body}<p class="foot">${esc(doc.foot)}</p></body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿', html], { type: 'application/msword' }));
  a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
