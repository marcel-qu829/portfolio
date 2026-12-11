const trips = [
  { city: 'BEIJING', subtitle: '01 / Where I grew up',
    story: 'The city I grew up in, at sunset. Old streets and new towers.',
    memory: 'I started noticing the little things.',
    sky: '#f8b46c', ground: '#a59c92', accent: '#d8342b',
    names: ['By Shichahai', 'CBD at sunset', 'Sticker mirror'] },
  { city: 'JAPAN', subtitle: '02 / Moments along the way',
    story: 'A drink, a deer, light on a wet street. I wanted to remember.',
    memory: 'Photos help me remember the small moments too.',
    sky: '#d2dddc', ground: '#cfc8b9', accent: '#c0563f',
    names: ['Matcha by the river', 'A deer in Nara', 'Rainy crossing'] },
  { city: 'NEW YORK', subtitle: '03 / Small things I want to keep',
    story: 'I take photos because I do not want to forget.',
    memory: 'Small details can bring a whole moment back.',
    sky: '#75bdec', ground: '#c8c7b8', accent: '#ffcc54',
    names: ['Water light', 'A small find', 'Halloween doorstep'] }
];

const nyPhotoFiles = ['ny_water.jpg', 'ny_acorn.jpg', 'ny_halloween.jpg'];
const nyPhotoNotes = [
  'Light moving across the water.\n\nA small detail I wanted to keep.',
  'An acorn against the sky.\n\nEven something small can become a photo.',
  'A decorated doorstep in New York.\n\nSomething to notice while walking.'
];
let nyPhotos = [null, null, null];
let nyPhotoFailed = [false, false, false];
const jpPhotoFiles = ['jp_matcha.jpg', 'jp_deer.jpg', 'jp_street.jpg'];
const jpPhotoNotes = [
  'Matcha by the Uji river.\n\nA drink can be part of a memory too.',
  'A deer beside a stone lantern in Nara.\n\nOne moment from my trip.',
  'A rainy street in Kyoto.\n\nA grey day with warm lights that I still remember.'
];
let jpPhotos = [null, null, null];
const cnPhotoFiles = ['cn_lake.jpg', 'cn_cbd.jpg', 'cn_mirror.jpg'];
const cnPhotoNotes = [
  'Me by the lake at Shichahai.\n\nSometimes I want to remember myself in the moment too.',
  'The CBD at sunset, through the glass.\n\nThe light on the towers made me stop.',
  'My reflection in a mirror covered with stickers, in a small bar.\n\nMe and my camera.'
];
let cnPhotos = [null, null, null];
let cnPhotoFailed = [false, false, false];
let jpPhotoFailed = [false, false, false];
let photoCard = null;
let photoCardOrigin = 'trip';

let scene = 0;
let traveler, spots = [], distractions = [], album = [];
let held = {}, focusTime = 0, focusedSpot = null;
let toast = '', toastTime = 0, flash = 0, sceneTime = 0;
let completed = false;
const INK = '#202b3a', PAPER = '#fff1d8', MINT = '#93e2bd';

function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("sketch");
  pixelDensity(1);
  noSmooth();
  textFont('monospace');
  canvas.elt.setAttribute('tabindex', '0');
  canvas.elt.style.outline = 'none';
  canvas.elt.addEventListener('pointerdown', () => canvas.elt.focus());
  window.addEventListener('blur', () => held = {});
  canvas.elt.addEventListener('blur', () => held = {});
  traveler = new Traveler();
  for (let i = 0; i < cnPhotoFiles.length; i++) {
    const request = loadImage(cnPhotoFiles[i],
      img => { cnPhotos[i] = img; cnPhotoFailed[i] = false; },
      () => { cnPhotoFailed[i] = true; });
    if (request && typeof request.catch === 'function') {
      request.catch(() => { cnPhotoFailed[i] = true; });
    }
  }
  for (let i = 0; i < jpPhotoFiles.length; i++) {
    const request = loadImage(jpPhotoFiles[i],
      img => { jpPhotos[i] = img; jpPhotoFailed[i] = false; },
      () => { jpPhotoFailed[i] = true; });
    if (request && typeof request.catch === 'function') {
      request.catch(() => { jpPhotoFailed[i] = true; });
    }
  }

  for (let i = 0; i < nyPhotoFiles.length; i++) {
    const request = loadImage(nyPhotoFiles[i],
      img => { nyPhotos[i] = img; nyPhotoFailed[i] = false; },
      () => { nyPhotoFailed[i] = true; });
    if (request && typeof request.catch === 'function') {
      request.catch(() => { nyPhotoFailed[i] = true; });
    }
  }
}

function draw() {
  const dt = min(deltaTime / 1000, 0.05);
  noStroke();
  textAlign(LEFT, BASELINE);
  if (photoCard) { drawPhotoCard(); return; }
  switch (scene) {
    case 0: drawTitle(); break;
    case 1: drawTrip(0, dt); break;
    case 2: drawTrip(1, dt); break;
    case 3: drawTrip(2, dt); break;
    case 4: drawAlbum(); break;
  }
}

