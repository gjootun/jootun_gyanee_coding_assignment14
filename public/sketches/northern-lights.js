// Northern lights sled ride
const W = 540, H = 960, END = 16;
let stars = [], flakes = [], T = 0;
let sky, mount, farTrees, nearTrees, grain, cabinImg, bearImg, wolfImg, shade;

function setup() {
  pixelDensity(2);
  const c = createCanvas(W, H);
  c.elt.style.touchAction = 'none';
  randomSeed(8); noiseSeed(8);
  for (let i = 0; i < 520; i++) stars.push([random(W), random(600), pow(random(), 4) * 2 + 0.4, random(TWO_PI)]);
  for (let i = 0; i < 230; i++) flakes.push([random(W), random(H), pow(random(), 3) * 4.5 + 0.8, random(TWO_PI)]);
  sky = layer(180, 220, 1);
  mount = makeMountains();
  farTrees = makeForest(1100, 200, 46, 95, '#0b1838', 120);
  nearTrees = makeForest(1750, 280, 85, 190, '#040b1c', 90);
  grain = makeSnowTexture();
  cabinImg = makeCabin();
  bearImg = makeBear();
  wolfImg = makeWolf();
  fitScreen();
}

function layer(w, h, den) { const g = createGraphics(w, h); g.pixelDensity(den || 2); g.noStroke(); return g; }

// distance travelled: fast ride that gently slows near the end
function travel(t) { return t < 10 ? t * 190 : 1900 + 190 * 2.5 * (1 - exp(-(t - 10) / 2.5)); }
function ground(x, d) { return 700 + x * 0.17 + sin((x + d) * 0.008) * 20 + sin((x + d) * 0.021) * 6; }

function draw() {
  if (!window.recording) T = (millis() / 1000) % (END + 2);
  const d = travel(T), c = drawingContext;
  linear(0, 0, 0, 720, ['#01040f', '#05123a', '#17316f', '#4a6cab']); c.fillRect(0, 0, W, H);
  noStroke();
  for (const s of stars) { fill(220, 232, 255, (60 + s[2] * 90) * (0.8 + 0.2 * sin(T * 2.5 + s[3]))); circle(s[0], s[1], s[2]); }
  aurora(c);
  image(mount, -d * 0.07, 360);
  haze(c, 560, 150, 'rgba(70,170,170,0.28)');
  image(farTrees, -d * 0.2, 520);
  haze(c, 630, 120, 'rgba(60,110,180,0.38)');
  image(nearTrees, -d * 0.45, 500);
  snowHill(c, d);
  const cx = 1020 - d * 0.65;
  if (cx > -260 && cx < W + 60) { image(cabinImg, cx - 130, 520, 320, 240); smoke(cx + 79, 590); }
  team(d, c);
  polarBear(c, 1750 - d - 30 * (T - 7.5), 858, 0.95, 0);
  polarBear(c, 1930 - d - 30 * (T - 7.5), 884, 0.55, 2);
  polarBear(c, 2520 - d - 30 * (T - 13), 872, 0.9, 4);
  snow(d);
  const v = c.createRadialGradient(270, 480, 250, 270, 480, 640);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,3,14,0.6)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// soft curtains of light with fine vertical rays
