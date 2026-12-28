/* ═══════════════════════════════════════════════════════
   NAE Guanhães · modo enxuto do site
   ───────────────────────────────────────────────────────
   Decisão do coordenador (26/11 e 28/12/2026): a partir de
   01/01/2027 o site fica enxuto e básico, e SÓ VOLTA AO NORMAL
   QUANDO ELE PEDIR.

   Nada é apagado do repositório. O workflow publicar.yml roda
   este script na cópia que vai ao ar, e só nela: o repositório
   continua com o site completo.

   Para VOLTAR AO NORMAL: em ferramentas/modo-enxuto.json, troque
   "ligado" para false, suba a VERSAO do sw.js e publique. Antes,
   resolva o que o checar-eventos.js apontar (enquanto o modo está
   ligado ele só olha as páginas que ficam).

   Para ver o resultado sem mexer no repositório:
       node ferramentas/modo-enxuto.js --copia /caminho/da/copia

   Se alguma peça da página mudar e a troca não achar o que
   procura, o script para com erro e a publicação não sai:
   é melhor do que publicar pela metade.
   ═══════════════════════════════════════════════════════ */
'use strict';

const fs = require('fs');
const path = require('path');

/* as páginas que ficam (lista fechada pelo coordenador em 26/11/2026) */
const FICAM = [
  'index', 'sobre', 'contato', 'perguntas-frequentes', 'privacidade',
  'calendario', 'mapa', 'secretaria',
  'diretorio-academico', 'da-estatuto', 'da-organizacao',
  'sistemas', 'email', 'moodle', 'lyceum', 'wifi',
  'calculadora', 'cronometro', 'planner',
  '404', 'offline'
].map(p => p + '.html');

function hojeEmBrasilia() {
  return process.env.NAE_HOJE ||
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
}

function ativo() {
  if (process.env.NAE_ENXUTO === '1') return true;
  try {
    const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'modo-enxuto.json'), 'utf8'));
    return c.ligado === true && hojeEmBrasilia() >= c.desde;
  } catch (e) { return false; }
}

module.exports = { ativo, FICAM };
if (require.main !== module) return;

/* ── a partir daqui, só quando roda direto ─────────────── */
const i = process.argv.indexOf('--copia');
const RAIZ = i > 0 ? path.resolve(process.argv[i + 1]) : path.join(__dirname, '..');
if (i < 0 && !ativo()) {
  console.log('Modo enxuto desligado (ou antes da data): site completo.');
  process.exit(0);
}
if (i < 0 && !process.env.GITHUB_ACTIONS) {
  console.error('Fora do GitHub, use --copia <pasta>: este script altera os arquivos do site.');
  process.exit(1);
}

const ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const gravar = (f, t) => fs.writeFileSync(path.join(RAIZ, f), t);
const paginas = fs.readdirSync(RAIZ).filter(f => /^[\w-]+\.html$/.test(f));
const saem = paginas.filter(p => FICAM.indexOf(p) < 0);
const paraFora = new RegExp('href="(?:' + saem.map(p => p.replace('.', '\\.')).join('|') + ')(?:[?#][^"]*)?"');

function falha(msg) { console.error('MODO ENXUTO: ' + msg); process.exit(1); }

/* o elemento inteiro que começa em "ini", contando as aberturas iguais */
function fimDoElemento(t, ini) {
  const tag = /^<([a-z0-9]+)/i.exec(t.slice(ini))[1];
  const re = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'gi');
  re.lastIndex = ini;
  let n = 0, m;
  while ((m = re.exec(t))) {
    n += m[1] ? -1 : 1;
    if (n === 0) return re.lastIndex;
  }
  falha('elemento sem fechamento: ' + t.slice(ini, ini + 80));
}
function tirar(t, trecho, arq) {
  const ini = t.indexOf(trecho);
  if (ini < 0) falha(arq + ' não tem mais o trecho: ' + trecho);
  return t.slice(0, ini) + t.slice(fimDoElemento(t, ini));
}
/* tira o elemento "abre" mais próximo que contém "dentro" */
function tirarEmVolta(t, abre, dentro, arq) {
  const alvo = t.indexOf(dentro);
  if (alvo < 0) falha(arq + ' não tem mais: ' + dentro);
  const ini = t.lastIndexOf(abre, alvo);
  if (ini < 0 || fimDoElemento(t, ini) < alvo) falha(arq + ': ' + abre + ' não envolve ' + dentro);
  return t.slice(0, ini) + t.slice(fimDoElemento(t, ini));
}
function trocar(t, de, para, arq) {
  if (t.indexOf(de) < 0) falha(arq + ' não tem mais: ' + de.slice(0, 80));
  return t.split(de).join(para);
}

