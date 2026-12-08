/* Inglés · J. F. Olivar — fichas por niveles y vocabulario. Sin dependencias. */
(function () {
  'use strict';

  var D = window.DATOS;
  var vista = document.getElementById('vista');

  /* ---------- Guardado en el dispositivo ---------- */
  var CLAVE = 'ingles-jo-v2';
  var est = (function () {
    var base = { sabe: {}, verbo: 'work', notas: {}, caja: {}, fallos: [], dia: null, racha: 0, ultimo: '', dias: 0 };
    try { return Object.assign(base, JSON.parse(localStorage.getItem(CLAVE)) || {}); } catch (e) { return base; }
  })();
  ['notas', 'caja', 'sabe'].forEach(function (k) { if (!est[k]) est[k] = {}; });
  if (!est.fallos) est.fallos = [];
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(est)); } catch (e) { /* sin almacenamiento */ } }

  /* ---------- Utilidades ---------- */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ico(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
  function entre(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function unicos(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function otros(lista, correcto, n) { return barajar(unicos(lista.filter(function (x) { return x !== correcto; }))).slice(0, n); }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function pr(t) { return t ? '<small class="pr">' + esc(t) + '</small>' : ''; }
  function cabecera(titulo, s) { return '<div class="head"><i></i><h1>' + esc(titulo) + '</h1></div>' + (s ? '<p class="intro">' + s + '</p>' : ''); }
  function tip(t) { return '<p class="tip"><b>Truco:</b> ' + t + '</p>'; }
  function sub(t) { return '<h2 class="sub">' + t + '</h2>'; }
  function volver(href, txt) { return '<a class="volver" href="' + href + '">' + ico('i-atras') + esc(txt) + '</a>'; }

  /* ---------- Verbos y conjugación en inglés ---------- */
  var VERBOS = D.VERBOS.map(function (v, i) {
    return { n: i + 1, base: v[0], pr: v[1], es: v[2], em: v[3], irr: !!v[4], past: v[4], pastPr: v[5], part: v[6], partPr: v[7] };
  });
  var V = {}; VERBOS.forEach(function (v) { V[v.base] = v; });
  var DOBLA = ['get', 'let', 'put', 'run', 'sit', 'set', 'begin', 'stop', 'cut', 'win'];
  function regularPast(b) {
    if (b === 'stop') return 'stopped';
    if (/e$/.test(b)) return b + 'd';
    if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
    return b + 'ed';
  }
  function primera(f) { return f.split(' / ')[0]; }
  function formas(base) {
    var v = V[base];
    var s3 = base === 'be' ? 'is' : base === 'have' ? 'has' : /(s|sh|ch|x|o)$/.test(base) ? base + 'es' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ies' : base + 's';
    var ing = base === 'be' || base === 'see' ? base + 'ing' : /ie$/.test(base) ? base.slice(0, -2) + 'ying' :
      DOBLA.indexOf(base) >= 0 ? base + base.slice(-1) + 'ing' : /[^e]e$/.test(base) ? base.slice(0, -1) + 'ing' : base + 'ing';
    var past = v.irr ? v.past : regularPast(base);
    var part = v.irr ? v.part : past;
    return { base: base, s3: s3, ing: ing, past: past, part: part, p1: primera(past), pp1: primera(part) };
  }
  function tiempo(base, k) {
    var f = formas(base);
    var pres = base === 'be' ? 'am' : f.base, pasado = base === 'be' ? 'was' : f.p1;
    return {
      pres: 'I ' + pres, presc: 'I am ' + f.ing, presp: 'I have ' + f.pp1, prespc: 'I have been ' + f.ing,
      past: 'I ' + pasado, pastc: 'I was ' + f.ing, pastp: 'I had ' + f.pp1, pastpc: 'I had been ' + f.ing,
      fut: 'I will ' + f.base, futc: 'I will be ' + f.ing, futp: 'I will have ' + f.pp1, futpc: 'I will have been ' + f.ing
    }[k];
  }

  /* ---------- Números, horas y dinero ---------- */
  var UNI = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var DEC = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function numEN(n) {
    if (n < 20) return UNI[n];
    if (n < 100) return DEC[Math.floor(n / 10)] + (n % 10 ? '-' + UNI[n % 10] : '');
    if (n < 1000) return UNI[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + numEN(n % 100) : '');
    if (n < 1000000) return numEN(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + numEN(n % 1000) : '');
    return numEN(Math.floor(n / 1000000)) + ' million' + (n % 1000000 ? ' ' + numEN(n % 1000000) : '');
  }
  var UNI_ES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
    'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  var DEC_ES = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  var CEN_ES = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  function numES(n) {
    if (n < 30) return UNI_ES[n];
    if (n < 100) return DEC_ES[Math.floor(n / 10)] + (n % 10 ? ' y ' + UNI_ES[n % 10] : '');
    if (n === 100) return 'cien';
    if (n < 1000) return CEN_ES[Math.floor(n / 100)] + (n % 100 ? ' ' + numES(n % 100) : '');
    if (n < 1000000) return (n < 2000 ? 'mil' : numES(Math.floor(n / 1000)).replace(/uno$/, 'ún') + ' mil') + (n % 1000 ? ' ' + numES(n % 1000) : '');
    return (n < 2000000 ? 'un millón' : numES(Math.floor(n / 1000000)) + ' millones') + (n % 1000000 ? ' ' + numES(n % 1000000) : '');
  }
  function horaEN(h, m) {
    var sig = h % 12 + 1;
    if (m === 0) return numEN(h) + ' o\'clock';
    if (m === 15) return 'quarter past ' + numEN(h);
    if (m === 30) return 'half past ' + numEN(h);
    if (m === 45) return 'quarter to ' + numEN(sig);
    return m < 30 ? numEN(m) + ' past ' + numEN(h) : numEN(60 - m) + ' to ' + numEN(sig);
  }
  function horaES(h, m) {
    var hh = m > 30 ? h % 12 + 1 : h, base = hh === 1 ? 'Es la una' : 'Son las ' + numES(hh);
    if (m === 0) return base + ' en punto';
    if (m === 15) return base + ' y cuarto';
    if (m === 30) return base + ' y media';
    if (m === 45) return base + ' menos cuarto';
    return base + (m < 30 ? ' y ' + numES(m) : ' menos ' + numES(60 - m));
  }
  function horaDig(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  function dineroEN(c, u, ct) {
    var mon = D.MONEDAS[c];
    var t = numEN(u) + ' ' + mon[1] + (u === 1 ? '' : 's');
    return t + (ct ? ' ' + numEN(ct) : '');
  }
  function dineroES(c, u, ct) {
    var mon = D.MONEDAS[c], plural = { euro: 'euros', libra: 'libras', 'dólar': 'dólares' }[mon[3]];
    var t = u === 1 ? (mon[3] === 'libra' ? 'una libra' : 'un ' + mon[3]) : numES(u).replace(/uno$/, mon[3] === 'libra' ? 'una' : 'ún') + ' ' + plural;
    return t + (ct ? ' con ' + numES(ct) : '');
  }
  function dineroDig(c, u, ct) { return D.MONEDAS[c][0] + u + (ct ? '.' + (ct < 10 ? '0' : '') + ct : ''); }

  /* ---------- Pronunciación de cualquier frase ---------- */
  var PRONW = {};
  function anota(en, p) {
    if (!en || !p) return;
    var a = en.toLowerCase().replace(/[’]/g, '\'').replace(/[^a-z' -]/g, ' ').split(/[\s-]+/).filter(Boolean);
    var b = p.split(/[\s]+/).filter(Boolean);
    if (a.length === b.length) a.forEach(function (w, i) { if (!PRONW[w]) PRONW[w] = b[i]; });
  }
  (function () {
    Object.keys(D.DICC).forEach(function (k) { if (k.indexOf('_') < 0) PRONW[k] = D.DICC[k]; });
    D.NUMEROS.forEach(function (n) { anota(n[1], n[2]); });
    VERBOS.forEach(function (v) {
      anota(v.base, v.pr);
      if (v.irr) {
        var ps = v.past.split(' / '), pps = v.pastPr.split(' / '), qs = v.part.split(' / '), qqs = v.partPr.split(' / ');
        ps.forEach(function (x, i) { anota(x, pps[i]); });
        qs.forEach(function (x, i) { anota(x, qqs[i]); });
      }
      var f = formas(v.base), p = v.pr.replace(/e$/, '');
      if (!PRONW[f.s3]) PRONW[f.s3] = f.s3 === f.base + 'es' && !/e$/.test(f.base) ? p + 'is' : v.pr + 's';
      if (!PRONW[f.ing]) PRONW[f.ing] = p + 'in';
      if (!v.irr && !PRONW[f.past]) PRONW[f.past] = v.pr + (/[td]e?$/.test(v.base) ? 'id' : /(k|p|s|sh|ch|x|f|ce)$/.test(v.base) ? 't' : 'd');
    });
    D.ADJ.forEach(function (a) { anota(a[0], a[1]); anota(a[3], a[4]); anota(a[5], a[6]); });
    D.PHRASAL.forEach(function (x) { anota(x[0], x[1]); });
    D.VERY.forEach(function (x) { anota(x[1], x[2]); });
    D.PREGUNTAS.forEach(function (x) { anota(x[0], x[1]); });
    D.MODALES.forEach(function (x) { anota(x[0], x[1]); });
    D.LINKING.concat(D.CONECTORES).forEach(function (g) { g[2].forEach(function (w) { anota(w[0], w[1]); }); });
    D.COND_EXTRA.forEach(function (x) { anota(x[0], x[1]); });
    D.MONEDAS.forEach(function (m) { anota(m[1], m[2]); anota(m[4], m[5]); });
    D.TURISMO.concat(D.TERRITORIO).forEach(function (x) { anota(x[0], x[1]); });
  })();
  function prF(texto) {
    var t = String(texto).replace(/[’]/g, '\'').replace(/(\d+)/g, function (n) { return ' ' + numEN(+n) + ' '; });
    return t.toLowerCase().replace(/…/g, ' ').split(/[^a-zé']+/).filter(function (w) { return w && w !== '\''; }).map(function (w) {
      w = w.replace(/^'+|'+$/g, '');
      return PRONW[w] || (/s$/.test(w) && PRONW[w.slice(0, -1)] ? PRONW[w.slice(0, -1)] + 's' : w);
    }).join(' ');
  }

  /* ---------- Español: conjugación para las traducciones ---------- */
  var PERS = ['yo', 'tú', 'él', 'nosotros', 'ellos'];
  var PRON_R = ['me', 'te', 'se', 'nos', 'se'], PRON_G = ['me', 'te', 'le', 'nos', 'les'];
  var AUXES = {
    estar: ['estoy', 'estás', 'está', 'estamos', 'están'], estaba: ['estaba', 'estabas', 'estaba', 'estábamos', 'estaban'],
    estare: ['estaré', 'estarás', 'estará', 'estaremos', 'estarán'], haber: ['he', 'has', 'ha', 'hemos', 'han'],
    habia: ['había', 'habías', 'había', 'habíamos', 'habían'], habre: ['habré', 'habrás', 'habrá', 'habremos', 'habrán'],
    ir: ['voy', 'vas', 'va', 'vamos', 'van'], poder: ['puedo', 'puedes', 'puede', 'podemos', 'pueden'],
    podria: ['podría', 'podrías', 'podría', 'podríamos', 'podrían'], deberia: ['debería', 'deberías', 'debería', 'deberíamos', 'deberían'],
    tener: ['tengo que', 'tienes que', 'tiene que', 'tenemos que', 'tienen que'], deber: ['debo', 'debes', 'debe', 'debemos', 'deben']
  };
  function cambiaRaiz(raiz, sc) {
    var v = sc === 'ue' ? 'o' : 'e', i = raiz.lastIndexOf(v);
    return i < 0 ? raiz : raiz.slice(0, i) + sc + raiz.slice(i + 1);
  }
  function verboES(b) {
    var d = D.ES[b], inf = d.inf, fin = inf.slice(-2).replace('í', 'i'), raiz = inf.slice(0, -2), ar = fin === 'ar';
    var p = d.p || (function () {
      var t = ar ? ['o', 'as', 'a', 'amos', 'an'] : fin === 'er' ? ['o', 'es', 'e', 'emos', 'en'] : ['o', 'es', 'e', 'imos', 'en'];
      return t.map(function (e, i) { return (d.sc && i !== 3 ? cambiaRaiz(raiz, d.sc) : raiz) + e; });
    })();
    if (d.y) { p = p.slice(); p[0] = d.y; }
    return {
      inf: inf, r: !!d.r, gu: !!d.gu, ext: d.ext ? ' ' + d.ext : '', p: p,
      pt: d.pt || (ar ? [raiz + 'é', raiz + 'aste', raiz + 'ó'] : [raiz + 'í', raiz + 'iste', raiz + 'ió']),
      g: d.g !== undefined ? d.g : raiz + (ar ? 'ando' : 'iendo'),
      pp: d.pp || raiz + (ar ? 'ado' : 'ido'),
      f: d.f || inf.replace('í', 'i'),
      s: d.s || p[0].replace(/o$/, ar ? 'e' : 'a')
    };
  }
  function limpia(t) { return t.replace(/\s+/g, ' ').trim(); }
  function pron(v, i) { return v.gu ? PRON_G[i] + ' ' : v.r ? PRON_R[i] + ' ' : ''; }
  function simple(v, i, t) {
    var k = v.gu ? 2 : i, fut = ['é', 'ás', 'á', 'emos', 'án'];
    var forma = t === 'pret' ? v.pt[Math.min(k, 2)] : t === 'fut' ? v.f + fut[k] : t === 'subj' ? v.s : v.p[k];
    return limpia(pron(v, i) + forma + v.ext);
  }
  function comp(v, i, aux, nf) { return limpia(pron(v, i) + AUXES[aux][v.gu ? 2 : i] + ' ' + nf + v.ext); }
  function suj(v, i) { return v.gu ? '' : PERS[i] + ' '; }
  var TRAD = {
    tiempo: function (b, k) {
      var v = verboES(b);
      return {
        pres: simple(v, 0, 'pres'), presc: comp(v, 0, 'estar', v.g), presp: comp(v, 0, 'haber', v.pp), prespc: comp(v, 0, 'haber', 'estado ' + v.g),
        past: simple(v, 0, 'pret'), pastc: comp(v, 0, 'estaba', v.g), pastp: comp(v, 0, 'habia', v.pp), pastpc: comp(v, 0, 'habia', 'estado ' + v.g),
        fut: simple(v, 0, 'fut'), futc: comp(v, 0, 'estare', v.g), futp: comp(v, 0, 'habre', v.pp), futpc: comp(v, 0, 'habre', 'estado ' + v.g)
      }[k];
    },
    aux: function (b, i) {
      var v = verboES(b), s = simple(v, i, 'pres');
      return [cap(suj(v, i) + s), cap(suj(v, i) + 'no ' + s), '¿' + cap(s) + '?'];
    },
    preguntas: function (b) {
      var v = verboES(b), infS = v.inf + (v.r ? 'se' : '') + v.ext;
      return [
        v.gu ? '¿A quién le gusta?' : '¿Quién ' + simple(v, 2, 'pres') + '?',
        '¿A qué hora ' + simple(v, 1, 'pres') + '?',
        '¿Cuándo ' + simple(v, 2, 'pres') + (v.gu ? ' a ella?' : ' ella?'),
        '¿Dónde ' + simple(v, 1, 'pret') + '?',
        '¿Por qué ' + comp(v, 1, 'estar', v.g) + '?',
        '¿Qué día ' + comp(v, 1, 'ir', 'a ' + v.inf) + '?',
        '¿A quién le toca ' + infS + '?',
        '¿Cómo ' + comp(v, 0, 'poder', v.inf) + '?'
      ];
    },
    modal: function (b, m) {
      var v = verboES(b), inf = v.inf, s = simple(v, 0, 'subj');
      var t = {
        can: [comp(v, 0, 'poder', inf), 'no ' + comp(v, 0, 'poder', inf), '¿' + comp(v, 0, 'poder', inf) + '?'],
        could: [comp(v, 0, 'podria', inf), 'no ' + comp(v, 0, 'podria', inf), '¿' + comp(v, 0, 'podria', inf) + '?'],
        may: ['puede que ' + s, 'puede que no ' + s, '¿' + comp(v, 0, 'poder', inf) + '? (permiso)'],
        might: ['quizás ' + s, 'quizás no ' + s, ''],
        should: [comp(v, 0, 'deberia', inf), 'no ' + comp(v, 0, 'deberia', inf), '¿' + comp(v, 0, 'deberia', inf) + '?'],
        must: [comp(v, 0, 'tener', inf), 'no ' + comp(v, 0, 'deber', inf) + ' (prohibido)', '¿' + comp(v, 0, 'tener', inf) + '?']
      }[m];
      return t.map(function (x) { return x ? cap(x.replace(/^¿(.)/, function (a, c) { return '¿' + c.toUpperCase(); })) : x; });
    }
  };

  /* ---------- Piezas: todo el inglés se toca, se oye y se traduce ---------- */
  function tts(en, inner, p, extra, es) {
    return '<button type="button" class="tts' + (extra ? ' ' + extra : '') + '" data-decir="' + esc(en) + '"' + (p ? ' data-pr="' + esc(p) + '"' : '') + (es ? ' data-es="' + esc(es) + '"' : '') + '>' + (inner || esc(en)) + '</button>';
  }
  function trad(es) { return es ? '<button type="button" class="trad" aria-label="Ver traducción"><span>' + esc(es) + '</span></button>' : ''; }
  /* Frase: inglés + pronunciación + traducción tapada */
  function fr(en, es, inner, cls) {
    var p = prF(en);
    return tts(en, (inner || esc(en)) + pr(p), p, cls || 'bloque', es) + trad(es);
  }
  /* Conjugación que se gira en el sitio: por detrás, cómo se dice y qué significa */
  function giro(en, es, inner) {
    return '<button type="button" class="giro" aria-label="' + esc(en) + '. Toca para ver cómo se dice">' +
      '<span class="g-en">' + (inner || esc(en)) + '</span>' +
      '<span class="g-es"><b>' + esc(prF(en)) + '</b><small>' + esc(es || '') + '</small></span></button>';
  }
  /* Palabra: inglés + pronunciación + significado a la vista */
  function pal(en, es, p, inner) {
    p = p || prF(en);
    return tts(en, (inner || '<b>' + esc(en) + '</b>') + pr(p), p, 'palabra', es) + (es ? '<small class="sig">' + esc(es) + '</small>' : '');
  }

  /* ---------- Selector de verbo (ficha de tiempos y página de cada verbo) ---------- */
  function selector() {
    return '<div class="selector"><label for="selVerbo">Practica con el verbo</label><div class="sel-fila">' +
      '<select id="selVerbo">' + VERBOS.map(function (v) {
        return '<option value="' + v.base + '"' + (v.base === est.verbo ? ' selected' : '') + '>' + v.n + '. ' + v.base + ' · ' + esc(v.es) + '</option>';
      }).join('') + '</select>' +
      '<button type="button" class="btn-ico" id="verboAzar" aria-label="Otro verbo al azar">' + ico('i-azar') + '</button></div></div>';
  }
  function verboTit(b) { var v = V[b]; return '<p class="verbo-tit"><img class="foto-mini" src="verbo-' + b + '.jpg" alt="" width="44" height="44"> ' + tts(b, '<b>' + b + '</b> ' + pr(v.pr), v.pr, '', v.es) + ' · ' + esc(v.es) + '</p>'; }

  var BLOQUE = {
    aux: function (b) {
      var f = formas(b);
      if (b === 'be') return verboTit(b) + '<ul class="frases">' + [['I am', 'yo soy / estoy'], ['You are', 'tú eres / estás'], ['He is', 'él es / está'], ['We are', 'nosotros somos / estamos'], ['They are', 'ellos son / están'],
        ['I am not', 'yo no soy / estoy'], ['She isn\'t', 'ella no es / está'], ['Are you…?', '¿Eres…? / ¿Estás…?'], ['Is he…?', '¿Es él…? / ¿Está él…?']].map(function (x) { return '<li>' + giro(x[0], x[1], '<b>' + esc(x[0]) + '</b>') + '</li>'; }).join('') + '</ul>';
      var sj = [['I', 0, 0], ['You', 0, 1], ['He / She / It', 1, 2], ['We', 0, 3], ['They', 0, 4]];
      return verboTit(b) +
        '<div class="tabla-env"><table class="conj"><thead><tr><th scope="col">Sujeto</th><th scope="col">Afirmativa · Negativa · Pregunta</th></tr></thead><tbody>' +
        sj.map(function (s) {
          var tres = s[1], su = s[0].split(' ')[0], suMin = su === 'I' ? 'I' : su.toLowerCase(), es = TRAD.aux(b, s[2]);
          var neg = tres ? 'doesn\'t' : 'don\'t', a1 = su + ' ' + (tres ? f.s3 : b), a2 = su + ' ' + neg + ' ' + b, a3 = (tres ? 'Does' : 'Do') + ' ' + suMin + ' ' + b + '?';
          return '<tr><th scope="row">' + s[0] + '</th><td>' +
            giro(a1, es[0], su + ' <b>' + (tres ? f.s3 : b) + '</b>') +
            giro(a2, es[1], su + ' <b>' + neg + '</b> ' + b) +
            giro(a3, es[2], '<b>' + (tres ? 'Does' : 'Do') + '</b> ' + suMin + ' ' + b + '?') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    },
    tiempos: function (b) {
      var grupos = [['Present', 'Presente', 0], ['Past', 'Pasado', 4], ['Future', 'Futuro', 8]];
      return verboTit(b) + '<div class="tiempos">' + grupos.map(function (g) {
        return '<section class="grupo"><h3>' + g[0] + ' <small>' + g[1] + '</small></h3><ul>' +
          D.TIEMPOS.slice(g[2], g[2] + 4).map(function (t) {
            var en = tiempo(b, t[0]);
            return '<li><span class="t-nom">' + t[1].replace(g[0] + ' ', '') + '<small>' + t[2] + ' · ' + esc(t[4]) + '</small></span><span class="t-der">' + giro(en, TRAD.tiempo(b, t[0]), '<b>' + en + '</b>') + '</span></li>';
          }).join('') + '</ul></section>';
      }).join('') + '</div>';
    },
    preguntas: function (b) {
      var f = formas(b);
      var lista = b === 'be' ? [['Who', 'Who are you?'], ['What', 'What is it?'], ['When', 'When is the party?'], ['Where', 'Where are you?'], ['Why', 'Why are you here?'], ['Which', 'Which one is yours?'], ['Whose', 'Whose is this?'], ['How', 'How are you?']] :
        [['Who', 'Who ' + f.s3 + '?'], ['What', 'What time do you ' + b + '?'], ['When', 'When does she ' + b + '?'], ['Where', 'Where did you ' + b + '?'],
         ['Why', 'Why are you ' + f.ing + '?'], ['Which', 'Which day will you ' + b + '?'], ['Whose', 'Whose turn is it to ' + b + '?'], ['How', 'How can I ' + b + '?']];
      var es = b === 'be' ? ['¿Quién eres?', '¿Qué es?', '¿Cuándo es la fiesta?', '¿Dónde estás?', '¿Por qué estás aquí?', '¿Cuál es el tuyo?', '¿De quién es esto?', '¿Qué tal estás?'] : TRAD.preguntas(b);
      return verboTit(b) + '<ul class="frases">' + lista.map(function (q, i) {
        return '<li>' + giro(q[1], es[i], '<b class="qw">' + q[0] + '</b> ' + esc(q[1].slice(q[0].length))) + '</li>';
      }).join('') + '</ul><p class="muted peq">Fíjate en el auxiliar: do, does, did, are, will, can… cambia el tiempo de la pregunta.</p>';
    },
    modales: function (b) {
      return verboTit(b) + '<div class="tabla-env"><table class="conj"><thead><tr><th scope="col">Modal</th><th scope="col">Afirmativa · Negativa · Pregunta</th></tr></thead><tbody>' +
        D.MODALES.map(function (m) {
          var neg = m[6].split(' (')[0], M = cap(m[0]), es = TRAD.modal(b, m[0]);
          return '<tr><th scope="row">' + tts(m[0], m[0] + pr(m[1]), m[1], '', m[2]) + '</th><td>' +
            giro('I ' + m[0] + ' ' + b, es[0], 'I <b>' + m[0] + '</b> ' + b) +
            giro('I ' + neg + ' ' + b, es[1], 'I <b>' + neg + '</b> ' + b) +
            (m[0] === 'might' ? '' : giro(M + ' I ' + b + '?', es[2], '<b>' + M + '</b> I ' + b + '?')) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
  };
  var PISTA_GIRO = '<p class="pista-giro">👆 Toca cada forma para ver cómo se dice y qué significa.</p>';
  var BLOQUES = [['aux', 'Presente (do / does)'], ['tiempos', 'Los 12 tiempos'], ['preguntas', 'Preguntas'], ['modales', 'Modales']];
  var bloqueSel = 'tiempos';
  function conTusVerbos() {
    return '<div class="pills" role="group" aria-label="Qué quieres practicar">' + BLOQUES.map(function (x) {
      return '<button type="button" class="pill' + (x[0] === bloqueSel ? ' activo' : '') + '" data-bloq="' + x[0] + '">' + x[1] + '</button>';
    }).join('') + '</div>' + selector() + PISTA_GIRO + '<div class="dinamico" data-bloque="' + bloqueSel + '">' + BLOQUE[bloqueSel](est.verbo) + '</div>';
  }
  /* Enlace a «Con tus verbos» abriendo directamente una pestaña */
  function irVerbos(bloq, txt) { return '<a class="caja-voc ir-v" href="#ficha-tiempos" data-bloq-ir="' + bloq + '"><span class="cv-em" aria-hidden="true">✍️</span><span><b>' + txt + '</b><small>Con cualquiera de tus 100 verbos · ficha 12 tiempos</small></span>' + ico('i-flecha') + '</a>'; }

  /* ---------- Piezas visuales ---------- */
  /* Tarjeta cuadrada que se gira y se agranda: delante un dibujo, detrás cómo se dice */
  function tile(frente, en, es) {
    return '<button type="button" class="giro tile" data-en="' + esc(en) + '" aria-label="' + esc(en) + '. Toca para darle la vuelta">' +
      '<span class="g-en">' + frente + '</span><span class="g-es"><b>' + esc(en) + '</b><i class="pr">' + esc(prF(en)) + '</i><small>' + esc(es || '') + '</small></span></button>';
  }
  function tiles(lista) { return '<div class="tiles">' + lista.join('') + '</div>'; }
  function tEm(em, txt) { return '<span class="t-em" aria-hidden="true">' + em + '</span><b>' + esc(txt) + '</b>'; }

  /* Reloj (grande y que se mueve, o pequeño para las tarjetas) */
  function relojSVG(h, m, grande) {
    var am = m * 6, ah = (h % 12) * 30 + m * .5, t = '', i, a;
    for (i = 0; i < 60; i++) {
      a = i * 6 * Math.PI / 180;
      var r1 = i % 5 ? 88 : 83;
      t += '<line class="' + (i % 5 ? 'r-t' : 'r-T') + '" x1="' + (100 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (100 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (100 + 92 * Math.sin(a)).toFixed(1) + '" y2="' + (100 - 92 * Math.cos(a)).toFixed(1) + '"/>';
    }
    if (grande) for (i = 1; i <= 12; i++) { a = i * 30 * Math.PI / 180; t += '<text x="' + (100 + 70 * Math.sin(a)).toFixed(1) + '" y="' + (100 - 70 * Math.cos(a) + 6).toFixed(1) + '">' + i + '</text>'; }
    return '<svg class="reloj' + (grande ? ' grande' : '') + '"' + (grande ? ' id="relojG"' : '') + ' viewBox="0 0 200 200" role="img" aria-label="Reloj: ' + horaDig(h, m) + '">' +
      '<circle class="r-cara" cx="100" cy="100" r="96"/>' + t +
      '<line class="r-h"' + (grande ? ' id="rH"' : '') + ' x1="100" y1="100" x2="100" y2="55" transform="rotate(' + ah + ' 100 100)"/>' +
      '<line class="r-m"' + (grande ? ' id="rM"' : '') + ' x1="100" y1="100" x2="100" y2="24" transform="rotate(' + am + ' 100 100)"/>' +
      (grande ? '<circle class="r-pomo" id="rP" cx="100" cy="24" r="8" transform="rotate(' + am + ' 100 100)"/>' : '') + '<circle class="r-c" cx="100" cy="100" r="5"/></svg>';
  }
  var reloj = { h: 7, m: 15 };
  function horaDigEN(h, m) { return numEN(h) + ' ' + (m === 0 ? 'o\'clock' : m < 10 ? 'oh ' + numEN(m) : numEN(m)); }
  function relojTexto() {
    var h = reloj.h, m = reloj.m, t1 = 'It\'s ' + horaEN(h, m) + '.', t2 = 'It\'s ' + horaDigEN(h, m) + '.';
    return '<p class="r-dig">' + horaDig(h, m) + '</p>' +
      '<div class="r-frases"><div><small>Tradicional</small>' + tts(t1, '<b>' + esc(t1) + '</b>' + pr(prF(t1)), prF(t1), 'bloque', horaES(h, m) + '.') + '</div>' +
      '<div><small>Digital</small>' + tts(t2, '<b>' + esc(t2) + '</b>' + pr(prF(t2)), prF(t2), 'bloque', horaES(h, m) + '.') + '</div></div>' +
      '<p class="r-es">' + esc(horaES(h, m)) + '.</p>';
  }
  function pintarReloj() {
    var ah = (reloj.h % 12) * 30 + reloj.m * .5, am = reloj.m * 6;
    var H = document.getElementById('rH'); if (!H) return;
    H.setAttribute('transform', 'rotate(' + ah + ' 100 100)');
    document.getElementById('rM').setAttribute('transform', 'rotate(' + am + ' 100 100)');
    document.getElementById('rP').setAttribute('transform', 'rotate(' + am + ' 100 100)');
    document.getElementById('relojG').setAttribute('aria-label', 'Reloj: ' + horaDig(reloj.h, reloj.m));
    document.getElementById('relojTxt').innerHTML = relojTexto();
  }
  function moverReloj(dm) {
    var total = ((reloj.h % 12) * 60 + reloj.m + dm + 720) % 720;
    reloj.h = Math.floor(total / 60) || 12; reloj.m = total % 60;
    pintarReloj();
  }
  function decirReloj() { decir('It\'s ' + horaEN(reloj.h, reloj.m) + '.'); }

  /* Constructor de números */
  /* Mapa de direcciones: tocar un sitio y pedir una ruta */
  var SITIOS = [];
  D.DIR_MAPA.arriba.forEach(function (x, i) { SITIOS.push({ x: x, f: 0, c: i }); });
  D.DIR_MAPA.abajo.forEach(function (x, i) { SITIOS.push({ x: x, f: 1, c: i }); });
  var dirSel = 1, ruta = { a: 4, b: 2, ver: false };
  function deES(s) { return s.replace(/^el /, 'del ').replace(/^la /, 'de la '); }
  function relaciones(i) {
    var a = SITIOS[i], n = cap(a.x[1]), ne = cap(a.x[2]), r = [];
    SITIOS.forEach(function (b) {
      if (b.f === a.f && Math.abs(b.c - a.c) === 1) r.push(['↔️', n + ' is next to ' + b.x[1] + '.', ne + ' está al lado ' + deES(b.x[2]) + '.']);
      if (b.f !== a.f && b.c === a.c) r.push(['🔃', n + ' is opposite ' + b.x[1] + '.', ne + ' está enfrente ' + deES(b.x[2]) + '.']);
    });
    if (a.c === 1) { var l = SITIOS.filter(function (s) { return s.f === a.f && s !== a; }); r.push(['⏸️', n + ' is between ' + l[0].x[1] + ' and ' + l[1].x[1] + '.', ne + ' está entre ' + l[0].x[2] + ' y ' + l[1].x[2] + '.']); }
    r.push(['🛣️', n + ' is on Main Street.', ne + ' está en la calle Mayor.']);
    return r;
  }
  function pasosRuta(ai, bi) {
    var A = SITIOS[ai], B = SITIOS[bi], nA = A.x[1], nB = B.x[1], p = [];
    if (A.c === B.c) {
      p.push(['🚪', 'Come out of ' + nA + '.', 'Sal ' + deES(A.x[2]) + '.']);
      p.push(['🚶', 'Cross Main Street.', 'Cruza la calle Mayor.']);
      p.push(['🎯', cap(nB) + ' is right in front of you, opposite ' + nA + '.', cap(B.x[2]) + ' está justo delante de ti, enfrente ' + deES(A.x[2]) + '.']);
      return p;
    }
    var este = B.c > A.c, dcha = (A.f === 1) === este, giro1 = dcha ? 'right' : 'left', giroEs = dcha ? 'derecha' : 'izquierda';
    if (A.f !== B.f) {
      p.push(['🚪', 'Come out of ' + nA + ' and cross Main Street.', 'Sal ' + deES(A.x[2]) + ' y cruza la calle Mayor.']);
      p.push([dcha ? '➡️' : '⬅️', 'Turn ' + giro1 + '.', 'Gira a la ' + giroEs + '.']);
    } else p.push([dcha ? '➡️' : '⬅️', 'Come out of ' + nA + ' and turn ' + giro1 + '.', 'Sal ' + deES(A.x[2]) + ' y gira a la ' + giroEs + '.']);
    var medio = SITIOS.filter(function (s) { return s.f === B.f && (s.c - A.c) * (s.c - B.c) < 0; })[0];
    p.push(['⬆️', medio ? 'Go straight on past ' + medio.x[1] + '.' : 'Go straight on.', medio ? 'Sigue recto y pasa ' + medio.x[2] + '.' : 'Sigue recto.']);
    var izq = (B.f === 0) === este;
    p.push(['🎯', cap(nB) + ' is on your ' + (izq ? 'left' : 'right') + (medio ? ', next to ' + medio.x[1] : '') + '.',
      cap(B.x[2]) + ' está a tu ' + (izq ? 'izquierda' : 'derecha') + (medio ? ', al lado ' + deES(medio.x[2]) : '') + '.']);
    return p;
  }
  function mapaGrande() {
    var c = function (s, i) {
      var cl = i === dirSel ? ' sel' : '', r = ruta.ver ? (i === ruta.a ? ' desde' : i === ruta.b ? ' hasta' : '') : '';
      return '<button type="button" class="dm-c' + cl + r + '" data-sitio="' + i + '" aria-label="' + esc(s.x[1]) + '"><span class="em" aria-hidden="true">' + s.x[0] + '</span><small>' + esc(s.x[1].replace('the ', '')) + '</small></button>';
    };
    return '<div class="dir-mapa">' + SITIOS.slice(0, 3).map(function (s, i) { return c(s, i); }).join('') + '<div class="dm-calle">Main Street</div>' + SITIOS.slice(3).map(function (s, i) { return c(s, i + 3); }).join('') + '</div>';
  }
  function dirInfo() {
    var s = SITIOS[dirSel];
    return '<p class="dir-tit"><span class="em" aria-hidden="true">' + s.x[0] + '</span> ' + tts(s.x[1], '<b>' + esc(cap(s.x[1])) + '</b>', prF(s.x[1]), '', s.x[2]) + ' <small>' + esc(s.x[2]) + '</small></p>' +
      '<ul class="frases">' + relaciones(dirSel).map(function (x) { return '<li class="con-em"><span class="em" aria-hidden="true">' + x[0] + '</span>' + fr(x[1], x[2]) + '</li>'; }).join('') + '</ul>';
  }
  function rutaHtml() {
    var op = function (sel) { return SITIOS.map(function (s, i) { return '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + s.x[0] + ' ' + esc(cap(s.x[1].replace('the ', ''))) + '</option>'; }).join(''); };
    return '<div class="ruta-sel"><label>Desde<select id="rutaA">' + op(ruta.a) + '</select></label><label>Hasta<select id="rutaB">' + op(ruta.b) + '</select></label></div>' +
      '<button type="button" class="cta" id="rutaIr">🧭 Llévame' + ico('i-flecha') + '</button><div id="rutaRes">' + (ruta.ver ? rutaPasos() : '') + '</div>';
  }
  function rutaPasos() {
    if (ruta.a === ruta.b) return '<p class="muted">Elige dos sitios distintos.</p>';
    return '<ol class="ruta">' + pasosRuta(ruta.a, ruta.b).map(function (x, i) {
      return '<li><span class="ruta-n" aria-hidden="true">' + x[0] + '</span><div><small>Paso ' + (i + 1) + '</small>' + fr(x[1], x[2]) + '</div></li>';
    }).join('') + '</ol>';
  }
  /* Mapa pequeño para las preguntas del ejercicio */
  function mapaDir() {
    var c = function (s) { return '<div class="dm-c"><span class="em" aria-hidden="true">' + s.x[0] + '</span><small>' + esc(s.x[1].replace('the ', '')) + '</small></div>'; };
    return '<div class="dir-mapa peque">' + SITIOS.slice(0, 3).map(c).join('') + '<div class="dm-calle">Main Street</div>' + SITIOS.slice(3).map(c).join('') + '</div>';
  }

  /* Escena para describir */
  var escenaSel = 0;
  function escenaHtml(e, conNombres) {
    return '<div class="escena-img" role="img" aria-label="' + esc(e.es) + '">' + D.POSICIONES.map(function (p) {
      var s = e[p[0]];
      return '<div class="hueco h-' + p[0] + '">' + (conNombres ? tts(s[1], '<span class="em">' + s[0] + '</span>', prF(s[1]), 'emoji', s[2]) : '<span class="em" aria-hidden="true">' + s[0] + '</span>') + '</div>';
    }).join('') + '</div>';
  }
  function frasesEscena(e) {
    return D.POSICIONES.map(function (p) {
      var s = e[p[0]];
      if (p[0] === 'middle') return ['In this picture I can see ' + s[1] + ' in the middle.', 'En esta imagen veo ' + s[2] + ' en el centro.'];
      return [p[1] + ' there is ' + s[1] + '.', p[2] + ' hay ' + s[2] + '.'];
    });
  }

  /* Secuencia a pantalla completa (In · On · At) */
  var CAT_IO = {
    IN: [['Meses', 'Años', 'Estaciones', 'Partes del día'], ['Ciudades', 'Países', 'Dentro de un coche o taxi', 'Habitaciones y espacios cerrados']],
    ON: [['Días de la semana', 'Fechas', 'Días especiales', 'El fin de semana'], ['Superficies', 'Calles', 'Transporte público', 'Paredes y pantallas']],
    AT: [['Horas exactas', 'La noche', 'Mediodía', 'Momentos del día'], ['Casa', 'El trabajo', 'Un punto concreto', 'Lugares de un viaje']]
  };
  function seqInonat(k) {
    var p = D.INONAT[k], cats = CAT_IO[p.p], sl = [];
    sl.push({ en: p.p.toLowerCase(), html: '<div class="seq-in"><p class="seq-big">' + p.p + '</p><p class="seq-es">' + esc(p.es) + '</p>' +
      '<p class="seq-cat">⏱ Tiempo</p><p>' + esc(p.tiempo) + '</p><p class="seq-cat">📍 Lugar</p><p>' + esc(p.lugar) + '</p><p class="muted peq">Pasa con › o deslizando para ver los ' + (p.te.length + p.le.length) + ' ejemplos.</p></div>' });
    [['te', 0, '⏱ Tiempo'], ['le', 1, '📍 Lugar']].forEach(function (g) {
      p[g[0]].forEach(function (x, i) {
        var pp = prF(x[0]);
        sl.push({ en: x[0], html: '<div class="seq-in"><p class="seq-cat">' + g[2] + ' · ' + esc(cats[g[1]][i]) + '</p><p class="seq-em" aria-hidden="true">' + (D.EM.prep[x[0]] || '📍') + '</p>' +
          '<p class="seq-ej">' + esc(x[0]).replace(/^(in|on|at)/i, '<b>$1</b>') + '</p>' + pr(pp) + '<p class="seq-es">' + esc(x[1]) + '</p>' +
          '<div class="fila-bt">' + tts(x[0], ico('i-altavoz') + 'Escuchar', pp, 'pill', x[1]) + (Reco ? '<button type="button" class="pill" data-dilo="' + esc(x[0]) + '" data-pr="' + esc(pp) + '" data-es="' + esc(x[1]) + '">' + ico('i-micro') + 'Dilo</button>' : '') + '</div></div>' });
      });
    });
    var sig = D.INONAT[k + 1];
    sl.push({ en: '', html: '<div class="seq-in"><p class="seq-em" aria-hidden="true">✅</p><p class="seq-big">' + p.p + '</p><div class="chips">' + p.te.concat(p.le).map(function (x) {
      return tts(x[0], '<b>' + esc(x[0]) + '</b><small class="sig">' + esc(x[1]) + '</small>', prF(x[0]), 'chip', x[1]); }).join('') + '</div>' +
      (sig ? '<button type="button" class="cta" data-seq-io="' + (k + 1) + '">Seguir con ' + sig.p + ico('i-flecha') + '</button>' : '<p class="muted">Ya has visto IN, ON y AT. Ahora haz el ejercicio.</p>') + '</div>' });
    return sl;
  }
  var seq = null, seqEl = document.getElementById('seq');
  function abrirSeq(slides) { seq = { s: slides, i: 0 }; seqEl.hidden = false; document.body.classList.add('con-hoja'); pintarSeq(); }
  function pintarSeq() {
    var s = seq.s[seq.i];
    document.getElementById('seqBody').innerHTML = s.html;
    document.getElementById('seqN').textContent = (seq.i + 1) + ' / ' + seq.s.length;
    document.getElementById('seqAnt').disabled = seq.i === 0;
    document.getElementById('seqSig').disabled = seq.i === seq.s.length - 1;
    if (s.en) decir(s.en);
  }
  function pasarSeq(d) { if (!seq) return; var n = seq.i + d; if (n < 0 || n >= seq.s.length) return; seq.i = n; pintarSeq(); }
  function cerrarSeq() { seqEl.hidden = true; seq = null; document.body.classList.remove('con-hoja'); }

  /* Paso a paso de trabajo (agencia y territorio) */
  var pasoSel = { tur: 0, ter: 0 };
  function stepper(clave, pasos) {
    var sel = pasoSel[clave], p = pasos[sel];
    return '<div class="stepper" id="st-' + clave + '"><ol class="st-nums">' + pasos.map(function (x, i) {
      return '<li><button type="button" class="st-n' + (i === sel ? ' activo' : i < sel ? ' hecho' : '') + '" data-st="' + clave + ':' + i + '" aria-label="Paso ' + (i + 1) + ': ' + esc(x.t) + '"' + (i === sel ? ' aria-current="step"' : '') + '><span aria-hidden="true">' + x.em + '</span><small>' + (i + 1) + '</small></button></li>';
    }).join('') + '</ol><div class="st-panel"><p class="st-paso">Paso ' + (sel + 1) + ' de ' + pasos.length + '</p><h3>' + p.em + ' ' + esc(p.t) + '</h3><p class="muted peq">' + esc(p.es) + '</p>' +
      '<ul class="frases">' + p.f.map(function (x) { return '<li>' + fr(x[0], x[1]) + '</li>'; }).join('') + '</ul>' +
      '<div class="st-nav"><button type="button" class="pill" data-st="' + clave + ':' + (sel - 1) + '"' + (sel ? '' : ' disabled') + '>‹ Anterior</button>' +
      '<button type="button" class="pill activo" data-st="' + clave + ':' + (sel + 1) + '"' + (sel < pasos.length - 1 ? '' : ' disabled') + '>Siguiente ›</button></div></div></div>';
  }
  function fichaTrabajo(clave, pasos, frases, intro, gid) {
    var usadas = {}; pasos.forEach(function (p) { p.f.forEach(function (x) { usadas[x[0]] = 1; }); });
    var resto = frases.filter(function (x) { return !usadas[x[0]]; });
    return tip(intro) + sub('Tu jornada, paso a paso') + stepper(clave, pasos) +
      (resto.length ? '<details class="mas"><summary>Más frases útiles (' + resto.length + ')</summary><ul class="frases">' + resto.map(function (x) { return '<li>' + fr(x[0], x[1]) + '</li>'; }).join('') + '</ul></details>' : '');
  }

  /* ---------- Vocabulario unificado: cada palabra tiene una sola carta ---------- */
  var EM = D.EM;
  function carta(key, en, p, es, em, tipo, extra, ej) { return { key: key, en: en, pr: p || prF(en), es: es, em: em || '🔤', tipo: tipo, extra: extra || '', ej: ej || null }; }
  var COMBO_ES = {}, COMBO_EJ = {};
  D.PHRASAL.forEach(function (p) { COMBO_ES[p[0]] = p[2]; });
  D.FAMILIAS.forEach(function (f) { f.c.forEach(function (c) { COMBO_ES[c[0]] = c[1]; COMBO_EJ[c[0]] = [limpiaEj(c[2]), c[3]]; }); });
  function limpiaEj(t) { return t.replace(/[{}\[\]]/g, ''); }

  /* Conectores: linking words y connectors juntos, ordenados por para qué sirven */
  function busca(lista, nombre) { return lista.filter(function (g) { return g[0] === nombre; })[0][2]; }
  var FUNC = [
    ['add', 'Añadir', '➕', 'and', [busca(D.LINKING, 'AND'), busca(D.CONECTORES, 'Addition')], ['The hotel is cheap. Moreover, it is near the beach.', 'El hotel es barato. Además, está cerca de la playa.']],
    ['contrast', 'Contrastar', '↔️', 'but', [busca(D.LINKING, 'BUT'), busca(D.CONECTORES, 'Contrast')], ['The flight was cheap. However, it was very long.', 'El vuelo era barato. Sin embargo, era muy largo.']],
    ['cause', 'Causa y consecuencia', '🔁', 'because · so', [busca(D.LINKING, 'BECAUSE'), busca(D.LINKING, 'SO'), busca(D.CONECTORES, 'Cause & effect')], ['The road was closed. Therefore, we took another route.', 'La carretera estaba cortada. Por lo tanto, cogimos otra ruta.']],
    ['example', 'Poner ejemplos', '💡', 'for example', [busca(D.LINKING, 'EXAMPLE'), busca(D.CONECTORES, 'Illustration')], ['I love Spanish food, for instance paella.', 'Me encanta la comida española, por ejemplo, la paella.']],
    ['similar', 'Comparar', '⚖️', 'also', [busca(D.LINKING, 'ALSO'), busca(D.CONECTORES, 'Comparison')], ['My brother likes football. Similarly, I enjoy sport.', 'A mi hermano le gusta el fútbol. Del mismo modo, a mí me gusta el deporte.']],
    ['order', 'Ordenar y tiempo', '🔢', 'first · then', [busca(D.CONECTORES, 'Sequence'), busca(D.LINKING, 'BEFORE'), busca(D.LINKING, 'AFTER')], ['Firstly, open the map. Then, add a new layer.', 'Primero, abre el mapa. Después, añade una capa nueva.']],
    ['opinion', 'Opinar', '💬', 'I think', [busca(D.CONECTORES, 'Opinion')], ['In my opinion, this project is sustainable.', 'En mi opinión, este proyecto es sostenible.']],
    ['emphasis', 'Destacar', '❗', 'very important', [busca(D.CONECTORES, 'Emphasis')], ['Above all, we need to protect the river.', 'Sobre todo, tenemos que proteger el río.']],
    ['conclude', 'Concluir', '🏁', 'lastly', [busca(D.LINKING, 'LASTLY'), busca(D.CONECTORES, 'Conclusion')], ['To sum up, it was a great trip.', 'En resumen, fue un viaje genial.']]
  ].map(function (x) {
    var vistos = {}, w = [];
    x[4].forEach(function (l) { l.forEach(function (p) { if (!vistos[p[0]]) { vistos[p[0]] = 1; w.push(p); } }); });
    return { id: x[0], t: x[1], em: x[2], basica: x[3], w: w, ej: x[5] };
  });
  var funcSel = 0;

  var DINERO_VOC = [['cash', 'efectivo', '💵'], ['card', 'tarjeta', '💳'], ['change', 'cambio / la vuelta', '🪙'], ['receipt', 'recibo / tique', '🧾'], ['price', 'precio', '🏷️'],
    ['discount', 'descuento', '🔖'], ['bill', 'la cuenta / factura', '🧾'], ['tip', 'propina', '💁']];

  var GRUPOS = [], G = {}, VISTOS_EN = {};
  function grupo(id, t, cat, cartas, virtual) {
    var g = { id: id, t: t, cat: cat, cartas: [], virtual: !!virtual };
    cartas.forEach(function (c) {
      var k = c.en.toLowerCase();
      if (!virtual) { if (!c.verbo) { if (VISTOS_EN[k]) return; VISTOS_EN[k] = 1; } c.g = id; }
      g.cartas.push(c);
    });
    GRUPOS.push(g); G[id] = g;
    return g;
  }
  var CARTAS_V = VERBOS.map(function (v) { var c = carta(v.base, v.base, v.pr, v.es, v.em, v.irr ? 'verbo irregular' : 'verbo regular'); c.verbo = v; c.n = v.n; c.img = 'verbo-' + v.base + '.jpg'; return c; });
  [1, 2, 3, 4, 5].forEach(function (n) { grupo('v' + n, 'Verbos ' + ((n - 1) * 20 + 1) + '–' + n * 20, 'Verbos', CARTAS_V.slice((n - 1) * 20, n * 20)); });
  grupo('qw', 'Question words', 'Lo básico', D.PREGUNTAS.map(function (q) { return carta('qw:' + q[0], q[0], q[1], q[2], EM.qw[q[0]], 'question word · ' + q[3].toLowerCase(), '', [q[4], q[5]]); }));
  grupo('num', 'Numbers', 'Lo básico', D.NUMEROS.map(function (n) { var c = carta('n:' + n[0], n[1], n[2], n[3], '', 'número'); c.big = n[0].toLocaleString('es-ES'); return c; }));
  grupo('hora', 'La hora', 'Día a día', D.HORA_VOC.map(function (x) { return carta('h:' + x[0], x[0], '', x[1], x[2], 'la hora'); }));
  grupo('dinero', 'Dinero', 'Día a día', [['euro', '💶'], ['pound', '💷'], ['dollar', '💵']].map(function (x, i) { var m = D.MONEDAS[i]; return carta('$:' + m[1], m[1], m[2], m[3], x[1], 'moneda · ' + m[0], 'céntimos: ' + m[4]); })
    .concat([carta('$:cent', 'cent', 'sent', 'céntimo / centavo', '🪙', 'moneda', '€ y $'), carta('$:pence', 'pence', 'pens', 'peniques', '🪙', 'moneda', '£ · un penique = a penny')])
    .concat(DINERO_VOC.map(function (x) { return carta('$:' + x[0], x[0], '', x[1], x[2], 'dinero y pagos'); })));
  grupo('inonat', 'In · On · At', 'Día a día', D.INONAT.reduce(function (a, p) {
    return a.concat(p.te.map(function (x) { return carta('io:' + x[0], x[0], '', x[1], EM.prep[x[0]], 'preposición ' + p.p + ' · tiempo'); }),
      p.le.map(function (x) { return carta('io:' + x[0], x[0], '', x[1], EM.prep[x[0]], 'preposición ' + p.p + ' · lugar'); }));
  }, []));
  grupo('adj', 'Adjetivos', 'Hablar mejor', D.ADJ.map(function (a) { var c = carta('adj:' + a[0], a[0], a[1], a[2], EM.adj[a[0]], 'adjetivo', a[3] + ' · ' + a[5]); c.oirExtra = true; return c; }));
  grupo('dir', 'Direcciones', 'Día a día', D.DIR_VOCAB.map(function (x) { return carta('d:' + x[0], x[0], '', x[1], x[2], 'direcciones'); }));
  grupo('makedo', 'Make / Do', 'Día a día', D.MAKE.map(function (e) { return carta('md:' + e[0], e[0], '', e[1], EM.makedo[e[0].split(' ').pop()], 'MAKE · crear algo'); })
    .concat(D.DO.map(function (e) { return carta('md:' + e[0], e[0], '', e[1], EM.makedo[e[0].split(' ').pop()], 'DO · hacer una tarea'); })));
  grupo('modal', 'Modal verbs', 'Verbos', D.MODALES.map(function (m) { return carta('mo:' + m[0], m[0], m[1], m[2], EM.modal[m[0]], 'modal verb · ' + m[3].toLowerCase(), 'negativa: ' + m[6], [m[4], m[5]]); })
    .concat([carta('mo:have to', 'have to', 'jav tu', 'tener que', '📋', 'semi-modal · obligación externa', 'negativa: don\'t have to = no hace falta', ['I have to work on Saturday.', 'Tengo que trabajar el sábado.']),
      carta('mo:mustn\'t', 'mustn\'t', 'másent', 'no se puede / prohibido', '⛔', 'modal verb · prohibición', '≠ don\'t have to (no hace falta)', ['You mustn\'t smoke here.', 'Aquí no se puede fumar.'])]));
  grupo('phrasal', 'Phrasal verbs y familias', 'Verbos', D.PHRASAL.map(function (p) { return carta('ph:' + p[0], p[0], p[1], p[2], EM.phrasal[p[0]], 'phrasal verb', '', COMBO_EJ[p[0]]); })
    .concat(D.FAMILIAS.reduce(function (a, f) { return a.concat(f.c.map(function (c) { return carta('ph:' + c[0], c[0], '', c[1], EM.phrasal[c[0]], 'phrasal verb · familia ' + f.v.toUpperCase(), '', [limpiaEj(c[2]), c[3]]); })); }, [])));
  grupo('very', 'Palabras fuertes (no very)', 'Hablar mejor', D.VERY.map(function (v) { return carta('vy:' + v[1], v[1], v[2], v[3], v[4], 'palabra fuerte', 'en vez de «' + v[0] + '»'); }));
  grupo('conectores', 'Conectores', 'Hablar mejor', FUNC.reduce(function (a, f) { return a.concat(f.w.map(function (w) { return carta('cx:' + w[0], w[0], w[1], w[2], f.em, 'conector · ' + f.t.toLowerCase()); })); }, []));
  grupo('foto', 'Describir una foto', 'Hablar mejor', D.FOTO_VOCAB.reduce(function (a, g) { return a.concat(g[2].map(function (x) { return carta('fo:' + x[0], x[0], '', x[1], EM.foto[x[0]], 'describir · ' + g[1].toLowerCase()); })); }, [])
    .concat(D.FOTO_CONECTORES.map(function (x) { return carta('fo:' + x[0], x[0], '', x[1], '🔗', 'conector básico'); })));
  grupo('turismo', 'Agencia de viajes', 'Mi trabajo', D.TURISMO.map(function (x) { return carta('t:' + x[0], x[0], x[1], x[2], x[3], 'turismo'); }));
  grupo('territorio', 'Territorio y medio ambiente', 'Mi trabajo', D.TERRITORIO.map(function (x) { return carta('m:' + x[0], x[0], x[1], x[2], x[3], 'territorio y medio ambiente'); }));
  grupo('verbos', 'Los 100 verbos', 'Verbos', CARTAS_V, true);
  grupo('irr', 'Verbos irregulares', 'Verbos', CARTAS_V.filter(function (c) { return c.verbo.irr; }), true);

  var TODAS = GRUPOS.filter(function (g) { return !g.virtual; }).reduce(function (a, g) { return a.concat(g.cartas); }, []);
  var CK = {}; TODAS.forEach(function (c) { CK[c.key] = c; });
  var CATS = ['Verbos', 'Lo básico', 'Día a día', 'Hablar mejor', 'Mi trabajo'];
  var ORDEN_G = { Verbos: ['verbos', 'v1', 'v2', 'v3', 'v4', 'v5', 'irr', 'modal', 'phrasal'] };

  /* Cuadro dentro de cada ficha que lleva a su vocabulario */
  function cajaVoc(gid) {
    var g = G[gid], sab = g.cartas.filter(function (c) { return est.sabe[c.key]; }).length;
    return '<a class="caja-voc" href="#vocab-' + gid + '"><span class="cv-em" aria-hidden="true">' + unicos(g.cartas.map(function (c) { return c.big ? '<i>' + c.big + '</i>' : c.em; })).slice(0, 3).join('') + '</span>' +
      '<span><b>🃏 Vocabulario: ' + esc(g.t) + '</b><small>' + g.cartas.length + ' cartas para girar · ' + sab + ' sabidas</small></span>' + ico('i-flecha') + '</a>';
  }

  /* ---------- Explicación inicial de cada ficha (se abre al tocarla) ---------- */
  var EXPL = {
    pronombres: 'Los pronombres sustituyen a los nombres. Cada persona tiene una «familia» de cinco formas según su función: sujeto (I, antes del verbo), objeto (me, después del verbo), posesivo con cosa (my car), posesivo solo (mine) y reflexivo (myself). Dos claves para el hispanohablante: el sujeto nunca se omite (I am tired, no «am tired») y el «su» español se dice según el dueño: his si es de él, her si es de ella, their si es de ellos, its si es de una cosa o animal.',
    numeros: 'Del 1 al 12 los números son irregulares; del 13 al 19 acaban en -teen y las decenas en -ty. En inglés británico se dice «and» después de hundred (three hundred and five). Los miles se separan con coma (1,250) y los decimales con punto, que se lee point y cifra a cifra (3.75 = three point seven five). Los años se leen de dos en dos (1995 = nineteen ninety-five). Las cuentas: plus (+), minus (−), times (×), divided by (÷) y equals (=).',
    hora: 'La hora se dice de dos formas: la tradicional (quarter past seven) y la digital (seven fifteen). Hasta y media se usa past; a partir de y media, to con la hora siguiente. am es antes de mediodía y pm después. Mueve el reloj y escucha cómo cambia.',
    dinero: 'Los precios se leen nombrando la moneda en medio: €3.50 = three euros fifty. Al escribir, el símbolo va delante (£5), pero al hablar la moneda se dice después del número. Cents y pence son los céntimos.',
    inonat: 'In, on y at significan «en», pero cada uno se usa con un tipo de tiempo o lugar. IN es lo más general (meses, años, ciudades), ON lo intermedio (días, superficies) y AT lo más concreto (horas, puntos exactos). Toca cada uno para verlo paso a paso.',
    direcciones: 'Para pedir indicaciones empieza siempre con Excuse me… y una pregunta corta (How can I get to…? / Where is…?). Para darlas se usa el imperativo, que es el verbo solo: Go straight on, Turn left, Take the second street. Las posiciones clave son next to, opposite y between.',
    makedo: 'Make y do significan «hacer». Make es crear o producir algo que antes no existía: una cena, un plan, dinero o un error. Do es realizar una tarea o actividad: los deberes, el trabajo o el ejercicio. Muchas expresiones son fijas, así que apréndelas por familias.',
    modales: 'Los modales añaden matices al verbo: habilidad (can), permiso (may), consejo (should), obligación (must), posibilidad (might) o deducción (must be). Nunca cambian (no llevan -s), el verbo que les sigue va sin to y, para preguntar, el modal va delante: Can you…? Aquí ves para qué sirve cada uno, y lo seguro y lo obligatorio de cada modal.',
    tiempos: 'Toda la gramática general, en orden. Una frase en inglés siempre lleva sujeto + verbo y nunca se omite el sujeto. Para negar y preguntar se usa un auxiliar: do/does/did en el simple, be en el continuous (I am working), have en el perfect (I have worked) y will en el futuro. Las preguntas añaden delante una question word (where, what, who…). Al final lo practicas todo con cualquiera de tus 100 verbos.',
    irregulares: 'Los verbos regulares forman el pasado y el participio añadiendo -ed, con cuatro reglas de escritura (+ed, +d, y → ied y doblar la consonante) y tres sonidos (/t/, /d/ e /id/). Los irregulares, que son los más usados, tienen tres formas que hay que aprender: base (go), pasado (went) y participio (gone). Agrupados por cómo cambian se aprenden mucho más rápido.',
    familias: 'Un phrasal verb es un verbo + una partícula (up, off, on…) que juntos significan algo nuevo. Elige un verbo grande y verás solo las partículas que encajan con él. Al tocar una, ves qué significa, un ejemplo y qué suele significar esa partícula con otros verbos: up suele ser completar o subir; off, quitar o apagar; back, volver.',
    comparativos: 'Para comparar dos cosas se usa el comparativo + than (bigger than). Para destacar una entre muchas, the + superlativo (the biggest). Y para decir que son iguales, as + adjetivo + as (as big as). La forma depende del adjetivo: corto (+er), con vocal + consonante (dobla), acabado en -y (-ier), largo (more / the most) o irregular (good, better, the best).',
    conectores: 'Los conectores ordenan lo que dices. Una respuesta de nivel B1 sigue seis pasos: opina, da la razón, pon un ejemplo, añade algo, contrasta y concluye. En cada paso puedes elegir varios conectores: cambia las palabras básicas (and, but, so) por otras con más nivel.',
    describir: 'Describir una foto es una prueba típica de los exámenes orales. Con estos 8 pasos puedes describir cualquier imagen durante 1–2 minutos: presentarla, decir qué hay y dónde, qué pasa, cómo es el ambiente, qué opinas y concluir.',
    condicionales: 'Los condicionales tienen dos partes: la condición (if…) y el resultado. Cuanto más real es la situación, más presente usas (zero y first). Cuanto más imaginaria, más atrás va el verbo (second y third). Mira cómo cambia la misma frase en cada condicional. Las dos partes pueden ir en cualquier orden; si empiezas con if, pon coma.',
    wish: 'Wish e if only expresan deseos o lamentos, como «ojalá». La regla de oro: wish mira un paso atrás. Para desear un presente distinto se usa el pasado (I wish I had…); para lamentar el pasado, el past perfect (I wish I had done…); y con would te quejas de lo que hace otra persona.',
    turismo: 'Vocabulario y frases de una agencia de viajes, ordenadas como una atención real: saludar, preguntar qué busca, proponer, reservar, documentación, problemas y despedida. Con los clientes, usa fórmulas educadas como Would you like…? o Could you…?',
    territorio: 'Vocabulario de ordenación del territorio y medio ambiente, ordenado como un proyecto: presentarte, analizar el territorio, riesgos, evaluación de impacto, normativa, consulta pública e informe. Muchas palabras se parecen al español, pero el acento cae en otra sílaba.'
  };

  /* ---------- Las fichas, por niveles ---------- */
  var NIVELES = [['1', 'Nivel 1 · Empezar', 'A1'], ['2', 'Nivel 2 · Día a día', 'A2'], ['3', 'Nivel 3 · Hablar mejor', 'A2+'], ['4', 'Nivel 4 · Hacia el B1', 'B1'], ['5', 'Mi trabajo', 'inglés profesional']];
  var AUX3 = [
    { v: 'BE', p: 'bi', es: 'ser / estar', c: 'a1', formas: [['I am', 'yo soy / estoy'], ['you are', 'tú eres / estás'], ['he is', 'él es / está'], ['was / were', 'era, estaba (pasado)']],
      usos: [['Ser o estar', 'I am tired.', 'Estoy cansado.'], ['Continuous: be + -ing', 'I am working now.', 'Estoy trabajando ahora.'], ['Negativa y pregunta', 'She isn\'t here. Are you ready?', 'Ella no está aquí. ¿Estás listo?']] },
    { v: 'DO', p: 'du', es: 'hacer · pregunta y niega', c: 'a2', formas: [['I do', 'yo hago'], ['he does', 'él hace'], ['did', 'pasado de do']],
      usos: [['Preguntas', 'Do you work here?', '¿Trabajas aquí?'], ['Negativas', 'He doesn\'t eat meat.', 'Él no come carne.'], ['Pasado con did', 'Did you call me? I didn\'t go.', '¿Me llamaste? No fui.'], ['Verbo hacer', 'I do my homework.', 'Hago los deberes.']] },
    { v: 'HAVE', p: 'jav', es: 'tener · forma el perfect', c: 'a3', formas: [['I have', 'yo tengo / he'], ['he has', 'él tiene / ha'], ['had', 'tenía / había']],
      usos: [['Tener', 'I have two brothers.', 'Tengo dos hermanos.'], ['Perfect: have + participio', 'I have finished.', 'He terminado.'], ['Have to = tener que', 'I have to work today.', 'Tengo que trabajar hoy.']] }
  ];
  var AUX_T = [['a2', 'do · does · did', 'Simple', 'Do you work? · I didn\'t work.', '¿Trabajas? · No trabajé.'], ['a1', 'am · is · are · was', 'Continuous', 'I am working.', 'Estoy trabajando.'],
    ['a3', 'have · has · had', 'Perfect', 'I have worked.', 'He trabajado.'], ['a4', 'will', 'Future', 'I will work.', 'Trabajaré.']];
  function patron(v) { var p = primera(v.past), q = primera(v.part); return v.base === p && p === q ? 'AAA' : p === q ? 'ABB' : v.base === q ? 'ABA' : 'ABC'; }
  function conecHtml() {
    var f = FUNC[funcSel];
    return '<div class="func-grid">' + FUNC.map(function (x, i) {
        return '<button type="button" class="func' + (i === funcSel ? ' activo' : '') + '" data-func="' + i + '"><span aria-hidden="true">' + x.em + '</span><b>' + esc(x.t) + '</b><small>' + esc(x.basica) + '</small></button>';
      }).join('') + '</div>' +
      '<div class="func-panel"><p class="func-de">En vez de <s>' + esc(f.basica) + '</s> di…</p><div class="chips">' + f.w.map(function (w) {
        return tts(w[0], '<b>' + esc(w[0]) + '</b>' + pr(w[1]) + '<small class="sig">' + esc(w[2]) + '</small>', w[1], 'chip', w[2]);
      }).join('') + '</div><p class="sub3">Ejemplo</p>' + fr(f.ej[0], f.ej[1]) + '</div>';
  }
  /* ---------- Pronombres: la familia de cada persona y el juego «¿de quién es?» ---------- */
  var ROLES_P = [['c1', 'Sujeto', 'hace la acción · va antes del verbo'], ['c2', 'Objeto', 'recibe la acción · va después del verbo'], ['c3', 'Posesivo + cosa', 'de quién es · va delante de la cosa'],
    ['c4', 'Posesivo solo', 'sustituye a la cosa · va solo'], ['c5', 'Reflexivo', 'a sí mismo · sujeto = objeto']];
  var PERS_P = [
    { em: '🙋', t: 'I', es: 'yo', f: [['I am happy.', 'Yo estoy contento.'], ['Anna calls me.', 'Anna me llama.'], ['This is my phone.', 'Este es mi móvil.'], ['The phone is mine.', 'El móvil es mío.'], ['I see myself in the mirror.', 'Me veo en el espejo.']] },
    { em: '👉', t: 'you', es: 'tú', f: [['You are happy.', 'Tú estás contento.'], ['Anna calls you.', 'Anna te llama.'], ['This is your phone.', 'Este es tu móvil.'], ['The phone is yours.', 'El móvil es tuyo.'], ['You see yourself in the mirror.', 'Te ves en el espejo.']] },
    { em: '👨', t: 'he', es: 'él', f: [['He is happy.', 'Él está contento.'], ['Anna calls him.', 'Anna lo llama (a él).'], ['This is his phone.', 'Este es su móvil (de él).'], ['The phone is his.', 'El móvil es suyo (de él).'], ['He sees himself in the mirror.', 'Él se ve en el espejo.']] },
    { em: '👩', t: 'she', es: 'ella', f: [['She is happy.', 'Ella está contenta.'], ['Tom calls her.', 'Tom la llama (a ella).'], ['This is her phone.', 'Este es su móvil (de ella).'], ['The phone is hers.', 'El móvil es suyo (de ella).'], ['She sees herself in the mirror.', 'Ella se ve en el espejo.']] },
    { em: '🐶', t: 'it', es: 'ello (cosa o animal)', f: [['It is hungry.', 'Tiene hambre (el perro).'], ['Anna feeds it.', 'Anna le da de comer.'], ['This is its bone.', 'Este es su hueso (del perro).'], null, ['The dog sees itself in the mirror.', 'El perro se ve en el espejo.']] },
    { em: '👨‍👩‍👧', t: 'we', es: 'nosotros', f: [['We are happy.', 'Nosotros estamos contentos.'], ['Anna calls us.', 'Anna nos llama.'], ['This is our house.', 'Esta es nuestra casa.'], ['The house is ours.', 'La casa es nuestra.'], ['We see ourselves in the mirror.', 'Nos vemos en el espejo.']] },
    { em: '👫', t: 'they', es: 'ellos / ellas', f: [['They are happy.', 'Ellos están contentos.'], ['Anna calls them.', 'Anna los llama (a ellos).'], ['This is their house.', 'Esta es su casa (de ellos).'], ['The house is theirs.', 'La casa es suya (de ellos).'], ['They see themselves in the mirror.', 'Se ven en el espejo.']] }
  ];
  var persSel = 2;
  function persHtml() {
    var p = PERS_P[persSel], fila = D.PRONOMBRES[persSel];
    return '<div class="pers-pills" role="group" aria-label="Elige una persona">' + PERS_P.map(function (x, i) {
        return '<button type="button" class="pers' + (i === persSel ? ' activo' : '') + '" data-pers="' + i + '"><span aria-hidden="true">' + x.em + '</span><b>' + x.t + '</b></button>';
      }).join('') + '</div><p class="pers-tit">' + p.em + ' La familia de <b>' + esc(p.t.toUpperCase()) + '</b> <small>(' + esc(p.es) + ')</small></p>' +
      '<ol class="pers-f">' + ROLES_P.map(function (r, i) {
        var c = fila[i], f = p.f[i];
        if (!f) return '<li class="' + r[0] + '"><span class="pf-rol"><b>' + r[1] + '</b><small>' + r[2] + '</small></span><span class="pf-w">—</span><span class="pf-fr muted peq">«its» casi nunca va solo.</span></li>';
        var re = new RegExp('\\b(' + c[0] + ')\\b', 'i');
        return '<li class="' + r[0] + '"><span class="pf-rol"><b>' + r[1] + '</b><small>' + r[2] + '</small></span>' +
          '<span class="pf-w">' + tts(c[0], '<b>' + esc(c[0]) + '</b>' + pr(c[1]), c[1], '', c[2]) + '</span>' +
          '<span class="pf-fr">' + fr(f[0], f[1], esc(f[0]).replace(re, '<mark>$1</mark>')) + '</span></li>';
      }).join('') + '</ol>';
  }
  /* Juego: dueños, cosas y personas */
  var DUENOS = [
    { em: '🙋', n: 'yo', adj: 'my', pos: 'mine', obj: 'me', suj: 'I', ref: 'myself', be: 'am', ve: 'see', es: ['mi', 'mi'], esP: ['mío', 'mía'], cl: 'me', yoSe: 'Me veo', esS: 'Yo' },
    { em: '👉', n: 'tú', adj: 'your', pos: 'yours', obj: 'you', suj: 'You', ref: 'yourself', be: 'are', ve: 'see', es: ['tu', 'tu'], esP: ['tuyo', 'tuya'], cl: 'te', yoSe: 'Te ves', esS: 'Tú' },
    { em: '👨', n: 'Tom', adj: 'his', pos: 'his', obj: 'him', suj: 'He', ref: 'himself', be: 'is', ve: 'sees', es: ['su', 'su'], esP: ['suyo', 'suya'], de: ' (de Tom)', cl: 'lo', yoSe: 'Tom se ve', esS: 'Él' },
    { em: '👩', n: 'Anna', adj: 'her', pos: 'hers', obj: 'her', suj: 'She', ref: 'herself', be: 'is', ve: 'sees', es: ['su', 'su'], esP: ['suyo', 'suya'], de: ' (de Anna)', cl: 'la', yoSe: 'Anna se ve', esS: 'Ella' },
    { em: '🐶', n: 'el perro', adj: 'its', pos: '', obj: 'it', suj: 'It', ref: 'itself', be: 'is', ve: 'sees', es: ['su', 'su'], esP: [], de: ' (del perro)', cl: 'lo', yoSe: 'El perro se ve', esS: 'Él (el perro)' },
    { em: '👨‍👩‍👧', n: 'nosotros', adj: 'our', pos: 'ours', obj: 'us', suj: 'We', ref: 'ourselves', be: 'are', ve: 'see', es: ['nuestro', 'nuestra'], esP: ['nuestro', 'nuestra'], cl: 'nos', yoSe: 'Nos vemos', esS: 'Nosotros' },
    { em: '👫', n: 'Tom y Anna', adj: 'their', pos: 'theirs', obj: 'them', suj: 'They', ref: 'themselves', be: 'are', ve: 'see', es: ['su', 'su'], esP: ['suyo', 'suya'], de: ' (de ellos)', cl: 'los', yoSe: 'Tom y Anna se ven', esS: 'Ellos' }
  ];
  var COSAS = [['🚗', 'car', 'coche', 0], ['🏠', 'house', 'casa', 1], ['📱', 'phone', 'móvil', 0], ['🎒', 'bag', 'mochila', 1], ['🚲', 'bike', 'bici', 1], ['🐱', 'cat', 'gato', 0]];
  var VERBOS_P = [['calls', 'llama'], ['loves', 'quiere'], ['helps', 'ayuda'], ['sees', 've']];
  function malasDe(campo, ok, cap1) {
    return barajar(unicos(DUENOS.map(function (d) { return d[campo]; }).filter(function (x) { return x && x !== ok; }))).slice(0, 3).map(function (x) { return cap1 ? cap(x) : x; });
  }
  function visP(a, b, etq) { return '<span class="vp"><span><i>' + a.em + '</i><small>' + esc(a.n) + '</small></span><b aria-hidden="true">➜</b><span><i>' + b + '</i><small>' + esc(etq) + '</small></span></span>'; }
  function genP() {
    var t = entre(0, 4), d, c;
    if (t === 0) { /* ¿de quién es? → my, his, her… */
      d = azar(DUENOS); c = d.em === '🐶' ? ['🦴', 'bone', 'hueso', 0] : azar(COSAS);
      return { vis: visP(d, c[0], c[2]), q: 'It\'s ___ ' + c[1] + '.', ok: d.adj, ops: malasDe('adj', d.adj), oir: 'It\'s ' + d.adj + ' ' + c[1] + '.', es: 'Es ' + d.es[c[3]] + ' ' + c[2] + (d.de || '') + '.', ayuda: 'Depende de quién lo tiene, no de la cosa' };
    }
    if (t === 1) { /* es mío, suyo… */
      d = azar(DUENOS.filter(function (x) { return x.pos; })); c = azar(COSAS);
      return { vis: visP(d, c[0], c[2]), q: 'The ' + c[1] + ' is ___.', ok: d.pos, ops: malasDe('pos', d.pos), oir: 'The ' + c[1] + ' is ' + d.pos + '.', es: (c[3] ? 'La ' : 'El ') + c[2] + ' es ' + d.esP[c[3]] + (d.de || '') + '.', ayuda: 'Posesivo solo: mine, yours, his, hers, ours, theirs' };
    }
    if (t === 2) { /* objeto: me, him, her… */
      d = azar(DUENOS); var v = azar(VERBOS_P);
      return { vis: visP({ em: '👧', n: 'Sara' }, d.em, d.n), q: 'Sara ' + v[0] + ' ___.', ok: d.obj, ops: malasDe('obj', d.obj), oir: 'Sara ' + v[0] + ' ' + d.obj + '.', es: 'Sara ' + d.cl + ' ' + v[1] + (d.de ? ' (' + ('a ' + d.n).replace('a el ', 'al ') + ')' : '') + '.', ayuda: 'Después del verbo: me, you, him, her, it, us, them' };
    }
    if (t === 3) { /* sujeto: I, he, she… */
      d = azar(DUENOS);
      return { vis: '<span class="vp"><span><i>' + d.em + '</i><small>' + esc(d.n) + '</small></span><b aria-hidden="true">🏠</b></span>', q: '___ ' + d.be + ' at home.', ok: d.suj, ops: malasDe('suj', d.suj), oir: d.suj + ' ' + d.be + ' at home.', es: d.esS + ' ' + ({ I: 'estoy', You: 'estás', We: 'estamos', They: 'están' }[d.suj] || 'está') + ' en casa.', ayuda: 'Antes del verbo: I, you, he, she, it, we, they' };
    }
    d = azar(DUENOS); /* reflexivo */
    var s = d.suj === 'It' ? 'The dog' : d.suj;
    return { vis: '<span class="vp"><span><i>' + d.em + '</i><small>' + esc(d.n) + '</small></span><b aria-hidden="true">🪞</b></span>', q: s + ' ' + d.ve + ' ___ in the mirror.', ok: d.ref, ops: malasDe('ref', d.ref), oir: s + ' ' + d.ve + ' ' + d.ref + ' in the mirror.', es: d.yoSe + ' en el espejo.', ayuda: 'Reflexivo: la acción vuelve a la misma persona' };
  }
  var SUST = [['Anna calls Tom.', 'She calls him.', 'Ella lo llama.'], ['Tom and I love pizza.', 'We love it.', 'Nos encanta.'], ['Tom gives the keys to Anna.', 'He gives them to her.', 'Él se las da (a ella).'],
    ['The children see the dog.', 'They see it.', 'Lo ven.'], ['This is Anna\'s bag.', 'It\'s hers.', 'Es suya (de ella).'], ['Tom fixed the bike without help.', 'He fixed it himself.', 'La arregló él mismo.']];
  var SU_ES = [['👨', '🚗', 'his car', 'su coche (de él)'], ['👩', '🚗', 'her car', 'su coche (de ella)'], ['👫', '🚗', 'their car', 'su coche (de ellos)'], ['🐶', '🦴', 'its bone', 'su hueso (del perro)'],
    ['👨', '👩', 'his wife', 'su mujer (de él)'], ['👩', '👨', 'her husband', 'su marido (de ella)']];

  /* ---------- Juego rápido reutilizable (pronombres, comparativos, make/do, condicionales, conectores, pasado) ---------- */
  var JG = {};
  function juego(id) { return '<div class="tarjeta juego" id="jg-' + id + '" aria-live="polite">' + juegoIn(id) + '</div>'; }
  function juegoIn(id) {
    var j = JG[id] || (JG[id] = { n: 0, bien: 0 });
    if (!j.it) { j.it = JUEGOS[id](); j.it.todas = j.it.fijas || barajar([j.it.ok].concat(j.it.ops)); j.resp = null; }
    var it = j.it, r = j.resp;
    return '<p class="jp-marca">' + (j.n ? '✓ ' + j.bien + ' de ' + j.n : (it.guia || 'Mira y elige')) + '</p>' + (it.vis ? '<div class="jp-vis">' + it.vis + '</div>' : '') +
      '<p class="q-txt">' + esc(it.q) + '</p><div class="q-ops' + (it.todas.length === 2 ? ' dos' : '') + '">' + it.todas.map(function (o) {
        var cl = r === null ? '' : o === it.ok ? ' ok' : o === r ? ' ko' : ' apagada';
        return '<button type="button" class="op' + cl + '" data-jg="' + id + '" data-jop="' + esc(o) + '"' + (r !== null ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('') + '</div>' +
      (r !== null ? '<p class="q-res ' + (r === it.ok ? 'ok' : 'ko') + '">' + (r === it.ok ? '¡Bien!' : 'Era: <b>' + esc(it.ok) + '</b>') + (it.ayuda ? '<small>' + esc(it.ayuda) + '</small>' : '') + '</p>' +
        '<div class="q-oir">' + fr(it.oir, it.es, ico('i-altavoz') + '<span>' + esc(it.oir) + '</span>') + '</div><button type="button" class="cta" data-jg-sig="' + id + '">Otra' + ico('i-flecha') + '</button>' : '');
  }
  /* Carta grande que se gira (delante un dibujo, detrás la explicación) */
  function cartaG(frente, dorso, nombre) {
    return '<div class="mini cg" data-carta><div class="cara frente"><button type="button" class="girar" aria-label="' + esc(nombre) + ': dar la vuelta"></button>' + frente + '</div>' +
      '<div class="cara dorso"><button type="button" class="girar" aria-label="Volver a la cara de delante"></button>' + dorso + '</div></div>';
  }
  function irA(lista) { return '<nav class="ir-a" aria-label="Ir a">' + lista.map(function (x) { return '<button type="button" class="pill" data-ir="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</nav>'; }
  function secc(id, n, titulo) { return '<h3 class="secc" id="' + id + '"><span class="paso-n">' + n + '</span>' + titulo + '</h3>'; }

  /* ---------- Calculadora en inglés: números, años, decimales y operaciones ---------- */
  var calc = { e: '1250', r: null };
  var OPS = { '+': ['plus', 'más'], '−': ['minus', 'menos'], '×': ['times', 'por'], '÷': ['divided by', 'entre'] };
  function decEN(s) { /* "3.75" → three point seven five */
    var neg = s.charAt(0) === '-', t = neg ? s.slice(1) : s, p = t.split('.'), en = numEN(+p[0] || 0);
    if (p[1]) en += ' point ' + p[1].split('').map(function (d) { return d === '0' ? 'zero' : UNI[+d]; }).join(' ');
    return (neg ? 'minus ' : '') + en;
  }
  function decES(s) {
    var neg = s.charAt(0) === '-', t = neg ? s.slice(1) : s, p = t.split('.'), es = numES(+p[0] || 0);
    if (p[1]) es += ' coma ' + (p[1].charAt(0) === '0' ? p[1].split('').map(function (d) { return UNI_ES[+d]; }).join(' ') : numES(+p[1]));
    return (neg ? 'menos ' : '') + es;
  }
  function fmtN(s) { var p = s.split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (p.length > 1 ? '.' + p[1] : ''); }
  function trozos(e) { return e.split(/([+−×÷])/).filter(function (x) { return x !== ''; }); }
  function calcular(e) {
    var t = trozos(e); if (!t.length || OPS[t[t.length - 1]]) return null;
    var nums = [], ops = [];
    t.forEach(function (x) { if (OPS[x]) ops.push(x); else nums.push(parseFloat(x)); });
    for (var i = 0; i < ops.length;) {
      if (ops[i] === '×' || ops[i] === '÷') {
        if (ops[i] === '÷' && nums[i + 1] === 0) return NaN;
        nums.splice(i, 2, ops[i] === '×' ? nums[i] * nums[i + 1] : nums[i] / nums[i + 1]); ops.splice(i, 1);
      } else i++;
    }
    var r = nums[0]; ops.forEach(function (o, k) { r = o === '+' ? r + nums[k + 1] : r - nums[k + 1]; });
    return Math.round(r * 100) / 100;
  }
  function calcLectura() {
    var t = trozos(calc.e), en = [], es = [];
    t.forEach(function (x) { if (OPS[x]) { en.push(OPS[x][0]); es.push(OPS[x][1]); } else if (x !== '.') { en.push(decEN(x.replace(/\.$/, ''))); es.push(decES(x.replace(/\.$/, ''))); } });
    if (calc.r !== null) {
      var rs = isNaN(calc.r) ? '' : String(calc.r);
      if (rs) { en.push('equals ' + decEN(rs)); es.push('es igual a ' + decES(rs)); }
    }
    return { en: en.join(' '), es: es.join(' ') };
  }
  function calcHtml() {
    var l = calcLectura(), solo = trozos(calc.e).length === 1 && calc.r === null ? calc.e : calc.r !== null && !isNaN(calc.r) ? String(calc.r) : '';
    var n = +solo, ano = /^\d{4}$/.test(solo) && n >= 1100 && n <= 2099 ? anoEN(n) : '';
    var exp = trozos(calc.e).map(function (x) { return OPS[x] ? '<i>' + x + '</i>' : fmtN(x); }).join(' ');
    return '<div class="calc-pant"><p class="calc-exp">' + (exp || '0') + '</p><p class="calc-res">' + (calc.r === null ? '' : isNaN(calc.r) ? 'No se puede dividir entre 0' : '= ' + fmtN(String(calc.r))) + '</p></div>' +
      (l.en ? '<div class="calc-lee">' + tts(l.en, '<b>' + esc(l.en) + '</b>' + pr(prF(l.en)), prF(l.en), 'bloque', l.es) + '<p class="r-es">' + esc(l.es) + '</p>' +
        (ano ? '<p class="calc-ano"><small>📅 Si es un año:</small> ' + tts(ano, '<b>' + esc(ano) + '</b>', prF(ano), '', 'el año ' + numES(n)) + '</p>' : '') + '</div>' : '');
  }
  function anoEN(n) {
    var h = Math.floor(n / 100), r = n % 100;
    if (n >= 2000 && n < 2010) return numEN(n);
    return numEN(h) + (r === 0 ? ' hundred' : r < 10 ? ' oh ' + numEN(r) : ' ' + numEN(r));
  }
  function teclaCalc(k) {
    var t = trozos(calc.e), ult = t[t.length - 1] || '';
    if (k === 'C') { calc.e = ''; calc.r = null; return; }
    if (k === '⌫') { calc.r = null; calc.e = calc.e.slice(0, -1); return; }
    if (k === '=') { calc.r = calcular(calc.e); return; }
    if (calc.r !== null) { calc.e = OPS[k] && !isNaN(calc.r) ? String(calc.r) : ''; calc.r = null; t = trozos(calc.e); ult = t[t.length - 1] || ''; }
    if (OPS[k]) { if (!calc.e) return; if (OPS[ult]) calc.e = calc.e.slice(0, -1); calc.e += k; return; }
    if (k === '.') { if (ult.indexOf('.') >= 0) return; calc.e += OPS[ult] || !ult ? '0.' : '.'; return; }
    if (!OPS[ult] && ult.replace('.', '').length >= 9) return;
    if (ult === '0') calc.e = calc.e.slice(0, -1);
    calc.e += k;
  }
  var TECLAS = ['C', '⌫', '÷', '×', '7', '8', '9', '−', '4', '5', '6', '+', '1', '2', '3', '=', '0', '.'];
  var EJ_CALC = [['1,250', '1250'], ['1995', '1995'], ['2026', '2026'], ['0.5', '0.5'], ['3.75', '3.75'], ['1,000,000', '1000000'], ['12 + 30', '12+30'], ['7 × 8', '7×8'], ['100 ÷ 4', '100÷4']];

  /* ---------- Phrasal verbs y familias: verbo grande + partículas que encajan ---------- */
  var FAMS = (function () {
    var l = D.FAMILIAS.map(function (f) { return { v: f.v, c: f.c.map(function (c) { return [c[0], c[1], c[2], c[3]]; }) }; }), otros = { v: '', c: [] };
    D.PHRASAL.forEach(function (p) {
      var f = l.filter(function (x) { return p[0].indexOf(x.v + ' ') === 0; })[0];
      if (f && f.c.some(function (c) { return c[0] === p[0]; })) return;
      (f || otros).c.push([p[0], p[2], '', '']);
    });
    l.push(otros);
    return l;
  })();
  var famSel = 0, famPart = '';
  function partDe(f, c) { return !f.v ? c[0] : c[0].indexOf(f.v + ' ') === 0 ? c[0].slice(f.v.length + 1) : c[0].slice(f.v.length); }
  function famHtml() {
    var f = FAMS[famSel], c = f.c.filter(function (x) { return partDe(f, x) === famPart; })[0] || f.c[0];
    famPart = partDe(f, c);
    var base = (f.v ? famPart : famPart.split(' ').slice(1).join(' ')).split(' ')[0], pt = D.PARTICULAS.filter(function (p) { return p[0] === base; })[0];
    var ej = c[2] ? [limpiaEj(c[2]), c[3]] : COMBO_EJ[c[0]];
    var hermanos = pt ? pt[2].filter(function (x) { return x !== c[0]; }) : [];
    return '<div class="fam-vs" role="group" aria-label="1. Elige el verbo">' + FAMS.map(function (x, i) {
        return '<button type="button" class="fam-v' + (i === famSel ? ' activo' : '') + '" data-fam="' + i + '">' + (x.v ? x.v.toUpperCase() : '+ OTROS') + '</button>';
      }).join('') + '</div>' +
      '<p class="muted peq">2. Con ' + (f.v ? '<b>' + f.v.toUpperCase() + '</b>' : 'estos verbos') + ' puedes decir ' + f.c.length + ' cosas. Toca una:</p><div class="parts">' +
      f.c.map(function (x) { var p = partDe(f, x); return '<button type="button" class="part-b' + (p === famPart ? ' activo' : '') + '" data-fampart="' + esc(p) + '">' + esc(p) + '</button>'; }).join('') + '</div>' +
      '<div class="fam-res">' + (f.v ? '<p class="fam-suma"><b>' + f.v.toUpperCase() + '</b> + <b class="part">' + esc(famPart.toUpperCase()) + '</b> =</p>' : '') +
      '<p class="fam-em" aria-hidden="true">' + (EM.phrasal[c[0]] || '🧩') + '</p>' + tts(c[0], '<b class="fam-en">' + esc(c[0]) + '</b>' + pr(prF(c[0])), prF(c[0]), '', c[1]) +
      '<p class="fam-es">' + esc(c[1]) + '</p>' + (ej ? fr(ej[0], ej[1]) : '') +
      (pt ? '<div class="fam-part"><p><b>' + pt[0].toUpperCase() + '</b> suele significar: <span>' + esc(pt[1]) + '</span></p>' +
        (hermanos.length ? '<p class="muted peq">Con ' + pt[0].toUpperCase() + ' también:</p><div class="chips">' + hermanos.map(function (x) { return '<span class="chip-p">' + pal(x, COMBO_ES[x] || '') + '</span>'; }).join('') + '</div>' : '') + '</div>' : '') +
      '</div>';
  }

  /* ---------- Comparativos: podio, reglas y juego ---------- */
  var COMP_CTX = {
    tall: ['people'], short: ['people'], old: ['people'], young: ['people'], happy: ['people'], busy: ['people'], nice: ['people'],
    cheap: [['🏨', 'Hotel A', 'el hotel A'], ['🏨', 'Hotel B', 'el hotel B'], ['🏨', 'Hotel C', 'el hotel C']],
    big: [['🏙️', 'Valencia', 'Valencia'], ['🏙️', 'Barcelona', 'Barcelona'], ['🏙️', 'Madrid', 'Madrid']],
    hot: [['🌡️', 'Bilbao', 'Bilbao'], ['🌡️', 'Madrid', 'Madrid'], ['🌡️', 'Seville', 'Sevilla']],
    easy: [['📝', 'Exercise 1', 'el ejercicio 1'], ['📝', 'Exercise 2', 'el ejercicio 2'], ['📝', 'Exercise 3', 'el ejercicio 3']],
    expensive: [['🚗', 'Car A', 'el coche A'], ['🚗', 'Car B', 'el coche B'], ['🚗', 'Car C', 'el coche C']],
    beautiful: [['🏖️', 'Beach A', 'la playa A'], ['🏖️', 'Beach B', 'la playa B'], ['🏖️', 'Beach C', 'la playa C']],
    interesting: [['📕', 'Book A', 'el libro A'], ['📗', 'Book B', 'el libro B'], ['📘', 'Book C', 'el libro C']],
    difficult: [['📄', 'Exam 1', 'el examen 1'], ['📄', 'Exam 2', 'el examen 2'], ['📄', 'Exam 3', 'el examen 3']],
    good: [['🍽️', 'Restaurant A', 'el restaurante A'], ['🍽️', 'Restaurant B', 'el restaurante B'], ['🍽️', 'Restaurant C', 'el restaurante C']],
    bad: [['🌧️', 'Monday', 'el lunes'], ['🌧️', 'Tuesday', 'el martes'], ['🌧️', 'Wednesday', 'el miércoles']],
    far: [['📍', 'Toledo', 'Toledo'], ['📍', 'Seville', 'Sevilla'], ['📍', 'London', 'Londres']]
  };
  var PERSONAS3 = [['👦', 'Tom', 'Tom'], ['👩', 'Anna', 'Anna'], ['👧', 'Sara', 'Sara']];
  var compSel = 6;
  function regla(a) {
    if (/^(good|bad|far)$/.test(a[0])) return ['Irregular', 'Se aprenden de memoria', 'c5'];
    if (a[3].indexOf('more ') === 0) return ['Largo (2 o más sílabas)', 'more … than · the most …', 'c4'];
    if (/ier$/.test(a[3])) return ['Acaba en -y', 'y → -ier · -iest', 'c3'];
    if (a[3].length === a[0].length + 3) return ['Corto: vocal + consonante', 'dobla la consonante: big → bigger', 'c2'];
    return ['Corto (1 sílaba)', '+er · +est', 'c1'];
  }
  function podioHtml() {
    var a = D.ADJ[compSel], ctx = COMP_CTX[a[0]], it = ctx[0] === 'people' ? PERSONAS3 : ctx, rg = regla(a), es = a[2].split(' / ')[0];
    var fem = function (x) { return /^(la|Anna|Sara)/.test(x[2]) && /o$/.test(es) ? es.replace(/o$/, 'a') : es; };
    var f1 = it[0][1] + ' is ' + a[0] + '.', f2 = it[1][1] + ' is ' + a[3] + ' than ' + it[0][1] + '.', f3 = it[2][1] + ' is ' + a[5] + '.';
    var ser = a[0] === 'far' ? ' está ' : ' es ';
    var e1 = cap(it[0][2]) + ser + fem(it[0]) + '.', e2 = cap(it[1][2]) + ser + compES(a).replace(es, fem(it[1])) + ' que ' + it[0][2] + '.', e3 = cap(it[2][2]) + ' es ' + supES(a).replace(es, fem(it[2])).replace(/^el /, /^(la|Anna|Sara)/.test(it[2][2]) ? 'la ' : 'el ') + '.';
    var marca = function (palabra, base) {
      if (palabra.indexOf('more ') === 0 || palabra.indexOf('most ') >= 0) return esc(palabra).replace(/(more|most)/, '<mark>$1</mark>');
      if (palabra.indexOf(base) >= 0) return esc(palabra).replace(base, base + '<mark>').replace(/$/, '</mark>');
      return '<mark>' + esc(palabra) + '</mark>';
    };
    return '<div class="adj-pills" role="group" aria-label="Elige un adjetivo">' + D.ADJ.map(function (x, i) {
        return '<button type="button" class="pill' + (i === compSel ? ' activo' : '') + '" data-comp="' + i + '">' + x[0] + '</button>';
      }).join('') + '</div>' +
      '<p class="regla ' + rg[2] + '"><b>' + rg[0] + '</b> · ' + rg[1] + '</p>' +
      '<div class="podio">' + [[it[0], a[0], 1, '1'], [it[1], a[3], 2, '2'], [it[2], a[5], 3, '3']].map(function (x) {
        return '<div class="pd pd' + x[2] + '"><span class="pd-em" aria-hidden="true">' + x[0][0] + '</span><small>' + esc(x[0][1]) + '</small><div class="pd-bloque"><b>' + (x[2] === 1 ? esc(x[1]) : marca(x[1], a[0].replace(/y$/, '').replace(/e$/, ''))) + '</b></div></div>';
      }).join('') + '</div>' +
      '<ul class="frases">' + [[f1, e1], [f2, e2], [f3, e3]].map(function (x) { return '<li>' + fr(x[0], x[1]) + '</li>'; }).join('') + '</ul>';
  }
  var DATOS_C = [
    ['🗼', 'The Eiffel Tower', 'La torre Eiffel', '330 m', '🗽', 'the Statue of Liberty', 'la Estatua de la Libertad', '93 m', 'tall'],
    ['🐘', 'The elephant', 'El elefante', '6.000 kg', '🐕', 'the dog', 'el perro', '30 kg', 'big'],
    ['🏛️', 'The Colosseum', 'El Coliseo', '2.000 años', '🗼', 'the Eiffel Tower', 'la torre Eiffel', '137 años', 'old'],
    ['🏎️', 'A Ferrari', 'Un Ferrari', '300.000 €', '🚲', 'a bike', 'una bici', '400 €', 'expensive'],
    ['☀️', 'Seville', 'Sevilla', '40 °C', '🌧️', 'Bilbao', 'Bilbao', '25 °C', 'hot'],
    ['🇬🇧', 'London', 'Londres', '1.260 km', '🍊', 'Valencia', 'Valencia', '300 km', 'far'],
    ['🛏️', 'The hostel', 'El albergue', '20 €', '🏰', 'the palace hotel', 'el hotel palacio', '300 €', 'cheap'],
    ['👶', 'The baby', 'El bebé', '1 año', '👴', 'grandpa', 'el abuelo', '80 años', 'young'],
    ['➕', '2 + 2', '2 + 2', 'fácil', '📐', 'an equation', 'una ecuación', 'difícil', 'easy'],
    ['🎬', 'This film', 'Esta peli', '★★★★★', '📺', 'that series', 'esa serie', '★★', 'good'],
    ['🌪️', 'A storm', 'Una tormenta', '★', '🌦️', 'a cloudy day', 'un día nublado', '★★★', 'bad'],
    ['🏖️', 'Formentera', 'Formentera', '★★★★★', '🏝️', 'that beach', 'esa playa', '★★★', 'beautiful'],
    ['🧑‍💼', 'My boss', 'Mi jefe', '12 h/día', '🧑', 'my friend', 'mi amigo', '4 h/día', 'busy']
  ];
  function genC() {
    var d = azar(DATOS_C), a = D.ADJ.filter(function (x) { return x[0] === d[8]; })[0], ok = a[3] + ' than';
    var mal = unicos([a[0] + ' than', a[5] + ' than', a[3].indexOf('more') === 0 ? a[0] + 'er than' : 'more ' + a[0] + ' than', 'as ' + a[0] + ' as']).filter(function (x) { return x !== ok; }).slice(0, 3);
    return { vis: '<span class="vp"><span><i>' + d[0] + '</i><small>' + esc(d[3]) + '</small></span><b>vs</b><span><i>' + d[4] + '</i><small>' + esc(d[7]) + '</small></span></span>', guia: a[0] + ' = ' + a[2],
      q: d[1] + ' is ___ ' + d[5] + '.', ok: ok, ops: mal, oir: d[1] + ' is ' + a[3] + ' than ' + d[5] + '.', es: d[2] + ' es ' + compES(a) + ' que ' + d[6] + '.', ayuda: regla(a)[0] + ': ' + a[0] + ' → ' + a[3] };
  }

  /* ---------- Make o do ---------- */
  var MD_CAT = {
    make: [['🍳', 'Comida', ['dinner']], ['💰', 'Dinero y resultados', ['money', 'effort']], ['🧠', 'Decisiones y planes', ['decision', 'plans', 'sense']], ['🗣️', 'Ruido, llamadas y errores', ['noise', 'call', 'mistake']], ['🤝', 'Relaciones', ['friends']]],
    do: [['🧹', 'Tareas de casa', ['dishes', 'laundry']], ['📚', 'Estudio', ['homework', 'research']], ['💼', 'Trabajo', ['business', 'job']], ['🏋️', 'Deporte', ['exercise']], ['🙏', 'Ayudar y esforzarse', ['favour', 'best']], ['😴', 'Algo o nada', ['nothing']]]
  };
  function mdCol(k, lista, cab, sub2) {
    return '<article class="col md-col md-' + k + '"><header><b>' + cab + '</b><small>' + sub2 + '</small></header>' + MD_CAT[k].map(function (g) {
      var ex = lista.filter(function (e) { return g[2].indexOf(e[0].split(' ').pop()) >= 0; });
      return '<div class="md-g"><p><span aria-hidden="true">' + g[0] + '</span> ' + g[1] + '</p><div class="chips">' + ex.map(function (e) {
        return tts(e[0], '<b>' + esc(e[0]) + '</b><small class="sig">' + esc(e[1]) + '</small>', prF(e[0]), 'chip', e[1]); }).join('') + '</div></div>';
    }).join('') + '</article>';
  }
  function genMD() {
    var m = Math.random() < .5, e = azar(m ? D.MAKE : D.DO), resto = e[0].split(' ').slice(1).join(' ');
    return { vis: '<span class="vp"><span><i>' + (EM.makedo[e[0].split(' ').pop()] || '❓') + '</i><small>' + esc(e[1]) + '</small></span></span>', guia: '¿Creas algo nuevo o haces una tarea?',
      q: '___ ' + resto, ok: m ? 'MAKE' : 'DO', ops: [m ? 'DO' : 'MAKE'], fijas: ['MAKE', 'DO'], oir: e[0], es: e[1], ayuda: m ? 'MAKE: el resultado es algo nuevo' : 'DO: es una tarea o actividad' };
  }

  /* ---------- Modales: para qué sirve cada uno ---------- */
  var MOD_EM = { can: '💪', could: '🙏', may: '🚪', might: '🌦️', should: '💡', must: '⛔' };

  /* ---------- Conectores: respuesta bien ordenada ---------- */
  var PASOS_R = [
    ['💬', 'Opina', [['In my opinion,', 'En mi opinión,'], ['Personally,', 'Personalmente,'], ['From my point of view,', 'Desde mi punto de vista,'], ['I think', 'Creo que']]],
    ['🔁', 'Da la razón', [['This is because', 'Esto es porque'], ['The main reason is that', 'La razón principal es que'], ['That\'s because', 'Eso es porque']]],
    ['💡', 'Pon un ejemplo', [['For example,', 'Por ejemplo,'], ['For instance,', 'Por ejemplo,'], ['To give an example,', 'Para poner un ejemplo,']]],
    ['➕', 'Añade', [['Moreover,', 'Además,'], ['In addition,', 'Además,'], ['What\'s more,', 'Es más,'], ['Furthermore,', 'Asimismo,']]],
    ['↔️', 'Contrasta', [['However,', 'Sin embargo,'], ['On the other hand,', 'Por otro lado,'], ['Nevertheless,', 'No obstante,'], ['Even so,', 'Aun así,']]],
    ['🏁', 'Concluye', [['To sum up,', 'En resumen,'], ['In conclusion,', 'En conclusión,'], ['All in all,', 'En definitiva,'], ['Overall,', 'En general,']]]
  ];
  var MODELOS_R = [
    { t: '🏙️ Tu ciudad', q: ['What do you think of your city?', '¿Qué opinas de tu ciudad?'], p: [
      ['Valencia is a great city to live in.', 'Valencia es una ciudad genial para vivir.'], ['it has the sea and very good weather.', 'tiene mar y muy buen tiempo.'],
      ['you can swim in the sea in May.', 'puedes bañarte en el mar en mayo.'], ['the food is delicious and cheap.', 'la comida es deliciosa y barata.'],
      ['it is very hot and humid in summer.', 'en verano hace mucho calor y humedad.'], ['I would recommend it to everyone.', 'se la recomendaría a todo el mundo.']] },
    { t: '💼 Tu trabajo', q: ['Do you like your job?', '¿Te gusta tu trabajo?'], p: [
      ['working in land planning is very interesting.', 'trabajar en ordenación del territorio es muy interesante.'], ['every project is different.', 'cada proyecto es diferente.'],
      ['one week I study a river and the next week a new road.', 'una semana estudio un río y la siguiente una carretera nueva.'], ['I help to protect the environment.', 'ayudo a proteger el medio ambiente.'],
      ['there are a lot of deadlines and paperwork.', 'hay muchos plazos y mucho papeleo.'], ['it is the job I always wanted.', 'es el trabajo que siempre quise.']] },
    { t: '✈️ Viajar', q: ['Is it better to travel alone or with friends?', '¿Es mejor viajar solo o con amigos?'], p: [
      ['travelling with friends is better than travelling alone.', 'viajar con amigos es mejor que viajar solo.'], ['you can share the best moments.', 'puedes compartir los mejores momentos.'],
      ['last summer I went to Portugal with three friends and we laughed every day.', 'el verano pasado fui a Portugal con tres amigos y nos reímos todos los días.'],
      ['it is cheaper, because you share the hotel and the car.', 'es más barato, porque compartes el hotel y el coche.'],
      ['sometimes it is difficult to agree on plans.', 'a veces es difícil ponerse de acuerdo con los planes.'], ['I prefer travelling with friends.', 'prefiero viajar con amigos.']] },
    { t: '🚌 Transporte', q: ['Should people use public transport more?', '¿Debería la gente usar más el transporte público?'], p: [
      ['everyone should use public transport more.', 'todo el mundo debería usar más el transporte público.'], ['it reduces traffic and pollution.', 'reduce el tráfico y la contaminación.'],
      ['one bus can take fifty cars off the road.', 'un autobús puede quitar cincuenta coches de la carretera.'], ['it is cheaper than driving.', 'es más barato que conducir.'],
      ['in small towns there are not many buses.', 'en los pueblos pequeños no hay muchos autobuses.'], ['cities need better public transport.', 'las ciudades necesitan un transporte público mejor.']] }
  ];
  var resp = { m: 0, c: [0, 0, 0, 0, 0, 0] };
  function frasePaso(i, k) {
    var m = MODELOS_R[resp.m], c = PASOS_R[i][2][k === undefined ? resp.c[i] : k], p = m.p[i];
    return [c[0] + ' ' + p[0], c[1] + ' ' + p[1]];
  }
  function respHtml() {
    var m = MODELOS_R[resp.m], todo = PASOS_R.map(function (x, i) { return frasePaso(i); });
    return '<div class="pills" role="group" aria-label="Elige un tema">' + MODELOS_R.map(function (x, i) {
        return '<button type="button" class="pill' + (i === resp.m ? ' activo' : '') + '" data-resp-m="' + i + '">' + x.t + '</button>';
      }).join('') + '</div><p class="resp-q">' + tts(m.q[0], '<b>❓ ' + esc(m.q[0]) + '</b>', prF(m.q[0]), '', m.q[1]) + '</p>' +
      '<ol class="resp-l">' + PASOS_R.map(function (x, i) {
        var c = x[2][resp.c[i]], p = m.p[i];
        return '<li><div class="rl-cab"><span class="or-n">' + (i + 1) + '</span><span aria-hidden="true">' + x[0] + '</span><b>' + x[1] + '</b></div>' +
          '<p class="rl-fr">' + tts(c[0] + ' ' + p[0], '<mark>' + esc(c[0]) + '</mark> ' + esc(p[0]), prF(c[0] + ' ' + p[0]), '', c[1] + ' ' + p[1]) + '</p>' +
          '<div class="rl-alt">' + x[2].map(function (a, k) { return '<button type="button" class="chip-b' + (k === resp.c[i] ? ' activo' : '') + '" data-resp-c="' + i + ':' + k + '"><b>' + esc(a[0]) + '</b><small>' + esc(a[1]) + '</small></button>'; }).join('') + '</div></li>';
      }).join('') + '</ol><p class="sub3">Tu respuesta completa</p>' +
      fr(todo.map(function (x) { return x[0]; }).join(' '), todo.map(function (x) { return x[1]; }).join(' '));
  }
  function genCx() {
    var m = azar(MODELOS_R), i = entre(0, PASOS_R.length - 1), ok = azar(PASOS_R[i][2]);
    var malas = barajar(PASOS_R.filter(function (x, k) { return k !== i; })).slice(0, 3).map(function (x) { return azar(x[2])[0]; });
    return { guia: 'Paso ' + (i + 1) + ': ' + PASOS_R[i][1].toLowerCase(), vis: '<span class="vp"><span><i>' + PASOS_R[i][0] + '</i><small>' + PASOS_R[i][1] + '</small></span></span>',
      q: '___ ' + m.p[i][0], ok: ok[0], ops: malas, oir: ok[0] + ' ' + m.p[i][0], es: ok[1] + ' ' + m.p[i][1], ayuda: 'Para «' + PASOS_R[i][1].toLowerCase() + '»: ' + PASOS_R[i][2].map(function (x) { return x[0]; }).join(' · ') };
  }

  /* ---------- Condicionales: la misma frase, cada vez más lejos de la realidad ---------- */
  var SITS = [
    { em: '🌧️', c: ['If it rains,', 'If it rains,', 'If it rained,', 'If it had rained,'], r: ['I stay at home.', 'I will stay at home.', 'I would stay at home.', 'I would have stayed at home.'],
      es: ['Si llueve, me quedo en casa.', 'Si llueve, me quedaré en casa.', 'Si lloviera, me quedaría en casa.', 'Si hubiera llovido, me habría quedado en casa.'] },
    { em: '💰', c: ['If I have money,', 'If I have money,', 'If I had money,', 'If I had had money,'], r: ['I travel.', 'I will travel to Japan.', 'I would travel to Japan.', 'I would have travelled to Japan.'],
      es: ['Si tengo dinero, viajo.', 'Si tengo dinero, viajaré a Japón.', 'Si tuviera dinero, viajaría a Japón.', 'Si hubiera tenido dinero, habría viajado a Japón.'] },
    { em: '🚌', c: ['If I miss the bus,', 'If I miss the bus,', 'If I missed the bus,', 'If I had missed the bus,'], r: ['I am late.', 'I will be late.', 'I would be late.', 'I would have been late.'],
      es: ['Si pierdo el autobús, llego tarde.', 'Si pierdo el autobús, llegaré tarde.', 'Si perdiera el autobús, llegaría tarde.', 'Si hubiera perdido el autobús, habría llegado tarde.'] },
    { em: '📚', c: ['If you study,', 'If you study,', 'If you studied,', 'If you had studied,'], r: ['you pass.', 'you will pass the exam.', 'you would pass the exam.', 'you would have passed the exam.'],
      es: ['Si estudias, apruebas.', 'Si estudias, aprobarás el examen.', 'Si estudiaras, aprobarías el examen.', 'Si hubieras estudiado, habrías aprobado el examen.'] },
    { em: '☀️', c: ['If it is sunny,', 'If it is sunny,', 'If it was sunny,', 'If it had been sunny,'], r: ['we go to the beach.', 'we will go to the beach.', 'we would go to the beach.', 'we would have gone to the beach.'],
      es: ['Si hace sol, vamos a la playa.', 'Si hace sol, iremos a la playa.', 'Si hiciera sol, iríamos a la playa.', 'Si hubiera hecho sol, habríamos ido a la playa.'] }
  ];
  var sitSel = 0;
  var COND_VIS = { '0': ['🔁', 'Siempre pasa', 'Hechos y verdades generales'], '1': ['🎯', 'Puede pasar', 'Algo real o probable en el futuro'], '2': ['💭', 'Imaginario', 'Algo irreal o poco probable ahora'], '3': ['⏪', 'Ya no se puede', 'Lamentar el pasado'], 'M': ['🔀', 'Mixto', 'Pasado distinto → presente distinto'] };
  function escaleraHtml() {
    var s = SITS[sitSel], nom = ['Zero', 'First', 'Second', 'Third'], real = [100, 70, 20, 0];
    return '<div class="pills" role="group" aria-label="Elige una situación">' + SITS.map(function (x, i) { return '<button type="button" class="pill' + (i === sitSel ? ' activo' : '') + '" data-sit="' + i + '">' + x.em + '</button>'; }).join('') + '</div>' +
      '<ol class="escalera">' + s.c.map(function (c, i) {
        return '<li style="--r:' + Math.max(real[i], 3) + '%"><div class="esc-l"><b>' + nom[i] + '</b><small>' + COND_VIS[String(i)][1] + '</small><div class="esc-barra"><span></span></div></div>' +
          '<div>' + tts(c + ' ' + s.r[i], '<span class="cp-if-t">' + esc(c) + '</span> <span class="cp-res-t">' + esc(s.r[i]) + '</span>', prF(c + ' ' + s.r[i]), '', s.es[i]) + trad(s.es[i]) + '</div></li>';
      }).join('') + '</ol>';
  }
  function genCond() {
    var s = azar(SITS), k = entre(1, 3), nom = ['zero', 'first', 'second', 'third'];
    return { vis: '<span class="vp"><span><i>' + s.em + '</i></span></span>', guia: 'Elige el final que encaja',
      q: s.c[k] + ' ___', ok: s.r[k], ops: [1, 2, 3].filter(function (i) { return i !== k; }).map(function (i) { return s.r[i]; }), oir: s.c[k] + ' ' + s.r[k], es: s.es[k],
      ayuda: cap(nom[k]) + ' conditional: ' + D.COND[k][3] };
  }

  /* ---------- Verbos regulares e irregulares ---------- */
  function sonidoEd(b) {
    if (/[td]e?$/.test(b)) return 'id';
    if (/(p|k|ss|sh|ch|x|f|gh|ce|ke|pe|se)$/.test(b) && !/(use|lose|close|choose|raise|rise)$/.test(b)) return 't';
    return 'd';
  }
  function reglaEd(b, past) {
    if (/e$/.test(b)) return ['+d', 'Acaba en -e: solo añade -d'];
    if (/[^aeiou]y$/.test(b)) return ['y → ied', 'Consonante + y: cambia la y por -ied'];
    if (past.length === b.length + 3) return ['dobla + ed', 'Corto con vocal + consonante: dobla la última'];
    return ['+ed', 'La mayoría: añade -ed'];
  }
  var REGULARES = VERBOS.filter(function (v) { return !v.irr; });
  function genRV() {
    var v = azar(REGULARES), f = formas(v.base), t = Math.random() < .5;
    if (t) {
      var son = sonidoEd(v.base), nom = { t: '/t/  (suena «t»)', d: '/d/  (suena «d»)', id: '/id/  (suena «id»)' };
      return { vis: '<span class="vp"><span><i>' + v.em + '</i><small>' + esc(v.es) + '</small></span></span>', guia: '¿Cómo suena la -ed?', q: v.base + ' → ' + f.past, ok: nom[son], ops: Object.keys(nom).filter(function (k) { return k !== son; }).map(function (k) { return nom[k]; }),
        fijas: [nom.t, nom.d, nom.id], oir: f.past, es: TRAD.tiempo(v.base, 'past'), ayuda: 'Después de t o d: /id/ · después de p, k, s, sh, ch, f: /t/ · el resto: /d/' };
    }
    var b = v.base, mal = unicos([b + 'ed', b.replace(/e$/, '') + 'ed', b.replace(/y$/, 'ied'), b + b.slice(-1) + 'ed', b + 'd']).filter(function (x) { return x !== f.past && x !== b + 'ded'; }).slice(0, 3);
    return { vis: '<span class="vp"><span><i>' + v.em + '</i><small>' + esc(v.es) + '</small></span></span>', guia: '¿Cómo se escribe el pasado?', q: 'Pasado de «' + b + '»', ok: f.past, ops: mal, oir: b + ', ' + f.past, es: TRAD.tiempo(b, 'past'), ayuda: reglaEd(b, f.past)[1] };
  }

  var JUEGOS = { pron: genP, comp: genC, md: genMD, cond: genCond, cx: genCx, rv: genRV };
  function orden(bloques) { return '<div class="orden">' + bloques.map(function (b) { return '<span class="ob ' + b[2] + '"><b>' + esc(b[0]) + '</b><small>' + b[1] + '</small></span>'; }).join('') + '</div>'; }
  function deGen(g) { return item(g.q, g.ok, g.ops, { es: g.es, oir: g.oir, ayuda: g.ayuda, vis: g.vis }); }

  /* ---------- Carrusel único (se desliza con el dedo, con puntos y flechas) ---------- */
  function carrusel(id, slides, ini) {
    return '<div class="carr" id="carr-' + id + '" data-ini="' + (ini || 0) + '"><div class="carr-pista" tabindex="0" aria-label="Desliza para ver más">' +
      slides.map(function (s, i) { return '<div class="carr-s" role="group" aria-label="' + (i + 1) + ' de ' + slides.length + '">' + s + '</div>'; }).join('') + '</div>' +
      '<div class="carr-nav"><button type="button" class="btn-ico" data-carr="' + id + ':-1" aria-label="Anterior">' + ico('i-atras') + '</button><span class="carr-dots">' +
      slides.map(function (s, i) { return '<button type="button" class="dot' + (i === (ini || 0) ? ' activo' : '') + '" data-carr-ir="' + id + ':' + i + '" aria-label="Ir a ' + (i + 1) + '"></button>'; }).join('') +
      '</span><button type="button" class="btn-ico" data-carr="' + id + ':1" aria-label="Siguiente">' + ico('i-flecha') + '</button></div></div>';
  }
  function carrIdx(c) { var p = c.querySelector('.carr-pista'), s = p.children; return s.length > 1 ? Math.round(p.scrollLeft / (s[1].offsetLeft - s[0].offsetLeft)) : 0; }
  function carrIr(id, i, suave) {
    var c = document.getElementById('carr-' + id); if (!c) return;
    var p = c.querySelector('.carr-pista'), s = p.children;
    i = Math.max(0, Math.min(s.length - 1, i));
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    p.scrollTo({ left: s[i].offsetLeft - s[0].offsetLeft, behavior: suave && !reduce ? 'smooth' : 'auto' });
    carrPuntos(c, i);
  }
  function carrPuntos(c, i) { c.querySelectorAll('.dot').forEach(function (d, k) { d.classList.toggle('activo', k === i); }); }
  function iniciarCarr() { document.querySelectorAll('.carr').forEach(function (c) { var i = +c.getAttribute('data-ini'); if (i) carrIr(c.id.slice(5), i, false); }); }

  /* ---------- Pestañas: una parte a la vista, sin muros de texto ---------- */
  var PEST = {};
  function pestanas(grupo, lista) {
    var sel = PEST[grupo] || 0;
    return '<div class="pest" role="tablist">' + lista.map(function (x, i) {
        return '<button type="button" role="tab" class="pill' + (i === sel ? ' activo' : '') + '" aria-selected="' + (i === sel) + '" data-pest="' + grupo + ':' + i + '">' + x[0] + '</button>';
      }).join('') + '</div>' + lista.map(function (x, i) {
        return '<div class="pest-p" role="tabpanel" data-pest-p="' + grupo + ':' + i + '"' + (i === sel ? '' : ' hidden') + '>' + x[1] + '</div>';
      }).join('');
  }

  /* ---------- Pirámide (modales): arriba lo más fuerte ---------- */
  function piramide(lista, titulo) {
    var n = lista.length;
    return '<section class="pira"><h3 class="sub3">' + titulo + '</h3><div class="pira-n">' + lista.map(function (x, i) {
      var pc = x[1] === 0 && /n't/.test(x[0]) && x[0] !== 'can\'t' ? '🚫' : x[1] + '%';
      return '<div class="pira-f" style="--w:' + Math.round(46 + i * 54 / (n - 1)) + '%">' + tile('<b class="pira-m">' + esc(x[0]) + ' <i>' + pc + '</i></b><small class="muted">' + esc(x[2]) + '</small>', x[3], x[4]) + '</div>';
    }).join('') + '</div></section>';
  }

  /* ---------- Pronombres: los 5 tipos como conjuntos cerrados ---------- */
  var EJ_ROL = [['She works in Zaragoza.', 'Ella trabaja en Zaragoza.'], ['I love her.', 'La quiero.'], ['This is her car.', 'Este es su coche.'], ['The car is hers.', 'El coche es suyo.'], ['She did it herself.', 'Lo hizo ella misma.']];
  function conjuntosP() {
    return '<div class="conj-g">' + ROLES_P.map(function (r, i) {
      var formas = D.PRONOMBRES.map(function (f) { return f[i]; }).filter(function (c) { return c[0] !== '—'; });
      var desc = r[2].split(' · ');
      return '<section class="conj-c ' + r[0] + '"><header><span class="conj-n">' + (i + 1) + '</span><span><b>' + r[1] + '</b><small>' + esc(desc[0]) + (desc[1] ? ' · ' + esc(desc[1]) : '') + '</small></span></header>' +
        '<div class="conj-set">' + formas.map(function (c) { return tts(c[0], '<b>' + esc(c[0]) + '</b><small class="sig">' + esc(c[2]) + '</small>', c[1], 'chip', c[2]); }).join('') + '</div>' +
        fr(EJ_ROL[i][0], EJ_ROL[i][1]) + '</section>';
    }).join('') + '</div>';
  }

  var FICHAS = [
    { id: 'pronombres', nivel: '1', t: 'Pronouns', s: 'I, me, my, mine, myself: quién es quién', em: '👤', voc: [],
      html: function () {
        var cols = [['Subject', 'sujeto'], ['Object', 'objeto'], ['Poss. adj.', 'mi, tu, su'], ['Possessive', 'mío, tuyo'], ['Reflexive', 'mismo']];
        return tip('El «su» español en inglés depende de <b>quién lo tiene</b>, no de la cosa: <b>his</b> car (de él), <b>her</b> car (de ella), <b>their</b> car (de ellos).') +
          sub('Los 5 tipos, cada uno en su conjunto') + conjuntosP() +
          sub('Elige una persona y mira su familia') + '<div class="tarjeta" id="persBox">' + persHtml() + '</div>' +
          sub('El «su» español, por dueño') + '<p class="muted peq">Toca cada dibujo: el primero es el dueño, el segundo lo que tiene.</p>' +
          tiles(SU_ES.map(function (x) { return tile('<span class="t-em">' + x[0] + ' ➜ ' + x[1] + '</span>', x[2], x[3]); })) +
          sub('Juego: ¿quién es quién?') + juego('pron') +
          sub('Cambia los nombres por pronombres') + '<p class="muted peq">Lee la frase, piensa cómo sería con pronombres y toca la carta.</p>' +
          '<div class="tiles mosaico">' + SUST.map(function (x) { return tile('<span class="t-em" aria-hidden="true">🔄</span><b>' + esc(x[0]) + '</b>', x[1], x[2]); }).join('') + '</div>' +
          sub('La tabla completa') + '<div class="tabla-env"><table class="pron-t"><thead><tr>' + cols.map(function (c) { return '<th scope="col">' + c[0] + '<small>' + c[1] + '</small></th>'; }).join('') + '</tr></thead><tbody>' +
          D.PRONOMBRES.map(function (f) { return '<tr>' + f.map(function (c, i) { return (i ? '<td>' : '<th scope="row">') + (c[0] === '—' ? '—' : pal(c[0], c[2], c[1])) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>';
      } },
    { id: 'tiempos', nivel: '1', t: 'English sentences', s: 'Orden de la frase, be/do/have, preguntas, 12 tiempos y tus verbos', em: '🧱', voc: ['qw', 'verbos'],
      html: function () {
        var orden1 = '<p class="lead-p">Toda frase en inglés tiene <b>sujeto + verbo</b>. El sujeto nunca se quita.</p>' +
          '<div class="tipo-f"><p class="tf-t">✅ Afirmativa</p>' + orden([['I', 'sujeto', 'a1'], ['work', 'verbo', 'a3'], ['in Valencia.', 'complemento', 'a5']]) + fr('I work in Valencia.', 'Trabajo en Valencia.') + '</div>' +
          '<div class="tipo-f"><p class="tf-t">🚫 Negativa: auxiliar + not</p>' + orden([['I', 'sujeto', 'a1'], ['don\'t', 'aux. + not', 'a2'], ['work', 'verbo', 'a3'], ['on Sundays.', 'complemento', 'a5']]) + fr('I don\'t work on Sundays.', 'No trabajo los domingos.') + '</div>' +
          '<div class="tipo-f"><p class="tf-t">❓ Pregunta: el auxiliar delante</p>' + orden([['Do', 'auxiliar', 'a2'], ['you', 'sujeto', 'a1'], ['work', 'verbo', 'a3'], ['here?', 'complemento', 'a5']]) + fr('Do you work here?', '¿Trabajas aquí?') + '</div>';
        var aux = '<p class="lead-p">Tres verbos que <b>ayudan</b> a los demás. Con he / she / it: <b>is · does · has</b>.</p><div class="aux3">' + AUX3.map(function (a) {
            return '<article class="aux-c ' + a.c + '"><header>' + tts(a.v.toLowerCase(), '<b>' + a.v + '</b>' + pr(a.p), a.p, '', a.es) + '<span>' + esc(a.es) + '</span></header>' +
              '<div class="aux-f">' + a.formas.map(function (x) { return giro(x[0], x[1], '<b>' + esc(x[0]) + '</b>'); }).join('') + '</div>' +
              '<ul class="usos">' + a.usos.map(function (u) { return '<li><small>' + esc(u[0]) + '</small>' + giro(u[1], u[2], esc(u[1])) + '</li>'; }).join('') + '</ul></article>';
          }).join('') + '</div><p class="sub3">El auxiliar te dice el tiempo</p><div class="aux-t">' + AUX_T.map(function (x) {
            return '<div class="at-f"><span class="at-aux ' + x[0] + '">' + esc(x[1]) + '</span><span class="at-fl" aria-hidden="true">→</span><span class="at-t"><b>' + x[2] + '</b>' + giro(x[3], x[4], esc(x[3])) + '</span></div>';
          }).join('') + '</div>';
        var preg = '<p class="lead-p"><b>Question word + auxiliar + sujeto + verbo.</b> Si preguntas por el sujeto, sin auxiliar: <b>Who called?</b></p>' +
          orden([['Where', 'question word', 'a4'], ['do', 'auxiliar', 'a2'], ['you', 'sujeto', 'a1'], ['live?', 'verbo', 'a3']]) + fr('Where do you live?', '¿Dónde vives?') +
          '<div class="qw-g">' + D.PREGUNTAS.map(function (q) {
            return '<div class="qw-i"><div class="qw-c">' + tts(q[0], '<span aria-hidden="true">' + (EM.qw[q[0]] || '❓') + '</span> <b>' + q[0] + '</b>', q[1], '', q[2]) + '<small>' + esc(q[2]) + '</small></div>' + giro(q[4], q[5], esc(q[4])) + '</div>';
          }).join('') + '</div>';
        var tiempos = '<p class="lead-p">3 momentos × 4 formas = 12 tiempos. <b>Continuous</b> = be + -ing · <b>Perfect</b> = have + participio.</p>' +
          '<div class="mapa-t" aria-hidden="true"><span></span><b>Simple</b><b>Continuous</b><b>Perfect</b><b>Perf. cont.</b>' +
          [['Present', ['I work', 'I am working', 'I have worked', 'I have been working']], ['Past', ['I worked', 'I was working', 'I had worked', 'I had been working']], ['Future', ['I will work', 'I will be working', 'I will have worked', 'I will have been working']]].map(function (r) {
            return '<b>' + r[0] + '</b>' + r[1].map(function (x) { return '<span>' + x + '</span>'; }).join('');
          }).join('') + '</div>' +
          '<details class="mas"><summary>¿Cuándo se usa cada tiempo?</summary><div class="tabla-env"><table class="stack"><thead><tr><th scope="col">Tiempo</th><th scope="col">En español</th><th scope="col">Cuándo</th><th scope="col">Estructura</th></tr></thead><tbody>' +
          D.TIEMPOS.map(function (t) { return '<tr><th scope="row">' + tts(t[1], t[1] + pr(prF(t[1])), prF(t[1]), '', t[2]) + '</th><td data-l="Español">' + t[2] + '</td><td data-l="Cuándo">' + t[3] + '</td><td data-l="Estructura"><b>' + esc(t[4]) + '</b></td></tr>'; }).join('') +
          '</tbody></table></div></details>';
        return tip('Toca cada pestaña: verás una parte cada vez. Empieza por <b>1 · Orden</b> y acaba practicando con <b>tus verbos</b>.') +
          pestanas('es', [['1 · Orden', orden1], ['2 · Be · Do · Have', aux], ['3 · Preguntas', preg], ['4 · 12 tiempos', tiempos], ['5 · Tus verbos', conTusVerbos()]]);
      } },
    { id: 'hora', nivel: '2', t: 'Telling the time', s: 'La hora', em: '🕰️', voc: ['hora'],
      html: function () {
        var ej = [[7, 0], [7, 5], [7, 15], [7, 20], [7, 30], [7, 40], [7, 45], [7, 55]];
        return tip('Hasta y media se dice <b>past</b> (y); después, <b>to</b> (menos). 7:45 = <b>quarter to eight</b>.') +
          sub('Mueve el reloj') + '<div class="tarjeta reloj-c"><div id="relojTxt" aria-live="polite">' + relojTexto() + '</div>' + relojSVG(reloj.h, reloj.m, true) +
          '<div class="r-bt"><button type="button" class="pill" data-reloj="-60">−1 h</button><button type="button" class="pill" data-reloj="-5">−5 min</button><button type="button" class="pill" data-reloj="5">+5 min</button><button type="button" class="pill" data-reloj="60">+1 h</button>' +
          '<button type="button" class="pill" data-reloj="azar" aria-label="Hora al azar">' + ico('i-azar') + '</button></div><p class="muted peq">👆 Arrastra la aguja larga (minutos) o la corta (horas).</p></div>' +
          sub('Las horas de un vistazo') + tiles(ej.map(function (x) { return tile(relojSVG(x[0], x[1]) + '<b>' + horaDig(x[0], x[1]) + '</b>', 'It\'s ' + horaEN(x[0], x[1]) + '.', horaES(x[0], x[1]) + '.'); })) +
          sub('Preguntar y decir la hora') + tiles([['❓', 'What time is it?', '¿Qué hora es?'], ['🕖', 'It\'s seven forty-five.', 'Son las siete cuarenta y cinco.'], ['🌅', 'at 9 am', 'a las 9 de la mañana'], ['🌙', 'at 9 pm', 'a las 9 de la noche'],
            ['⏰', 'What time do you get up?', '¿A qué hora te levantas?'], ['🕘', 'The meeting is at half past nine.', 'La reunión es a las nueve y media.']].map(function (x) { return tile(tEm(x[0], x[1]), x[1], x[2]); }));
      } },
    { id: 'modales', nivel: '2', t: 'Modal verbs', s: 'Can · could · may · might · should · must', em: '🔑', voc: ['modal'],
      html: function () {
        return tip('Después de un modal, el verbo va <b>sin to</b> y sin -s: <b>she can swim</b>. Para preguntar, el modal va delante: <b>Can you…?</b>') +
          sub('Cada modal en una carta') + '<p class="muted peq">Toca cada carta: para qué sirve, un ejemplo y la negativa.</p><div class="cgs peq">' + D.MODALES.map(function (m) {
            return cartaG('<span class="em" aria-hidden="true">' + MOD_EM[m[0]] + '</span><b>' + m[0] + '</b>' + pr(m[1]) + '<small>' + esc(m[2]) + '</small>',
              '<span class="tipo">' + esc(m[3]) + '</span>' + fr(m[4], m[5]) + '<p class="cg-neg">Negativa: <b>' + esc(m[6]) + '</b></p>', m[0]);
          }).join('') + '</div>' +
          sub('Las dos pirámides') + '<p class="muted peq">Arriba lo más fuerte. Toca cada piso para ver el ejemplo.</p><div class="piras">' +
          piramide(D.MODAL_ESCALA.seguridad, '🎯 ¿Cómo de seguro estás?') + piramide(D.MODAL_ESCALA.obligacion, '📏 ¿Cómo de obligatorio es?') + '</div>' +
          '<p class="tip"><b>Cuidado:</b> <b>don\'t have to</b> = no hace falta · <b>mustn\'t</b> = está prohibido.</p>' +
          irVerbos('modales', 'Los modales con tus verbos');
      } },
    { id: 'irregulares', nivel: '3', t: 'Regular & irregular verbs', s: 'El pasado: -ed y los irregulares', em: '🔀', voc: ['irr'],
      html: function () {
        var irr = VERBOS.filter(function (v) { return v.irr; }), ejR = function (cl) { return REGULARES.filter(function (v) { return reglaEd(v.base, formas(v.base).past)[0] === cl; }).slice(0, 4); };
        var son = function (s) { return REGULARES.filter(function (v) { return sonidoEd(v.base) === s; }).slice(0, 3); };
        var slides = [['+ed', 'c1', 'La mayoría'], ['+d', 'c2', 'Acaba en -e'], ['y → ied', 'c3', 'Consonante + y'], ['dobla + ed', 'c4', 'Corto: vocal + consonante']].map(function (r, i) {
          return '<div class="regla-s ' + r[1] + '"><p class="rs-n">Regla ' + (i + 1) + ' de 4</p><p class="rs-r">' + r[0] + '</p><p class="rs-d">' + r[2] + '</p><div class="chips">' + ejR(r[0]).map(function (v) {
            var p = formas(v.base).past; return tts(v.base + ', ' + p, '<b>' + v.base + ' → ' + p + '</b><small class="sig">' + esc(v.es) + '</small>', prF(v.base + ' ' + p), 'chip', v.es); }).join('') + '</div></div>';
        });
        slides.push('<div class="regla-s c5"><p class="rs-n">¿Cómo suena la -ed?</p><div class="sonidos">' + [['t', '/t/', 'tras p, k, s, sh, ch, f'], ['d', '/d/', 'tras el resto'], ['id', '/id/', 'tras t o d']].map(function (s) {
          return '<div class="son son-' + s[0] + '"><p class="son-s">' + s[1] + '</p><small>' + s[2] + '</small><div class="chips">' + son(s[0]).map(function (v) { var p = formas(v.base).past; return tts(p, '<b>' + p + '</b>', prF(p), 'chip', v.es); }).join('') + '</div></div>';
        }).join('') + '</div></div>');
        return tip('<b>Regular</b>: pasado con <b>-ed</b> (work → worked). <b>Irregular</b>: hay que aprenderlos (go → went → gone).') +
          sub('Regulares: cómo se construye el -ed') + carrusel('ed', slides) +
          sub('Juego del -ed') + juego('rv') +
          sub('Irregulares, agrupados por cómo cambian') + PISTA_GIRO +
          [['AAA', 'Las tres iguales', 'No cambian nunca.'], ['ABB', 'Pasado = participio', 'Aprendes dos formas.'], ['ABA', 'Base = participio', 'Vuelven a la base.'], ['ABC', 'Las tres distintas', 'Hay que memorizarlas.']].map(function (g) {
            var l = irr.filter(function (v) { return patron(v) === g[0]; });
            return l.length ? '<details class="patron"' + (g[0] === 'AAA' ? ' open' : '') + '><summary><span class="pat">' + g[0] + '</span><span><b>' + g[1] + '</b><small>' + g[2] + '</small></span><span class="muted">' + l.length + '</span></summary><div class="pat-l">' +
              l.map(function (v) { var t = v.base + ', ' + primera(v.past) + ', ' + primera(v.part); return giro(t, v.es, '<span class="em" aria-hidden="true">' + v.em + '</span> <b>' + v.base + '</b> · ' + esc(v.past) + ' · ' + esc(v.part)); }).join('') + '</div></details>' : '';
          }).join('');
      } },
    { id: 'comparativos', nivel: '3', t: 'Comparatives & superlatives', s: 'Más… que · el más… · tan… como', em: '🏆', voc: ['adj'],
      html: function () {
        var reglas = [['c1', 'Corto (1 sílaba)', '+er · the +est', 'tall, taller, the tallest'], ['c2', 'Vocal + consonante', 'dobla la última', 'big, bigger, the biggest'], ['c3', 'Acaba en -y', 'y → ier · iest', 'easy, easier, the easiest'],
          ['c4', 'Largo (2+ sílabas)', 'more · the most', 'expensive, more expensive, the most expensive'], ['c5', 'Irregulares', 'de memoria', 'good, better, the best']].map(function (r, i) {
          return '<div class="regla-s ' + r[0] + '"><p class="rs-n">Regla ' + (i + 1) + ' de 5</p><p class="rs-r">' + r[2] + '</p><p class="rs-d">' + r[1] + '</p>' + tts(r[3], '<span class="rs-e">' + esc(r[3]).replace(/, /g, ' → ') + '</span>', prF(r[3]), 'bloque', r[1]) + '</div>';
        });
        reglas.push('<div class="regla-s c4"><p class="rs-n">Y si son iguales</p><p class="rs-r">as … as</p><p class="rs-d">tan … como</p>' + fr('Anna is as tall as Tom.', 'Anna es tan alta como Tom.') + fr('The bus is not as fast as the train.', 'El autobús no es tan rápido como el tren.') + '</div>');
        return tip('Tres escalones: <b>tall</b> → <b>taller than</b> (más… que) → <b>the tallest</b> (el más…). Si son iguales: <b>as tall as</b>.') +
          sub('El podio: elige un adjetivo') + '<div class="tarjeta" id="podioBox">' + podioHtml() + '</div>' +
          sub('Las reglas, una a una') + carrusel('comp', reglas) +
          sub('Juego: ¿quién gana?') + juego('comp');
      } },
    { id: 'condicionales', nivel: '4', t: 'Conditionals', s: 'Zero, first, second, third y mixed', em: '🔀', voc: [],
      html: function () {
        var cartas = D.COND.map(function (c) {
          var r = D.COND_REAL[c[0]], v = COND_VIS[c[0]], e = c[3].split(', '), x = c[4].split(', ');
          return '<article class="cond-c grande"><p class="cond-em" aria-hidden="true">' + v[0] + '</p><header><b>' + esc(c[1]) + '</b><small>' + esc(v[2]) + '</small></header>' +
            '<div class="real"><span>¿Real?</span><div class="esc-barra"><span style="width:' + Math.max(r[0], 2) + '%"></span></div><small>' + r[1] + '</small></div>' +
            '<div class="cond-partes"><div class="cp-if"><small>Condición</small><b>' + esc(e[0]) + '</b><span>' + esc(x[0]) + ',</span></div>' +
            '<div class="cp-res"><small>Resultado</small><b>' + esc(e[1]) + '</b><span>' + esc(x[1]) + '</span></div></div>' + fr(c[4], c[5]) + '</article>';
        });
        return tip('Cuanto más <b>imaginario</b>, más atrás va el verbo: <b>rains → rained → had rained</b>.') +
          sub('Elige una situación') + '<div class="tarjeta" id="escBox">' + escaleraHtml() + '</div>' +
          sub('Juego: elige el final') + juego('cond') +
          sub('Cada condicional en su carta') + carrusel('cond', cartas, 1) +
          '<details class="mas"><summary>Más formas: unless, as long as…</summary>' +
          tiles(D.COND_EXTRA.map(function (x) { return tile('<span class="t-em" aria-hidden="true">🔗</span><b>' + esc(x[0]) + '</b><small class="muted">' + esc(x[2]) + '</small>', x[3], x[4]); })) + '</details>';
      } },
    { id: 'numeros', nivel: '1', t: 'Numbers', s: 'Calculadora en inglés: números, años, decimales y cuentas', em: '🔢', voc: ['num'],
      html: function () {
        return tip('<b>thirTEEN</b> (zertíin) se acentúa al final; <b>THIRty</b> (zérti), al principio. Los decimales se dicen con <b>point</b>: 3.5 = three point five.') +
          sub('Calculadora que habla inglés') + '<div class="tarjeta calc"><div id="calcOut" aria-live="polite">' + calcHtml() + '</div><div class="calc-t">' +
          TECLAS.map(function (k) { return '<button type="button" class="tecla' + (OPS[k] || k === '=' ? ' op-k' : k === 'C' || k === '⌫' ? ' fn-k' : '') + (k === '0' ? ' cero' : '') + (k === '=' ? ' igual' : '') + '" data-tecla="' + k + '" aria-label="' + ({ '⌫': 'Borrar', C: 'Borrar todo', '−': 'menos', '×': 'por', '÷': 'entre', '+': 'más', '=': 'igual' }[k] || k) + '">' + k + '</button>'; }).join('') +
          '</div></div><p class="muted peq">Prueba con:</p><div class="chips">' + EJ_CALC.map(function (x) { return '<button type="button" class="chip-b" data-calc-ej="' + x[1] + '"><b>' + esc(x[0]) + '</b></button>'; }).join('') + '</div>' +
          '<p class="tip">Los <b>años</b> se leen de dos en dos: 1995 = nineteen ninety-five. Los <b>miles</b> llevan coma (1,250) y los <b>decimales</b>, punto (0.5).</p>';
      } },
    { id: 'makedo', nivel: '2', t: 'Make vs Do', s: '¿Hacer con make o con do?', em: '⚒️', voc: ['makedo'],
      html: function () {
        return tip('Hazte una pregunta: <b>¿al final hay algo nuevo que antes no existía?</b> → MAKE. <b>¿Es una tarea o actividad?</b> → DO.') +
          '<div class="md-clave"><div class="md-make"><span aria-hidden="true">🛠️</span><b>MAKE</b><small>crear, producir → hay un resultado nuevo</small><i>make a cake 🎂</i></div>' +
          '<div class="md-do"><span aria-hidden="true">✅</span><b>DO</b><small>realizar una tarea o actividad</small><i>do the dishes 🍽️</i></div></div>' +
          sub('Por familias') + '<div class="dos-col">' + mdCol('make', D.MAKE, 'MAKE', 'crear algo') + mdCol('do', D.DO, 'DO', 'hacer una tarea') + '</div>' +
          sub('Juego: ¿make o do?') + juego('md');
      } },
    { id: 'familias', nivel: '3', t: 'Phrasal verbs', s: 'Elige un verbo y construye: get up, take off, look for…', em: '🧩', voc: ['phrasal'],
      html: function () {
        return tip('Verbo + partícula = <b>un significado nuevo</b>: <b>get</b> (conseguir) + <b>up</b> = <b>get up</b> (levantarse). Apréndelos enteros.') +
          '<div class="tarjeta" id="famBox">' + famHtml() + '</div>';
      } },
    { id: 'conectores', nivel: '3', t: 'Connectors & linking words', s: 'Une y ordena tus ideas en una respuesta', em: '🔗', voc: ['conectores'],
      html: function () {
        return tip('Una buena respuesta tiene 6 pasos: <b>opina, da la razón, pon un ejemplo, añade, contrasta y concluye</b>. Cada paso tiene sus conectores.') +
          irA([['x-resp', '1 · Construye tu respuesta'], ['x-func', '2 · Conectores por función'], ['x-juego', '3 · Juego']]) +
          secc('x-resp', 1, 'Construye tu respuesta') + '<p class="muted peq">Elige un tema y toca otro conector en cada paso: la respuesta cambia.</p><div class="tarjeta" id="respBox">' + respHtml() + '</div>' +
          secc('x-func', 2, '¿Para qué lo quieres?') + '<div id="funcBox">' + conecHtml() + '</div>' +
          '<div id="x-juego">' + sub('Juego: ¿qué conector encaja?') + juego('cx') + '</div>';
      } },
    { id: 'wish', nivel: '4', t: 'I wish / If only', s: 'Deseos y lamentos (ojalá)', em: '🌠', voc: [],
      html: function () {
        var EMW = ['⏰', '📏', '🌧️', '🗣️', '📚', '🙉', '😫', '🎄'];
        return tip('<b>wish</b> siempre mira «un paso atrás»: para hoy usas pasado (I wish I <b>had</b>), para ayer usas had + participio (I wish I <b>had had</b>).') +
          '<div class="wish-mapa"><div><span aria-hidden="true">🙂</span><small>Quieres cambiar…</small><b>el presente</b><span>wish + pasado</span></div><div><span aria-hidden="true">😔</span><small>Lamentas…</small><b>el pasado</b><span>wish + had + participio</span></div><div><span aria-hidden="true">😤</span><small>Te molesta…</small><b>lo que hace otro</b><span>wish + would</span></div></div>' +
          '<p class="muted peq">Toca cada carta para ver los ejemplos.</p><div class="cgs">' + D.WISH_GRAM.map(function (w, i) {
            return cartaG('<span class="em" aria-hidden="true">' + EMW[i] + '</span><b>' + esc(w[0]) + '</b><small>' + esc(w[1]) + '</small>',
              '<span class="tipo">' + esc(w[0]) + '</span>' + w[2].map(function (x) { return fr(x[0], x[1]); }).join('') + (w[3] ? '<p class="cuidado">⚠️ ' + esc(w[3]) + '</p>' : ''), w[0]);
          }).join('') + '</div>';
      } },
    { id: 'dinero', nivel: '2', t: 'Money & prices', s: 'Dinero y precios', em: '💶', voc: ['dinero'],
      html: function () {
        var ej = [[0, 3, 50], [0, 1, 0], [1, 2, 99], [1, 20, 0], [2, 15, 0], [2, 9, 99]], emP = ['❓', '❓', '💶', '💶', '💳', '💵', '🪙', '😮', '🔖', '🧾'];
        return tip('El precio se dice sin «and» ni «with»: €3.50 = <b>three euros fifty</b>.') +
          sub('¿Cómo se dice este precio?') + tiles(ej.map(function (x) { return tile('<span class="t-big">' + dineroDig(x[0], x[1], x[2]) + '</span>', dineroEN(x[0], x[1], x[2]), dineroES(x[0], x[1], x[2])); })) +
          sub('Frases para pagar') + tiles(D.DINERO.map(function (x, i) { return tile(tEm(emP[i], x[0]), x[0], x[1]); }));
      } },
    { id: 'inonat', nivel: '2', t: 'In · On · At', s: 'Preposiciones de tiempo y lugar', em: '📍', voc: ['inonat'],
      html: function () {
        return tip('De lo general a lo exacto: <b>IN → ON → AT</b>. Toca cada uno para verlo paso a paso.') + '<div class="piramide" aria-hidden="true"><span>IN · general</span><span>ON · intermedio</span><span>AT · exacto</span></div>' +
          D.INONAT.map(function (p, k) {
            var chip = function (x) { return tts(x[0], '<b>' + esc(x[0]) + '</b>' + pr(prF(x[0])) + '<small class="sig">' + esc(x[1]) + '</small>', prF(x[0]), 'chip', x[1]); };
            return '<article class="prep"><button type="button" class="prep-p prep-b" data-seq-io="' + k + '" aria-label="Ver ' + p.p + ' paso a paso"><b>' + p.p + '</b><small>' + esc(p.es) + '</small><span class="ver">▶ Ver paso a paso</span></button><div>' +
              '<p class="prep-l">⏱ Tiempo · ' + p.tiempo + '</p><div class="chips">' + p.te.map(chip).join('') + '</div>' +
              '<p class="prep-l">📍 Lugar · ' + p.lugar + '</p><div class="chips">' + p.le.map(chip).join('') + '</div></div></article>';
          }).join('');
      } },
    { id: 'direcciones', nivel: '2', t: 'Directions', s: 'Pedir y dar direcciones', em: '🧭', voc: ['dir'],
      html: function () {
        return tip('Pregunta con <b>Excuse me…</b>; responde con el verbo solo: <b>Go straight on. Turn left. Take the second street.</b>') +
          sub('El mapa: toca un sitio') + '<div class="tarjeta">' + '<div id="dirMapa">' + mapaGrande() + '</div><div id="dirInfo" aria-live="polite">' + dirInfo() + '</div></div>' +
          sub('Llévame de un sitio a otro') + '<div class="tarjeta" id="dirRuta">' + rutaHtml() + '</div>' +
          sub('Dar indicaciones') + tiles(D.DIR_DAR.map(function (x, i) { return tile(tEm(EM.dirDar[i] || '➡️', x[0]), x[0], x[1]); })) +
          sub('Pedir indicaciones') + tiles(D.DIR_PREGUNTAR.map(function (x) { return tile(tEm('🙋', x[0]), x[0], x[1]); }));
      } },
    { id: 'describir', nivel: '3', t: 'Describe a picture', s: 'Photo Speaking Lab: describir cualquier foto', em: '🖼️', voc: ['foto', 'conectores'],
      html: function () {
        var e = D.ESCENAS[escenaSel];
        return tip('<b>Observe · Describe · Think · Speak · Improve.</b> Describe cualquier foto con los mismos 8 pasos. No memorices textos: combina las estructuras.') +
          sub('Practica con una imagen') + '<div class="pills" role="group" aria-label="Elegir imagen">' + D.ESCENAS.map(function (x, i) {
            return '<button type="button" class="pill' + (i === escenaSel ? ' activo' : '') + '" data-escena="' + i + '">' + esc(x.es) + '</button>';
          }).join('') + '</div><div class="tarjeta">' + escenaHtml(e, true) +
          '<ol class="metodo"><li>Mírala con calma.</li><li><b>Descríbela tú primero</b> en voz alta, siguiendo los 8 pasos.</li><li>Mira qué pasos has usado y compara con el modelo.</li><li>Repite el modelo frase a frase.</li></ol>' +
          '<div class="fila-bt">' + (Reco ? '<button type="button" class="pill activo" id="fotoGrabar">' + ico('i-micro') + 'Describir en voz alta</button>' : '') +
          '<button type="button" class="pill" id="fotoVer">Ya lo he intentado: ver el modelo</button></div>' +
          '<div id="fotoRes" aria-live="polite"></div>' +
          '<div id="fotoModelo" hidden>' + sub('Modelo para repetir') + '<ul class="frases">' + frasesEscena(e).map(function (x) { return '<li>' + fr(x[0], x[1]) + '</li>'; }).join('') + '</ul></div></div>' +
          sub('Los 8 pasos') + D.FOTO_PASOS.map(function (p, i) {
            return '<details class="paso-foto"' + (i === 0 ? ' open' : '') + '><summary><span class="paso-n">' + (i + 1) + '</span><span><b>' + esc(p.t) + '</b><small>' + esc(p.es) + '</small></span></summary><ul class="frases">' +
              p.frases.map(function (x) { return '<li>' + fr(x[0], x[1]) + '</li>'; }).join('') + '</ul></details>';
          }).join('') +
          sub('Cinco modelos') + D.FOTO_MODELOS.map(function (m) {
            return '<details class="paso-foto"><summary><span class="em" aria-hidden="true">' + m.em + '</span><span><b>Model · ' + esc(m.t) + '</b><small>Toca cada frase para oírla y decirla</small></span></summary><ul class="frases">' +
              m.frases.map(function (x) { return '<li>' + fr(x[0], x[1]) + '</li>'; }).join('') + '</ul></details>';
          }).join('') +
          sub('Cómo vas a ir subiendo') + '<div class="tabla-env"><table class="stack"><thead><tr><th scope="col">Nivel</th><th scope="col">Qué haces</th><th scope="col">Detalle</th></tr></thead><tbody>' +
          D.FOTO_NIVELES.map(function (n) { return '<tr><th scope="row">' + n[0] + '</th><td data-l="Qué haces"><b>' + n[1] + '</b></td><td data-l="Detalle">' + n[2] + '</td></tr>'; }).join('') + '</tbody></table></div>';
      } },
    { id: 'turismo', nivel: '5', t: 'Travel agent', s: 'Agencia de viajes y turismo', em: '✈️', voc: ['turismo'],
      html: function () { return fichaTrabajo('tur', D.TURISMO_PASOS, D.TURISMO_FRASES, 'Con el cliente, frases cortas y educadas: <b>Would you like…?</b> (¿Le gustaría…?) suena mucho mejor que <b>Do you want…?</b>'); } },
    { id: 'territorio', nivel: '5', t: 'Environment & land planning', s: 'Territorio y medio ambiente', em: '🌍', voc: ['territorio'],
      html: function () { return fichaTrabajo('ter', D.TERRITORIO_PASOS, D.TERRITORIO_FRASES, 'Muchas palabras se parecen al español (<b>environment, biodiversity, infrastructure</b>), pero el acento cae en otra sílaba: fíjate en la tilde.'); } }
  ];
  var ORDEN_F = ['pronombres', 'tiempos', 'numeros', 'hora', 'dinero', 'inonat', 'direcciones', 'makedo', 'modales', 'irregulares', 'familias', 'comparativos', 'conectores', 'describir', 'condicionales', 'wish', 'turismo', 'territorio'];
  var NIVEL_F = { pronombres: '1', tiempos: '1', numeros: '1', irregulares: '3', familias: '3', comparativos: '3', conectores: '3', describir: '3' };
  FICHAS.sort(function (a, b) { return ORDEN_F.indexOf(a.id) - ORDEN_F.indexOf(b.id); });
  FICHAS.forEach(function (f) { if (NIVEL_F[f.id]) f.nivel = NIVEL_F[f.id]; });
  var F = {}; FICHAS.forEach(function (f, i) { f.n = i + 1; F[f.id] = f; });
  function compES(a) { return { good: 'mejor', bad: 'peor', far: 'más lejos' }[a[0]] || 'más ' + a[2].split(' / ')[0]; }
  function supES(a) { return { good: 'el mejor', bad: 'el peor', far: 'el más lejano' }[a[0]] || 'el más ' + a[2].split(' / ')[0]; }

  /* ---------- Ejercicios ---------- */
  var SUJ = [['I', 0, 0, 'yo'], ['You', 0, 1, 'tú'], ['He', 1, 2, 'él'], ['She', 1, 2, 'ella'], ['We', 0, 3, 'nosotros'], ['They', 0, 4, 'ellos'], ['My brother', 1, 2, 'mi hermano']];
  function item(q, ok, malas, o) {
    o = o || {};
    var oir = o.oir;
    if (!oir && q.indexOf('___') >= 0) oir = q.replace('___', ok).replace(/\s*\([^)]*\)/g, '');
    return { q: q, ok: ok, ops: barajar([ok].concat(malas)), ayuda: o.ayuda, oir: oir, es: o.es, audio: o.audio, escena: o.escena, mapa: o.mapa, vis: o.vis };
  }
  var VERBOS_EJ = VERBOS.filter(function (v) { return v.base !== 'be' && v.base !== 'like'; });
  function cercanos(n) {
    var c = [];
    if (n >= 13 && n <= 19) c.push((n - 10) * 10);
    if (n >= 30 && n <= 90 && n % 10 === 0) c.push(n / 10 + 10);
    c.push(n + 1, n > 1 ? n - 1 : n + 2, n + 10, n > 10 ? n - 10 : n + 20);
    var s = String(n);
    if (s.length > 1) c.push(+s.split('').reverse().join(''));
    return unicos(c.filter(function (x) { return x !== n && x >= 0; })).slice(0, 3);
  }
  function numAzar() {
    var t = Math.random();
    return t < .3 ? entre(13, 19) : t < .45 ? entre(3, 9) * 10 : t < .7 ? entre(21, 99) : t < .9 ? entre(101, 999) : entre(1001, 9999);
  }
  var EJ = {
    pronombres: function () {
      if (Math.random() < .6) { var g = genP(); return item(g.q, g.ok, g.ops, { es: g.es, oir: g.oir, ayuda: g.ayuda, vis: g.vis }); }
      var e = azar(D.PRONOMBRES_EJ); return item(e[0], e[1], e[2].filter(function (x) { return x !== e[1]; }), { es: e[3] });
    },
    aux: function () {
      var s = azar(SUJ), v = azar(VERBOS_EJ), f = formas(v.base), tipo = entre(0, 3), ve = verboES(v.base), sm = s[0] === 'I' ? 'I' : s[0].toLowerCase();
      if (tipo === 0) return item(s[0] + ' ___ every day. (' + v.es + ')', s[1] ? f.s3 : v.base, [s[1] ? v.base : f.s3, f.ing], { ayuda: s[1] ? 'He / she / it → verbo + s' : 'I, you, we, they → verbo sin s', es: cap(s[3] + ' ' + simple(ve, s[2], 'pres')) + ' todos los días.' });
      if (tipo === 1) return item('___ ' + sm + ' ' + v.base + '? (' + v.es + ')', s[1] ? 'Does' : 'Do', [s[1] ? 'Do' : 'Does', s[2] === 0 ? 'Am' : s[1] ? 'Is' : 'Are'], { ayuda: 'Pregunta en presente: Do / Does + sujeto + verbo', es: '¿' + cap(s[3] + ' ' + simple(ve, s[2], 'pres')) + '?' });
      if (tipo === 2) return item(s[0] + ' ___ a car. (tener)', s[1] ? 'has' : 'have', [s[1] ? 'have' : 'has', s[2] === 0 ? 'am' : s[1] ? 'is' : 'are'], { ayuda: 'He / she / it → has', es: cap(s[3] + ' ' + simple(verboES('have'), s[2], 'pres')) + ' un coche.' });
      var be = s[2] === 0 ? 'am' : s[1] ? 'is' : 'are';
      return item(s[0] + ' ___ tired. (estar)', be, otros(['am', 'is', 'are'], be, 2), { ayuda: 'I am · he / she / it is · you / we / they are', es: cap(s[3] + ' ' + AUXES.estar[s[2]]) + ' cansado.' });
    },
    numeros: function () {
      var z = Math.random();
      if (z < .25) {
        var a = entre(2, 20), b = entre(2, 12), o = azar(['+', '−', '×']), r = o === '+' ? a + b : o === '−' ? a - b : a * b, ex = a + ' ' + o + ' ' + b + ' = ' + r;
        var en = numEN(a) + ' ' + OPS[o][0] + ' ' + numEN(b) + ' equals ' + decEN(String(r));
        return item('¿Cómo se dice ' + ex + '?', en, Object.keys(OPS).filter(function (k) { return k !== o; }).map(function (k) { return numEN(a) + ' ' + OPS[k][0] + ' ' + numEN(b) + ' equals ' + decEN(String(r)); }), { oir: en, es: numES(a) + ' ' + OPS[o][1] + ' ' + numES(b) + ' es igual a ' + decES(String(r)) });
      }
      if (z < .4) {
        var d = (entre(1, 99) / 10).toFixed(entre(1, 2)), den = decEN(d);
        return item('¿Cómo se dice ' + d + '?', den, unicos([decEN((+d + 1).toFixed(d.split('.')[1].length)), den.replace(' point ', ' and '), numEN(Math.round(+d * 10)) + ' point'].filter(function (x) { return x !== den; })).slice(0, 3), { oir: den, es: decES(d) });
      }
      if (z < .5) {
        var y = entre(1900, 2030), yen = anoEN(y);
        return item('¿Cómo se lee el año ' + y + '?', yen, unicos([numEN(y), anoEN(y + 1), anoEN(y - 10)].filter(function (x) { return x !== yen; })).slice(0, 3), { oir: yen, es: 'el año ' + numES(y) });
      }
      var n = numAzar(), malas = cercanos(n);
      if (Math.random() < .6) return item('🎧 Escucha y elige el número', String(n), malas.map(String), { audio: numEN(n), oir: numEN(n), es: numES(n) });
      return item('¿Cómo se dice ' + n + '?', numEN(n), malas.map(numEN), { oir: numEN(n), es: numES(n) });
    },
    preguntas: function () {
      var e = azar(D.PREGUNTAS_EJ);
      return item(e[0], e[1], otros(D.PREGUNTAS.map(function (q) { return cap(q[0]); }), e[1], 3), { es: e[2] });
    },
    hora: function () {
      var h = entre(1, 12), m = azar([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
      var sig = h % 12 + 1, ant = (h + 10) % 12 + 1;
      var malas = unicos([[h, (60 - m) % 60], [sig, m], [ant, m], [h, (m + 30) % 60]].filter(function (x) { return x[1] !== m || x[0] !== h; }).map(function (x) { return x[0] + ',' + x[1]; })).slice(0, 3)
        .map(function (x) { return x.split(',').map(Number); });
      var es = horaES(h, m) + '.', oir = 'It\'s ' + horaEN(h, m) + '.';
      if (Math.random() < .5) return item('🎧 Escucha y elige la hora', horaDig(h, m), malas.map(function (x) { return horaDig(x[0], x[1]); }), { audio: oir, oir: oir, es: es });
      return item('¿Cómo se dice ' + horaDig(h, m) + '?', horaEN(h, m), unicos(malas.map(function (x) { return horaEN(x[0], x[1]); })).filter(function (x) { return x !== horaEN(h, m); }), { oir: oir, es: es });
    },
    dinero: function () {
      var c = entre(0, 2), u = azar([1, 2, 3, 5, 9, 12, 15, 20, 40, 75]), ct = azar([0, 0, 50, 99, 20, 75]);
      var malas = [[c, u, ct === 50 ? 15 : 50], [c, u === 15 ? 50 : 15, ct], [(c + 1) % 3, u, ct], [c, u + 1, ct]];
      var ok = dineroDig(c, u, ct), en = dineroEN(c, u, ct), es = dineroES(c, u, ct);
      var md = unicos(malas.map(function (x) { return dineroDig(x[0], x[1], x[2]); })).filter(function (x) { return x !== ok; }).slice(0, 3);
      if (Math.random() < .5) return item('🎧 Escucha y elige el precio', ok, md, { audio: en, oir: en, es: es });
      return item('¿Cómo se dice ' + ok + '?', en, unicos(malas.map(function (x) { return dineroEN(x[0], x[1], x[2]); })).filter(function (x) { return x !== en; }).slice(0, 3), { oir: en, es: es });
    },
    inonat: function () { var e = azar(D.INONAT_EJ); return item(e[0], e[1], otros(['in', 'on', 'at'], e[1], 2), { es: e[2] }); },
    makedo: function () {
      if (Math.random() < .3) return deGen(genMD());
      var m = Math.random() < .5, e = azar(m ? D.MAKE : D.DO);
      return item('___ ' + e[0].split(' ').slice(1).join(' ') + ' (' + e[1] + ')', m ? 'make' : 'do', [m ? 'do' : 'make'], { ayuda: m ? 'MAKE: creas algo' : 'DO: cumples una tarea', oir: e[0], es: e[1] });
    },
    irregulares: function () {
      if (Math.random() < .4) return deGen(genRV());
      var v = V[azar(D.IRREGULARES)], pasado = Math.random() < .5, ok = pasado ? v.past : v.part;
      var malas = unicos([v.base + (v.base.slice(-1) === 'e' ? 'd' : 'ed'), pasado ? v.part : v.past, V[azar(D.IRREGULARES)].past].filter(function (x) { return x !== ok; })).slice(0, 3);
      return item((pasado ? 'Pasado' : 'Participio') + ' de «' + v.base + '» (' + v.es + ')', ok, malas, { ayuda: v.base + ' · ' + v.past + ' · ' + v.part, oir: v.base + ', ' + v.past + ', ' + v.part, es: v.es });
    },
    modales: function () {
      if (Math.random() < .3) {
        var esc2 = azar([D.MODAL_ESCALA.seguridad, D.MODAL_ESCALA.obligacion]), x = azar(esc2);
        return item('«' + x[2] + '» — ¿qué modal usas?', x[0], otros(esc2.map(function (y) { return y[0]; }), x[0], 3), { ayuda: x[3], oir: x[3], es: x[4] });
      }
      var e = azar(D.MODALES_EJ), todos = ['can', 'could', 'may', 'might', 'should', 'must', 'can\'t', 'shouldn\'t', 'mustn\'t'], mayus = /^[A-Z]/.test(e[1]);
      return item(e[0], e[1], otros(todos, e[1].toLowerCase(), 3).map(function (x) { return mayus ? cap(x) : x; }), { es: e[2] });
    },
    tiempos: function () {
      var z = Math.random();
      if (z < .25) return EJ.aux();
      if (z < .5) return EJ.preguntas();
      var v = azar(VERBOS), t = azar(D.TIEMPOS), frase = tiempo(v.base, t[0]), es = TRAD.tiempo(v.base, t[0]);
      if (Math.random() < .5) return item('«' + frase + '» — ¿qué tiempo es?', t[1], otros(D.TIEMPOS.map(function (x) { return x[1]; }), t[1], 3), { ayuda: t[2] + ': ' + t[4], oir: frase, es: es });
      return item(t[1] + ' de «' + v.base + '» (' + v.es + ')', frase, otros(D.TIEMPOS.map(function (x) { return tiempo(v.base, x[0]); }), frase, 3), { ayuda: t[2] + ': ' + t[4], oir: frase, es: es });
    },
    phrasal: function () {
      var p = azar(D.PHRASAL);
      if (Math.random() < .5) return item('¿Qué significa «' + p[0] + '»?', p[2], otros(D.PHRASAL.map(function (x) { return x[2]; }), p[2], 3), { oir: p[0], es: p[2] });
      return item('¿Cómo se dice «' + p[2] + '»?', p[0], otros(D.PHRASAL.map(function (x) { return x[0]; }), p[0], 3), { oir: p[0], es: p[2] });
    },
    comparativos: function () {
      if (Math.random() < .4) return deGen(genC());
      if (Math.random() < .55) { var e = azar(D.COMP_EJ); return item(e[0], e[1], e[2], { es: e[3] }); }
      var a = azar(D.ADJ), sup = Math.random() < .5, ok = sup ? a[5] : a[3];
      var mal = sup ? [a[3], 'the ' + (a[3].indexOf('more ') === 0 ? 'more ' + a[0] : a[0] + 'est'), 'the most ' + a[0]] : [a[5].replace('the ', ''), 'more ' + a[0], a[0] + 'er'];
      return item((sup ? 'El más… de «' : 'Más… que de «') + a[0] + '» (' + a[2] + ')', ok, unicos(mal.filter(function (x) { return x !== ok; })).slice(0, 3), { oir: ok, es: sup ? supES(a) : compES(a) });
    },
    very: function () {
      var v = azar(D.VERY);
      return item(v[4] + ' En vez de «' + v[0] + '» di…', v[1], otros(D.VERY.map(function (x) { return x[1]; }), v[1], 3), { oir: v[1], es: v[3] });
    },
    describir: function () {
      var ei = entre(0, D.ESCENAS.length - 1), e = D.ESCENAS[ei], p = azar(D.POSICIONES), s = e[p[0]];
      var oir = p[1] + ' there is ' + s[1] + '.', es = p[2] + ' hay ' + s[2] + '.';
      if (Math.random() < .5) return item('¿Qué hay ' + p[1].toLowerCase() + '? (' + p[2].toLowerCase() + ')', s[1], D.POSICIONES.filter(function (x) { return x !== p; }).map(function (x) { return e[x[0]][1]; }).slice(0, 3), { oir: oir, es: es, escena: ei });
      return item('Where is ' + s[1].replace(/^an? /, 'the ') + '? ' + s[0], p[1], otros(D.POSICIONES.map(function (x) { return x[1]; }), p[1], 3), { oir: oir, es: es, escena: ei });
    },
    conectores: function () {
      if (Math.random() < .5) return deGen(genCx());
      var f = azar(FUNC), w = azar(f.w);
      if (Math.random() < .5) return item(f.em + ' «' + w[0] + '» sirve para…', f.t, otros(FUNC.map(function (x) { return x.t; }), f.t, 3), { ayuda: w[0] + ' = ' + w[2], oir: w[0], es: w[2] });
      var otrosW = FUNC.filter(function (x) { return x !== f; }).map(function (x) { return azar(x.w)[0]; });
      return item(f.em + ' ¿Cuál sirve para ' + f.t.toLowerCase() + '?', w[0], barajar(otrosW).slice(0, 3), { ayuda: w[0] + ' = ' + w[2], oir: w[0], es: w[2] });
    },
    condicionales: function () {
      if (Math.random() < .4) return deGen(genCond());
      var e = azar(D.COND_EJ);
      if (Math.random() < .7) return item(e[0], e[1], e[2], { es: e[3] });
      var tipo = D.COND.filter(function (c) { return c[0] === e[4]; })[0], frase = e[0].replace('___', e[1]);
      return item('«' + frase + '» — ¿qué condicional es?', tipo[1], otros(D.COND.map(function (c) { return c[1]; }), tipo[1], 3), { ayuda: tipo[3], oir: frase, es: e[3] });
    },
    wish: function () { var e = azar(D.WISH_EJ); return item(e[0], e[1], e[2], { es: e[3] }); },
    direcciones: function () {
      var t = Math.random();
      if (t < .2) { var v = azar(D.DIR_VOCAB); return item(v[2] + ' ¿Cómo se dice «' + v[1] + '»?', v[0], otros(D.DIR_VOCAB.map(function (x) { return x[0]; }), v[0], 3), { oir: v[0], es: v[1] }); }
      if (t < .4) { var f = azar(D.DIR_PREGUNTAR.concat(D.DIR_DAR)); return item('¿Cómo se dice «' + f[1] + '»?', f[0], otros(D.DIR_PREGUNTAR.concat(D.DIR_DAR).map(function (x) { return x[0]; }), f[0], 3), { oir: f[0], es: f[1] }); }
      if (t < .6) {
        var ai = entre(0, 5), bi = (ai + entre(1, 5)) % 6, pasos = pasosRuta(ai, bi), giroP = pasos.filter(function (x) { return /turn (left|right)/.test(x[1]); })[0];
        if (giroP) {
          var dch = /right/.test(giroP[1]);
          return item('🗺️ Mira el mapa. Vas de ' + SITIOS[ai].x[1].replace('the ', '') + ' ' + SITIOS[ai].x[0] + ' a ' + SITIOS[bi].x[1].replace('the ', '') + ' ' + SITIOS[bi].x[0] + '. Sales mirando a la calle… ¿hacia dónde giras?',
            'Turn ' + (dch ? 'right' : 'left') + '.', ['Turn ' + (dch ? 'left' : 'right') + '.', 'Go back.'], { oir: giroP[1], es: giroP[2], mapa: true });
        }
      }
      /* Mapa: una frase verdadera y tres falsas */
      var a = azar(SITIOS);
      var frase = function (r, b, c) {
        if (r === 'next') return ['next to ' + b.x[1], 'al lado ' + deES(b.x[2]), a.f === b.f && Math.abs(a.c - b.c) === 1];
        if (r === 'opp') return ['opposite ' + b.x[1], 'enfrente ' + deES(b.x[2]), a.f !== b.f && a.c === b.c];
        return ['between ' + b.x[1] + ' and ' + c.x[1], 'entre ' + b.x[2] + ' y ' + c.x[2], a.c === 1 && b.f === a.f && c.f === a.f && b.c !== c.c && b !== a && c !== a];
      };
      var cand = [];
      SITIOS.forEach(function (b) { if (b !== a) { cand.push(frase('next', b)); cand.push(frase('opp', b)); } });
      var mismos = SITIOS.filter(function (s) { return s.f === a.f && s !== a; });
      if (a.c === 1) cand.push(frase('bet', mismos[0], mismos[1]));
      var otraFila = SITIOS.filter(function (s) { return s.f !== a.f; });
      cand.push(frase('bet', otraFila[0], otraFila[2]));
      var verdad = azar(cand.filter(function (x) { return x[2]; })), falsas = barajar(cand.filter(function (x) { return !x[2]; })).slice(0, 3);
      var nombre = a.x[1].replace('the ', ''), esN = a.x[2];
      return item('🗺️ Mira el mapa. Where is the ' + nombre + '? ' + a.x[0], 'It\'s ' + verdad[0] + '.', falsas.map(function (x) { return 'It\'s ' + x[0] + '.'; }),
        { oir: 'The ' + nombre + ' is ' + verdad[0] + '.', es: cap(esN) + ' está ' + verdad[1] + '.', mapa: true });
    },
    familias: function () {
      if (Math.random() < .3) return EJ.phrasal();
      var f = azar(D.FAMILIAS), c = azar(f.c), ej = c[2], oir = limpiaEj(ej), t = Math.random();
      var verbo = ej.match(/\{(\w+)\}/), part = ej.match(/\[(\w+)\]/);
      if (t < .4 && verbo) {
        var w = verbo[1], mayus = /^[A-Z]/.test(w), fo = formas(f.v), clave = ['base', 's3', 'p1', 'ing'].filter(function (k) { return fo[k] === w.toLowerCase(); })[0] || 'base';
        var malas = otros(D.FAMILIAS.map(function (x) { return formas(x.v)[clave]; }), w.toLowerCase(), 2).map(function (x) { return mayus ? cap(x) : x; });
        return item(ej.replace(verbo[0], '___').replace(/[\[\]]/g, '') + ' (' + c[1] + ')', w, malas, { ayuda: c[0] + ' = ' + c[1], oir: oir, es: c[3] });
      }
      if (t < .75 && part) {
        var parts = ['up', 'off', 'on', 'out', 'back', 'down', 'in', 'over', 'away', 'for', 'after', 'into', 'across', 'ahead'];
        return item(ej.replace(part[0], '___').replace(/[{}]/g, '') + ' (' + c[1] + ')', part[1], otros(parts, part[1], 2), { ayuda: c[0] + ' = ' + c[1], oir: oir, es: c[3] });
      }
      var todos = f.c.length >= 4 ? f.c : f.c.concat(D.FAMILIAS[(D.FAMILIAS.indexOf(f) + 1) % D.FAMILIAS.length].c);
      return item('¿Qué significa «' + c[0] + '»?', c[1], otros(todos.map(function (x) { return x[1]; }), c[1], 3), { oir: oir, es: c[3] });
    },
    turismo: function () { return ejTrabajo(D.TURISMO, D.TURISMO_FRASES, D.TURISMO_PASOS); },
    territorio: function () { return ejTrabajo(D.TERRITORIO, D.TERRITORIO_FRASES, D.TERRITORIO_PASOS); }
  };
  function ejTrabajo(palabras, frases, pasos) {
    var t = Math.random();
    if (t < .3) { var p = azar(palabras); return item('¿Qué significa «' + p[0] + '»? ' + p[3], p[2], otros(palabras.map(function (x) { return x[2]; }), p[2], 3), { oir: p[0], es: p[2] }); }
    if (t < .55) { var q = azar(palabras); return item('¿Cómo se dice «' + q[2] + '»? ' + q[3], q[0], otros(palabras.map(function (x) { return x[0]; }), q[0], 3), { oir: q[0], es: q[2] }); }
    if (t < .75) {
      var ps = azar(pasos), fp = azar(ps.f);
      return item('¿En qué paso dirías «' + fp[0] + '»?', ps.em + ' ' + ps.t, otros(pasos.map(function (x) { return x.em + ' ' + x.t; }), ps.em + ' ' + ps.t, 3), { oir: fp[0], es: fp[1] });
    }
    var todas = frases.concat(pasos.reduce(function (a, x) { return a.concat(x.f); }, [])), f = azar(todas);
    return item('¿Cómo se dice «' + f[1] + '»?', f[0], otros(todas.map(function (x) { return x[0]; }), f[0], 3), { oir: f[0], es: f[1] });
  }

  var quiz = null, RONDA = 10;
  function nuevoQuiz(id) {
    if (id === 'fallos') {
      quiz = { id: id, items: barajar(est.fallos).slice(0, RONDA).map(function (x) { return Object.assign({}, x, { ops: barajar(x.ops) }); }), i: 0, bien: 0, resp: null };
      return;
    }
    var vistos = {}, items = [], intentos = 0;
    while (items.length < RONDA && intentos < 200) {
      var it = EJ[id](); intentos++;
      if (vistos[it.q + it.ok] && intentos < 150) continue;
      vistos[it.q + it.ok] = 1; items.push(it);
    }
    quiz = { id: id, items: items, i: 0, bien: 0, resp: null };
  }
  function quizHtml() {
    if (!quiz) return '<button type="button" class="cta" data-quiz="empezar">Empezar · ' + RONDA + ' preguntas' + ico('i-flecha') + '</button>';
    var total = quiz.items.length;
    if (quiz.i >= total) {
      var nota = quiz.bien;
      if (quiz.id === 'fallos') return '<div class="q-fin"><p class="em-grande" aria-hidden="true">🧹</p><p><b>' + nota + ' de ' + total + '</b> corregidos. ' + (est.fallos.length ? 'Te quedan ' + est.fallos.length + ' fallos por repasar.' : '¡No te queda ningún fallo!') + '</p></div>';
      return '<div class="q-fin"><p class="em-grande" aria-hidden="true">' + (nota >= 8 ? '🏆' : nota >= 5 ? '👍' : '💪') + '</p><p><b>' + nota + ' de ' + total + '</b> bien' + (nota >= 8 ? ' · ¡ficha superada!' : ' · con 8 la superas') + '</p>' +
        '<button type="button" class="cta" data-quiz="empezar">Otra ronda' + ico('i-flecha') + '</button></div>';
    }
    var it = quiz.items[quiz.i], r = quiz.resp;
    return '<div class="q"><p class="q-num">' + (quiz.i + 1) + ' / ' + total + '</p>' +
      (it.escena !== undefined ? escenaHtml(D.ESCENAS[it.escena], false) : '') + (it.mapa ? mapaDir() : '') + (it.vis ? '<div class="jp-vis">' + it.vis + '</div>' : '') +
      '<p class="q-txt">' + esc(it.q) + '</p>' +
      (it.audio ? '<button type="button" class="pill" data-audio="' + esc(it.audio) + '">' + ico('i-altavoz') + 'Escuchar otra vez</button>' : '') +
      '<div class="q-ops">' + it.ops.map(function (o) {
        var cl = r === null ? '' : o === it.ok ? ' ok' : o === r ? ' ko' : ' apagada';
        return '<button type="button" class="op' + cl + '" data-op="' + esc(o) + '"' + (r !== null ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('') + '</div>' +
      (r !== null ? '<p class="q-res ' + (r === it.ok ? 'ok' : 'ko') + '">' + (r === it.ok ? '¡Bien!' : 'Era: <b>' + esc(it.ok) + '</b>') + (it.ayuda ? '<small>' + esc(it.ayuda) + '</small>' : '') + '</p>' +
        (it.oir ? '<div class="q-oir">' + fr(it.oir, it.es, ico('i-altavoz') + '<span>' + esc(it.oir) + '</span>') + '</div>' : '') +
        '<button type="button" class="cta" data-quiz="siguiente">' + (quiz.i + 1 < total ? 'Siguiente' : 'Ver resultado') + ico('i-flecha') + '</button>' : '') + '</div>';
  }
  function pintarQuiz() {
    var q = document.getElementById('quiz');
    if (!q) return;
    q.innerHTML = quizHtml();
    var it = quiz && quiz.items[quiz.i];
    if (it && it.audio && quiz.resp === null) decir(it.audio);
  }

  /* ---------- Vistas ---------- */
  var VISTAS = {};
  function notaHtml(id) {
    var n = est.notas[id];
    return n === undefined ? '' : '<span class="nota-f' + (n >= 8 ? ' ok' : '') + '">' + (n >= 8 ? '✓ ' : '') + n + '/10</span>';
  }
  VISTAS.fichas = function () {
    return cabecera('Fichas', 'Van de lo más básico a lo más difícil. Supera cada ficha con 8 de 10 en su ejercicio.') +
      NIVELES.map(function (nv) {
        var lista = FICHAS.filter(function (f) { return f.nivel === nv[0]; });
        var ok = lista.filter(function (f) { return est.notas[f.id] >= 8; }).length;
        return '<section class="nivel"><header><h2>' + nv[1] + ' <small>' + nv[2] + '</small></h2><span class="muted">' + ok + ' de ' + lista.length + '</span></header>' +
          '<div class="barra"><span style="width:' + Math.round(ok / lista.length * 100) + '%"></span></div><div class="cuadros">' +
          lista.map(function (f) {
            var n = est.notas[f.id];
            return '<a class="cuadro' + (n >= 8 ? ' ok' : n !== undefined ? ' medio' : '') + '" href="#ficha-' + f.id + '"><span class="num">' + f.n + '</span>' + notaHtml(f.id) +
              '<span class="em" aria-hidden="true">' + f.em + '</span><b>' + esc(f.t) + '</b><small>' + esc(f.s) + '</small></a>';
          }).join('') + '</div></section>';
      }).join('');
  };
  VISTAS.ficha = function (id) {
    var f = F[id];
    if (!f) return null;
    var ant = FICHAS[f.n - 2], sig = FICHAS[f.n], nv = NIVELES.filter(function (x) { return x[0] === f.nivel; })[0];
    if (!quiz || quiz.id !== id) quiz = null;
    var cont = f.html(), m = cont.match(/^<p class="tip">[\s\S]*?<\/p>/), truco = m ? m[0] : '';
    return volver('#fichas', 'Fichas') + '<p class="ficha-num">Ficha ' + f.n + ' de ' + FICHAS.length + ' · ' + nv[1] + '</p>' + cabecera(f.t, esc(f.s)) +
      '<details class="expl"><summary><span class="paso-n">1</span><span><b>Explicación</b><small>Toca para abrirla</small></span></summary><div class="expl-c"><p>' + EXPL[f.id] + '</p>' + truco + '</div></details>' +
      '<h2 class="sub sec"><span class="paso-n">2</span>Aprende</h2>' + f.voc.map(cajaVoc).join('') + cont.slice(truco.length) +
      '<h2 class="sub sec"><span class="paso-n">3</span>Ejercicios</h2><div id="quiz" class="tarjeta" aria-live="polite">' + quizHtml() + '</div>' +
      '<nav class="pasos" aria-label="Otras fichas">' +
        (ant ? '<a href="#ficha-' + ant.id + '">' + ico('i-atras') + '<span><small>Anterior</small>' + esc(ant.t) + '</span></a>' : '<span></span>') +
        (sig ? '<a class="sig" href="#ficha-' + sig.id + '"><span><small>Siguiente</small>' + esc(sig.t) + '</span>' + ico('i-flecha') + '</a>' : '<span></span>') +
      '</nav>';
  };

  /* ---------- Repaso espaciado (todas las cartas de Vocabulario) ---------- */
  var INTERVALOS = [0, 1, 3, 7, 14, 30], NUEVAS_DIA = 6, REPASO_MAX = 12;
  var ORDEN_NUEVAS = ['v1', 'turismo', 'qw', 'territorio', 'v2', 'num', 'dir', 'v3', 'hora', 'dinero', 'v4', 'inonat', 'makedo', 'v5', 'modal', 'adj', 'phrasal', 'very', 'conectores', 'foto'];
  function hoyStr(mas) { var d = new Date(); d.setHours(12, 0, 0, 0); if (mas) d.setDate(d.getDate() + mas); return d.toISOString().slice(0, 10); }
  function diaHoy() {
    if (!est.dia || est.dia.f !== hoyStr()) est.dia = { f: hoyStr(), pasos: {}, nuevas: 0 };
    return est.dia;
  }
  function responder(c, sabe) {
    var k = est.caja[c.key];
    if (!k) { diaHoy().nuevas++; k = { b: 0 }; }
    k.b = sabe ? Math.min(k.b + 1, INTERVALOS.length - 1) : 0;
    k.d = hoyStr(sabe ? INTERVALOS[k.b] : 0);
    est.caja[c.key] = k;
    est.sabe[c.key] = sabe;
  }
  function deckHoy() {
    var h = hoyStr();
    var toca = TODAS.filter(function (c) { var k = est.caja[c.key]; return k && k.d <= h; }).slice(0, REPASO_MAX);
    var quedan = NUEVAS_DIA - diaHoy().nuevas, nuevas = [], pos = {}, vuelta = 0;
    while (quedan > 0 && vuelta < 60) {
      ORDEN_NUEVAS.forEach(function (gid) {
        if (quedan <= 0) return;
        var l = G[gid].cartas, i = pos[gid] || 0;
        while (i < l.length && (est.caja[l[i].key] || est.sabe[l[i].key])) i++;
        if (i < l.length) { nuevas.push(l[i]); quedan--; }
        pos[gid] = i + 1;
      });
      vuelta++;
    }
    var deck = barajar(toca).concat(nuevas);
    /* Si no toca nada, un repaso extra con cartas ya vistas: siempre hay algo que hacer */
    if (!deck.length) deck = barajar(TODAS.filter(function (c) { return est.caja[c.key]; })).slice(0, 8);
    return deck;
  }
  var PASOS = ['repaso', 'ficha', 'frase'];
  function marcarPaso(p) {
    var d = diaHoy();
    if (d.pasos[p]) return;
    d.pasos[p] = true;
    if (PASOS.every(function (x) { return d.pasos[x]; })) {
      d.prev = { racha: est.racha, ultimo: est.ultimo, dias: est.dias || 0 };
      d.completo = true;
      est.racha = est.ultimo === hoyStr(-1) ? est.racha + 1 : 1;
      est.ultimo = hoyStr();
      est.dias = (est.dias || 0) + 1;
    }
    guardar();
    var el = document.getElementById('paso-' + p);
    if (el) el.classList.add('hecho');
  }
  /* Por si se marca algo sin querer */
  function desmarcarPaso(p) {
    var d = diaHoy();
    if (!d.pasos[p]) return;
    d.pasos[p] = false;
    if (d.completo && d.prev) { est.racha = d.prev.racha; est.ultimo = d.prev.ultimo; est.dias = d.prev.dias; d.completo = false; }
    guardar();
  }
  function rachaActual() { return est.ultimo === hoyStr() || est.ultimo === hoyStr(-1) ? est.racha : 0; }
  var FRASES_DIA = D.TURISMO_FRASES.concat(D.TERRITORIO_FRASES, D.DINERO, D.DESCRIBIR.slice(9));
  function diaDelAno() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }
  function fraseDia() { return FRASES_DIA[diaDelAno() % FRASES_DIA.length]; }
  function fichaRecomendada() { return FICHAS.filter(function (f) { return !(est.notas[f.id] >= 8); })[0] || FICHAS[diaDelAno() % FICHAS.length]; }

  VISTAS.hoy = function () {
    var d = diaHoy(), deck = deckHoy(), nuevas = deck.filter(function (c) { return !est.caja[c.key]; }).length, f = fichaRecomendada(), fd = fraseDia();
    var superadas = FICHAS.filter(function (x) { return est.notas[x.id] >= 8; }).length, completo = PASOS.every(function (x) { return d.pasos[x]; });
    var hechos = PASOS.filter(function (x) { return d.pasos[x]; }).length, toca = PASOS.filter(function (x) { return !d.pasos[x]; })[0];
    var NOMBRES = { repaso: 'Repaso de cartas', ficha: 'Ficha del día', frase: 'Frase del día' };
    var paso = function (id, n, titulo, cuerpo) {
      var estado = d.pasos[id] ? '<span class="est-ok">✓ Hecho</span>' : id === toca ? '<span class="est-ahora">Toca ahora</span>' : '<span class="est-pen">Pendiente</span>';
      return '<div class="paso' + (d.pasos[id] ? ' hecho' : '') + (id === toca ? ' ahora' : '') + '" id="paso-' + id + '"><span class="paso-n" aria-hidden="true">' + n + '</span><div><h3>' + titulo + estado + '</h3>' + cuerpo +
        (d.pasos[id] ? '<button type="button" class="deshacer" data-desmarcar="' + id + '">↩ Deshacer: no lo he hecho</button>' : '') + '</div></div>';
    };
    var minutos = Math.max(1, Math.round(deck.length / 3));
    var fecha = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    var hora = new Date().getHours(), saludo = hora < 14 ? 'Buenos días' : hora < 21 ? 'Buenas tardes' : 'Buenas noches';
    var racha = rachaActual(), sabidas = TODAS.filter(function (c) { return est.sabe[c.key]; }).length;
    /* Semana actual (lunes a domingo): marcados los días de la racha */
    var hecho = {}, base = est.ultimo ? new Date(est.ultimo + 'T12:00:00') : null;
    if (base && racha) for (var k = 0; k < racha; k++) { var dd = new Date(base); dd.setDate(base.getDate() - k); hecho[dd.toISOString().slice(0, 10)] = 1; }
    var lunes = new Date(); lunes.setHours(12, 0, 0, 0); lunes.setDate(lunes.getDate() - (lunes.getDay() + 6) % 7);
    var semana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(function (l, i) {
      var dd = new Date(lunes); dd.setDate(lunes.getDate() + i); var iso = dd.toISOString().slice(0, 10);
      return '<span class="dia' + (hecho[iso] ? ' ok' : '') + (iso === hoyStr() ? ' hoy' : '') + '"><i>' + (hecho[iso] ? '✓' : '') + '</i>' + l + '</span>';
    }).join('');
    return '<section class="hero"><div class="hero-top"><div><p class="hero-fecha">' + cap(fecha) + '</p><h1>' + saludo + '</h1>' +
        '<p class="hero-sub">' + (completo ? '¡Rutina completada! Mañana más.' : 'Te toca: <b>' + NOMBRES[toca] + '</b> · unos 10 min') + '</p></div>' +
        '<div class="racha-b' + (racha ? ' viva' : '') + '"><span aria-hidden="true">🔥</span><b>' + racha + '</b><small>' + (racha === 1 ? 'día' : 'días') + '</small></div></div>' +
        '<div class="seg" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + hechos + '" aria-label="Pasos de hoy">' + PASOS.map(function (x, i) {
          return '<span class="' + (d.pasos[x] ? 'ok' : x === toca ? 'ahora' : '') + '"><i></i><small>' + (i + 1) + ' · ' + ['Repaso', 'Ficha', 'Frase'][i] + '</small></span>';
        }).join('') + '</div>' +
        '<div class="semana" aria-label="Días completos esta semana">' + semana + '</div></section>' +
      '<div class="kpis"><a href="#vocab-todos"><b>' + sabidas + '</b><small>cartas sabidas</small></a><a href="#fichas"><b>' + superadas + '<i>/' + FICHAS.length + '</i></b><small>fichas superadas</small></a><span><b>' + (est.dias || 0) + '</b><small>días completos</small></span></div>' +
      '<h2 class="sub">Tu rutina</h2>' + carrusel('hoy', [
        paso('repaso', 1, 'Repaso de cartas', deck.length ?
          '<p class="muted peq">' + deck.length + ' cartas, unos ' + minutos + ' min. ' + (nuevas ? nuevas + ' son nuevas.' : 'Todas son de repaso.') + '</p>' +
          '<div class="abanico" aria-hidden="true">' + deck.slice(0, 5).map(function (c) { return '<span class="ab-c' + (c.img ? ' foto' : '') + '">' + (c.img ? '<img src="' + c.img + '" alt="" loading="lazy">' : '<i>' + (c.big || c.em) + '</i>') + '<small>' + esc(c.en) + '</small></span>'; }).join('') + (deck.length > 5 ? '<span class="ab-mas">+' + (deck.length - 5) + '</span>' : '') + '</div>' +
          '<a class="cta" href="#repaso">' + (d.pasos.repaso ? 'Repasar otra vez' : 'Empezar el repaso') + ico('i-flecha') + '</a>' :
          '<p class="muted peq">' + (d.pasos.repaso ? 'Repaso hecho. ¡Bien!' : 'Hoy no te toca ninguna carta.') + '</p>' + (d.pasos.repaso ? '' : '<button type="button" class="pill" data-paso="repaso">Marcar como hecho</button>'))
        , paso('ficha', 2, 'Ficha del día', '<p class="muted peq">Haz el ejercicio de esta ficha (o de cualquier otra).</p><a class="ficha" href="#ficha-' + f.id + '"><span class="num">' + f.n + '</span><span class="em" aria-hidden="true">' + f.em + '</span><span class="txt"><b>' + esc(f.t) + '</b><small>' + esc(f.s) + '</small></span>' + notaHtml(f.id) + ico('i-flecha') + '</a>')
        , paso('frase', 3, 'Frase del día', '<div class="frase-dia">' + fr(fd[0], fd[1]) + '</div><div class="fila-bt">' +
          (Reco ? '<button type="button" class="pill activo" data-dilo="' + esc(fd[0]) + '" data-pr="' + esc(prF(fd[0])) + '" data-es="' + esc(fd[1]) + '">' + ico('i-micro') + 'Dilo</button>' : '') +
          '<button type="button" class="pill" data-paso="frase">La he dicho</button></div>')
      ], Math.max(0, PASOS.indexOf(toca))) +
      (est.fallos.length ? sub('Tus fallos') + '<p class="muted peq">Tienes ' + est.fallos.length + ' preguntas falladas en las fichas. Repásalas: las que aciertes desaparecen.</p><div id="quiz" class="tarjeta" aria-live="polite">' +
        (quiz && quiz.id === 'fallos' ? quizHtml() : '<button type="button" class="cta" data-quiz="empezar" data-id="fallos">Repasar mis fallos' + ico('i-flecha') + '</button>') + '</div>' : '');
  };

  /* ---------- Vocabulario: todas las cartas, con un solo filtro ---------- */
  var filtro = 'v1', soloPend = false;
  function filtrados() {
    var l = filtro === 'todos' ? TODAS : (G[filtro] || G.v1).cartas;
    return soloPend ? l.filter(function (c) { return !est.sabe[c.key]; }) : l;
  }
  function opcionesFiltro() {
    return '<option value="todos"' + (filtro === 'todos' ? ' selected' : '') + '>Todo el vocabulario (' + TODAS.length + ')</option>' + CATS.map(function (cat) {
      var gs = (ORDEN_G[cat] || GRUPOS.filter(function (g) { return g.cat === cat; }).map(function (g) { return g.id; })).map(function (id) { return G[id]; });
      return '<optgroup label="' + cat + '">' + gs.map(function (g) {
        return '<option value="' + g.id + '"' + (g.id === filtro ? ' selected' : '') + '>' + esc(g.t) + ' (' + g.cartas.length + ')</option>';
      }).join('') + '</optgroup>';
    }).join('');
  }
  VISTAS.vocabulario = function () {
    var base = filtro === 'todos' ? TODAS : (G[filtro] || G.v1).cartas, lista = filtrados();
    var n = base.filter(function (c) { return est.sabe[c.key]; }).length, pc = base.length ? Math.round(n / base.length * 100) : 0;
    var fichas = FICHAS.filter(function (f) { return f.voc.indexOf(filtro) >= 0; });
    return cabecera('Vocabulario', 'Todo el vocabulario de la app en cartas. Toca una carta para darle la vuelta.') +
      '<div class="filtro-v tarjeta"><label for="selGrupo">¿Qué quieres estudiar?</label><select id="selGrupo">' + opcionesFiltro() + '</select>' +
      '<label class="marcar"><input type="checkbox" id="soloPend"' + (soloPend ? ' checked' : '') + '> Solo las que me faltan</label>' +
      '<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="' + base.length + '" aria-valuenow="' + n + '" aria-label="Cartas sabidas"><span style="width:' + pc + '%"></span></div>' +
      '<p class="muted peq"><b>' + n + '</b> de ' + base.length + ' sabidas' + (fichas.length ? ' · Ficha: ' + fichas.map(function (f) { return '<a href="#ficha-' + f.id + '">' + esc(f.t) + '</a>'; }).join(', ') : '') + '</p></div>' +
      (lista.length ? '<a class="cta" href="#practicar">Practicar estas ' + lista.length + ' cartas' + ico('i-flecha') + '</a>' : '') +
      '<div class="rejilla">' + (lista.length ? lista.map(miniCarta).join('') : '<p class="vacio">¡Ya te sabes todas! 🎉</p>') + '</div>';
  };
  VISTAS.vocab = function (gid) { if (G[gid] || gid === 'todos') { filtro = gid; soloPend = false; } return VISTAS.vocabulario(); };
  function extraDe(c) { if (c.verbo) { var f = formas(c.en); return c.en + ' · ' + f.past + ' · ' + f.part; } return c.extra; }
  function miniCarta(c) {
    var ex = extraDe(c), oir = c.verbo || c.oirExtra;
    return '<div class="mini' + (c.img ? ' con-foto' : '') + '" data-carta>' +
      '<div class="cara frente"><button type="button" class="girar" aria-label="' + esc(c.en) + ', ver qué significa"></button>' + (c.n ? '<span class="n">' + c.n + '</span>' : '') +
        (c.img ? '<img class="foto-full" src="' + c.img + '" alt="" loading="lazy" width="512" height="512"><span class="banda"><b>' + esc(c.en) + '</b>' + pr(c.pr) + '</span>' :
          (c.big ? '<span class="big">' + esc(c.big) + '</span>' : '<span class="em" aria-hidden="true">' + c.em + '</span>') + '<b>' + esc(c.en) + '</b>' + pr(c.pr)) +
        (est.sabe[c.key] ? '<span class="sabida" aria-label="sabida">✓</span>' : '') + tts(c.en, ico('i-altavoz'), c.pr, 'esquina', c.es) + '</div>' +
      '<div class="cara dorso"><button type="button" class="girar" aria-label="Volver a la cara en inglés"></button>' +
        '<span class="tipo">' + esc(c.tipo) + '</span><b class="es">' + esc(c.es) + '</b>' +
        (ex ? (oir ? tts(ex.replace(/ · /g, ', '), '<small class="extra">' + esc(ex) + '</small>', prF(ex.replace(/ · /g, ' ')), 'enc', c.es) : '<small class="extra">' + esc(ex) + '</small>') : '') +
        (c.ej ? tts(c.ej[0], '<small class="ej">«' + esc(c.ej[0]) + '»</small>', prF(c.ej[0]), 'enc', c.ej[1]) : '') +
        (c.verbo ? '<a href="#verbo-' + c.en + '">Trabajar el verbo ' + ico('i-flecha') + '</a>' : '') + '</div>' +
    '</div>';
  }
  VISTAS.verbo = function (b) {
    var v = V[b];
    if (!v) return null;
    var f = formas(b), antes = est.verbo, ve = verboES(b), quita = function (h) { return h.replace(/<p class="verbo-tit">[\s\S]*?<\/p>/, ''); };
    est.verbo = b;
    var html = volver('#vocab-v' + Math.ceil(v.n / 20), 'Vocabulario') +
      '<section class="tarjeta verbo-cab"><img class="foto-grande" src="verbo-' + b + '.jpg" alt="" width="1024" height="1024"><div><p class="ficha-num">Verbo ' + v.n + ' de 100' + (v.irr ? ' · irregular' : '') + '</p><h1>' + tts(b, b + ' ' + ico('i-altavoz'), v.pr, '', v.es) + '</h1>' + pr(v.pr) + '<p class="es">' + esc(v.es) + '</p></div></section>' +
      PISTA_GIRO + '<div class="formas">' + [['Base', b, v.es], ['He / she / it', f.s3, TRAD.aux(b, 2)[0]], ['Pasado', f.past, TRAD.tiempo(b, 'past')], ['Participio', f.part, ve.pp], ['-ing', f.ing, ve.g || ve.inf]].map(function (x) {
        return '<div><small>' + x[0] + '</small>' + giro(x[1], x[2], '<b>' + x[1] + '</b>') + '</div>';
      }).join('') + '</div>' +
      sub('Presente con do / does') + quita(BLOQUE.aux(b)) + sub('Los 12 tiempos') + quita(BLOQUE.tiempos(b)) +
      sub('Preguntas') + quita(BLOQUE.preguntas(b)) + sub('Con modales') + quita(BLOQUE.modales(b)) +
      '<label class="marcar"><input type="checkbox" id="marcaSabe"' + (est.sabe[b] ? ' checked' : '') + '> Me lo sé</label>';
    if (antes !== b) guardar();
    return html;
  };

  var ses = null;
  function sesion(modo) {
    var salir = modo === 'repaso' ? ['#hoy', 'Hoy'] : ['#vocabulario', 'Vocabulario'];
    if (!ses || ses.modo !== modo) { var l = modo === 'repaso' ? deckHoy() : barajar(filtrados()); ses = { modo: modo, cola: l, total: l.length, bien: 0, girada: false, fallo: {}, hist: [] }; }
    if (!ses.total) return volver(salir[0], salir[1]) + '<p class="vacio">No hay cartas para practicar ahora.</p>';
    var deshacer = ses.hist.length ? '<button type="button" class="deshacer" data-deshacer>↩ Deshacer la última respuesta</button>' : '';
    if (!ses.cola.length) {
      if (modo === 'repaso') marcarPaso('repaso');
      var r = ses.bien / ses.total;
      return volver(salir[0], salir[1]) + '<section class="tarjeta fin"><p class="em-grande" aria-hidden="true">' + (r >= .8 ? '🌟' : r >= .5 ? '🎉' : '💪') + '</p><h1>' +
        (r >= .8 ? '¡Genial!' : r >= .5 ? '¡Bien hecho!' : '¡Hecho!') + '</h1><p>' + ses.bien + ' de ' + ses.total + ' a la primera.</p>' +
        '<p class="muted peq">' + (r < 1 ? 'Las que no sabías volverán a salir mañana. Así se aprenden.' : 'Volverán dentro de unos días para que no se te olviden.') + '</p></section>' +
        '<a class="cta" href="' + salir[0] + '">Volver a ' + salir[1] + ico('i-flecha') + '</a>' + deshacer;
    }
    var c = ses.cola[0], v = c.verbo, f = v ? formas(c.en) : null, hechas = ses.total - ses.cola.length, ex = v ? '' : c.extra;
    return '<div class="ses-top">' + volver(salir[0], 'Salir') + '<span class="muted">Carta ' + Math.min(hechas + 1, ses.total) + ' de ' + ses.total + '</span></div>' +
      '<div class="barra fina"><span style="width:' + Math.round(hechas / ses.total * 100) + '%"></span></div>' +
      (ses.girada ? '' : '<p class="guia">👀 Mira la palabra. <b>¿Sabes qué significa?</b> Piénsalo y toca la carta.</p>') +
      '<div class="escena"><button type="button" class="carta' + (c.img ? ' con-foto' : '') + (ses.girada ? ' girada' : '') + '" id="carta" aria-label="' + esc(c.en) + '. Toca para ver qué significa">' +
        '<span class="cara frente"><span class="n">' + esc(v ? 'Verbo ' + c.n : G[c.g] ? G[c.g].t : '') + '</span>' + (c.img ? '<img class="foto-full" src="' + c.img + '" alt="" width="1024" height="1024"><span class="banda"><b>' + esc(c.en) + '</b>' + pr(c.pr) + '<small class="pista">👆 Toca para ver qué significa</small></span></span>' :
          (c.big ? '<span class="big">' + esc(c.big) + '</span>' : '<span class="em" aria-hidden="true">' + c.em + '</span>') + '<b>' + esc(c.en) + '</b>' + pr(c.pr) + '<small class="pista">👆 Toca para ver qué significa</small></span>') +
        '<span class="cara dorso">' + (c.img ? '<img class="foto-fondo" src="' + c.img + '" alt="">' : '<span class="em" aria-hidden="true">' + c.em + '</span>') + '<span class="tipo">' + esc(c.tipo) + '</span><b class="es">' + esc(c.es) + '</b><small class="pista">' + esc(c.en) + '</small>' +
          (f ? '<span class="f3"><span><small>Pasado</small>' + f.past + pr(v.pastPr || prF(f.past)) + '</span><span><small>Participio</small>' + f.part + pr(v.partPr || prF(f.part)) + '</span></span>' : '') +
          (ex ? '<small class="extra">' + esc(ex) + '</small>' : '') + (c.ej ? '<small class="ej">«' + esc(c.ej[0]) + '»<br>' + esc(c.ej[1]) + '</small>' : '') + '</span>' +
      '</button></div>' +
      '<div class="ses-voz">' + tts(c.en, ico('i-altavoz') + 'Escuchar', c.pr, 'pill', c.es) + (Reco ? '<button type="button" class="pill" data-dilo="' + esc(c.en) + '" data-pr="' + esc(c.pr) + '" data-es="' + esc(c.es) + '">' + ico('i-micro') + 'Dilo</button>' : '') + '</div>' +
      '<div' + (ses.girada ? '' : ' hidden') + ' id="sesBt" class="ses-preg"><p><b>¿La sabías?</b></p><div class="ses-bt"><button type="button" class="pill grande" data-resp="0">😕 Todavía no</button><button type="button" class="pill grande activo" data-resp="1">😊 ¡Sí!</button></div></div>' + deshacer;
  }
  VISTAS.practicar = function () { return sesion('practicar'); };
  VISTAS.repaso = function () { return sesion('repaso'); };

  /* ---------- Voz: escuchar (voz del iPhone) y decir (reconocimiento de voz) ---------- */
  var voz = null;
  function elegirVoz() {
    if (!('speechSynthesis' in window)) return;
    var vs = speechSynthesis.getVoices();
    voz = vs.filter(function (x) { return /^en[-_]US/i.test(x.lang) && /samantha|ava|allison|google/i.test(x.name); })[0] ||
      vs.filter(function (x) { return /^en[-_]US/i.test(x.lang); })[0] || vs.filter(function (x) { return /^en/i.test(x.lang); })[0] || null;
  }
  if ('speechSynthesis' in window) { elegirVoz(); speechSynthesis.onvoiceschanged = elegirVoz; }
  function limpio(t) { return String(t).replace(/\s\/\s/g, ', ').replace(/…|—/g, ' ').replace(/\s+/g, ' ').trim(); }
  function decir(texto, lento) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(limpio(texto));
    u.lang = voz ? voz.lang : 'en-US';
    if (voz) u.voice = voz;
    u.rate = lento ? 0.6 : 0.9;
    speechSynthesis.speak(u);
  }

  var Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
  var hoja = { en: '' };
  var hojaEl = document.getElementById('hoja');
  function abrirHoja(en, p, es) {
    hoja.en = en;
    document.getElementById('hojaEn').textContent = limpio(en);
    var hp = document.getElementById('hojaPr'), ht = document.getElementById('hojaTrad');
    hp.textContent = p ? 'Se dice: ' + p : '';
    hp.hidden = !p;
    ht.textContent = es || '';
    ht.hidden = true;
    document.getElementById('hojaEs').hidden = !es;
    document.getElementById('hojaRes').innerHTML = Reco ? '<p class="muted">Toca «Dilo» y repítelo en voz alta.</p>' : '';
    document.getElementById('hojaDilo').hidden = !Reco;
    hojaEl.hidden = false;
    document.body.classList.add('con-hoja');
  }
  function cerrarHoja() { hojaEl.hidden = true; document.body.classList.remove('con-hoja'); if ('speechSynthesis' in window) speechSynthesis.cancel(); }

  /* Comparar lo que dices con lo que tocaba, palabra a palabra (los números se pasan a palabras) */
  function normal(t) {
    return limpio(t).toLowerCase().replace(/[’`]/g, '\'')
      .replace(/(\d+)[.,:](\d+)/g, '$1 $2').replace(/\d+/g, function (n) { return ' ' + numEN(+n) + ' '; })
      .replace(/\bi'm\b/g, 'i am').replace(/\bdon't\b/g, 'do not').replace(/\bdoesn't\b/g, 'does not').replace(/\bit's\b/g, 'it is')
      .replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bcouldn't\b/g, 'could not').replace(/\bshouldn't\b/g, 'should not')
      .replace(/\bmustn't\b/g, 'must not').replace(/\bwon't\b/g, 'will not').replace(/\bwouldn't\b/g, 'would not').replace(/\bwhat's\b/g, 'what is')
      .replace(/\blet's\b/g, 'let us').replace(/\bhaven't\b/g, 'have not').replace(/\bhasn't\b/g, 'has not').replace(/\bhadn't\b/g, 'had not')
      .replace(/\bisn't\b/g, 'is not').replace(/\baren't\b/g, 'are not').replace(/\bdidn't\b/g, 'did not').replace(/\bfavor\b/g, 'favour')
      .replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function comparar(objetivo, alternativas) {
    var obj = normal(objetivo).split(' '), mejor = null;
    alternativas.forEach(function (a) {
      var bolsa = normal(a).split(' ');
      var marcas = obj.map(function (w) { var i = bolsa.indexOf(w); if (i >= 0) { bolsa.splice(i, 1); return true; } return false; });
      var ok = marcas.filter(Boolean).length;
      if (!mejor || ok > mejor.ok) mejor = { ok: ok, marcas: marcas, dicho: a };
    });
    mejor.palabras = obj;
    mejor.todo = mejor.ok === obj.length;
    return mejor;
  }
  function escucharYCorregir() {
    var res = document.getElementById('hojaRes'), bt = document.getElementById('hojaDilo');
    if (!Reco) return;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    var r = new Reco(), hecho = false;
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5;
    function fin(alts, err) {
      if (hecho) return;
      hecho = true;
      bt.classList.remove('grabando');
      if (!alts) {
        res.innerHTML = '<p class="muted">' + (err === 'not-allowed' || err === 'service-not-allowed' ? 'Da permiso al micrófono: Ajustes › Safari › Micrófono › Permitir.' :
          'No te he oído. Toca «Dilo» y habla cerca del móvil.') + '</p>';
        return;
      }
      var c = comparar(hoja.en, alts);
      if (c.todo && hoja.en === fraseDia()[0]) marcarPaso('frase');
      res.innerHTML = '<p class="nota ' + (c.todo ? 'ok' : 'ko') + '">' + (c.todo ? '✔ ¡Se entiende perfecto!' : '✘ Casi. Repite las palabras en rojo.') + '</p>' +
        '<p class="marcas">' + c.palabras.map(function (w, i) { return '<span class="' + (c.marcas[i] ? 'ok' : 'ko') + '">' + esc(w) + '</span>'; }).join(' ') + '</p>' +
        '<p class="dicho">He entendido: «' + esc(c.dicho) + '»</p>';
    }
    r.onresult = function (e) { var a = []; for (var i = 0; i < e.results[0].length; i++) a.push(e.results[0][i].transcript); fin(a); };
    r.onerror = function (e) { fin(null, e.error); };
    r.onend = function () { fin(null, 'vacio'); };
    try { r.start(); bt.classList.add('grabando'); res.innerHTML = '<p class="muted">Te escucho… dilo ahora.</p>'; } catch (e) { fin(null, 'no'); }
  }

  /* ---------- Describir una foto hablando: grabación libre y revisión por pasos ---------- */
  var fotoReco = null;
  function grabarFoto() {
    var bt = document.getElementById('fotoGrabar'), res = document.getElementById('fotoRes');
    if (fotoReco) { fotoReco.stop(); return; }
    var r = new Reco(), texto = '';
    r.lang = 'en-US'; r.continuous = true; r.interimResults = true;
    r.onresult = function (e) {
      var fin = '', prov = '';
      for (var i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript + ' '; else prov += e.results[i][0].transcript; }
      texto = fin;
      res.innerHTML = '<p class="dicho">«' + esc(fin + prov) + '»</p>';
    };
    r.onerror = function (e) { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') res.innerHTML = '<p class="muted">Da permiso al micrófono: Ajustes › Safari › Micrófono › Permitir.</p>'; };
    r.onend = function () {
      fotoReco = null;
      bt.classList.remove('grabando');
      bt.innerHTML = ico('i-micro') + 'Describir otra vez';
      if (texto.trim()) revisarFoto(texto);
    };
    try { r.start(); fotoReco = r; bt.classList.add('grabando'); bt.innerHTML = ico('i-micro') + 'Parar'; res.innerHTML = '<p class="muted">Te escucho… describe la imagen y toca «Parar» al acabar.</p>'; } catch (e) { fotoReco = null; }
  }
  function revisarFoto(texto) {
    var t = ' ' + texto.toLowerCase() + ' ', palabras = texto.trim().split(/\s+/).length;
    var usados = D.FOTO_PASOS.map(function (p) { return p.clave.some(function (k) { return t.indexOf(k) >= 0; }); });
    var n = usados.filter(Boolean).length;
    document.getElementById('fotoRes').innerHTML = '<p class="dicho">He entendido: «' + esc(texto.trim()) + '»</p>' +
      '<p class="nota ' + (n >= 5 ? 'ok' : 'ko') + '">' + palabras + ' palabras · has usado ' + n + ' de 8 pasos</p><ul class="check-pasos">' +
      D.FOTO_PASOS.map(function (p, i) {
        return '<li class="' + (usados[i] ? 'ok' : 'ko') + '"><span>' + (usados[i] ? '✓' : '○') + ' ' + (i + 1) + '. ' + esc(p.t) + '</span>' + (usados[i] ? '' : '<small>Prueba: ' + esc(p.frases[0][0]) + '</small>') + '</li>';
      }).join('') + '</ul><p class="muted peq">Ahora mira el modelo y repítelo. La próxima vez intenta usar los pasos que te faltan.</p>';
    document.getElementById('fotoModelo').hidden = false;
  }

  /* ---------- Router (#fichas, #ficha-aux, #vocabulario, #vocab-v1, #verbo-go, #practicar) ---------- */
  function render() {
    var h = (location.hash || '#hoy').slice(1), nombre = h, arg;
    var m = h.match(/^(ficha|verbo|vocab)-(.+)$/);
    if (m) { nombre = m[1]; arg = decodeURIComponent(m[2]); }
    if (!VISTAS[nombre]) nombre = 'hoy';
    if (nombre !== 'practicar' && nombre !== 'repaso') ses = null;
    if (nombre === 'hoy' && quiz && quiz.id !== 'fallos') quiz = null;
    if (!hojaEl.hidden) cerrarHoja();
    if (seq) cerrarSeq();
    var html = VISTAS[nombre](arg);
    if (html === null) { location.replace(nombre === 'verbo' ? '#vocabulario' : '#fichas'); return nombre; }
    vista.innerHTML = html;
    iniciarCarr();
    var pest = nombre === 'ficha' || nombre === 'fichas' ? 'fichas' : nombre === 'hoy' || nombre === 'repaso' ? 'hoy' : 'vocabulario';
    document.querySelectorAll('.pestanas a').forEach(function (a) {
      if (a.getAttribute('data-tab') === pest) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    return nombre + (arg || '');
  }
  var ultima = render();
  window.addEventListener('hashchange', function () {
    var n = render();
    if (n !== ultima) { window.scrollTo(0, 0); vista.focus({ preventScroll: true }); }
    ultima = n;
  });
  function repintar(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-bloq-ir]');
    if (a) { bloqueSel = a.getAttribute('data-bloq-ir'); return; }
    var t = e.target.closest('button');
    if (!t) return;
    if (t.classList.contains('trad')) { t.classList.toggle('visto'); return; }
    if (t.classList.contains('giro')) { t.classList.toggle('girado'); if (t.classList.contains('tile') && t.classList.contains('girado')) decir(t.getAttribute('data-en')); return; }
    if (t.hasAttribute('data-decir')) { abrirHoja(t.getAttribute('data-decir'), t.getAttribute('data-pr'), t.getAttribute('data-es')); decir(t.getAttribute('data-decir')); return; }
    if (t.hasAttribute('data-dilo')) { abrirHoja(t.getAttribute('data-dilo'), t.getAttribute('data-pr'), t.getAttribute('data-es')); escucharYCorregir(); return; }
    if (t.hasAttribute('data-audio')) { decir(t.getAttribute('data-audio')); return; }
    if (t.id === 'hojaEs') { document.getElementById('hojaTrad').hidden = false; t.hidden = true; return; }
    if (t.id === 'hojaX') { cerrarHoja(); return; }
    if (t.id === 'fotoGrabar') { grabarFoto(); return; }
    if (t.id === 'fotoVer') { document.getElementById('fotoModelo').hidden = false; t.hidden = true; return; }
    if (t.id === 'hojaOir') { decir(hoja.en); return; }
    if (t.id === 'hojaLento') { decir(hoja.en, true); return; }
    if (t.id === 'hojaDilo') { escucharYCorregir(); return; }
    /* Secuencia de In · On · At */
    if (t.hasAttribute('data-seq-io')) { var k = +t.getAttribute('data-seq-io'); if (seq) { seq.s = seqInonat(k); seq.i = 0; pintarSeq(); } else abrirSeq(seqInonat(k)); return; }
    if (t.id === 'seqX') { cerrarSeq(); return; }
    if (t.id === 'seqAnt') { pasarSeq(-1); return; }
    if (t.id === 'seqSig') { pasarSeq(1); return; }
    /* Reloj y números */
    if (t.hasAttribute('data-reloj')) {
      var r = t.getAttribute('data-reloj');
      if (r === 'azar') { reloj.h = entre(1, 12); reloj.m = entre(0, 11) * 5; pintarReloj(); } else moverReloj(+r);
      decirReloj(); return;
    }
    /* Mapa de direcciones */
    if (t.hasAttribute('data-sitio')) {
      dirSel = +t.getAttribute('data-sitio'); ruta.ver = false;
      repintar('dirMapa', mapaGrande()); repintar('dirInfo', dirInfo()); decir(SITIOS[dirSel].x[1]); return;
    }
    if (t.id === 'rutaIr') {
      ruta.a = +document.getElementById('rutaA').value; ruta.b = +document.getElementById('rutaB').value; ruta.ver = true;
      repintar('dirMapa', mapaGrande()); repintar('rutaRes', rutaPasos());
      if (ruta.a !== ruta.b) decir(pasosRuta(ruta.a, ruta.b).map(function (x) { return x[1]; }).join(' '));
      return;
    }
    /* Constructor de familias, conectores y pasos de trabajo */
    if (t.hasAttribute('data-fam')) { famSel = +t.getAttribute('data-fam'); famPart = ''; repintar('famBox', famHtml()); if (FAMS[famSel].v) decir(FAMS[famSel].v); return; }
    if (t.hasAttribute('data-fampart')) { famPart = t.getAttribute('data-fampart'); repintar('famBox', famHtml()); var cb = FAMS[famSel].c.filter(function (c) { return partDe(FAMS[famSel], c) === famPart; })[0]; if (cb) decir(cb[0]); return; }
    if (t.hasAttribute('data-pers')) { persSel = +t.getAttribute('data-pers'); repintar('persBox', persHtml()); decir(PERS_P[persSel].t); return; }
    if (t.hasAttribute('data-jg')) {
      var jid = t.getAttribute('data-jg'), jj = JG[jid];
      if (jj && jj.resp === null) { jj.resp = t.getAttribute('data-jop'); jj.n++; if (jj.resp === jj.it.ok) jj.bien++; repintar('jg-' + jid, juegoIn(jid)); decir(jj.it.oir); }
      return;
    }
    if (t.hasAttribute('data-jg-sig')) { var js = t.getAttribute('data-jg-sig'); JG[js].it = null; repintar('jg-' + js, juegoIn(js)); return; }
    if (t.hasAttribute('data-carr')) { var cr = t.getAttribute('data-carr').split(':'), cc = document.getElementById('carr-' + cr[0]); if (cc) carrIr(cr[0], carrIdx(cc) + +cr[1], true); return; }
    if (t.hasAttribute('data-carr-ir')) { var ci = t.getAttribute('data-carr-ir').split(':'); carrIr(ci[0], +ci[1], true); return; }
    if (t.hasAttribute('data-pest')) {
      var pg = t.getAttribute('data-pest').split(':'); PEST[pg[0]] = +pg[1];
      document.querySelectorAll('[data-pest^="' + pg[0] + ':"]').forEach(function (b) { var on = b === t; b.classList.toggle('activo', on); b.setAttribute('aria-selected', on); });
      document.querySelectorAll('[data-pest-p^="' + pg[0] + ':"]').forEach(function (pn) { pn.hidden = pn.getAttribute('data-pest-p') !== pg.join(':'); });
      return;
    }
    if (t.hasAttribute('data-ir')) { var dst = document.getElementById(t.getAttribute('data-ir')); if (dst) dst.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.hasAttribute('data-tecla')) { var tk = t.getAttribute('data-tecla'); teclaCalc(tk); repintar('calcOut', calcHtml()); if (tk === '=' && calc.r !== null && !isNaN(calc.r)) decir(calcLectura().en); return; }
    if (t.hasAttribute('data-calc-ej')) { calc.e = t.getAttribute('data-calc-ej'); calc.r = /[+−×÷]/.test(calc.e) ? calcular(calc.e) : null; repintar('calcOut', calcHtml()); decir(calcLectura().en); return; }
    if (t.hasAttribute('data-comp')) { compSel = +t.getAttribute('data-comp'); repintar('podioBox', podioHtml()); decir(D.ADJ[compSel][0] + ', ' + D.ADJ[compSel][3] + ', ' + D.ADJ[compSel][5]); return; }
    if (t.hasAttribute('data-sit')) { sitSel = +t.getAttribute('data-sit'); repintar('escBox', escaleraHtml()); return; }
    if (t.hasAttribute('data-resp-m')) { resp.m = +t.getAttribute('data-resp-m'); repintar('respBox', respHtml()); return; }
    if (t.hasAttribute('data-resp-c')) { var rc = t.getAttribute('data-resp-c').split(':'); resp.c[+rc[0]] = +rc[1]; repintar('respBox', respHtml()); decir(frasePaso(+rc[0])[0]); return; }
    if (t.hasAttribute('data-func')) { funcSel = +t.getAttribute('data-func'); repintar('funcBox', conecHtml()); return; }
    if (t.hasAttribute('data-st')) {
      var st = t.getAttribute('data-st').split(':'), box = document.getElementById('st-' + st[0]);
      pasoSel[st[0]] = +st[1];
      if (box) { box.outerHTML = stepper(st[0], st[0] === 'tur' ? D.TURISMO_PASOS : D.TERRITORIO_PASOS); var nb = document.getElementById('st-' + st[0]); if (nb.getBoundingClientRect().top < 0) nb.scrollIntoView(); }
      return;
    }
    if (t.hasAttribute('data-bloq')) {
      bloqueSel = t.getAttribute('data-bloq');
      document.querySelectorAll('[data-bloq]').forEach(function (b) { b.classList.toggle('activo', b === t); });
      var din = document.querySelector('.dinamico'); if (din) { din.setAttribute('data-bloque', bloqueSel); din.innerHTML = BLOQUE[bloqueSel](est.verbo); }
      return;
    }
    if (t.classList.contains('girar')) {
      var mini = t.closest('[data-carta]');
      mini.classList.toggle('girada');
      if (mini.classList.contains('girada')) decir(mini.querySelector('.frente b').textContent);
      return;
    }
    if (t.id === 'carta') {
      ses.girada = !ses.girada; t.classList.toggle('girada', ses.girada); document.getElementById('sesBt').hidden = false;
      var g = document.querySelector('.guia'); if (g) g.hidden = true;
      if (ses.girada) decir(ses.cola[0].en);
      return;
    }
    if (t.hasAttribute('data-paso')) { marcarPaso(t.getAttribute('data-paso')); render(); return; }
    if (t.hasAttribute('data-desmarcar')) { desmarcarPaso(t.getAttribute('data-desmarcar')); render(); return; }
    if (t.hasAttribute('data-deshacer') && ses && ses.hist.length) {
      var h = ses.hist.pop();
      ses.cola = h.cola; ses.bien = h.bien; ses.fallo = h.fallo; ses.girada = true;
      if (h.caja) est.caja[h.key] = h.caja; else delete est.caja[h.key];
      if (h.sabe === undefined) delete est.sabe[h.key]; else est.sabe[h.key] = h.sabe;
      diaHoy().nuevas = h.nuevas;
      if (!h.paso && ses.modo === 'repaso') desmarcarPaso('repaso');
      guardar(); render(); return;
    }
    if (t.hasAttribute('data-resp')) {
      var c0 = ses.cola[0];
      ses.hist.push({ cola: ses.cola.slice(), bien: ses.bien, fallo: Object.assign({}, ses.fallo), key: c0.key, caja: est.caja[c0.key] ? Object.assign({}, est.caja[c0.key]) : null,
        sabe: est.sabe[c0.key], nuevas: diaHoy().nuevas, paso: !!diaHoy().pasos.repaso });
      var c = ses.cola.shift(), sabe = t.getAttribute('data-resp') === '1';
      if (sabe) { if (!ses.fallo[c.key]) { ses.bien++; responder(c, true); } }
      else { if (!ses.fallo[c.key]) responder(c, false); ses.fallo[c.key] = 1; ses.cola.splice(Math.min(3, ses.cola.length), 0, c); }
      guardar(); ses.girada = false; render(); return;
    }
    if (t.hasAttribute('data-escena')) { escenaSel = +t.getAttribute('data-escena'); var y = window.scrollY; render(); window.scrollTo(0, y); return; }
    if (t.id === 'verboAzar') { cambiarVerbo(azar(VERBOS).base); return; }
    if (t.getAttribute('data-quiz') === 'empezar') { nuevoQuiz(t.getAttribute('data-id') || location.hash.replace('#ficha-', '')); pintarQuiz(); return; }
    if (t.getAttribute('data-quiz') === 'siguiente') {
      quiz.i++; quiz.resp = null;
      if (quiz.i >= quiz.items.length && quiz.id !== 'fallos') {
        var prev = est.notas[quiz.id];
        if (prev === undefined || quiz.bien > prev) est.notas[quiz.id] = quiz.bien;
        marcarPaso('ficha');
        guardar();
      }
      pintarQuiz(); document.getElementById('quiz').scrollIntoView({ block: 'nearest' }); return;
    }
    if (t.hasAttribute('data-op') && quiz && quiz.resp === null) {
      var it = quiz.items[quiz.i], clave = it.q + '|' + it.ok;
      quiz.resp = t.getAttribute('data-op');
      if (quiz.resp === it.ok) {
        quiz.bien++;
        if (quiz.id === 'fallos') est.fallos = est.fallos.filter(function (x) { return x.q + '|' + x.ok !== clave; });
      } else if (!est.fallos.some(function (x) { return x.q + '|' + x.ok === clave; })) {
        est.fallos.unshift({ q: it.q, ok: it.ok, ops: it.ops, ayuda: it.ayuda, oir: it.oir, es: it.es, audio: it.audio, escena: it.escena, mapa: it.mapa, vis: it.vis });
        est.fallos = est.fallos.slice(0, 40);
      }
      guardar();
      pintarQuiz();
    }
  });
  function cambiarVerbo(b) {
    est.verbo = b; guardar();
    var s = document.getElementById('selVerbo'); if (s) s.value = b;
    document.querySelectorAll('[data-bloque]').forEach(function (d) { d.innerHTML = BLOQUE[d.getAttribute('data-bloque')](b); });
  }
  document.addEventListener('change', function (e) {
    var id = e.target.id;
    if (id === 'selVerbo') cambiarVerbo(e.target.value);
    if (id === 'marcaSabe') { var b = location.hash.replace('#verbo-', ''); est.sabe[b] = e.target.checked; if (!e.target.checked) delete est.caja[b]; guardar(); }
    if (id === 'selGrupo') { filtro = e.target.value; if (location.hash !== '#vocabulario') location.hash = '#vocabulario'; else render(); }
    if (id === 'soloPend') { soloPend = e.target.checked; var y = window.scrollY; render(); window.scrollTo(0, y); }
  });
  document.addEventListener('keydown', function (e) {
    if (seq) {
      if (e.key === 'Escape') cerrarSeq();
      else if (e.key === 'ArrowRight') pasarSeq(1);
      else if (e.key === 'ArrowLeft') pasarSeq(-1);
      return;
    }
    if (e.key === 'Escape' && !hojaEl.hidden) cerrarHoja();
  });
  /* Cerrar la secuencia tocando fuera y pasar deslizando */
  seqEl.addEventListener('click', function (e) { if (e.target === seqEl) cerrarSeq(); });
  var toqueX = null;
  seqEl.addEventListener('touchstart', function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
  seqEl.addEventListener('touchend', function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX; toqueX = null;
    if (Math.abs(dx) > 50) pasarSeq(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* Puntos del carrusel al deslizar */
  document.addEventListener('scroll', function (e) {
    var p = e.target; if (!p.classList || !p.classList.contains('carr-pista')) return;
    carrPuntos(p.parentNode, carrIdx(p.parentNode));
  }, true);

  /* Arrastrar las agujas del reloj */
  var arrastre = null;
  function anguloReloj(e, svg) {
    var r = svg.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    return { a: (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360, d: Math.sqrt(dx * dx + dy * dy) / (r.width / 2) };
  }
  function aplicarReloj(e) {
    var p = anguloReloj(e, arrastre.svg);
    if (arrastre.modo === 'h') { reloj.h = Math.round((p.a - reloj.m * .5 + 360) % 360 / 30) % 12 || 12; }
    else {
      var nm = Math.round(p.a / 30) * 5 % 60;
      if (reloj.m >= 45 && nm <= 15 && nm !== reloj.m) reloj.h = reloj.h % 12 + 1;
      else if (reloj.m <= 15 && nm >= 45) reloj.h = (reloj.h + 10) % 12 + 1;
      reloj.m = nm;
    }
    pintarReloj();
  }
  document.addEventListener('pointerdown', function (e) {
    var svg = e.target.closest && e.target.closest('#relojG');
    if (!svg) return;
    e.preventDefault();
    var p = anguloReloj(e, svg), ah = (reloj.h % 12) * 30 + reloj.m * .5, dif = Math.abs(((p.a - ah) + 540) % 360 - 180);
    arrastre = { svg: svg, modo: p.d < .55 && dif < 35 ? 'h' : 'm', antes: horaDig(reloj.h, reloj.m) };
    if (svg.setPointerCapture) try { svg.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ }
    aplicarReloj(e);
  });
  document.addEventListener('pointermove', function (e) { if (arrastre) { e.preventDefault(); aplicarReloj(e); } });
  function soltar() { if (arrastre) { arrastre = null; decirReloj(); } }
  document.addEventListener('pointerup', soltar);
  document.addEventListener('pointercancel', function () { arrastre = null; });
})();
