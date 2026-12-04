const $ = id => document.getElementById(id);
const denominators = [400, 200, 160, 125, 100, 80, 63, 50, 40, 32, 25, 20, 16, 12.5, 10];
// Sloan letterforms drawn on a 5-unit grid with nominal 1-unit strokes.
const sloan = {
  C: 'M4.665 1.25L3.799 1.75A1.5 1.5 0 1 0 3.799 3.25L4.665 3.75A2.5 2.5 0 1 1 4.665 1.25Z',
  D: 'M0 0H2.5A2.5 2.5 0 0 1 2.5 5H0Z M1 1H2.5A1.5 1.5 0 0 1 2.5 4H1Z',
  H: 'M0 0H1V2H4V0H5V5H4V3H1V5H0Z',
  K: 'M0 0H1V2.15L3.65 0H5L2.3 2.35L5 5H3.6L1.55 3.02L1 3.5V5H0Z',
  N: 'M0 0H1L4 3.4V0H5V5H4L1 1.6V5H0Z',
  O: 'M2.5 0A2.5 2.5 0 1 1 2.5 5A2.5 2.5 0 1 1 2.5 0Z M2.5 1A1.5 1.5 0 1 1 2.5 4A1.5 1.5 0 1 1 2.5 1Z',
  R: 'M0 0H3.5A1.5 1.5 0 0 1 3.5 3H3.2L5 5H3.65L1.85 3H1V5H0Z M1 1V2H3.5A.5 .5 0 0 0 3.5 1Z',
  S: 'M4.8 .67C4.15 .22 3.33 0 2.5 0C1.12 0 0 .54 0 1.55C0 2.32 .64 2.72 1.75 2.94L3.2 3.22C3.72 3.32 4 3.42 4 3.65C4 3.95 3.38 4 2.63 4C1.88 4 1.16 3.77 .62 3.45L0 4.29C.75 4.75 1.62 5 2.58 5C3.94 5 5 4.54 5 3.55C5 2.75 4.42 2.41 3.33 2.2L1.87 1.92C1.34 1.82 1 1.72 1 1.49C1 1.16 1.65 1 2.48 1C3.13 1 3.73 1.19 4.22 1.47Z',
  V: 'M0 0H1.08L2.5 3.68L3.92 0H5L3.05 5H1.95Z',
  Z: 'M0 0H5V.94L1.38 4H5V5H0V4.06L3.62 1H0Z',
};
const figures = {
  'Círculo': 'M2.5 .5A2 2 0 1 1 2.5 4.5A2 2 0 1 1 2.5 .5Z',
  Quadrado: 'M.5 .5H4.5V4.5H.5Z',
  'Coração': 'M2.5 4.5C1.85 3.93 .5 2.84 .5 1.75C.5 .55 1.88 .05 2.5 1.22C3.12 .05 4.5 .55 4.5 1.75C4.5 2.84 3.15 3.93 2.5 4.5Z',
  Casa: 'M.5 2.3L2.5 .5L4.5 2.3V4.5H.5Z',
};
const modes = {
  Letras: Object.keys(sloan),
  Números: [...'23456789'],
  Figuras: Object.keys(figures),
  'E direcional': ['Direita', 'Baixo', 'Esquerda', 'Cima'],
  Duocromático: Object.keys(sloan),
};
const red = '#e54848';
const green = '#41b84f';
const chart = $('chart');
const screen = $('screen');
const plate = $('plate');
const plateCount = 24;
let symbols = [];
let plateIndex = 0;
let gesture;
let presentation = 'normal';

$('acuity').innerHTML = denominators.map(d =>
  `<option value="${d}" ${d === 20 ? 'selected' : ''}>20/${d}</option>`
).join('');

function updateSettings() {
  const mode = $('mode').value;
  const hasOptotypes = Object.hasOwn(modes, mode);
  $('contrast-setting').hidden = mode === 'Duocromático' || mode === 'Ishihara' || mode === 'Fixação';
  $('acuity-setting').hidden = !hasOptotypes;
  $('count-setting').hidden = !hasOptotypes;
}