/* ── menu: só o que ficou; grupo de um item vira link direto ── */
function menuEnxuto(nav) {
  nav = nav.replace(/[ \t]*<a class="nav-link[\s\S]*?<\/a>\n/g, a =>
    (paraFora.test(a) || /data-ate="/.test(a)) ? '' : a);
  return nav.replace(/[ \t]*<div class="nav-grupo" data-grupo="([^"]*)"[^>]*>\n([\s\S]*?)[ \t]*<\/div>\n/g,
    (tudo, nome, dentro) => {
      const n = (dentro.match(/<a /g) || []).length;
      if (!n) return '';
      if (n === 1) return dentro.replace(/^\s+/, '    ');
      return tudo.replace('data-grupo="Aulas e prazos"', 'data-grupo="Calendário e mapa"');
    });
}

/* ── ajustes de cada página que fica ─────────────────────── */
const AJUSTES = {
  'index.html': (t, a) => {
    t = trocar(t, 'Acesso ao e-mail institucional, horários das aulas, mapa do campus e o apoio do Núcleo. Escolha abaixo por onde começar.',
      'E-mail institucional, sistemas, calendário acadêmico, mapa do campus e o contato do Núcleo. Escolha abaixo por onde começar.', a);
    t = trocar(t, 'e-mail institucional, horários de aulas, mapa do campus', 'e-mail institucional, calendário acadêmico, mapa do campus', a);
    t = trocar(t, 'e-mail, horários, professor, prazos', 'e-mail, Wi-Fi, calendário, prazos', a);
    ['<section class="carrossel carrossel-hero"', '<section class="resumos-inicio"', '<div class="fixos" id="fixos"',
      '<section id="painel-agora"', '<section class="evento-cartaz reveal" id="conecta-mente-inicio"',
      '<div class="grid2 novidades-par">', '<a class="porta" href="horarios.html"', '<a class="porta" href="apoio.html"',
      '<a class="atalho" href="horarios.html"'
    ].forEach(x => { t = tirar(t, x, a); });
    t = trocar(t, '<span class="porta-tag">Ano de 2026</span>', '<span class="porta-tag">Ano de 2027</span>', a);
    const ap = t.indexOf('<a class="atalho" href="apoio.html"');
    if (ap < 0) falha(a + ' sem o atalho do apoio');
    t = t.slice(0, ap) +
      '<a class="atalho" href="secretaria.html" style="--c: var(--azul)">Documentos e prazos da Secretaria</a>\n    ' +
      '<a class="atalho" href="perguntas-frequentes.html" style="--c: var(--ambar)">Perguntas frequentes</a>' +
      t.slice(fimDoElemento(t, ap));
    ['assets/dados-novidades.js', 'assets/dados-editais.js', 'assets/min/edital-hero.min.js',
      'assets/dados-horarios.js', 'assets/min/horarios.min.js'].forEach(s => {
      t = trocar(t, '<script defer src="' + s + '"></script>\n', '', a);
    });
    return t.replace(/<script>\s*\/\* busca das apresentações de resumos[\s\S]*?<\/script>\n/, '');
  },
  'sobre.html': (t, a) => {
    t = tirarEmVolta(t, '<div>', 'href="curso.html" style="--c: var(--navy)"', a);
    t = tirarEmVolta(t, '<div class="card reveal"', 'id="novidades-lista"', a);
    return trocar(t, '<script defer src="assets/dados-novidades.js"></script>\n', '', a);
  },
  'contato.html': (t, a) => tirarEmVolta(t, '<div class="card col reveal"', 'href="cartaz.html"', a),
  'calendario.html': (t, a) => {
    t = trocar(t, 'Anos de 2026 e 2027', 'Ano de 2027', a);
    t = trocar(t, 'Calendário acadêmico 2026 ', 'Calendário acadêmico 2027 ', a).replace('recessos da UEMG em 2026.', 'recessos da UEMG em 2027.')
      .split('Calendário acadêmico 2027 e 2027').join('Calendário acadêmico 2027');
    t = t.replace(/\s*<b>O calendário de 2027 já saiu<\/b>: escolha o ano logo acima das datas\./, '');
    t = trocar(t, 'Calendário acadêmico da UEMG, com 2026 e o novo calendário de 2027:', 'Calendário acadêmico 2027 da UEMG:', a);
    t = trocar(t, '<span id="cal-ano-rotulo">2026</span>', '<span id="cal-ano-rotulo">2027</span>', a);
    return trocar(t, 'Resolução COEPE/UEMG nº 530, de 11 de dezembro de 2025', 'Resolução COEPE/UEMG nº 582, de 05 de novembro de 2026', a);
  },
  'mapa.html': (t, a) => {
    t = t.replace(/<a class="sala" href="horarios\.html[^"]*"([^>]*)aria-label="(Sala \d+)[^"]*">([\s\S]*?)<\/a>/g,
      (_, meio, nome, dentro) => '<g class="sala"' + meio + 'role="img" aria-label="' + nome + '">' +
        dentro.replace(/\s*<text class="rm-ocup"[\s\S]*?<\/text>/g, '').replace(/\s*<text[^>]*>→<\/text>/g, '') + '</g>');
    t = tirarEmVolta(t, '<div class="card reveal"', 'href="horarios.html?sala=4#sala-4"><b>', a);
    t = tirarEmVolta(t, '<div class="card reveal"', 'href="horarios.html?sala=1#sala-1"><b>', a);
    t = tirar(t, '<span class="atualizado" id="resumo-agora">', a);
    t = trocar(t, 'Mapa de salas 2026.2', 'Unidade Guanhães', a);
    t = t.replace(/Clique em uma sala de aula para ver o horário da turma; clique no prédio do\s+administrativo/, 'Clique no prédio do administrativo');
    return trocar(t, '<script defer src="assets/dados-horarios.js"></script>\n', '', a);
  },
  'secretaria.html': t => t.replace(/<a href="curso\.html">Meu curso<\/a><span class="separa">›<\/span>/, ''),
  'planner.html': t => t.replace(/<a href="horarios\.html">Horários de Aulas<\/a><span class="separa">›<\/span>/, ''),
  '404.html': (t, a) => tirar(t, '<a class="porta" href="horarios.html"', a),
  'offline.html': (t, a) => {
    t = tirarEmVolta(t, '<li>', 'href="horarios.html"><b>', a);
    return trocar(t, '<a href="apoio.html"><b>Apoio psicológico</b></a> e <a href="contato.html"><b>contato do NAE</b></a>',
      '<a href="contato.html"><b>Contato do NAE</b></a>', a);
  },
  'diretorio-academico.html': t => t.replace(/<a class="titulo-link" href="mostra-profissoes\.html">([\s\S]*?)<\/a>/g, '$1'),
  'perguntas-frequentes.html': (t, a) => {
    ['enade.html', 'editais.html', 'declaracao-ia.html'].forEach(p => {
      t = tirarEmVolta(t, '<details class="faq">', 'href="' + p + '">', a);
    });
    t = trocar(t, ' A página tem o texto pronto.', '', a);
    t = trocar(t, 'A página de apoio psicológico reúne os caminhos gratuitos na cidade e on-line. ', '', a);
    t = trocar(t, 'veja o <a href="glossario.html">glossário universitário</a> ou ', 'ou ', a).replace('</a>, ou <a href="contato', '</a> ou <a href="contato');
    t = t.replace(/ <a href="(?:requerimentos|atividades|estagio|auxilios|apoio)\.html">[^<]*<\/a><\/p>/g, '</p>');
    /* o que é declarado ao buscador (JSON-LD) acompanha as perguntas que ficaram */
    const limpo = h => h.replace(/<[^>]+>/g, '').replace(/&rarr;/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    const naTela = {};
    t.replace(/<details class="faq">\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, (_, q, r) => { naTela[limpo(q)] = limpo(r); });
    return t.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (tudo, abre, corpo, fecha) => {
      const d = JSON.parse(corpo);
      if (d['@type'] !== 'FAQPage') return tudo;
      d.mainEntity = d.mainEntity.filter(q => naTela[limpo(q.name)]);
      d.mainEntity.forEach(q => { q.acceptedAnswer.text = naTela[limpo(q.name)]; });
      return abre + '\n' + JSON.stringify(d, null, 2) + '\n' + fecha;
    });
  }
};