function startTrip(index) {
  scene = index + 1;
  traveler = new Traveler();
  if (index === 0) traveler.y = 300;
  const photoPositions = index === 2
    ? [[285, 201], [136, 285], [486, 283]]
    : index === 1 ? [[122, 272], [292, 304], [522, 308]]
    : [[120, 276], [512, 300], [356, 272]];
  spots = photoPositions.map((p, i) =>
    ({ x: p[0], y: p[1], name: trips[index].names[i], photoIndex: i, done: false }));
  distractions = [];
  for (let i = 0; i < index + 2; i++) distractions.push(new Distraction(i, index));
  held = {};
  focusTime = 0;
  focusedSpot = null;
  completed = false;
  photoCard = null;
  sceneTime = 0;
  flash = 0;
  say('Find a glowing ring. Stop, focus, then CLICK.');
}

function drawTrip(index, dt) {
  if (!completed) {
    sceneTime += dt;
    traveler.update(dt);
    for (const d of distractions) d.update(dt);
    const near = spots.find(s => !s.done && dist(traveler.x, traveler.y, s.x, s.y) < 31);
    if (near !== focusedSpot) focusTime = 0;
    focusedSpot = near;
    if (near && !traveler.walking && traveler.blur <= 0) focusTime = min(1, focusTime + dt);
    else focusTime = 0;
    toastTime = max(0, toastTime - dt);
  }

  const outOfFocus = traveler.hitFx > 0 && !completed;
  push();
  if (outOfFocus) translate(random(-1, 1), 0);
  drawWorld(index);
  for (const s of spots) drawSpot(s, index);
  for (const d of distractions) d.show();
  traveler.show();
  pop();
  if (outOfFocus) filter(BLUR, 2);
  if (focusedSpot && !completed) {
    const s = focusedSpot;
    paintRect(s.x - 24, s.y + 27, 48, 5, INK);
    paintRect(s.x - 24, s.y + 27, 48 * focusTime / 1, 5, MINT);
    label(focusTime >= 1 ? 'CLICK!' : 'FOCUS...', s.x, s.y - 40, 11, PAPER, CENTER);
  }
  if (flash > 0) {
    fill(255, flash * 600);
    rect(0, 48, width, 304);
    flash = max(0, flash - dt);
  }
  drawHUD(index);
  if (completed) {
    fill(18, 25, 38, 215); rect(0, 48, 600, 304);
    label('3 MOMENTS SAVED', 300, 143, 24, MINT, CENTER);
    label(trips[index].memory, 300, 182, 12, PAPER, CENTER);
    button(index === 2 ? 'OPEN MY ALBUM >' : 'NEXT DESTINATION >', 190, 220, 220, 44);
  }
}

class Traveler {
  constructor() {
    this.x = 54; this.y = 310;
    this.walking = false; this.step = 0; this.facing = 1;
    this.blur = 0; this.safe = 1.5; this.hitFx = 0;
  }
  update(dt) {
    let dx = Number(!!held.KeyD) - Number(!!held.KeyA);
    let dy = Number(!!held.KeyS) - Number(!!held.KeyW);
    this.walking = dx !== 0 || dy !== 0;
    this.blur = max(0, this.blur - dt);
    this.hitFx = max(0, this.hitFx - dt);
    this.safe = max(0, this.safe - dt);
    if (this.walking) {
      const moveMagnitude = Math.hypot(dx, dy);
      const speed = this.blur > 0 ? 65 : 125;
      this.x = constrain(this.x + dx / moveMagnitude * speed * dt, 18, 582);
      this.y = constrain(this.y + dy / moveMagnitude * speed * dt, 180, 332);
      if (scene === 1) this.y = max(this.y, 254);
      if (dx !== 0) this.facing = dx > 0 ? 1 : -1;
      this.step += dt;
    } else this.step = 0;
  }
  show() {
    push();
    translate(round(this.x), round(this.y));
    fill(20, 28, 40, 70); ellipse(0, 4, 28, 9);
    const stride = this.walking && floor(this.step * 8) % 2 === 0 ? 4 : 0;
    paintRect(-8, -9 - stride, 6, 12, '#26354b');
    paintRect(3, -9 + stride, 6, 12 - stride, '#26354b');
    paintRect(-9, -26, 19, 18, '#df885b');
    paintRect(-11, -24, 5, 15, '#617b70');
    paintRect(-7, -40, 15, 15, '#f2c8a1');
    paintRect(-9, -43, 19, 7, '#303044');
    paintRect(this.facing > 0 ? 4 : -5, -34, 3, 3, INK);
    cameraIcon(5 * this.facing, -18, 1);
    pop();
  }
}

