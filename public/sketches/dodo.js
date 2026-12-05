// Glowing particle dodo - Mauritius flag colours
// Move your mouse through the dodo to scatter it. Click for a burst.
const W = 540, H = 960;
let dots = [], water = [];

function setup() {
  pixelDensity(1);
  const c = createCanvas(W, H);
  c.elt.style.touchAction = 'none';
  fitScreen();
  buildDodo();
  for (let i = 0; i < 2600; i++) {
    const r = sqrt(random());
    water.push({ a: random(TWO_PI), r: r, s: random(1, 3) });
  }
  background(0);
}

// paint a dodo off screen, then turn its pixels into particles
function buildDodo() {
  const body = makeBody();
  const src = createGraphics(W, H);
  src.pixelDensity(1);
  src.push(); src.translate(220, 575); src.scale(2.05);
  for (const [x, o] of [[-18, -6], [20, 6]]) {
    src.stroke(235, 160, 35); src.strokeWeight(11); src.line(x, 38, x + o, 84);
    src.strokeWeight(6);
    for (const t of [[22, 1], [16, 8], [-10, 5]]) src.line(x + o, 84, x + o + t[0], 84 + t[1]);
  }
  src.noStroke(); src.image(body, -130, -180, 300, 300);
  src.fill(255, 220, 80); src.circle(66, -93, 12);
  src.fill(0); src.circle(67, -93, 7);
  src.fill(255); src.circle(69, -95, 3);
  src.pop();
  src.loadPixels();

  const alpha = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : src.pixels[(y * W + x) * 4 + 3];
  const flag = ['#ff2848', '#2f6bff', '#ffd21f', '#12c46b'].map(c => color(c));
  for (let y = 0; y < H; y += 3) for (let x = 0; x < W; x += 3) {
    if (alpha(x, y) < 120) continue;
    const i = (y * W + x) * 4;
    let r = src.pixels[i], g = src.pixels[i + 1], b = src.pixels[i + 2];
    const grey = max(r, g, b) - min(r, g, b) < 60 && y < 710;
    if (grey) { // dye the feathers: red, blue, yellow, green from top to bottom
      const t = constrain(map(y + sin(x * 0.03) * 18, 300, 680, 0, 2.999), 0, 2.999);
      const col = lerpColor(flag[floor(t)], flag[floor(t) + 1], constrain((t % 1 - 0.3) * 2.5, 0, 1));
      const light = constrain((r + g + b) / 330, 0.4, 1.7);
      r = min(255, red(col) * light); g = min(255, green(col) * light); b = min(255, blue(col) * light);
    }
    const edge = alpha(x - 7, y) < 60 || alpha(x + 7, y) < 60 || alpha(x, y - 7) < 60 || alpha(x, y + 7) < 60;
    dots.push({ hx: x, hy: y, x: random(W), y: y + random(-40, 40), vx: 0, vy: 0,
                c: `rgb(${r | 0},${g | 0},${b | 0})`, edge: edge, s: random(2.6, 4), p: random(TWO_PI) });
  }
}

function draw() {
  background(0, 85); // leftover frames make soft trails
  const d = drawingContext, t = frameCount;
  drawWater(d, t);

  // fine horizontal light streaks behind the bird
  d.lineWidth = 0.6;
  for (let i = 0; i < 260; i++) {
    const p = dots[(i * 97) % dots.length];
    const len = 20 + 70 * noise(i, t * 0.02);
    d.strokeStyle = 'rgba(215,235,255,0.13)';
    d.beginPath(); d.moveTo(p.x, p.y); d.lineTo(p.x - len, p.y); d.stroke();
  }

  const breathe = sin(t * 0.04);
  for (const p of dots) {
    const sway = sin(t * 0.03 + p.hy * 0.012) * map(p.hy, 300, 760, 9, 0, true);
    const wave = max(0, sin(t * 0.045 - p.hy * 0.018) - 0.93) * 260 * sin(p.p * 9);
    const tx = p.hx + sway + wave;
    const ty = p.hy + breathe * map(p.hy, 300, 760, 4, 0, true);
    const dist2 = (p.x - mouseX) ** 2 + (p.y - mouseY) ** 2;
    if (mouseX > 0 && dist2 < 4900) {
      const m = Math.sqrt(dist2) + 1;
      p.vx += (p.x - mouseX) / m * 2.4; p.vy += (p.y - mouseY) / m * 2.4;
    }
    p.vx = (p.vx + (tx - p.x) * 0.025) * 0.84;
    p.vy = (p.vy + (ty - p.y) * 0.025) * 0.84;
    p.x += p.vx; p.y += p.vy;
    d.fillStyle = p.c;
    d.fillRect(p.x, p.y, p.s, p.s);
    if (p.edge) { // fuzzy white outline
      const l = 4 + 7 * Math.sin(t * 0.11 + p.p);
      d.strokeStyle = 'rgba(255,245,255,0.55)'; d.lineWidth = 0.8;
      d.beginPath(); d.moveTo(p.x, p.y);
      d.lineTo(p.x + Math.cos(p.p) * l, p.y + Math.sin(p.p) * l); d.stroke();
      d.fillStyle = 'rgba(255,255,255,0.8)'; d.fillRect(p.x, p.y, 1.6, 1.6);
    }
  }
}