const nav0 = /<nav class="nav"[\s\S]*?<\/nav>/;
const AVISO = '\n  <div class="note col"><p><b>Página fora do menu.</b> Este conteúdo é do site completo de 2026 e pode não estar atualizado. ' +
  '<a href="index.html">Ir para o início</a> ou <a href="contato.html">falar com o NAE</a>.</p></div>\n';

paginas.forEach(p => {
  let t = ler(p);
  t = t.replace(/<html\b/, '<html data-enxuto');
  t = t.replace(nav0, menuEnxuto);
  /* rodapé: Horários e Avisos dão lugar ao Calendário */
  t = t.replace(/<div class="foot-links">[\s\S]*?<\/div>/, r => {
    r = r.replace(/[ \t]*<a href="avisos\.html">Avisos<\/a>\n?/, '');
    return /calendario\.html/.test(r) ? r.replace(/[ \t]*<a href="horarios\.html">Horários<\/a>\n?/, '')
                                      : r.replace('<a href="horarios.html">Horários</a>', '<a href="calendario.html">Calendário</a>');
  });
  if (FICAM.indexOf(p) >= 0) {
    if (AJUSTES[p]) t = AJUSTES[p](t, p);
    const resto = t.match(new RegExp('<a\\b[^>]*' + paraFora.source, 'g'));
    if (resto) falha(p + ' ainda leva a página que saiu: ' + resto[0]);
  } else {
    if (!/<meta name="robots"/.test(t)) t = t.replace(/<meta name="viewport"[^>]*>/, '$&\n<meta name="robots" content="noindex">');
    t = t.replace(/(<main\b[^>]*>)/, '$1' + AVISO);
  }
  gravar(p, t);
});