class Distraction {
  constructor(i, level) {
    this.i = i; this.level = level;
    this.x = -100; this.y = -100;
  }
  update(dt) {
    const t = sceneTime * (0.65 + this.level * 0.14);
    this.x = 300 + sin(t + this.i * 1.9) * (235 - this.i * 12);
    this.y = 250 + sin(t * 1.37 + this.i * 2.5) * 60;
    if (traveler.safe <= 0 && dist(this.x, this.y, traveler.x, traveler.y - 15) < 25) {
      traveler.blur = 0.9;
      traveler.hitFx = 0.2;
      traveler.safe = 2;
      focusTime = 0;
      say('Distracted! Out of focus. Stand still in the ring to refocus.');
    }
  }
  show() {
    push(); translate(round(this.x), round(this.y));
    fill(20, 28, 40, 40); ellipse(0, 23, 26, 7);
    if (this.i % 2 === 0) {
      paintRect(-12, -14, 24, 28, '#fdf0db');
      paintRect(-12, -14, 24, 5, '#ce5c69');
      for (let y = -3; y < 10; y += 5) paintRect(-7, y, 14, 2, '#9c6b78');
    } else {
      paintRect(-10, -15, 20, 30, INK);
      paintRect(-7, -11, 14, 21, '#da7b94');
      label('!', 0, 5, 15, PAPER, CENTER);
    }
    pop();
  }
}

function mousePressed() {
  if (!inside(0, 0, width, height)) return;
  if (photoCard) {
    if (inside(210, 350, 180, 34)) {
      photoCard = null;
      held = {};
      if (photoCardOrigin === 'trip') traveler.safe = max(traveler.safe, 1);
    }
    return;
  }
  if (scene === 0) {
    if (inside(190, 282, 220, 44)) { album = []; startTrip(0); }
  } else if (scene === 4) {
    if (inside(205, 348, 190, 34)) { album = []; startTrip(0); }
    else {
      for (let i = 0; i < album.length; i++) {
        if (inside(30 + (i % 3) * 185, 64 + floor(i / 3) * 85, 170, 78)) {
          photoCard = album[i]; photoCardOrigin = 'album'; held = {}; return;
        }
      }
    }
  } else if (completed) {
    if (inside(190, 220, 220, 44)) {
      if (scene === 3) { scene = 4; held = {}; }
      else startTrip(scene);
    }
  } else if (focusedSpot && focusTime >= 0.65 && traveler.blur <= 0) {
    const s = focusedSpot;
    const realPhotos = [cnPhotos, jpPhotos, nyPhotos][scene - 1];
    const photoFiles = [cnPhotoFiles, jpPhotoFiles, nyPhotoFiles][scene - 1];
    const failedPhotos = [cnPhotoFailed, jpPhotoFailed, nyPhotoFailed][scene - 1];
    const photoNotes = [cnPhotoNotes, jpPhotoNotes, nyPhotoNotes][scene - 1];
    if (realPhotos && !realPhotos[s.photoIndex]) {
      say(failedPhotos[s.photoIndex]
        ? 'Upload ' + photoFiles[s.photoIndex] + ' in Files, then run again.'
        : 'Photo is loading. Please try again in a moment.');
      return;
    }
    drawWorld(scene - 1);
    const photo = realPhotos ? realPhotos[s.photoIndex]
      : get(constrain(s.x - 100, 0, 400), s.y - 60, 200, 64);
    const entry = { photo, name: s.name, city: trips[scene - 1].city,
      note: realPhotos ? photoNotes[s.photoIndex] : 'A moment from this part of the journey.' };
    album.push(entry);
    s.done = true;
    focusTime = 0; focusedSpot = null; flash = 0.3;
    say('Saved: ' + s.name);
    completed = spots.every(s => s.done);
    if (completed) held = {};
    drawTrip(scene - 1, 0);
    if (realPhotos) {
      photoCard = entry; photoCardOrigin = 'trip'; held = {}; flash = 0;
    }
  } else {
    say(focusedSpot ? 'Release WASD and let the focus bar fill.' : 'Walk into an unfilled photo ring first.');
  }
}

