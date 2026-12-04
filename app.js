const $ = id => document.getElementById(id);
const denominators = [400, 200, 160, 125, 100, 80, 63, 50, 40, 32, 25, 20, 16, 12.5, 10];
const alphabets = {
  Letras: 'CDHKNORSVZ',
  Números: '23456789',
  Figuras: '●■▲◆★',
  Duocromático: 'CDHKNORSVZ',
};
const chart = $('chart');
const screen = $('screen');
const plate = $('plate');
const importedPlateCount = 38;
// Recortes quadrados nas imagens IIIF da edição integral de 1937 (NDL 1679359).
// Cada linha contém a página do escaneamento, x, y e o lado do recorte em pixels.
const archiveCrops = [
  [20, 3150, 877, 1789],
  [21, 810, 911, 1744],
  [21, 3139, 877, 1789],
  [22, 788, 900, 1766],
  [22, 3105, 889, 1778],
  [23, 821, 922, 1732],
  [23, 3128, 866, 1800],
  [24, 788, 911, 1766],
  [24, 3128, 866, 1800],
  [25, 776, 866, 1778],
  [25, 3082, 855, 1789],
  [26, 788, 877, 1766],
  [26, 3082, 855, 1800],
  [27, 776, 877, 1778],
  [27, 3082, 855, 1811],
  [28, 765, 866, 1789],
  [28, 3082, 855, 1800],
  [29, 776, 877, 1778],
  [29, 3094, 866, 1811],
  [30, 742, 877, 1811],
  [30, 3082, 866, 1822],
  [31, 742, 900, 1811],
  [31, 3049, 911, 1811],
  [32, 742, 922, 1811],
  [32, 3105, 877, 1811],
  [33, 709, 877, 1845],
  [33, 3094, 866, 1822],
  [34, 686, 889, 1834],
  [34, 3082, 877, 1811],
  [35, 742, 900, 1811],
  [35, 3038, 900, 1778],
  [36, 686, 810, 1811],
];
const archivePlateUrls = archiveCrops.map(([page, x, y, size]) => {
  const frame = String(page).padStart(7, '0');
  return `https://dl.ndl.go.jp/api/iiif/1679359/R${frame}/${x},${y},${size},${size}/800,/0/default.jpg`;
});
let symbols = [];
let importedPlateUrls = [];
let activePlateUrls = [];
let plateIndex = 0;
let importVersion = 0;
let gesture;
let lastTap = 0;

$('acuity').innerHTML = denominators.map(d =>
  `<option value="${d}" ${d === 20 ? 'selected' : ''}>20/${d}</option>`
).join('');

function updateSettings() {
  const mode = $('mode').value;
  const hasOptotypes = mode in alphabets || mode === 'Landolt C';
  $('contrast-setting').hidden = mode === 'Duocromático' || mode === 'Ishihara';
  $('acuity-setting').hidden = !hasOptotypes;
  $('count-setting').hidden = !hasOptotypes;
  $('plate-setting').hidden = mode !== 'Ishihara';
}

$('mode').addEventListener('change', updateSettings);
$('plate-edition').addEventListener('change', () => {
  const importing = $('plate-edition').value === 'local';
  $('plate-source').hidden = importing;
  $('plate-import').hidden = !importing;
});
$('tv').addEventListener('input', event => {
  const inches = event.target.valueAsNumber;
  if (inches > 0) {
    $('width').value = (inches * 2.54 * 16 / Math.sqrt(337)).toFixed(1);
  }
});

function randomize() {
  symbols = Array.from({ length: 5 }, () => Math.random());
  drawChart();
}

function optotype(mode, x, y, height, sample) {
  if (mode === 'Landolt C') {
    const angle = Math.floor(sample * 8) * 45;
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${height / 5})"><path d="M2.44949 -.5 A2.5 2.5 0 1 0 2.44949 .5 L1.41421 .5 A1.5 1.5 0 1 1 1.41421 -.5 Z"/></g>`;
  }
  const alphabet = alphabets[mode];
  return `<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="${height / .72}">${alphabet[Math.floor(sample * alphabet.length)]}</text>`;
}

function optotypeGroup(mode, center, width, height, maxHeight) {
  let count = Number($('count').value);
  // Text glyphs can be wider than the nominal optotype height.
  const glyphWidth = mode === 'Landolt C' ? height : height / .72;
  while (count > 1 && (count - 1) * height * 2 + glyphWidth > width) count -= 2;
  if (glyphWidth > width || height > maxHeight) return '';
  return symbols.slice(0, count).map((sample, index) =>
    optotype(mode, center + (index - (count - 1) / 2) * height * 2, 540, height, sample)
  ).join('');
}