/* ── dados ───────────────────────────────────────────────── */
gravar('assets/dados-calendario.js', ler('assets/dados-calendario.js') + `
/* modo enxuto: só o calendário acadêmico de 2027, sem prazos de editais */
(function (D) {
  D.ano = 2027; D.anos = [2027];
  D.eventos = D.eventos.filter(function (e) {
    return e.ini >= '2027-01-01' && !/^(PEAES|Trabalhe no Vestibular|28º Seminário|Estágio)|cartão da prova/.test(e.titulo);
  });
})(window.DADOS_CALENDARIO);
`);
gravar('assets/dados-avisos.js', ler('assets/dados-avisos.js') + '\nwindow.DADOS_AVISOS.avisos = [];\n');
gravar('assets/dados-busca.js', ler('assets/dados-busca.js') + `
/* modo enxuto: a busca só mostra as páginas que ficaram */
window.DADOS_BUSCA.itens = window.DADOS_BUSCA.itens.filter(function (x) {
  return ${JSON.stringify(FICAM)}.indexOf(String(x.u).split(/[?#]/)[0]) >= 0;
});
`);

/* ── aplicativo instalado e funcionamento sem internet ───── */
const m = JSON.parse(ler('manifest.webmanifest'));
m.shortcuts = m.shortcuts.filter(s => !/horarios/.test(s.url));
m.description = m.description.replace('horários de aulas, ', '');
gravar('manifest.webmanifest', JSON.stringify(m, null, 2) + '\n');

let sw = ler('sw.js');
sw = sw.replace(/var VERSAO = '([^']+)'/, "var VERSAO = '$1-enxuto'");
saem.forEach(p => { sw = sw.split("  './" + p + "',\n").join(''); });
sw = sw.replace('var FORA_DO_CACHE = [', 'var FORA_DO_CACHE = [\n' + saem.map(p => "  './" + p + "',").join('\n'));
gravar('sw.js', sw);

console.log('Modo enxuto aplicado: ' + FICAM.length + ' páginas no menu, ' + saem.length + ' fora dele (nada foi apagado).');