function keyPressed(event) {
  if (event && ['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) {
    if (!photoCard) held[event.code] = true;
    return false;
  }
}
function keyReleased(event) {
  if (event) delete held[event.code];
}

function drawWorld(index) {
  if (index === 2) { drawNewYorkMemories(); return; }
  if (index === 1) { drawJapanMemories(); return; }
  drawBeijingMemories();
}

let bjSkyCache = null;
function bjSky() {
  const stops = ['#5f6aa8', '#6f74b2', '#8478b0', '#9c7fae', '#b986a6', '#d4949a', '#e8a990', '#f2c296'];
  const H = 240;
  for (let y = 0; y < H; y += 4) {
    const t = y / H * (stops.length - 1), k = floor(t), f = t - k;
    const c1 = stops[k], c2 = stops[min(k + 1, stops.length - 1)];
    paintRect(0, y, 600, 4, c1);
    if (f > 0.35) {
      fill(c2);
      for (let x = ((y / 4) % 2) * 4; x < 600; x += (f > 0.7 ? 4 : 8)) rect(x, y, 4, 4);
    }
  }
}
function bjCloud(x, y, w) {
  paintRect(x, y, w, 10, '#7a7598');
  for (let i = 0; i < w - 10; i += 22) { paintRect(x + i + 4, y - 7, 18, 8, '#7a7598'); paintRect(x + i + 6, y - 8, 14, 2, '#f2b98c'); }
  paintRect(x, y + 10, w, 2, '#6a6688');
}

function drawBeijingMemories() {
  noStroke();
  if (!bjSkyCache) { bjSky(); bjSkyCache = get(0, 0, 600, 240); }
  else image(bjSkyCache, 0, 0);
  push(); translate(0, 30);
  fill(255, 220, 170, 50); rect(404, 120, 64, 56);
  fill(255, 230, 180, 80); rect(414, 130, 44, 36);
  paintRect(424, 138, 24, 22, '#fde8c0');

  const tw = [[470, 112, 30], [572, 100, 28]];
  for (const b of tw) {
    paintRect(b[0], b[1], b[2], 206 - b[1], '#6c6a91');
    for (let y = b[1] + 6; y < 200; y += 8)
      for (let x = b[0] + 4; x < b[0] + b[2] - 4; x += 6)
        if ((x * 7 + y * 3) % 5 < 2) paintRect(x, y, 3, 3, '#f2d08a');
  }
  paintRect(440, 56, 2, 12, '#cfd6f0');
  paintRect(430, 66, 22, 12, '#5f5d86'); paintRect(432, 78, 18, 60, '#5f5d86'); paintRect(430, 138, 22, 68, '#5f5d86');
  for (let y = 72; y < 204; y += 8) paintRect(435, y, 12, 2, '#8b8ab0');
  paintRect(512, 112, 14, 94, '#57557d'); paintRect(546, 104, 14, 102, '#57557d');
  paintRect(512, 104, 62, 12, '#57557d'); paintRect(560, 116, 14, 8, '#57557d'); paintRect(508, 192, 56, 14, '#57557d');
  for (let y = 110; y < 190; y += 10) { paintRect(516, y, 6, 2, '#8b8ab0'); paintRect(550, y, 6, 2, '#8b8ab0'); }

  paintRect(70, 112, 100, 34, '#a8454a');
  paintRect(108, 124, 24, 22, '#5e3a44');
  paintRect(54, 104, 132, 9, '#d8a24a'); paintRect(48, 100, 10, 6, '#d8a24a'); paintRect(182, 100, 10, 6, '#d8a24a');
  paintRect(86, 88, 68, 14, '#a8454a');
  paintRect(76, 80, 88, 8, '#d8a24a'); paintRect(70, 77, 8, 5, '#d8a24a'); paintRect(162, 77, 8, 5, '#d8a24a');
  paintRect(106, 72, 28, 8, '#e3b85a');
  paintRect(0, 146, 260, 34, '#a8454a');
  paintRect(0, 142, 260, 5, '#d8a24a');
  paintRect(0, 180, 260, 16, '#7b8aa8');
  for (let x = 0; x < 260; x += 26) paintRect(x + floor(sin(sceneTime + x) * 3), 186, 12, 2, (x / 26) % 3 ? '#9aa7c2' : '#f2c296');
  paintRect(0, 196, 260, 4, '#e9e7ee'); paintRect(0, 208, 260, 3, '#cfcbd8');
  for (let x = 6; x < 260; x += 28) paintRect(x, 192, 5, 18, '#f1eff5');
  for (const wx of [30]) {
    paintRect(wx - 2, 150, 5, 60, '#4f4a52');
    paintRect(wx - 26, 130, 54, 24, '#5f7d55');
    for (let i = 0; i < 9; i++) paintRect(wx - 24 + i * 6, 150, 2, 20 + (i % 3) * 8, i % 2 ? '#77955f' : '#5f7d55');
  }

  paintRect(256, 172, 170, 12, '#4c4e5e');
  paintRect(258, 184, 166, 26, '#7d7f8f');
  paintRect(330, 182, 56, 28, '#6e4a3a');
  paintRect(334, 186, 26, 18, '#f0c983'); paintRect(342, 188, 10, 14, '#b9c3d8');
  for (const s of [[343, 189, '#ffffff'], [348, 193, '#e98a8a'], [343, 197, '#8fb2dc']]) paintRect(s[0], s[1], 3, 3, s[2]);
  paintRect(366, 186, 14, 24, '#8a5a40');
  paintRect(330, 178, 56, 5, '#3d3446'); paintRect(344, 179, 28, 2, '#e3b85a');
  paintRect(266, 190, 16, 20, '#a8434a'); paintRect(273, 190, 2, 20, '#7a2f36');
  paintRect(262, 186, 24, 4, '#3d3f4e');
  for (const lx of [320, 390]) { paintRect(lx, 190, 6, 8, '#e0525a'); paintRect(lx + 2, 198, 2, 2, '#3d3446'); }
  for (let x = 426; x < 600; x += 14) {
    const h = 14 + floor(sin(x * 0.09) * 6);
    paintRect(x, 210 - h, 14, h, '#4b5d50');
  }

  pop();
  paintRect(0, 240, 600, 112, '#9798a6');
  for (let y = 262; y < 352; y += 22) paintRect(0, y, 600, 1, '#8a8b9b');
  for (let x = 300; x < 600; x += 10) { fill(242, 194, 150, (x - 300) / 300 * 45); rect(x, 240, 10, 112); }
  paintRect(0, 240, 600, 2, '#6f7084');
}

function mixHex(a, b, t) {
  t = constrain(t, 0, 1);
  const ca = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16));
  const cb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + ca.map((v, i) => round(v + (cb[i] - v) * t)
    .toString(16).padStart(2, '0')).join('');
}

