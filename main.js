const botaoA11y = document.getElementById('a11y-btn');
const painelA11y = document.getElementById('a11y-panel');
const navbar = document.querySelector('nav');
const secoes = document.querySelectorAll('section[id], div[id]');
const linksNav = document.querySelectorAll('.nav-links a');

botaoA11y.addEventListener('click', () => {
  const aberto = painelA11y.classList.toggle('aberto');
  botaoA11y.setAttribute('aria-expanded', aberto);
});

document.addEventListener('click', (e) => {
  if (!painelA11y.contains(e.target) && e.target !== botaoA11y) {
    painelA11y.classList.remove('aberto');
    botaoA11y.setAttribute('aria-expanded', 'false');
  }
});

document.getElementById('toggle-contrast').addEventListener('change', (e) =>
  document.body.classList.toggle('a11y-contraste', e.target.checked));

document.getElementById('toggle-large').addEventListener('change', (e) =>
  document.body.classList.toggle('a11y-grande', e.target.checked));

document.getElementById('toggle-motion').addEventListener('change', (e) => {
  const video = document.querySelector('.hero-fundo');
  if (video) video.style.animationPlayState = e.target.checked ? 'paused' : 'running';
});

window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 40 ? 'rgba(8,6,14,0.97)' : '';

  let secaoAtual = '';
  secoes.forEach(s => { if (window.scrollY >= s.offsetTop - 90) secaoAtual = s.id; });
  linksNav.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${secaoAtual}` ? 'var(--branco)' : '';
  });
});

const itensStats = document.querySelectorAll('.item-stat');
const contadores = document.querySelectorAll('.contador');
let contado = false;

new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    itensStats.forEach((item, i) => {
      item.style.animationDelay = `${i * 0.13}s`;
      item.classList.add('visivel');
    });
    if (contado) return;
    contado = true;
    contadores.forEach(el => {
      const alvo = +el.dataset.alvo;
      const sufixo = el.dataset.sufixo || '';
      const incremento = alvo / (1800 / 16);
      let atual = 0;
      const t = setInterval(() => {
        atual = Math.min(atual + incremento, alvo);
        el.textContent = (atual >= 1000 ? Math.floor(atual).toLocaleString('pt-BR') : Math.floor(atual)) + sufixo;
        if (atual >= alvo) clearInterval(t);
      }, 16);
    });
  });
}, { threshold: 0.2 }).observe(document.getElementById('stats'));

const cards = document.querySelectorAll('.card');
cards.forEach((card, i) => {
  card.style.cssText = `opacity:0; transform:translateX(-18px); transition:opacity .55s ease ${i*.13}s, transform .55s ease ${i*.13}s`;
});

const obsCards = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.style.opacity = '1';
      entrada.target.style.transform = 'none';
    }
  });
}, { threshold: 0.12 });

cards.forEach(c => obsCards.observe(c));