// turquoise lagoon of dots with ripples spreading from the dodo's feet
function drawWater(d, t) {
  for (const w of water) {
    const wave = sin(w.r * 26 - t * 0.08);
    const x = W / 2 + cos(w.a + t * 0.001) * w.r * 270;
    const y = 775 + sin(w.a + t * 0.001) * w.r * 80 + wave * 5;
    d.fillStyle = `rgba(${30 + 90 * max(0, wave)},${190 + 60 * wave},210,${(1 - w.r * 0.75) * (0.55 + 0.45 * wave)})`;
    d.fillRect(x, y, w.s * 1.4, w.s);
  }
}

function mousePressed() {
  for (const p of dots) { p.vx += random(-22, 22); p.vy += random(-22, 22); }
}

function grad(g, x0, y0, x1, y1, stops) {
  const gr = g.drawingContext.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c));
  g.drawingContext.fillStyle = gr;
}

function feather(g, x, y, a, len, c) {
  g.push(); g.translate(x, y); g.rotate(a);
  g.fill(c); g.ellipse(len / 2, 0, len, len * 0.35);
  g.stroke(255, 255, 255, 45); g.strokeWeight(0.6); g.line(0, 0, len, 0); g.noStroke();
  g.pop();
}

// feathered body, neck and head, drawn once
function makeBody() {
  const g = createGraphics(300, 300); g.noStroke(); g.translate(130, 180);
  const shade = (y, v) => { const k = map(y, -130, 55, 38, -38) + v; return color(112 + k, 102 + k, 100 + k); };
  const fill_ = (cx, cy, rx, ry, n, len) => {
    g.fill(shade(cy + 10, 0)); g.ellipse(cx, cy, rx * 2, ry * 2);
    for (let i = 0; i < n; i++) {
      const a = random(TWO_PI), d = sqrt(random());
      const x = cx + cos(a) * rx * d, y = cy + sin(a) * ry * d;
      feather(g, x, y, PI - 0.3 + (y - cy) / ry * 0.35 + random(-0.2, 0.2), len * random(0.6, 1.2), shade(y, random(-18, 18)));
    }
  };
  for (let i = 0; i < 90; i++) // curly tail
    feather(g, -55 + random(-8, 8), -15 + random(-14, 14), PI + random(-0.2, 1.3), random(18, 42), color(random(205, 245)));
  fill_(0, 0, 67, 52, 750, 19);
  for (let i = 0; i <= 8; i++) fill_(lerp(30, 52, i / 8), lerp(-25, -85, i / 8), 25 - i, 24, 70, 11);
  fill_(55, -92, 30, 29, 190, 9);
  for (let i = 0; i < 80; i++) // wing
    feather(g, random(-8, 28), random(-20, 18), PI - 0.15 + random(-0.12, 0.12), random(22, 44), color(random(70, 135), 66, 72));
  // bare face
  g.fill('#a89d95'); g.ellipse(68, -87, 32, 36);
  // hooked beak
  const d = g.drawingContext;
  grad(g, 70, -100, 135, -60, ['#8f8a72', '#d9c77a', '#c9862f', '#4a2c1c']);
  d.beginPath(); d.moveTo(68, -100);
  d.bezierCurveTo(95, -102, 105, -82, 120, -88);
  d.bezierCurveTo(142, -84, 138, -56, 123, -53);
  d.bezierCurveTo(124, -66, 115, -67, 105, -65);
  d.bezierCurveTo(92, -62, 78, -66, 68, -72); d.closePath(); d.fill();
  g.noFill(); g.stroke(60, 40, 30, 170); g.strokeWeight(1.5);
  g.bezier(70, -80, 92, -73, 108, -80, 126, -68);
  g.strokeWeight(3); g.line(94, -91, 101, -88);
  return g;
}

// shrink or grow the scene so all of it fits in the window
function fitScreen() {
  const k = min(windowWidth / W, windowHeight / H);
  const el = document.querySelector('canvas.p5Canvas');
  el.style.width = W * k + 'px';
  el.style.height = H * k + 'px';
}

function windowResized() { fitScreen(); }