function drawJapanMemories() {
  noStroke(); background('#e3e8e1');
  const sky = ['#c9d6d8', '#d2dddc', '#dbe3df', '#e3e8e1'];
  for (let i = 0; i < 18; i++) paintRect(0, i * 10, 600, 10, sky[min(3, floor(i / 4))]);
  const bl = [[476, 84, 38, '#a9aba7'], [512, 66, 44, '#9b9e9c'], [554, 76, 46, '#a4a6a2']];
  for (const b of bl) {
    paintRect(b[0], b[1], b[2], 184 - b[1], b[3]);
    for (let y = b[1] + 8; y < 150; y += 12)
      for (let x = b[0] + 5; x < b[0] + b[2] - 6; x += 10) paintRect(x, y, 5, 6, '#b8bcbc');
  }
  paintRect(528, 96, 5, 22, '#c9a46a');
  for (let x = 0; x < 460; x += 10) {
    const h = 70 + floor(sin(x * 0.02) * 18 + sin(x * 0.07) * 6);
    paintRect(x, 150 - h, 10, h, '#6f8a5c');
  }
  const crowns = [[150, 66, 70, 50, '#5d7a4c'], [196, 52, 90, 46, '#6c8a57'], [300, 58, 80, 52, '#58744a'],
    [372, 70, 84, 60, '#64814f'], [410, 92, 52, 70, '#55704a']];
  for (const c of crowns) paintRect(c[0], c[1], c[2], c[3], c[4]);
  for (let i = 0; i < 26; i++) paintRect(150 + (i * 41) % 300, 60 + (i * 17) % 80, 6, 4, i % 2 ? '#8ea36f' : '#7a955f');
  for (let x = 0; x < 600; x += 12) {
    const h = 26 + floor(sin(x * 0.11) * 6 + sin(x * 0.037) * 5);
    paintRect(x, 186 - h, 12, h, x < 470 ? '#62804f' : mixHex('#62804f', '#7d8a7a', (x - 470) / 130));
  }
  for (let x = 4; x < 160; x += 38) {
    paintRect(x + 3, 120, 30, 12, '#d9d3c4'); paintRect(x, 115, 36, 6, '#6b6e72');
  }
  paintRect(0, 132, 168, 4, '#8b8a80');
  paintRect(0, 136, 168, 44, '#6f9a96');
  for (let row = 0; row < 6; row++)
    for (let col = 0; col < 6; col++)
      paintRect(col * 30 + (row % 2) * 12 + floor(sin(sceneTime + row) * 3), 140 + row * 6, 14, 2, '#8fb3ad');
  paintRect(0, 172, 176, 3, '#8d9396'); paintRect(0, 182, 176, 2, '#a3a8aa');
  for (let x = 6; x < 176; x += 34) paintRect(x, 168, 4, 24, '#7d8386');
  for (let x = 0; x < 600; x += 5) paintRect(x, 184, 5, 168, mixHex('#cfc8b9', '#9a9b9b', (x - 360) / 220));
  for (let i = 0; i < 110; i++) {
    const gx = (i * 53) % 440, gy = 188 + (i * 37) % 160;
    paintRect(gx, gy, 3, 2, i % 3 ? '#bdb5a5' : '#ddd7ca');
  }
  paintRect(170, 214, 300, 40, '#bcb4a5');
  for (let x = 170; x < 470; x += 30) paintRect(x, 214, 1, 40, '#a69e90');
  paintRect(170, 234, 300, 1, '#a69e90');
  paintRect(196, 78, 172, 8, '#2f2f33'); paintRect(188, 74, 12, 6, '#2f2f33'); paintRect(364, 74, 12, 6, '#2f2f33');
  paintRect(200, 86, 164, 8, '#c0563f');
  paintRect(214, 106, 136, 7, '#c0563f'); paintRect(276, 94, 12, 12, '#a54a37');
  paintRect(224, 94, 12, 128, '#c0563f'); paintRect(328, 94, 12, 128, '#c0563f');
  paintRect(232, 94, 4, 128, '#a54a37'); paintRect(336, 94, 4, 128, '#a54a37');
  paintRect(220, 216, 20, 8, '#bdb7ab'); paintRect(324, 216, 20, 8, '#bdb7ab');
  for (const lx of [372, 400, 428]) {
    paintRect(lx - 4, 168, 9, 30, '#a19c90');
    paintRect(lx - 9, 154, 19, 14, '#b4aea1'); paintRect(lx - 3, 158, 7, 6, '#e8e1cf');
    paintRect(lx - 12, 148, 25, 6, '#8b867b'); paintRect(lx - 9, 196, 19, 5, '#8b867b');
  }
  paintRect(476, 166, 124, 8, '#d9d3c4'); paintRect(476, 174, 124, 10, '#6f7274');
  for (let x = 484; x < 600; x += 22) { paintRect(x, 176, 8, 4, '#e8b866'); paintRect(x + 2, 174, 2, 26, '#c9c4b8'); }
  paintRect(84, 238, 76, 10, '#a9a297'); paintRect(84, 248, 76, 6, '#948d82');
  paintRect(112, 210, 22, 28, '#dde6ea'); paintRect(114, 214, 18, 12, '#6e9a4a'); paintRect(114, 226, 18, 10, '#d9dfc3');
  paintRect(110, 209, 26, 3, '#eef3f5'); paintRect(117, 215, 5, 4, '#8fb56a');
  paintRect(342, 236, 10, 34, '#9e998d'); paintRect(334, 222, 26, 16, '#b4aea1'); paintRect(343, 226, 9, 8, '#e8e1cf');
  paintRect(330, 216, 34, 7, '#8b867b'); paintRect(334, 268, 26, 8, '#8b867b');
  paintRect(270, 254, 38, 17, '#a9764a');
  paintRect(302, 240, 10, 24, '#a9764a'); paintRect(306, 234, 18, 11, '#b8855a');
  paintRect(305, 228, 4, 7, '#87603d'); paintRect(316, 229, 4, 6, '#87603d');
  paintRect(306, 220, 3, 9, '#6a4a32'); paintRect(317, 221, 3, 9, '#6a4a32');
  paintRect(303, 218, 5, 3, '#6a4a32'); paintRect(318, 218, 5, 3, '#6a4a32');
  paintRect(318, 237, 3, 3, '#2f2f33'); paintRect(322, 241, 3, 3, '#2f2f33');
  paintRect(274, 270, 5, 14, '#7f5636'); paintRect(300, 270, 5, 14, '#7f5636');
  paintRect(266, 253, 6, 5, '#ece2cf');
  for (let x = 278; x < 302; x += 8) paintRect(x, 258 + (x % 3) * 2, 3, 3, '#e6d6b8');
  for (let x = 476; x < 600; x += 20) paintRect(x, 252, 12, 34, '#b9bbbc');
  for (const u of [[486, '#9fb3c2'], [512, '#c7b4bd'], [540, '#8f9aa6'], [566, '#d8d6cf']]) {
    paintRect(u[0] - 9, 230, 20, 5, u[1]); paintRect(u[0] - 6, 226, 14, 4, u[1]);
    paintRect(u[0], 235, 2, 10, '#4f5254'); paintRect(u[0] - 3, 240, 7, 12, '#3f4244');
  }
  const sh = floor(sin(sceneTime * 3) * 2);
  for (let y = 292; y < 345; y += 7) {
    paintRect(470 + sh + (y % 14 ? 2 : 0), y, 6, 2, '#d9b27a');
    paintRect(560 - sh, y, 5, 2, '#c98a72');
  }
}

