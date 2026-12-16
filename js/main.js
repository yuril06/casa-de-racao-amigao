(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zap = t => `https://wa.me/${window.WHATSAPP}?text=${encodeURIComponent(t)}`;
  const ligaZap = (a, t) => { a.href = zap(t); a.target = '_blank'; a.rel = 'noopener'; };
  $$('[data-zap]').forEach(a => ligaZap(a, a.dataset.zap));

  /* ---------- menu do celular ---------- */
  const abre = $('.abre-menu'), topo = $('.topo');
  const menu = v => { topo.classList.toggle('aberto', v); abre.setAttribute('aria-expanded', v); abre.textContent = v ? 'Fechar' : 'Menu'; };
  abre.addEventListener('click', () => menu(!topo.classList.contains('aberto')));
  $$('.menu a').forEach(a => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && topo.classList.contains('aberto')) { menu(false); abre.focus(); } });

  /* ---------- roda da capa ---------- */
  const palco = $('#roda'), capa = window.CAPA, n = capa.length;
  palco.innerHTML = '';
  const itens = capa.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'roda-item'; b.setAttribute('aria-label', `Ver ${p.nome}`);
    b.innerHTML = `<img src="img/produtos/${p.foto}.webp" width="400" height="660" alt="" draggable="false">`;
    b.addEventListener('click', () => { if (!arrastou) { pararRoda(); irPara(i); } });
    palco.append(b); return b;
  });
  /* bicho, figuras e cor da tela acompanham o produto */
  const CORES = { cachorro: '#ff7a21', gato: '#ff9db7', passaro: '#74cdf5', coelho: '#a4da6c' };
  function cena(b) {
    document.body.dataset.cena = b;
    $('meta[name=theme-color]').content = CORES[b];
    $$('.bicho, .figs').forEach(e => { const on = e.dataset.bicho === b; e.classList.toggle('ativo', on); e.setAttribute('aria-hidden', !on || e.matches('.figs')); });
  }
  let pos = 0, alvo = 0, quadro = 0, relogio = 0, atual = -1, arrastou = false, rodaParada = calmo;
  const volta = v => ((v % n) + n + n / 2) % n - n / 2;
  const largPasso = () => Math.max(palco.clientWidth * 0.15, palco.clientHeight * 0.72);
  function desenha() {
    const passo = largPasso();
    itens.forEach((b, i) => {
      const o = volta(i - pos), d = Math.abs(o);
      const x = Math.sign(o) * passo * (d - 0.07 * d * d);
      b.style.transform = `translate3d(calc(-50% + ${x}px), ${-9 * d * d}px, 0) rotate(${o * 2.5}deg) scale(${Math.pow(0.8, d)})`;
      b.style.filter = `brightness(${Math.max(1 - 0.09 * d, 0.7)})`;
      b.style.opacity = d > 3.4 ? Math.max(0, (3.9 - d) * 2) : 1;
      b.style.zIndex = 20 - Math.round(d * 2);
      b.tabIndex = d < 3.2 ? 0 : -1;
    });
    const a = ((Math.round(pos) % n) + n) % n;
    if (a !== atual) {
      atual = a; const p = capa[a];
      cena(p.bicho);
      $('#roda-nome').textContent = p.nome.replace(/ (kg|g)$/, '\u00a0$1'); $('#roda-chamada').textContent = p.chamada;
      ligaZap($('#roda-pedir'), `Oi, Amigão! Quero pedir: ${p.nome}. Tem na loja?`);
      itens.forEach((b, i) => i === a ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    }
  }
  function anda() {
    pos += (alvo - pos) * 0.1;
    if (Math.abs(alvo - pos) < 0.002) { pos = alvo; quadro = 0; desenha(); return; }
    desenha(); quadro = requestAnimationFrame(anda);
  }
  function gira(v) { alvo = v; if (calmo) { pos = alvo; desenha(); } else if (!quadro) quadro = requestAnimationFrame(anda); }
  const irPara = i => gira(Math.round(alvo) + volta(i - Math.round(alvo)));
  const botaoRoda = $('#roda-pausa');
  function estadoRoda() {
    clearInterval(relogio);
    if (!rodaParada) relogio = setInterval(() => { if (!document.hidden) gira(Math.round(alvo) + 1); }, 3400);
    botaoRoda.setAttribute('aria-pressed', rodaParada);
    botaoRoda.setAttribute('aria-label', rodaParada ? 'Girar a roda de produtos' : 'Pausar a roda de produtos');
  }
  function pararRoda() { rodaParada = true; estadoRoda(); }
  botaoRoda.addEventListener('click', () => { rodaParada = !rodaParada; estadoRoda(); });
  let x0 = null, p0 = 0;
  palco.addEventListener('pointerdown', e => { x0 = e.clientX; p0 = pos; arrastou = false; });
  addEventListener('pointermove', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 8) { if (!arrastou) { arrastou = true; pararRoda(); } cancelAnimationFrame(quadro); quadro = 0; pos = alvo = p0 - dx / largPasso(); desenha(); }
  });
  const solta = () => { if (x0 === null) return; x0 = null; if (arrastou) { gira(Math.round(pos)); setTimeout(() => { arrastou = false; }, 0); } };
  addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
  palco.addEventListener('keydown', e => {
    const s = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (s) { e.preventDefault(); pararRoda(); gira(Math.round(alvo) + s); itens[((Math.round(alvo) % n) + n) % n].focus({ preventScroll: true }); }
  });
  addEventListener('resize', desenha);
  desenha(); estadoRoda();

  /* ---------- conta do banho (valores da tabela da loja) ---------- */
  const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const real = v => moeda.format(v);
  const PORTES = ['pequeno', 'médio', 'grande'];
  const SERV = {
    banho: { nome: 'banho', v: [40, 50, 70], apartir: [0, 0, 1] },
    tosa: { nome: 'tosa', v: [30, 40, 50], apartir: [1, 1, 1] },
    higienica: { nome: 'tosa higiênica', v: [15, 15, 15] },
    subpelo: { nome: 'remoção de subpelo', v: [10, 10, 10] },
    dental: { nome: 'escovação dental', v: [5, 5, 5] }
  };
  const HIDRA = { simples: 20, profunda: 30, antipulgas: 40 };
  const calc = $('#calc'), total = $('#total');
  let mostrado = 50, animTotal = 0;
  function contaAte(v) {
    cancelAnimationFrame(animTotal);
    if (calmo) { mostrado = v; total.textContent = real(v); return; }
    const de = mostrado, t0 = performance.now();
    (function q(t) {
      const k = Math.min(Math.max((t - t0) / 350, 0), 1);
      mostrado = Math.round(de + (v - de) * (1 - Math.pow(1 - k, 3)));
      total.textContent = real(mostrado);
      if (k < 1) animTotal = requestAnimationFrame(q);
    })(t0);
  }
  /* as bolhas sobem uma vez a cada escolha */
  const bol = $('.bolhas', calc);
  function bolhas() { bol.classList.remove('sobe'); requestAnimationFrame(() => requestAnimationFrame(() => bol.classList.add('sobe'))); }
  new IntersectionObserver(e => { if (e[0].isIntersecting) bolhas(); }, { threshold: .5 }).observe($('#tina'));
  function soma() {
    const porte = +calc.elements.porte.value, h = calc.elements.h.value, lista = [];
    let v = 0, apartir = false;
    $$('[name=s]', calc).forEach(c => {
      const s = SERV[c.value], de = s.apartir && s.apartir[porte];
      c.parentElement.querySelector('b').textContent = `${de ? 'a partir de ' : ''}${real(s.v[porte])}`;
      if (c.checked) { v += s.v[porte]; if (de) apartir = true; lista.push(s.nome); }
    });
    if (h) { v += HIDRA[h]; lista.push(`hidratação ${h}`); }
    contaAte(v);
    $$('.molhado', calc).forEach(m => {
      const on = +m.dataset.p === porte;
      if (on && !m.classList.contains('ativo')) m.classList.add('sacode'); else if (!on) m.classList.remove('sacode');
      m.classList.toggle('ativo', on);
      m.setAttribute('aria-hidden', !on);
    });
    ['tosa', 'higienica', 'subpelo', 'dental'].forEach(k => $(`.s-${k}`, calc).classList.toggle('tem', $(`[value=${k}]`, calc).checked));
    $('.s-hidra', calc).classList.toggle('tem', !!h);
    bolhas();
    $('#total-rotulo').textContent = apartir ? 'Total a partir de' : 'Total';
    $('#total-nota').textContent = !lista.length ? 'Marque pelo menos um serviço.' : apartir ? 'Depende do tamanho do pelo. A loja confirma o valor.' : 'O valor final é confirmado na loja.';
    ligaZap($('#agendar'), lista.length
      ? `Oi, Amigão! Quero agendar para um cachorro de porte ${PORTES[porte]}: ${lista.join(', ')}. No site deu ${apartir ? 'a partir de ' : ''}${real(v)}. Que horário vocês têm?`
      : `Oi, Amigão! Quero agendar um horário para um cachorro de porte ${PORTES[porte]}.`);
  }
  calc.addEventListener('change', soma);
  calc.addEventListener('submit', e => e.preventDefault());
  soma();

  /* ---------- catálogo ---------- */
  const esteira = $('#esteira'), filtros = $('#filtros');
  const cartao = (p, c, copia) => `<article class="produto"${copia ? ' aria-hidden="true"' : ''} data-cat="${c.id}">
      <a href="${zap(`Oi, Amigão! Quero pedir: ${p.nome} (${p.detalhe}). Tem na loja?`)}" target="_blank" rel="noopener"${copia ? ' tabindex="-1"' : ''} draggable="false">
        <span class="foto ${c.cor}"><img src="img/produtos/${p.foto}.webp" width="400" height="660" alt="" loading="lazy" draggable="false"></span>
        <span class="produto-texto"><strong>${p.nome}</strong><span>${p.detalhe}</span></span>
        <span class="pedir">Pedir<span class="sr"> ${p.nome} no WhatsApp</span></span>
      </a></article>`;
  const serie = copia => window.CATALOGO.map(c => c.itens.map(p => cartao(p, c, copia)).join('')).join('');
  esteira.innerHTML = serie(false) + serie(true);
  filtros.innerHTML = window.CATALOGO.map(c => `<button type="button" data-ir="${c.id}"><svg class="fig" viewBox="0 0 100 100" aria-hidden="true"><use href="#i-${c.fig}"/></svg>${c.nome}</button>`).join('');
  const cartoes = $$('.produto', esteira), metade = cartoes.length / 2;
  const largura = () => cartoes[metade].offsetLeft - cartoes[0].offsetLeft;
  const inicio = () => cartoes[0].offsetLeft;

  let esteiraParada = calmo, segura = 0, xEst = 0, visivel = false, marcado = '';
  function marca() {
    const x = esteira.scrollLeft + inicio() + 40;
    const c = cartoes.find(k => k.offsetLeft + k.offsetWidth > x);
    if (c && c.dataset.cat !== marcado) {
      marcado = c.dataset.cat;
      $$('button', filtros).forEach(b => {
        const on = b.dataset.ir === marcado; b.setAttribute('aria-pressed', on);
        if (on && filtros.scrollWidth > filtros.clientWidth) filtros.scrollTo({ left: b.offsetLeft - filtros.offsetLeft - 16, behavior: calmo ? 'auto' : 'smooth' });
      });
    }
  }
  esteira.addEventListener('scroll', () => {
    const L = largura();
    if (esteira.scrollLeft >= L) { esteira.scrollLeft -= L; xEst = esteira.scrollLeft; if (xArr !== null) sArr -= L; }
    marca();
  }, { passive: true });
  let antes = 0;
  function rola(t) {
    const dt = Math.min(t - antes, 50); antes = t;
    if (visivel && !esteiraParada && t > segura && !esteira.matches(':hover, :focus-within')) {
      if (Math.abs(xEst - esteira.scrollLeft) > 2) xEst = esteira.scrollLeft;
      xEst += dt * 0.045; esteira.scrollLeft = xEst;
    }
    requestAnimationFrame(rola);
  }
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; }).observe(esteira);
  if (!calmo) requestAnimationFrame(rola);
  const espera = ms => { segura = performance.now() + ms; };
  ['touchstart', 'wheel', 'touchmove'].forEach(e => esteira.addEventListener(e, () => espera(4000), { passive: true }));
  function vaiPara(cat) {
    history.replaceState(null, '', `?categoria=${cat}#catalogo`);
    espera(7000);
    const c = cartoes.find(k => k.dataset.cat === cat);
    esteira.scrollTo({ left: c.offsetLeft - inicio(), behavior: calmo ? 'auto' : 'smooth' });
  }
  filtros.addEventListener('click', e => { const b = e.target.closest('button'); if (b) vaiPara(b.dataset.ir); });
  $$('.painel').forEach(a => a.addEventListener('click', () => setTimeout(vaiPara, calmo ? 0 : 500, a.dataset.ir)));
  /* link direto: ?categoria=gatos#catalogo */
  const pedida = new URLSearchParams(location.search).get('categoria');
  if (window.CATALOGO.some(c => c.id === pedida)) vaiPara(pedida);
  const botaoEst = $('#esteira-pausa');
  const estadoEst = () => { botaoEst.setAttribute('aria-pressed', esteiraParada); botaoEst.setAttribute('aria-label', esteiraParada ? 'Rodar o carrossel' : 'Pausar o carrossel'); };
  botaoEst.hidden = calmo;
  botaoEst.addEventListener('click', () => { esteiraParada = !esteiraParada; estadoEst(); });
  /* arrastar com o mouse */
  let xArr = null, sArr = 0, puxou = false;
  esteira.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { xArr = e.clientX; sArr = esteira.scrollLeft; puxou = false; } });
  addEventListener('pointermove', e => { if (xArr === null) return; if (Math.abs(e.clientX - xArr) > 6) { puxou = true; esteira.classList.add('puxando'); } if (puxou) esteira.scrollLeft = sArr - (e.clientX - xArr); });
  addEventListener('pointerup', () => { xArr = null; esteira.classList.remove('puxando'); espera(2500); });
  esteira.addEventListener('click', e => { if (puxou) { e.preventDefault(); puxou = false; } }, true);
  marca();

  $('#falta').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('#pedido').value.trim();
    if (t) window.open(zap(`Oi, Amigão! Vocês têm ${t}?`), '_blank', 'noopener');
  });

  /* ---------- entradas ---------- */
  const alvos = $$('[data-revela]');
  if (calmo || !('IntersectionObserver' in window)) alvos.forEach(a => a.classList.add('visto'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(a => io.observe(a));
  }

  /* topo: cor da cena na capa, branco depois */
  new IntersectionObserver(e => document.body.classList.toggle('desceu', !e[0].isIntersecting), { rootMargin: '-90px 0px 0px' }).observe($('.capa'));

  /* figurinhas da capa: arraste com o mouse ou toque para girar (só enfeite) */
  $$('.figs .fig').forEach(f => {
    let sx, sy, bx = 0, by = 0;
    f.addEventListener('pointerdown', e => {
      f.classList.remove('gira'); requestAnimationFrame(() => f.classList.add('gira'));
      if (e.pointerType !== 'mouse') return;
      e.preventDefault();
      sx = e.clientX - bx; sy = e.clientY - by; f.setPointerCapture(e.pointerId); f.classList.add('pega');
    });
    f.addEventListener('pointermove', e => {
      if (!f.classList.contains('pega')) return;
      bx = e.clientX - sx; by = e.clientY - sy;
      f.style.setProperty('--px', `${bx}px`); f.style.setProperty('--py', `${by}px`);
    });
    ['pointerup', 'pointercancel'].forEach(n => f.addEventListener(n, () => f.classList.remove('pega')));
  });
})();