function aurora(c) {
  const g = sky.drawingContext;
  sky.clear(); g.globalCompositeOperation = 'lighter';
  const bands = [[100, 0, 1], [128, 1, 0.6], [66, 2, 0.5]];
  for (const [base, b, a] of bands) for (let x = 0; x < 180; x++) {
    const y = base + (noise(x * 0.016 + T * 0.1, b * 9, T * 0.07) - 0.5) * 95 + sin(x * 0.045 + T * 0.8 + b * 2) * 11;
    const ray = pow(noise(x * 0.23 + T * 0.35, b * 5, T * 0.2), 3) * 2.4;
    const fold = noise(x * 0.03 - T * 0.15, b + 20);
    const len = 35 + 75 * noise(x * 0.07 - T * 0.2, b + 3);
    const k = min(1, a * (0.08 + ray * fold * 1.5));
    const gr = g.createLinearGradient(0, y - len, 0, y + 9);
    gr.addColorStop(0, 'rgba(150,50,190,0)'); gr.addColorStop(0.35, `rgba(90,80,200,${k * 0.35})`);
    gr.addColorStop(0.75, `rgba(30,230,130,${k * 0.7})`); gr.addColorStop(0.93, `rgba(160,255,190,${k})`);
    gr.addColorStop(1, 'rgba(40,200,150,0)');
    g.fillStyle = gr; g.fillRect(x, y - len, 1.35, len + 9);
  }
  c.save(); c.globalCompositeOperation = 'screen'; c.imageSmoothingEnabled = true;
  c.filter = 'blur(22px)'; c.globalAlpha = 0.85; c.drawImage(sky.elt, 0, 0, W, 660);
  c.filter = 'blur(3px)'; c.globalAlpha = 0.9; c.drawImage(sky.elt, 0, 0, W, 660);
  c.restore();
}

function haze(c, y, h, col) {
  const g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.65, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(0, y - h / 2, W, h);
}

function makeMountains() {
  const g = layer(760, 340);
  const ridge = x => 200 - pow(noise(x * 0.0065 + 4), 2) * 300 + (noise(x * 0.05) - 0.5) * 24 + (noise(x * 0.2) - 0.5) * 7;
  for (let x = 0; x < 760; x += 1) {
    const top = ridge(x), slope = ridge(x + 9) - ridge(x - 9);
    for (let y = top; y < 340; y += 1.5) {
      const depth = y - top;
      const rock = noise((x - depth * (slope > 0 ? 0.9 : -0.9)) * 0.07, y * 0.018);
      const detail = noise(x * 0.22, y * 0.22) - 0.5;
      const snowy = rock + detail * 0.45 - depth * 0.0016 > 0.4;
      const lit = slope < 0 ? 1 : 0.55;
      const fade = constrain(depth / 220, 0, 1);
      if (snowy) g.fill(lerp(150 * lit + 35, 50, fade), lerp(180 * lit + 45, 80, fade), lerp(220 * lit + 35, 135, fade));
      else g.fill(18 + detail * 30, 34 + detail * 34 + fade * 25, 66 + detail * 40 + fade * 40);
      g.rect(x, y, 1.4, 1.8);
    }
  }
  return g;
}

function fir(g, x, y, h, col) {
  g.stroke(col); g.strokeWeight(h * 0.025); g.line(x, y, x, y - h);
  for (let i = 0; i < 46; i++) {
    const k = i / 46, ty = y - h + k * h * 0.96, w = h * (0.015 + k * 0.23) * random(0.65, 1.15);
    for (const s of [-1, 1]) {
      g.stroke(col); g.strokeWeight(h * 0.028 * (0.4 + k)); g.noFill();
      g.bezier(x, ty, x + s * w * 0.4, ty + h * 0.005, x + s * w * 0.7, ty + h * 0.045, x + s * w * random(0.8, 1.1), ty + h * 0.035);
      if (random() < 0.5) { g.stroke(150, 185, 230, 75); g.strokeWeight(h * 0.008); g.line(x + s * w * 0.15, ty - 1, x + s * w * 0.7, ty + h * 0.025); }
    }
  }
  g.noStroke();
}

function makeForest(w, h, a, b, col, n) {
  const g = layer(w, h);
  for (let i = 0; i < n; i++) fir(g, i * w / n + random(-9, 9), random(h - 55, h - 25), random(a, b), col);
  g.fill(col); g.rect(0, h - 38, w, 38);
  return g;
}

function makeSnowTexture() {
  const g = layer(600, 400);
  for (let i = 0; i < 9000; i++) {
    const x = random(600), y = random(400), n = noise(x * 0.008, y * 0.035);
    g.fill(n > 0.5 ? color(225, 240, 255, (n - 0.5) * 90) : color(15, 35, 95, (0.5 - n) * 100));
    const ew = random(5, 22), eh = random(1.5, 4.5); for (const o of [-600, 0, 600]) g.ellipse(x + o, y, ew, eh);
  }
  return g;
}

