const $ = id => document.getElementById(id);
const formatAcuity = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const acuities = [
  ...[800, 400, 200, 160, 150, 125, 100, 80, 63, 60, 50, 40, 32, 30, 25, 20, 16, 15, 12.5, 10]
    .map(denominator => ({ numerator: 20, denominator })),
];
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
// Digits share the letter optotypes' 5-unit box and nominal 1-unit strokes.
const digits = {
  0: 'M2.5 0C.9 0 0 1 0 2.5S.9 5 2.5 5 5 4 5 2.5 4.1 0 2.5 0Z M2.5 1C3.45 1 4 1.55 4 2.5S3.45 4 2.5 4 1 3.45 1 2.5 1.55 1 2.5 1Z',
  1: 'M.5 1.2L2.15 0H3V4H4.5V5H.5V4H2V1.35L1.08 2Z',
  2: 'M0 1.18C.6 .38 1.44 0 2.5 0C4 0 5 .66 5 1.62C5 2.32 4.55 2.72 3.67 3.12L1.73 4H5V5H0V4.04L3.23 2.27C3.76 2 4 1.85 4 1.62C4 1.25 3.39 1 2.5 1C1.76 1 1.24 1.24 .8 1.79Z',
  3: 'M.17 .79C.81 .25 1.61 0 2.56 0C4 0 4.9 .56 4.9 1.4C4.9 1.83 4.65 2.2 4.19 2.44C4.71 2.67 5 3.04 5 3.55C5 4.44 4.03 5 2.51 5C1.5 5 .66 4.73 0 4.16L.67 3.42C1.17 3.83 1.77 4 2.51 4C3.45 4 4 3.82 4 3.51C4 3.18 3.55 3 2.69 3H1.62V2H2.68C3.47 2 3.9 1.79 3.9 1.49C3.9 1.17 3.41 1 2.56 1C1.85 1 1.31 1.15 .8 1.56Z',
  4: 'M3.15 0H4.2V3H5V4H4.2V5H3.2V4H0V3.04Z M3.2 1.32L1.46 3H3.2Z',
  5: 'M.3 0H4.8V1H1.3V2.01C1.65 1.9 2.04 1.85 2.49 1.85C4.03 1.85 5 2.46 5 3.43C5 4.42 4.07 5 2.46 5C1.51 5 .65 4.75 0 4.19L.65 3.43C1.12 3.81 1.74 4 2.46 4C3.44 4 4 3.8 4 3.44C4 3.05 3.46 2.85 2.49 2.85C1.95 2.85 1.5 2.96 1.06 3.18L.3 2.75Z',
  6: 'M4.85 .65L4.23 1.44C3.84 1.15 3.34 1 2.74 1C1.76 1 1.22 1.36 1.05 2.08C1.42 1.91 1.89 1.83 2.48 1.83C4.01 1.83 5 2.42 5 3.39C5 4.38 3.99 5 2.5 5C.86 5 0 4.2 0 2.65C0 .96 .96 0 2.74 0C3.55 0 4.26 .22 4.85 .65Z M1.03 3.16C1.15 3.76 1.61 4 2.5 4C3.43 4 4 3.79 4 3.39C4 3.02 3.46 2.83 2.48 2.83C1.85 2.83 1.35 2.95 1.03 3.16Z',
  7: 'M0 0H5V.94L2.15 5H.92L3.73 1H0Z',
  8: 'M2.5 0C3.95 0 4.85 .51 4.85 1.35C4.85 1.78 4.54 2.15 4.17 2.4C4.65 2.65 5 3.02 5 3.57C5 4.45 4.02 5 2.5 5S0 4.45 0 3.57C0 3.02 .35 2.65 .83 2.4C.46 2.15 .15 1.78 .15 1.35C.15 .51 1.05 0 2.5 0Z M2.5 1C1.64 1 1.15 1.13 1.15 1.43S1.64 1.91 2.5 1.91 3.85 1.73 3.85 1.43 3.36 1 2.5 1Z M2.5 2.91C1.57 2.91 1 3.13 1 3.52S1.57 4 2.5 4 4 3.91 4 3.52 3.43 2.91 2.5 2.91Z',
};
digits[9] = digits[6];
const figures = {
  'Círculo': 'M2.5 .5A2 2 0 1 1 2.5 4.5A2 2 0 1 1 2.5 .5Z',
  Quadrado: 'M.5 .5H4.5V4.5H.5Z',
  'Coração': 'M2.5 4.5C1.85 3.93 .5 2.84 .5 1.75C.5 .55 1.88 .05 2.5 1.22C3.12 .05 4.5 .55 4.5 1.75C4.5 2.84 3.15 3.93 2.5 4.5Z',
  Casa: 'M.5 2.3L2.5 .5L4.5 2.3V4.5H.5Z',
};
const modes = {
  Letras: Object.keys(sloan),
  Números: Object.keys(digits),
  Figuras: Object.keys(figures),
  'E direcional': ['Direita', 'Baixo', 'Esquerda', 'Cima'],
};
const red = '#e54848';
const green = '#41b84f';
const chart = $('chart');
const screen = $('screen');
const plate = $('plate');
const plateCount = 24;
let symbols = [];
let plateIndex = 0;
let stereoIndex = 0;
const stereoMode = 'Visão 3D';
const stereoPlates = [
  { arcseconds: 1600, cell: 7 },
  { arcseconds: 800, cell: 8 },
  { arcseconds: 400, cell: 5 },
  { arcseconds: 200, cell: 1 },
  { arcseconds: 100, cell: 9 },
  { arcseconds: 80, cell: 4 },
  { arcseconds: 60, cell: 6 },
  { arcseconds: 40, cell: 3 },
];
let gesture;
const counts = [3, 5, 1];
const maxCount = Math.max(...counts);
const startingAcuity = acuities.findIndex(({ denominator }) => denominator === 60);
const tapInterval = 300;
let presentation = 'normal';
let acuityIndex = startingAcuity;
let countIndex = 0;
let showClockDial = false;
let tapTimer;

