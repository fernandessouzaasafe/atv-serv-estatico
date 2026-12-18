let total = 0;

const contadorEl = document.getElementById('contador');
const botaoEl = document.getElementById('btn-confirmar');

botaoEl.addEventListener('click', () => {
  total += 1;
  contadorEl.textContent = total;
});