function snowHill(c, d) {
  linear(0, 680, 0, H, ['#a9c4e8', '#6f8fca', '#2a447f', '#0d1b42']);
  c.save(); c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 4) c.lineTo(x, ground(x, d) - 24);
  c.lineTo(W, H); c.closePath(); c.fill(); c.clip();
  const off = (d * 1.0) % 600;
  for (let i = 0; i < 2; i++) image(grain, i * 600 - off, 690);
  c.globalCompositeOperation = 'screen';
  const g = c.createRadialGradient(270, 740, 10, 270, 740, 380);
  g.addColorStop(0, 'rgba(40,150,120,0.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(0, 640, W, 320);
  c.restore();
  noFill(); stroke(55, 80, 140, 120); strokeWeight(3);
  for (const o of [-3, 12]) { beginShape(); for (let x = -10; x <= 110; x += 8) vertex(x, ground(x, d) + o); endShape(); }
  noStroke();
  for (let i = 0; i < 90; i++) {
    const x = ((i * 97.7 - d * 1.1) % (W + 40) + W + 40) % (W + 40) - 20;
    fill(235, 248, 255, 200 * pow(max(0, sin(T * 3 + i)), 6)); circle(x, ground(x, d) - 6 + (i * 53) % 190, 1.8);
  }
}

function makeCabin() {
  const g = layer(320, 240), c = g.drawingContext;
  const glow = c.createRadialGradient(130, 165, 5, 130, 175, 130);
  glow.addColorStop(0, 'rgba(255,165,60,0.5)'); glow.addColorStop(1, 'rgba(255,165,60,0)');
  c.fillStyle = glow; c.fillRect(0, 0, 320, 240);
  for (let i = 0; i < 8; i++) {
    const y = 128 + i * 10, gr = c.createLinearGradient(0, y, 0, y + 10);
    gr.addColorStop(0, '#5a3a26'); gr.addColorStop(0.4, '#37221a'); gr.addColorStop(1, '#130b0a');
    c.fillStyle = gr; c.fillRect(60, y, 142, 10);
    for (const x of [60, 202]) { g.fill('#6a4730'); g.ellipse(x, y + 5, 9, 10); g.fill('#2a1a12'); g.ellipse(x, y + 5, 4, 5); }
  }
  g.fill('#241612'); g.rect(176, 62, 17, 46);
  g.fill('#1b1114'); g.triangle(40, 132, 131, 62, 222, 132);
  g.fill('#c4d6f2'); g.beginShape(); g.vertex(36, 131); g.vertex(131, 55); g.vertex(226, 131); g.vertex(218, 137); g.vertex(131, 73); g.vertex(44, 137); g.endShape(CLOSE);
  for (let x = 40; x < 224; x += 3) { const y = 137 - (91 - abs(x - 131)) * 0.7; g.fill(200, 218, 245); g.ellipse(x, y - 1, 6, random(4, 8)); if (random() < 0.3) { g.fill(190, 215, 250, 190); g.triangle(x, y, x + 2.5, y, x + 1, y + random(5, 15)); } }
  g.fill('#dce8fb'); g.ellipse(184, 61, 26, 9);
  for (const x of [76, 156]) {
    const w = c.createRadialGradient(x + 15, 165, 2, x + 15, 165, 25);
    w.addColorStop(0, '#fff2b8'); w.addColorStop(1, '#e8801f'); c.fillStyle = w; c.fillRect(x, 150, 30, 28);
    g.fill('#2a170f'); g.rect(x + 14, 150, 2.5, 28); g.rect(x, 163, 30, 2.5);
    g.fill('#dce8fb'); g.ellipse(x + 15, 180, 38, 6);
  }
  g.fill('#1c0f0b'); g.rect(116, 156, 28, 52, 3); g.fill('#ffc25a'); g.circle(138, 183, 3);
  g.fill('#9db8e6'); g.ellipse(131, 212, 200, 17);
  return g;
}