function drawChart() {
  const mode = $('mode').value;
  const width = $('width').valueAsNumber;
  const distance = $('distance').valueAsNumber;
  const denominator = Number($('acuity').value);
  const inverted = $('contrast').value === 'inverted' && mode !== 'Duocromático';
  const ink = inverted ? 'white' : 'black';
  const paper = inverted ? 'black' : 'white';
  const height = 2 * distance * 1000 * Math.tan(5 * denominator / 20 * Math.PI / 21600) * 1920 / (width * 10);
  screen.style.backgroundColor = paper;

  let drawing = `<rect width="1920" height="1080" fill="${paper}"/>`;
  if (mode === 'Calibração') {
    const bar = 19200 / width;
    drawing += `<path d="M${960 - bar / 2} 540h${bar}m-${bar} -25v50m${bar} -50v50" stroke="${ink}" stroke-width="4"/><text x="960" y="610" text-anchor="middle" font-size="36" fill="${ink}">10 cm</text>`;
  } else if (mode === 'Fixação') {
    drawing += '<circle cx="960" cy="540" r="10" fill="red"/>';
  } else {
    const duochrome = mode === 'Duocromático';
    if (duochrome) {
      drawing += '<rect width="960" height="1080" fill="#e54848"/><rect x="960" width="960" height="1080" fill="#41b84f"/>';
    }
    const group = duochrome
      ? [480, 1440].map(center => optotypeGroup(mode, center, 880, height, 900)).join('')
      : optotypeGroup(mode, 845, 1550, height, 900);
    drawing += group
      ? `<g fill="${ink}">${group}<text x="1860" y="540" text-anchor="end" dominant-baseline="central" font-size="44">20/${denominator}</text></g>`
      : `<text x="960" y="540" text-anchor="middle" font-size="44" fill="${ink}">Optótipos grandes demais para a área calibrada. Reduza o tamanho.</text>`;
  }
  chart.innerHTML = drawing;
}

function plateOrder(files) {
  const ordered = Array(importedPlateCount).fill(null);
  if (files.length !== importedPlateCount) return null;
  for (const file of files) {
    const match = /^(\d{1,2})\.(?:jpe?g|png)$/i.exec(file.name);
    const index = match ? Number(match[1]) - 1 : -1;
    if (index < 0 || index >= importedPlateCount || ordered[index]) return null;
    ordered[index] = file;
  }
  return ordered;
}

function canLoadImage(url) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = url;
  });
}

$('plate-files').addEventListener('change', async event => {
  const version = ++importVersion;
  const files = plateOrder(Array.from(event.target.files));
  importedPlateUrls.forEach(url => URL.revokeObjectURL(url));
  importedPlateUrls = [];
  const status = $('plate-status');
  if (!files) {
    status.textContent = 'Selecione uma imagem para cada número de 01 a 38, sem duplicatas.';
    return;
  }

  status.textContent = 'Verificando as 38 imagens…';
  const urls = files.map(file => URL.createObjectURL(file));
  const decoded = await Promise.all(urls.map(canLoadImage));
  if (version !== importVersion || !decoded.every(Boolean)) {
    urls.forEach(url => URL.revokeObjectURL(url));
    if (version === importVersion) status.textContent = 'Uma ou mais imagens não puderam ser abertas.';
    return;
  }

  importedPlateUrls = urls;
  status.textContent = '38 pranchas carregadas.';
});

plate.addEventListener('error', () => {
  if (!plate.hidden) $('plate-error').hidden = false;
});

function showPlate() {
  $('plate-error').hidden = true;
  plate.src = activePlateUrls[plateIndex];
  const total = activePlateUrls.length;
  plate.alt = `Prancha Ishihara ${plateIndex + 1}`;
  $('plate-number').textContent = `${plateIndex + 1} / ${total}`;
  $('prev').disabled = plateIndex === 0;
  $('next').disabled = plateIndex === total - 1;
}

function movePlate(step) {
  plateIndex = Math.max(0, Math.min(activePlateUrls.length - 1, plateIndex + step));
  showPlate();
}

function showMenu() {
  $('menu').hidden = false;
  lastTap = 0;
  $('start').focus();
}

$('prev').onclick = () => movePlate(-1);
$('next').onclick = () => movePlate(1);
$('back').onclick = showMenu;

$('start').onclick = () => {
  const ishihara = $('mode').value === 'Ishihara';
  const selectedPlateUrls = $('plate-edition').value === 'local'
    ? importedPlateUrls
    : archivePlateUrls;
  if (ishihara && selectedPlateUrls.length === 0) {
    $('plate-status').textContent = 'Carregue as 38 imagens antes de iniciar.';
    $('plate-files').focus();
    return;
  }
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
    if (activePlateUrls !== selectedPlateUrls) plateIndex = 0;
    activePlateUrls = selectedPlateUrls;
    screen.style.backgroundColor = 'white';
    showPlate();
  } else {
    randomize();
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
  if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) {
    const acuity = $('acuity');
    acuity.selectedIndex = Math.max(0, Math.min(denominators.length - 1, acuity.selectedIndex + (dy < 0 ? 1 : -1)));
    drawChart();
  } else if (Math.abs(dx) > 30) {
    randomize();
  } else if (Date.now() - start < 400 && Math.hypot(dx, dy) < 20) {
    const now = Date.now();
    if (now - lastTap < 350) {
      randomize();
      lastTap = 0;
    } else {
      lastTap = now;
    }
  }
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
