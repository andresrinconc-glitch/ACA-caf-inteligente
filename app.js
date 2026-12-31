// Menú en celular
const btn = document.getElementById('menu-btn');
btn.addEventListener('click', () => {
  const abierto = document.getElementById('menu').classList.toggle('abierto');
  btn.setAttribute('aria-expanded', abierto);
});

// Pestañas de tecnologías
const tabs = document.querySelectorAll('[data-tab]');
function mostrar(id) {
  document.querySelectorAll('.panel').forEach(p => p.hidden = p.id !== id);
  tabs.forEach(t => t.classList.toggle('activo', t.dataset.tab === id));
}
if (tabs.length) {
  tabs.forEach(t => t.addEventListener('click', () => mostrar(t.dataset.tab)));
  const inicial = location.hash.slice(1);
  mostrar([...tabs].some(t => t.dataset.tab === inicial) ? inicial : tabs[0].dataset.tab);
}

// Visor de la galería
const visor = document.getElementById('visor');
if (visor) {
  document.querySelectorAll('.thumb').forEach(b => b.addEventListener('click', () => {
    const img = visor.querySelector('img');
    img.src = b.dataset.src;
    img.alt = b.querySelector('img').alt;
    visor.showModal();
  }));
  document.getElementById('cerrar').addEventListener('click', () => visor.close());
}

// Cuestionario
const quiz = document.getElementById('quiz');
if (quiz) {
  quiz.addEventListener('submit', e => {
    e.preventDefault();
    const datos = new FormData(quiz);
    const salida = document.getElementById('resultado');
    if ([...datos.keys()].length < 3) {
      salida.textContent = 'Responde las tres preguntas.';
      return;
    }
    const puntos = [...datos.values()].reduce((s, v) => s + Number(v), 0);
    salida.textContent = `Acertaste ${puntos} de 3.`;
  });
}