function drawNewYorkMemories() {
  noStroke(); background('#75bdec');
  paintRect(38, 60, 54, 5, '#d9eff2');
  paintRect(340, 54, 62, 4, '#d9eff2');
  const buildings = [[0, 83, 33], [38, 65, 24], [68, 87, 39], [112, 75, 28],
    [145, 91, 30], [181, 61, 22], [209, 82, 34], [250, 90, 26],
    [282, 78, 39], [328, 84, 32], [367, 70, 26], [400, 88, 36],
    [443, 76, 30], [480, 90, 40], [526, 68, 27], [560, 85, 40]];
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    paintRect(b[0], b[1], b[2], 113 - b[1], i % 2 ? '#63858c' : '#476b79');
    for (let xx = b[0] + 5; xx < b[0] + b[2] - 2; xx += 9)
      for (let yy = b[1] + 7; yy < 110; yy += 12) paintRect(xx, yy, 3, 4, '#b5d7d8');
  }
  paintRect(0, 112, 600, 5, '#344e57');
  paintRect(0, 117, 600, 60, '#185e70');
  for (let row = 0; row < 9; row++) {
    const yy = 121 + row * 6;
    const shift = floor(sin(sceneTime * 0.8 + row) * 4);
    for (let col = 0; col < 18; col++) {
      const xx = col * 36 + (row % 2) * 16 + shift;
      paintRect(xx, yy, 15 + (col % 3) * 4, 2, row % 2 ? '#418a99' : '#277687');
    }
    for (let glint = 0; glint < 4; glint++) {
      paintRect(245 + glint * 22 + (row % 3) * 7 + shift, yy,
        6 + ((row + glint) % 3) * 4, 2, (row + glint) % 2 ? '#f9cf65' : '#ffe7a0');
    }
  }
  paintRect(0, 177, 600, 175, '#c8c7b8');
  for (let yy = 190; yy < 352; yy += 23) {
    paintRect(0, yy, 600, 1, '#b1b3a8');
    for (let xx = (yy % 2) * 25; xx < 600; xx += 54) paintRect(xx, yy, 1, 23, '#b1b3a8');
  }
  for (let xx = 12; xx < 600; xx += 45) {
    paintRect(xx, 163, 5, 24, '#253e43'); paintRect(xx - 2, 161, 9, 3, '#537475');
  }
  paintRect(0, 166, 600, 3, '#263f45');
  paintRect(0, 178, 600, 3, '#263f45');
  paintRect(0, 233, 95, 119, '#608637');
  paintRect(95, 264, 35, 88, '#608637');
  paintRect(65, 293, 64, 5, '#46642e');
  paintRect(48, 181, 14, 106, '#624631');
  paintRect(39, 211, 11, 39, '#624631');
  paintRect(63, 203, 13, 10, '#624631');
  paintRect(72, 184, 8, 25, '#624631');
  paintRect(8, 125, 75, 28, '#2d6336');
  paintRect(0, 149, 119, 39, '#2d6336');
  paintRect(14, 185, 86, 25, '#2d6336');
  paintRect(23, 132, 49, 17, '#65a249');
  paintRect(4, 156, 48, 19, '#4b8a3c');
  paintRect(60, 151, 41, 25, '#427b36');
  paintRect(26, 184, 27, 13, '#477d36');
  for (let i = 0; i < 12; i++) paintRect((i * 23) % 83, 244 + (i * 19) % 101, 4, 2, '#95ad4c');
  paintRect(119, 250, 21, 17, '#a56f32');
  paintRect(124, 266, 11, 4, '#a56f32');
  paintRect(115, 246, 29, 8, '#66492d');
  paintRect(119, 242, 21, 5, '#66492d');
  paintRect(128, 236, 4, 7, '#443b29');
  paintRect(123, 251, 4, 10, '#dbad61');
  paintRect(423, 184, 171, 71, '#a94f34');
  for (let yy = 190; yy < 253; yy += 9) {
    paintRect(423, yy, 171, 1, '#ce7951');
    for (let xx = 425 + (yy % 2) * 9; xx < 594; xx += 23) paintRect(xx, yy, 1, 9, '#ce7951');
  }
  paintRect(418, 176, 180, 8, '#493d33');
  paintRect(465, 188, 41, 65, '#d5ac7c');
  paintRect(470, 192, 31, 57, '#184e3e');
  paintRect(475, 198, 20, 19, '#2b6950');
  paintRect(475, 222, 20, 20, '#2b6950');
  paintRect(494, 223, 3, 3, '#edc56a');
  for (const xx of [432, 524, 560]) {
    paintRect(xx, 195, 24, 35, '#d5ac7c');
    paintRect(xx + 3, 198, 18, 29, '#293e40');
    paintRect(xx + 10, 198, 2, 29, '#e2bd83');
    paintRect(xx + 3, 211, 18, 2, '#e2bd83');
  }
  paintRect(461, 251, 49, 5, '#9b9078');
  paintRect(456, 256, 59, 5, '#b3a58b');
  paintRect(451, 261, 69, 5, '#d2bda0');
  paintRect(427, 242, 27, 4, '#273d36');
  paintRect(527, 242, 62, 4, '#273d36');
  for (const xx of [429, 440, 451, 529, 541, 553, 565, 577, 588]) paintRect(xx, 238, 3, 24, '#273d36');
  for (let i = 0; i < 9; i++) paintRect(427 + i * 19, 184 + (i % 2) * 3, 4, 5, i % 2 ? '#ffc85a' : '#f17832');
  paintRect(529, 249, 20, 15, '#e77625'); paintRect(533, 245, 12, 5, '#e77625');
  paintRect(538, 241, 3, 5, '#3b5933');
  paintRect(533, 251, 3, 3, '#4f3328'); paintRect(542, 251, 3, 3, '#4f3328');
  paintRect(536, 258, 7, 2, '#4f3328');
  paintRect(566, 234, 16, 26, '#f4ead7'); paintRect(569, 230, 10, 5, '#f4ead7');
  paintRect(569, 238, 3, 4, '#293e40'); paintRect(576, 238, 3, 4, '#293e40');
  paintRect(571, 257, 3, 4, '#a94f34'); paintRect(579, 257, 3, 4, '#a94f34');
  paintRect(12, 336, 576, 3, '#959b8d');
}