function smoke(x, y) {
  const c = drawingContext;
  for (let i = 0; i < 11; i++) {
    const k = (T * 0.22 + i / 11) % 1, px = x - k * 20 + k * k * 65 + sin(k * 9 + i) * 6, py = y - k * 130, r = 7 + k * 30;
    const g = c.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(160,180,215,${0.28 * (1 - k)})`); g.addColorStop(1, 'rgba(160,180,215,0)');
    c.fillStyle = g; c.fillRect(px - r, py - r, 2 * r, 2 * r);
  }
}

// fill a shape, then cover it with thousands of short hairs
function furShape(g, pts, top, bottom, y0, y1, n, len, angle) {
  const c = g.drawingContext, p = new Path2D(pts);
  const gr = c.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, top); gr.addColorStop(1, bottom);
  c.fillStyle = gr; c.fill(p);
  c.save(); c.clip(p);
  for (let i = 0; i < n; i++) {
    const x = random(g.width), y = random(y0, y1), a = angle + random(-0.35, 0.35), l = len * random(0.5, 1.3);
    const light = random() < 0.5;
    c.strokeStyle = light ? `rgba(240,248,255,${0.28 * (1 - (y - y0) / (y1 - y0)) + 0.05})` : 'rgba(12,20,48,0.22)';
    c.lineWidth = 0.7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + cos(a) * l, y + sin(a) * l); c.stroke();
  }
  c.restore();
  c.strokeStyle = 'rgba(190,235,230,0.35)'; c.lineWidth = 0.8; c.stroke(p);
}

function makeBear() {
  const g = layer(220, 130);
  furShape(g, 'M14 54C20 46 28 43 36 40C40 31 48 31 51 38C66 34 80 36 96 32C112 22 128 24 142 28C164 18 196 28 204 54C210 70 206 84 198 92C182 98 172 90 158 88C136 98 104 94 86 90C74 88 68 80 62 70C52 66 42 66 32 66C22 66 12 64 10 60C9 57 11 55 14 54Z',
    '#eef3fb', '#8598c4', 22, 98, 3200, 6, 0.35);
  g.fill('#c3cfe6'); g.ellipse(43, 39, 7, 8);
  g.fill('#0d1020'); g.ellipse(12.5, 57.5, 8, 7); g.ellipse(32, 49, 3.6, 3);
  g.stroke(30, 35, 60, 150); g.strokeWeight(1); g.line(13, 63, 29, 62); g.noStroke();
  return g;
}

function limb(c, x0, y0, x1, y1, x2, y2, w, col) {
  c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  c.lineWidth = w * 0.68; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}

function polarBear(c, x, y, s, ph) {
  if (x < -170 || x > W + 170) return;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(8,18,52,0.35)'; c.beginPath(); c.ellipse(5, 45, 100, 8, 0, 0, TWO_PI); c.fill();
  const step = (o) => sin(T * 6 + ph + o) * 13;
  const leg = (hx, o, col) => { const a = step(o), up = max(0, -cos(T * 6 + ph + o)) * 6; limb(c, hx, 5, hx + a * 0.4 + 3, 23, hx + a, 40 - up, 24, col); limb(c, hx + a, 41 - up, hx + a - 8, 42 - up, hx + a - 10, 42 - up, 10, col); };
  leg(-30, PI, '#6e81ae'); leg(66, 0, '#6e81ae');
  c.drawImage(bearImg.elt, -110, -62, 220, 130);
  leg(-17, 0, '#b3c2e0'); leg(80, PI, '#b3c2e0');
  c.restore();
}

function makeWolf() {
  const g = layer(150, 100);
  furShape(g, 'M8 44C16 36 26 40 36 44C46 36 62 40 76 38C84 34 90 24 100 21L102 7L110 18L117 8L119 22C124 24 126 28 130 30L143 34C145 38 142 41 137 41L124 42C118 46 114 48 110 54C106 64 96 68 86 66C74 70 60 62 50 62C42 64 34 60 34 54C26 52 14 58 8 56C4 52 5 48 8 44Z',
    '#8f9bb8', '#232c46', 18, 68, 1500, 6, 2.9);
  g.fill(215, 225, 242, 120); g.ellipse(125, 39, 22, 5); g.ellipse(100, 55, 15, 12);
  g.fill('#070a14'); g.ellipse(143, 36, 5, 4.5);
  g.fill('#ffd27a'); g.ellipse(116, 28, 3, 2.4);
  g.stroke('#8b1e2d'); g.strokeWeight(3.5); g.line(96, 29, 108, 52); g.noStroke();
  return g;
}

function wolf(c, x, y, ph, s) {
  const run = 1 - constrain((T - 10.5) / 3, 0, 1);
  c.save(); c.translate(x, y + sin(T * 12 + ph) * 3 * run); c.scale(s, s);
  const leg = (hx, o, col, front) => {
    const q = T * 12 + ph + o, a = sin(q) * 19 * run, up = max(0, cos(q)) * 10 * run;
    limb(c, hx, 2, hx + a * 0.35 + (front ? 3 : -9), 18 - up * 0.5, hx + a, 34 - up, 8.5, col);
  };
  leg(-22, 0.7, '#252e48', false); leg(24, 3.6, '#252e48', true);
  c.drawImage(wolfImg.elt, -72, -45, 150, 100);
  leg(-28, 0, '#59647f', false); leg(19, 2.9, '#59647f', true);
  c.restore();
}

// side profile looking ahead, with long hair, bangs and glasses
function riderHead(c) {
  push(); translate(-14, -112);
  const wind = sin(T * 7) * 3;
  noStroke(); fill('#150e17'); // long hair blowing back
  beginShape(); vertex(0, -22); bezierVertex(-28, -18, -22, 6, -44, 13 + wind); bezierVertex(-62, 19 + wind, -66, 11 - wind, -77, 19 - wind);
  bezierVertex(-62, 34, -38, 36 + wind, -18, 29); bezierVertex(-6, 34, 8, 30, 3, 10); bezierVertex(12, -6, 14, -22, 0, -22); endShape(CLOSE);
  fill('#c99573'); quad(-5, 10, 7, 12, 8, 26, -6, 26);
  fill('#dcab88'); beginShape(); // face in profile
  vertex(-6, -18); bezierVertex(8, -22, 16, -13, 15, -5); bezierVertex(15, -1, 21, 4, 21, 6); bezierVertex(20, 8, 17, 8, 16, 8);
  bezierVertex(17, 10, 15, 11, 16, 12); bezierVertex(14, 13, 16, 16, 13, 18); bezierVertex(7, 21, -4, 17, -8, 8); endShape(CLOSE);
  fill('#150e17'); beginShape(); vertex(-12, -17); bezierVertex(0, -22, 16, -17, 17, -6); bezierVertex(11, -11, 6, -9, 2, -7); bezierVertex(0, 2, -1, 12, -7, 22); bezierVertex(-16, 10, -18, -8, -12, -17); endShape(CLOSE);
  fill('#241317'); ellipse(11.5, -1, 2.8, 4.2); fill(255); circle(12, -1.9, 1);
  stroke('#241317'); strokeWeight(1.3); line(8.5, -6.5, 14.5, -6);
  noFill(); stroke('#6f867e'); strokeWeight(1.5); rect(7, -5, 10, 9.5, 3.5); line(7, -2, -4, 0);
  stroke('#9c5a52'); strokeWeight(1.3); line(11.5, 12.5, 15.5, 11.8);
  noFill(); stroke('#ffd86b'); strokeWeight(0.9); circle(17, 6.8, 2.6);
  noStroke(); fill('#3457c9'); beginShape(); vertex(-17, -11); bezierVertex(-17, -33, 18, -33, 17, -12); endShape(CLOSE);
  fill('#4a70e0'); rect(-18, -16, 36, 7, 3); fill('#eef3ff'); circle(-3, -30, 11);
  fill('#a3203c'); rect(-11, 19, 24, 9, 4); quad(-9, 21, -34, 25 + wind, -33, 33 + wind, -8, 27);
  pop();
}

function team(d, c) {
  const sx = 96, sy = ground(sx, d), xs = [[258, 0], [347, 2.1], [436, 4.2]];
  c.fillStyle = 'rgba(8,18,52,0.3)';
  for (const [x] of xs) { c.beginPath(); c.ellipse(x, ground(x, d) + 5, 40, 5, 0, 0, TWO_PI); c.fill(); }
  c.beginPath(); c.ellipse(sx - 5, sy + 4, 70, 6, 0, 0, TWO_PI); c.fill();
  stroke('#17100f'); strokeWeight(1.8); noFill();
  bezier(sx + 52, sy - 22, 170, sy - 10, 200, ground(240, d) - 24, 258, ground(258, d) - 34);
  line(278, ground(278, d) - 32, 436, ground(436, d) - 32);
  noStroke();
  for (const [x, p] of xs) wolf(c, x, ground(x, d) - 33, p, 0.88);
  push(); translate(sx, sy - 5); rotate(atan((ground(sx + 30, d) - ground(sx - 30, d)) / 60));
  noFill(); stroke('#5a341f'); strokeWeight(4.5); line(-68, 0, 52, 0); arc(52, -16, 32, 32, -HALF_PI, HALF_PI);
  strokeWeight(3); for (const x of [-46, -14, 18, 38]) line(x, 0, x - 2, -23);
  line(-62, -24, 46, -24); line(-60, -24, -76, -80); line(-76, -80, -66, -84);
  stroke(170, 200, 240, 110); strokeWeight(1); line(-62, -26, 44, -26);
  noStroke(); fill('#4c1420'); rect(-45, -41, 74, 17, 6);
  // rider in a hooded parka
  c.lineCap = 'round';
  limb(c, -26, -44, 8, -52, 20, -26, 15, '#0a1024');
  fill('#0f1a40'); beginShape(); vertex(-47, -40); bezierVertex(-52, -70, -42, -92, -22, -96); bezierVertex(-2, -94, 4, -70, -3, -42); endShape(CLOSE);
  riderHead(c);
  limb(c, -18, -78, -2, -62, 22, -54, 10, '#16244f');
  pop();
  const speed = 1 - constrain((T - 10) / 3.5, 0, 1);
  noStroke();
  for (let i = 0; i < 150; i++) {
    const k = (T * 2.1 + i * 0.0617) % 1;
    fill(215, 232, 255, 190 * (1 - k) * speed);
    circle(sx - 55 - k * 145 + sin(i * 9) * 8, sy - sin(k * PI) * ((i * 7) % 46) + (i % 9), 0.8 + (i % 5) * (0.4 + k));
  }
}

function linear(x0, y0, x1, y1, cols) {
  const g = drawingContext.createLinearGradient(x0, y0, x1, y1);
  cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k));
  drawingContext.fillStyle = g;
}

function snow(d) {
  noStroke();
  for (const f of flakes) {
    const x = ((f[0] - d * f[2] * 0.11 + sin(T + f[3]) * 14) % W + W) % W;
    const y = (f[1] + T * (18 + f[2] * 20)) % H;
    fill(220, 235, 255, f[2] > 3 ? 55 : 150); circle(x, y, f[2]);
  }
}

// shrink or grow the scene so all of it fits in the window
function fitScreen() {
  const k = min(windowWidth / W, windowHeight / H);
  const el = document.querySelector('canvas.p5Canvas');
  el.style.width = W * k + 'px';
  el.style.height = H * k + 'px';
}
function windowResized() { fitScreen(); }