$('mode').addEventListener('change', updateSettings);
$('tv').addEventListener('input', event => {
  const inches = event.target.valueAsNumber;
  if (inches > 0) {
    $('width').value = (inches * 2.54 * 16 / Math.sqrt(337)).toFixed(1);
  }
});

function randomize() {
  const options = modes[$('mode').value];
  if (!options) return;

  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const index = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[index]] = [shuffled[index], shuffled[i]];
  }
  // Every central tap visibly changes the row, including rows of one optotype.
  if (shuffled[0] === symbols[0]) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  const count = Number($('count').value);
  symbols = Array.from({ length: count }, (_, index) => shuffled[index % shuffled.length]);
}

function optotype(mode, x, height, symbol) {
  if (mode === 'Números') {
    return `<text data-optotype="${symbol}" x="${x}" y="540" dominant-baseline="central" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="${height / .72}">${symbol}</text>`;
  }
  const scale = height / 5;
  let path = sloan[symbol];
  let angle = 0;
  let style = 'fill-rule="evenodd"';
  if (mode === 'E direcional') {
    angle = modes[mode].indexOf(symbol) * 90;
    path = 'M0 0H5V1H1V2H5V3H1V4H5V5H0Z';
  } else if (mode === 'Figuras') {
    path = figures[symbol];
    style = 'fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round"';
  }
  return `<path data-optotype="${symbol}" d="${path}" ${style} transform="translate(${x} 540) rotate(${angle}) scale(${scale}) translate(-2.5 -2.5)"/>`;
}

function optotypeGroup(mode, height) {
  const count = symbols.length;
  const width = 1550;
  const glyphWidth = mode === 'Números' ? height / .72 : height;
  const availableSpacing = (width - glyphWidth) / Math.max(1, count - 1);
  const spacing = Math.min(height * 2, availableSpacing);
  if (glyphWidth > width || height > 900 || (count > 1 && spacing < glyphWidth * 1.1)) return '';
  return symbols.map((symbol, index) =>
    optotype(mode, 845 + (index - (count - 1) / 2) * spacing, height, symbol)
  ).join('');
}

function drawChart() {
  const mode = $('mode').value;
  const width = $('width').valueAsNumber;
  const distance = $('distance').valueAsNumber;
  const denominator = Number($('acuity').value);
  const inverted = presentation === 'inverted';
  const duochrome = presentation === 'duochrome';
  const ink = inverted ? 'white' : 'black';
  const paper = inverted || mode === 'Fixação' ? 'black' : 'white';
  const height = 2 * distance * 1000 * Math.tan(5 * denominator / 20 * Math.PI / 21600) * 1920 / (width * 10);
  screen.style.background = duochrome ? `linear-gradient(to right, ${red} 50%, ${green} 50%)` : paper;

  let drawing = `<rect width="1920" height="1080" fill="${paper}"/>`;
  if (mode === 'Calibração') {
    const bar = 19200 / width;
    drawing += `<path d="M${960 - bar / 2} 540h${bar}m-${bar} -25v50m${bar} -50v50" stroke="${ink}" stroke-width="4"/><text x="960" y="610" text-anchor="middle" font-size="36" fill="${ink}">10 cm</text>`;
  } else if (mode === 'Fixação') {
    drawing += '<circle cx="960" cy="540" r="10" fill="white"/>';
  } else {
    if (duochrome) {
      drawing = `<rect width="960" height="1080" fill="${red}"/><rect x="960" width="960" height="1080" fill="${green}"/>`;
    }
    const group = optotypeGroup(mode, height);
    drawing += group
      ? `<g fill="${ink}" color="${ink}">${group}<text x="1860" y="540" text-anchor="end" dominant-baseline="central" font-size="44">20/${denominator}</text></g>`
      : `<text x="960" y="540" text-anchor="middle" font-size="44" fill="${ink}">Optótipos grandes demais para a área calibrada. Reduza o tamanho.</text>`;
  }
  chart.innerHTML = drawing;
}