function drawSpot(s, index) {
  noFill(); stroke(s.done ? MINT : PAPER); strokeWeight(2);
  ellipse(s.x, s.y, 58, 22);
  noStroke();
  paintRect(s.x - 10, s.y - 18, 20, 18, s.done ? MINT : trips[index].accent);
  label(s.done ? 'OK' : '+', s.x, s.y - 5, 11, INK, CENTER);
  if (index === 1) paintRect(s.x - 64, s.y + 12, 128, 14, INK);
  label(s.name, s.x, s.y + 22, 10, index === 1 ? PAPER : INK, CENTER);
}

function drawHUD(index) {
  paintRect(0, 0, 600, 48, INK);
  label(trips[index].city, 16, 21, 16, PAPER);
  label(trips[index].subtitle, 16, 38, 10, '#b6c1cc');
  label('PHOTOS ' + spots.filter(s => s.done).length + ' / 3', 580, 29, 13, MINT, RIGHT);
  paintRect(0, 352, 600, 48, INK);
  label('WASD move  /  Stop in ring + CLICK to shoot', 14, 369, 11, PAPER);
  label(toastTime > 0 ? toast : trips[index].story, 14, 389, 10, MINT);
}

function drawTitle() {
  drawWorld(0);
  fill(20, 29, 43, 225); rect(0, 0, 600, 400);
  cameraIcon(300, 64, 2);
  label('THROUGH MY LENS', 300, 119, 30, PAPER, CENTER);
  label('Three chapters of small memories', 300, 148, 13, MINT, CENTER);
  label('WASD to walk. Find the three photo rings.', 300, 198, 12, PAPER, CENTER);
  label('Stop to focus, then CLICK anywhere to take a photo.', 300, 222, 11, PAPER, CENTER);
  label('Dodge flying homework and phone notifications.', 300, 246, 11, '#e6b5a5', CENTER);
  button('START MY JOURNEY >', 190, 282, 220, 44);
  label('BEIJING  /  JAPAN  /  NEW YORK', 300, 359, 11, '#b6c1cc', CENTER);
}

