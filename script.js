const state = { day: 1, energy: 120, minerals: 80, science: 20, progress: 18 };

const el = {
  day: document.querySelector('#day'), energy: document.querySelector('#energy'),
  minerals: document.querySelector('#minerals'), science: document.querySelector('#science'),
  progress: document.querySelector('#progress'), progressLabel: document.querySelector('#progress-label'),
  status: document.querySelector('#status')
};

function render(message) {
  el.day.textContent = state.day;
  el.energy.textContent = state.energy;
  el.minerals.textContent = state.minerals;
  el.science.textContent = state.science;
  el.progress.style.width = state.progress + '%';
  el.progressLabel.textContent = `PROGRESO DE COLONIZACIÓN ${state.progress}%`;
  if (message) el.status.textContent = 'EvliPkio: ' + message;
}

function advance() { state.day++; render(); }

const startScreen = document.querySelector('#start-screen');
document.querySelector('#play-button').addEventListener('click', () => {
  document.body.classList.add('started');
  startScreen.classList.add('hidden');
  el.status.textContent = 'EvliPkio: expedición iniciada.';
  setTimeout(() => startScreen.remove(), 500);
});

document.querySelector('#scan').addEventListener('click', () => {
  if (state.energy < 10) return render('no queda suficiente energía para explorar.');
  state.energy -= 10; state.science += 8; advance();
  render('hallazgo científico registrado en EvliPkio Prime.');
});

document.querySelector('#extract').addEventListener('click', () => {
  if (state.energy < 8) return render('no queda suficiente energía para extraer.');
  state.energy -= 8; state.minerals += 18; advance();
  render('extracción minera completada.');
});

document.querySelector('#research').addEventListener('click', () => {
  if (state.energy < 12) return render('no queda suficiente energía para investigar.');
  state.energy -= 12; state.science += 14; advance();
  render('nueva tecnología desarrollada.');
});

document.querySelector('#colony').addEventListener('click', () => {
  if (state.minerals < 15) return render('se necesitan 15 minerales para avanzar.');
  state.minerals -= 15; state.progress = Math.min(100, state.progress + 12);
  advance();
  if (state.progress === 100) render('¡EvliPkio ha completado la colonización!');
  else render('los módulos de colonización avanzaron.');
});

render();