plate.addEventListener('error', () => {
  if (!plate.hidden) $('plate-error').hidden = false;
});

function showPlate() {
  $('plate-error').hidden = true;
  const number = String(plateIndex + 1).padStart(2, '0');
  plate.src = `./assets/ishihara/${number}.png`;
  plate.alt = `Prancha Ishihara ${plateIndex + 1}`;
  $('plate-number').textContent = `${plateIndex + 1} / ${plateCount}`;
  $('prev').disabled = plateIndex === 0;
  $('next').disabled = plateIndex === plateCount - 1;
}

function movePlate(step) {
  plateIndex = Math.max(0, Math.min(plateCount - 1, plateIndex + step));
  showPlate();
}

function showMenu() {
  $('menu').hidden = false;
  $('start').focus();
}

$('prev').onclick = () => movePlate(-1);
$('next').onclick = () => movePlate(1);
$('back').onclick = showMenu;

$('start').onclick = () => {
  const ishihara = $('mode').value === 'Ishihara';
  if (!ishihara) {
    const invalid = ['distance', 'width'].find(id => !$(id).checkValidity());
    if (invalid) {
      $(invalid).reportValidity();
      return;
    }
  }
  chart.toggleAttribute('hidden', ishihara);
  $('plate-error').hidden = true;
  plate.hidden = !ishihara;
  $('plate-controls').hidden = !ishihara;
  if (ishihara) {
    screen.style.background = 'white';
    showPlate();
  } else {
    const mode = $('mode').value;
    presentation = mode === 'Duocromático' ? 'duochrome' : $('contrast').value;
    randomize();
    drawChart();
  }
  $('menu').hidden = true;
};

screen.addEventListener('pointerdown', event => {
  if (gesture || !event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
  screen.setPointerCapture(event.pointerId);
  gesture = {
    id: event.pointerId, x: event.clientX, y: event.clientY, start: Date.now(),
    timer: setTimeout(showMenu, 650),
  };
});

screen.addEventListener('pointermove', event => {
  if (gesture?.id !== event.pointerId) return;
  if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 20) {
    clearTimeout(gesture.timer);
  }
});

screen.addEventListener('pointerup', event => {
  if (gesture?.id !== event.pointerId) return;
  const { x, y, start, timer } = gesture;
  clearTimeout(timer);
  gesture = undefined;
  if (!$('menu').hidden) return;
  const dx = event.clientX - x;
  const dy = event.clientY - y;
  if ($('mode').value === 'Ishihara') {
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) movePlate(dx < 0 ? 1 : -1);
    return;
  }
  if (!Object.hasOwn(modes, $('mode').value)) return;
  if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) {
    const acuity = $('acuity');
    acuity.selectedIndex = Math.max(0, Math.min(denominators.length - 1, acuity.selectedIndex + (dy < 0 ? 1 : -1)));
  } else if (Math.abs(dx) > 30) {
    presentation = dx > 0 ? 'inverted' : 'duochrome';
  } else {
    const { left, top, width, height } = screen.getBoundingClientRect();
    const central = Math.abs(x - left - width / 2) <= width / 4 &&
      Math.abs(y - top - height / 2) <= height / 4;
    if (!central || Date.now() - start >= 400 || Math.hypot(dx, dy) >= 20) return;
    randomize();
  }
  drawChart();
});

function cancelGesture(event) {
  if (gesture?.id !== event.pointerId) return;
  clearTimeout(gesture.timer);
  gesture = undefined;
}

screen.addEventListener('pointercancel', cancelGesture);
screen.addEventListener('lostpointercapture', cancelGesture);
screen.addEventListener('contextmenu', event => {
  if (!event.target.closest('button')) event.preventDefault();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('menu').hidden) showMenu();
});
updateSettings();