function drawAlbum() {
  background(INK);
  label('PLACES I CARRY WITH ME', 300, 30, 22, PAPER, CENTER);
  label('Nine moments. A little more of who I am.', 300, 50, 11, MINT, CENTER);
  for (let i = 0; i < album.length; i++) {
    const x = 30 + (i % 3) * 185, y = 64 + floor(i / 3) * 85;
    paintRect(x, y, 170, 78, PAPER);
    paintRect(x + 4, y + 4, 162, 52, '#263540');
    fitMemoryPhoto(album[i].photo, x + 4, y + 4, 162, 52);
    label(album[i].city + ' / ' + album[i].name, x + 5, y + 70, 8, INK);
  }
  label('Click a photo to look closer. Small details bring memories back.', 300, 334, 9, PAPER, CENTER);
  button('PLAY AGAIN', 205, 348, 190, 34);
}

function fitMemoryPhoto(img, px, py, pw, ph) {
  const ratio = min(pw / img.width, ph / img.height);
  const iw = img.width * ratio, ih = img.height * ratio;
  const oldSmoothing = drawingContext.imageSmoothingEnabled;
  drawingContext.imageSmoothingEnabled = true;
  image(img, px + (pw - iw) / 2, py + (ph - ih) / 2, iw, ih);
  drawingContext.imageSmoothingEnabled = oldSmoothing;
}

function drawPhotoCard() {
  noStroke(); background(INK);
  label(photoCard.city + ' / ' + photoCard.name, 22, 30, 15, PAPER);
  paintRect(18, 48, 365, 285, '#101d27');
  fitMemoryPhoto(photoCard.photo, 25, 55, 351, 271);
  label('A MOMENT KEPT', 403, 80, 12, MINT);
  fill(PAPER); textSize(12); textAlign(LEFT, TOP);
  text(photoCard.note, 403, 104, 178, 175);
  label('Game paused', 403, 309, 10, '#a9b8c3');
  button(photoCardOrigin === 'album' ? 'BACK TO ALBUM' : 'CONTINUE', 210, 350, 180, 34);
}

function tree(x, y, inkColor) {
  paintRect(x - 4, y - 30, 8, 32, '#6a514b');
  paintRect(x - 27, y - 65, 54, 28, inkColor);
  paintRect(x - 18, y - 76, 36, 14, inkColor);
  paintRect(x - 22, y - 38, 43, 12, inkColor);
}
function cameraIcon(x, y, scaleFactor) {
  push(); translate(x, y); scale(scaleFactor);
  paintRect(-11, -7, 22, 15, INK); paintRect(-7, -10, 8, 4, INK);
  paintRect(-4, -4, 10, 10, '#94c5c3'); paintRect(-1, -1, 4, 4, '#425571');
  paintRect(7, -5, 3, 3, PAPER); pop();
}
function paintRect(x, y, w, h, inkColor) { fill(inkColor); rect(x, y, w, h); }
function label(words, x, y, fontSize, inkColor, align = LEFT) {
  fill(inkColor); textSize(fontSize); textAlign(align, BASELINE); text(words, x, y);
}
function inside(x, y, w, h) { return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h; }
function button(words, x, y, w, h) {
  paintRect(x, y + 4, w, h, '#101b29');
  paintRect(x, y, w, h, inside(x, y, w, h) ? '#b9f0cf' : MINT);
  label(words, x + w / 2, y + h / 2 + 5, 13, INK, CENTER);
}
function say(words) { toast = words; toastTime = 3.5; }