const calibrationTarget = 10;
const tvDimensions = ['width', 'tv-height'];
const calibrationStorageKey = 'optovision.lastCalibration.v1';
let calibratedWidth;
let measuredBarWidth;

function restoreCalibration() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(calibrationStorageKey));
  } catch {
    return;
  }
  if (!saved || !Number.isFinite(saved.effectiveWidth) || saved.effectiveWidth < calibrationTarget ||
      !Number.isFinite(saved.width) || saved.width < Number($('width').min) ||
      !Number.isFinite(saved.height) || saved.height < Number($('tv-height').min)) return;

  $('width').value = saved.width;
  $('tv-height').value = saved.height;
  const distance = $('distance');
  if (Number.isFinite(saved.distance)) {
    distance.value = saved.distance;
    if (!distance.checkValidity()) distance.value = distance.defaultValue;
  }
  calibratedWidth = saved.effectiveWidth;
  $('calibration-status').textContent = 'Última calibração carregada deste dispositivo.';
}

function saveCalibration() {
  const distance = $('distance');
  const settings = {
    width: $('width').valueAsNumber,
    height: $('tv-height').valueAsNumber,
    distance: distance.checkValidity() ? distance.valueAsNumber : null,
    effectiveWidth: calibratedWidth,
  };
  try {
    localStorage.setItem(calibrationStorageKey, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

restoreCalibration();

function effectiveWidth() {
  return calibratedWidth ?? Math.min($('width').valueAsNumber, $('tv-height').valueAsNumber * 1920 / 1080);
}

function updateCalibrationMenu() {
  const calibrating = $('mode').value === 'Calibração';
  $('stereo-instructions').hidden = $('mode').value !== stereoMode;
  $('start').textContent = calibrating ? 'Exibir barra de 10 cm' : 'Iniciar apresentação';
  $('calibration-instructions').hidden = !calibrating;
  $('calibration-measurement').hidden = !calibrating || measuredBarWidth === undefined;
  $('calibration-status').hidden = !calibrating;
}

$('mode').addEventListener('change', updateCalibrationMenu);
for (const id of tvDimensions) {
  $(id).addEventListener('input', () => {
    calibratedWidth = undefined;
    measuredBarWidth = undefined;
    $('calibration-status').textContent = '';
    updateCalibrationMenu();
  });
}

$('calibration-measurement').addEventListener('submit', event => {
  event.preventDefault();
  if (measuredBarWidth === undefined) return;
  const value = $('bar-measurement').value.trim();
  const measurement = /^\d+(?:[.,]\d+)?$/.test(value) ? Number(value.replace(',', '.')) : NaN;
  const correctedWidth = measuredBarWidth * measurement / calibrationTarget;
  if (!Number.isFinite(correctedWidth) || correctedWidth < calibrationTarget) {
    $('calibration-status').textContent = 'Confira a medida em centímetros e digite um valor como 8,5.';
    return;
  }

  calibratedWidth = correctedWidth;
  measuredBarWidth = undefined;
  updateCalibrationMenu();
  const saved = saveCalibration();
  const confirmation = saved
    ? 'Medida aplicada e salva neste dispositivo.'
    : 'Medida aplicada para esta sessão. O navegador não permitiu salvá-la.';
  $('calibration-status').textContent = `${confirmation} Exiba a barra novamente e confirme que ela mede 10 cm na TV. Depois, escolha o teste.`;
  $('start').focus();
});

function randomize(excludePrevious = false) {
  const options = modes[$('mode').value];
  if (!options) return;

  const count = counts[countIndex];
  const previous = symbols.slice(0, count);
  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const index = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[index]] = [shuffled[index], shuffled[i]];
  }
  if (excludePrevious) {
    const fresh = shuffled.filter(symbol => !previous.includes(symbol));
    if (fresh.length >= count) {
      shuffled.splice(0, shuffled.length, ...fresh, ...shuffled.filter(symbol => previous.includes(symbol)));
    }
  }
  // Every central tap visibly changes the row, including rows of one optotype.
  if (shuffled[0] === symbols[0]) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  symbols = Array.from({ length: maxCount }, (_, index) => shuffled[index % shuffled.length]);
}

function optotype(mode, x, height, symbol) {
  const scale = height / 5;
  let path = mode === 'Números' ? digits[symbol] : sloan[symbol];
  let angle = mode === 'Números' && symbol === '9' ? 180 : 0;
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

function optotypeGroup(mode, height, denominator) {
  if (height > 900) {
    return denominator === 800 ? optotype(mode, 960, height, symbols[0]) : '';
  }
  const requestedCount = counts[countIndex];
  const width = 1680;
  const fits = count => height * (1 + (count - 1) * 1.1) <= width;
  const count = denominator >= 400
    ? [5, 3, 2, 1].find(candidate => candidate <= requestedCount && fits(candidate))
    : requestedCount;
  if (!count || !fits(count)) return '';
  const availableSpacing = (width - height) / Math.max(1, count - 1);
  const spacing = Math.min(height * 2, availableSpacing);
  return symbols.slice(0, count).map((symbol, index) =>
    optotype(mode, 960 + (index - (count - 1) / 2) * spacing, height, symbol)
  ).join('');
}

function drawDial() {
  if (!showClockDial) {
    const rayCount = 50;
    const rays = Array.from({ length: rayCount }, (_, index) => {
      const angle = index * 360 / rayCount;
      return `<line x1="72" y1="0" x2="430" y2="0" transform="rotate(${angle})"/>`;
    }).join('');
    return `<g transform="translate(960 540)">
      <g stroke="black" stroke-width="5" stroke-linecap="round">${rays}</g>
      <text x="-450" y="0" text-anchor="end" dominant-baseline="central" font-size="48">180°</text>
      <text x="450" y="0" dominant-baseline="central" font-size="48">0°</text>
    </g>`;
  }

  return Array.from({ length: 12 }, (_, index) => {
    const hour = index + 1;
    const angle = hour * Math.PI / 6;
    const x = 960 + 443 * Math.sin(angle);
    const y = 540 - 443 * Math.cos(angle);
    return `<path d="M-12 -113V-386 M0 -113V-386 M12 -113V-386"
      transform="translate(960 540) rotate(${hour * 30})" stroke="black" stroke-width="5"/>
      <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="40">${hour}</text>`;
  }).join('');
}

function drawAmsler() {
  const lines = Array.from({ length: 21 }, (_, index) => {
    const offset = index * 36;
    return `M${600 + offset} 180V900 M600 ${180 + offset}H1320`;
  }).join(' ');
  return `<path d="${lines}" stroke="black" stroke-width="3"/><circle cx="960" cy="540" r="9" fill="black"/>`;
}

function drawChart() {
  const mode = $('mode').value;
  const width = effectiveWidth();
  const distance = $('distance').valueAsNumber;
  const acuity = acuities[acuityIndex];
  const { numerator, denominator } = acuity;
  const inverted = presentation === 'inverted';
  const duochrome = presentation === 'red-green' || presentation === 'green-red';
  const [left, right] = presentation === 'green-red' ? [green, red] : [red, green];
  const ink = inverted ? 'white' : 'black';
  const paper = inverted || mode === 'Fixação' ? 'black' : 'white';
  const height = 2 * distance * 1000 * Math.tan(5 * denominator / numerator * Math.PI / 21600) * 1920 / (width * 10);
  screen.style.background = duochrome ? `linear-gradient(to right, ${left} 50%, ${right} 50%)` : paper;

  let drawing = `<rect width="1920" height="1080" fill="${paper}"/>`;
  if (mode === 'Calibração') {
    const bar = 1920 * calibrationTarget / width;
    drawing += `<path d="M${960 - bar / 2} 540h${bar}m-${bar} -25v50m${bar} -50v50" stroke="${ink}" stroke-width="4"/><text x="960" y="610" text-anchor="middle" font-size="36" fill="${ink}">Alvo: 10 cm</text>
      <text x="960" y="665" text-anchor="middle" font-size="34">Meça entre as marcas verticais.</text>
      <text x="960" y="714" text-anchor="middle" font-size="30">Mantenha pressionado para informar a medida.</text>`;
  } else if (mode === 'Fixação') {
    drawing += '<circle cx="960" cy="540" r="20" fill="white"/>';
  } else if (mode === 'Dial astigmático') {
    drawing += drawDial();
  } else if (mode === 'Grade de Amsler') {
    drawing += drawAmsler();
  } else {
    if (duochrome) {
      drawing = `<rect width="960" height="1080" fill="${left}"/><rect x="960" width="960" height="1080" fill="${right}"/>`;
    }
    const glyphs = optotypeGroup(mode, height, denominator);
    const decimal = numerator / denominator;
    const logMAR = Math.log10(denominator / numerator);
    drawing += `<g fill="${ink}" color="${ink}">
      ${glyphs || '<text x="960" y="540" text-anchor="middle" font-size="44">Optótipos grandes demais para a área calibrada. Reduza o tamanho.</text>'}
      <text id="acuity-label" x="1860" y="900" text-anchor="end" font-size="40">
        <tspan x="1860" font-size="48">${numerator}/${String(denominator).replace('.', ',')}</tspan>
        <tspan x="1860" dy="48">${denominator === 800 ? decimal.toLocaleString('pt-BR', { minimumFractionDigits: 3 }) : formatAcuity.format(decimal)}</tspan>
        <tspan x="1860" dy="48">LogMAR ${formatAcuity.format(logMAR)}</tspan>
      </text>
    </g>`;
  }
  chart.innerHTML = drawing;
}

function stereoHalfShift(arcseconds) {
  const radians = arcseconds * Math.PI / (180 * 3600);
  const distanceCm = $('distance').valueAsNumber * 100;
  return distanceCm * Math.tan(radians / 2) * 1920 / effectiveWidth();
}

function drawStereoPlate() {
  const { arcseconds, cell } = stereoPlates[stereoIndex];
  const disparity = 2 * stereoHalfShift(arcseconds);
  const canvas = $('stereo-canvas');
  const calibrationScale = Math.min(screen.clientWidth / 1920, screen.clientHeight / 1080);
  // The side margins reduce the field of view while preserving the calibrated scale.
  canvas.width = 4 * Math.ceil(canvas.clientWidth / calibrationScale / 4);
  canvas.height = 4 * Math.ceil(canvas.clientHeight / calibrationScale / 4);
  const { width, height } = canvas;
  const context = canvas.getContext('2d', { alpha: false });
  const image = context.createImageData(width, height);
  const dotSize = 4;
  const padding = Math.ceil(disparity / dotSize) + 1;
  const columns = width / dotSize + 2 * padding;
  const levels = new Uint8Array(columns * height / dotSize);

  // Each plate keeps the same dot pattern with the same calibration.
  let seed = Math.imul(stereoIndex + 1, 0x9e3779b9);
  for (let i = 0; i < levels.length; i++) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    levels[i] = (seed >>> 31) ? 230 : 76;
  }

  // Smooth the entire field equally in both eyes before applying a fractional
  // shift, so the disk is less likely to look blurrier than its surroundings.
  const dotAt = (row, x) => levels[row + Math.floor(x / dotSize)];
  const textureAt = (row, x) =>
    (dotAt(row, x - 1) + 2 * dotAt(row, x) + dotAt(row, x + 1)) / 4;

  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const maskContext = mask.getContext('2d', { willReadFrequently: true });
  const cellWidth = width / 3;
  const cellHeight = height / 3;
  const cellIndex = cell - 1;
  const centerX = (cellIndex % 3 + 0.5) * cellWidth;
  const centerY = (Math.floor(cellIndex / 3) + 0.5) * cellHeight;
  const radius = Math.min(cellWidth, cellHeight) * 0.34;
  const target = new Path2D();
  // Encode the disk only in the green image. A single circular mask avoids
  // the two displaced silhouettes that can show through imperfect filters.
  target.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  maskContext.fill(target);
  const coverage = maskContext.getImageData(0, 0, width, height).data;
  const sampleShift = Math.floor(-disparity);
  const fraction = -disparity - sampleShift;
  for (let y = 0; y < height; y++) {
    const rowStart = Math.floor(y / dotSize) * columns + padding;
    for (let x = 0; x < width; x++) {
      const pixel = (y * width + x) * 4;
      const red = textureAt(rowStart, x);
      const sample = x + sampleShift;
      const from = textureAt(rowStart, sample);
      const to = textureAt(rowStart, sample + 1);
      const alpha = coverage[pixel + 3] / 255;
      const green = red + alpha * (from + fraction * (to - from) - red);
      image.data[pixel] = red;
      image.data[pixel + 1] = green;
      image.data[pixel + 2] = 142;
      image.data[pixel + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  context.strokeStyle = '#27273b';
  context.lineWidth = 5;
  context.beginPath();
  for (let i = 1; i < 3; i++) {
    context.moveTo(i * cellWidth, 0);
    context.lineTo(i * cellWidth, height);
    context.moveTo(0, i * cellHeight);
    context.lineTo(width, i * cellHeight);
  }
  context.stroke();

  const numberTileSize = 90;
  context.font = 'bold 76px system-ui';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  for (let i = 0; i < 9; i++) {
    const x = (i % 3) * cellWidth + 20;
    const y = Math.floor(i / 3) * cellHeight + 14;
    context.fillStyle = '#fff';
    context.fillRect(x, y, numberTileSize, numberTileSize);
    context.fillStyle = '#000';
    context.fillText(String(i + 1), x + numberTileSize / 2, y + numberTileSize / 2);
  }

  $('stereo-position').textContent = `${stereoIndex + 1} / ${stereoPlates.length} · ${arcseconds.toLocaleString('pt-BR')}″`;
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
}

function movePlate(step) {
  plateIndex = Math.max(0, Math.min(plateCount - 1, plateIndex + step));
  showPlate();
}

function clearTap() {
  clearTimeout(tapTimer);
  tapTimer = undefined;
}

function showMenu() {
  clearTap();
  $('menu').hidden = false;
  updateCalibrationMenu();
  $('start').focus();
}

$('start').onclick = () => {
  const mode = $('mode').value;
  const ishihara = mode === 'Ishihara';
  const stereo = mode === stereoMode;
  const hasOptotypes = Object.hasOwn(modes, mode);
  const fields = hasOptotypes || stereo ? ['distance', ...tvDimensions] : mode === 'Calibração' ? tvDimensions : [];
  const invalid = fields.find(id => !$(id).checkValidity());
  if (invalid) {
    $(invalid).reportValidity();
    return;
  }
  if (mode === 'Calibração') {
    measuredBarWidth = effectiveWidth();
    $('bar-measurement').value = '';
    $('calibration-status').textContent = '';
  }
  chart.toggleAttribute('hidden', ishihara || stereo);
  $('stereo-canvas').hidden = !stereo;
  screen.classList.toggle('stereo', stereo);
  $('stereo-position').hidden = !stereo;
  $('stereo-rotate').hidden = !stereo;
  $('plate-error').hidden = true;
  plate.hidden = !ishihara;
  $('plate-number').hidden = !ishihara;
  if (ishihara) {
    screen.style.background = 'white';
    showPlate();
  } else if (stereo) {
    stereoIndex = 0;
    screen.style.background = 'black';
    drawStereoPlate();
  } else {
    presentation = 'normal';
    acuityIndex = startingAcuity;
    countIndex = 0;
    showClockDial = false;
    symbols = [];
    randomize();
    drawChart();
  }
  $('menu').hidden = true;
};

screen.addEventListener('pointerdown', event => {
  if (gesture || !event.isPrimary || event.button !== 0) return;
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
  const mode = $('mode').value;
  const horizontalSwipe = Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy);
  if (mode === stereoMode) {
    if (horizontalSwipe && matchMedia('(orientation: landscape)').matches) {
      const next = Math.max(0, Math.min(stereoPlates.length - 1, stereoIndex + (dx < 0 ? 1 : -1)));
      if (next !== stereoIndex) {
        stereoIndex = next;
        drawStereoPlate();
      }
    }
    return;
  }
  if (mode === 'Ishihara') {
    if (horizontalSwipe) movePlate(dx < 0 ? 1 : -1);
    return;
  }
  if (mode === 'Dial astigmático') {
    if (horizontalSwipe) {
      showClockDial = !showClockDial;
      drawChart();
    }
    return;
  }
  if (!Object.hasOwn(modes, mode)) return;
  if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) {
    clearTap();
    const next = Math.max(0, Math.min(acuities.length - 1, acuityIndex + (dy < 0 ? -1 : 1)));
    if (next === acuityIndex) return;
    acuityIndex = next;
    randomize(true);
  } else if (Math.abs(dx) > 30) {
    clearTap();
    if (dx > 0) {
      presentation = presentation === 'inverted' ? 'normal' : 'inverted';
    } else {
      const next = { 'red-green': 'green-red', 'green-red': 'normal' };
      presentation = next[presentation] ?? 'red-green';
    }
  } else {
    const { left, top, width, height } = screen.getBoundingClientRect();
    const central = Math.abs(x - left - width / 2) <= width / 4 &&
      Math.abs(y - top - height / 2) <= height / 4;
    if (!central || Date.now() - start >= 400 || Math.hypot(dx, dy) >= 20) return;
    if (tapTimer === undefined) {
      tapTimer = setTimeout(() => {
        tapTimer = undefined;
        randomize();
        drawChart();
      }, tapInterval);
      return;
    }
    clearTap();
    countIndex = (countIndex + 1) % counts.length;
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
screen.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('menu').hidden) showMenu();
});

// Browsers release the lock when the app goes into the background.
let screenWakeLock;
let requestingScreenWakeLock = false;

async function keepScreenAwake() {
  if (!navigator.wakeLock || document.visibilityState !== 'visible' ||
      (screenWakeLock && !screenWakeLock.released) || requestingScreenWakeLock) return;

  requestingScreenWakeLock = true;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (document.visibilityState !== 'visible') {
      await lock.release();
      return;
    }
    screenWakeLock = lock;
  } catch {
    // The browser can deny a lock. Retry on the next tap or return to the app.
  } finally {
    requestingScreenWakeLock = false;
  }
}

document.addEventListener('visibilitychange', keepScreenAwake);
document.addEventListener('click', keepScreenAwake);
window.addEventListener('pageshow', keepScreenAwake);
window.addEventListener('resize', () => {
  if (!$('menu').hidden || $('mode').value !== stereoMode ||
      !matchMedia('(orientation: landscape)').matches) return;
  drawStereoPlate();
});
keepScreenAwake();


// Request a genuine landscape lock, where the browser permits it.
// Safari on iPhone may reject or lack this API; the portrait guard then
// pauses the presentation instead of changing the calibrated optotype size.
const landscapeQuery = matchMedia('(orientation: landscape)');
let orientationLockPending = false;
let orientationLocked = false;
async function maintainLandscape() {
  const orientation = window.screen.orientation;
  if (!orientation?.lock || orientationLockPending || orientationLocked ||
      document.visibilityState !== 'visible') return;
  orientationLockPending = true;
  try {
    await orientation.lock('landscape');
    orientationLocked = true;
  } catch {
    // Retry on the next interaction or return to the app.
  } finally {
    orientationLockPending = false;
  }
}
function onLandscapeChange() {
  if (!landscapeQuery.matches) {
    orientationLocked = false;
    if (gesture) {
      clearTimeout(gesture.timer);
      gesture = undefined;
    }
    clearTap();
    maintainLandscape();
  }
}
landscapeQuery.addEventListener('change', onLandscapeChange);
document.addEventListener('pointerdown', maintainLandscape, { capture: true });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') orientationLocked = false;
  else maintainLandscape();
});
window.addEventListener('pageshow', maintainLandscape);
document.addEventListener('fullscreenchange', () => {
  orientationLocked = false;
  maintainLandscape();
});
maintainLandscape();
