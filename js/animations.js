// Snow, fireworks, tree and festive background
const snow = Array.from({ length: 110 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 2 + 0.5,
}));
function burst() {
  const x = Math.random() * c.width,
    y = Math.random() * c.height * 0.5,
    h = Math.random() < 0.7 ? 43 : 355;
  for (let i = 0; i < 80; i++) {
    const a = Math.random() * 7,
      v = Math.random() * 5 + 1;
    parts.push({ x, y, dx: Math.cos(a) * v, dy: Math.sin(a) * v, l: 1, h });
  }
}
function dot(x, y, r, col) {
  g.fillStyle = col;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
}
function draw() {
  if (c.width !== innerWidth || c.height !== innerHeight) {
    c.width = innerWidth;
    c.height = innerHeight;
  }
  g.clearRect(0, 0, c.width, c.height);
  t++;
  for (const s of snow) {
    s.y = (s.y + s.r * 0.0006) % 1;
    dot(
      s.x * c.width + Math.sin(t / 60 + s.r * 9) * 12,
      s.y * c.height,
      s.r,
      at === 4 ? "#f4c96b" : "#fffaf0aa",
    );
  }
  if (at === 0) {
    const h = c.height * 0.3,
      base = c.height - 30 - scrollY;
    for (let i = 0; i < 150; i++) {
      const k = i / 150,
        a = i * 0.55 + t / 70,
        w = (1 - k) * h * 0.45;
      g.globalAlpha = 0.65 + 0.35 * Math.sin(a);
      dot(
        c.width / 2 + Math.cos(a) * w,
        base - k * h + Math.sin(a) * w * 0.2,
        2.6,
        i % 9 ? (i % 2 ? "#3fae6a" : "#f4c96b") : "#ff5a64",
      );
    }
    g.globalAlpha = 1;
    g.font = "34px serif";
    g.textAlign = "center";
    g.shadowBlur = 30;
    g.shadowColor = g.fillStyle = "#ffe08a";
    g.fillText("★", c.width / 2, base - h);
    g.shadowBlur = 0;
  }
  if (at === 4 && t % 35 === 0) burst();
  parts = parts.filter((p) => p.l > 0);
  for (const p of parts) {
    p.x += p.dx;
    p.y += p.dy;
    p.dy += 0.04;
    p.dx *= 0.98;
    p.l -= 0.012;
    g.globalAlpha = Math.max(p.l, 0);
    dot(p.x, p.y, 2.3, `hsl(${p.h} 95% 68%)`);
  }
  g.globalAlpha = 1;
  if (!still.matches) requestAnimationFrame(draw);
}
draw();

const dc = $("deco"),
  d = dc.getContext("2d");
let f = 0;
const R = (n, fn) => Array.from({ length: n }, fn),
  rand = () => ({
    x: Math.random(),
    y: Math.random(),
    p: Math.random() * 7,
    s: Math.random(),
  });
const stars = R(70, rand),
  sparks = R(30, rand),
  conf = R(90, rand),
  cols = ["#ff5a64", "#f4c96b", "#5fd38d", "#6fb8ff", "#ff9ad5"];
function orb(x, y, r, col, a) {
  d.fillStyle = col;
  d.globalAlpha = a * 0.2;
  d.beginPath();
  d.arc(x, y, r * 3, 0, 7);
  d.fill();
  d.globalAlpha = a;
  d.beginPath();
  d.arc(x, y, r, 0, 7);
  d.fill();
}
function emo(e, x, y, z, a) {
  d.globalAlpha = a;
  d.font = z + "px serif";
  d.textAlign = "center";
  d.fillStyle = "#fff";
  d.fillText(e, x, y);
}
function tree(x, base, h, k) {
  d.globalAlpha = 0.8 * k + 0.1;
  d.fillStyle = "#14523a";
  for (let i = 0; i < 3; i++) {
    const y = base - h * 0.25 * i,
      w = h * (0.34 - 0.07 * i);
    d.beginPath();
    d.moveTo(x - w, y);
    d.lineTo(x, y - h * 0.48);
    d.lineTo(x + w, y);
    d.fill();
  }
  for (let i = 0; i < 22; i++) {
    const q = i / 22,
      w = h * 0.28 * (1 - q);
    orb(
      x + Math.sin(i * 2.4) * w,
      base - h * 0.04 - q * h * 0.82,
      2.4,
      cols[i % 5],
      (0.6 + 0.4 * Math.sin(f / 18 + i * 1.7)) * k,
    );
  }
  emo("⭐", x, base - h * 0.94, h * 0.13, k);
}
function deco() {
  const W = innerWidth,
    H = innerHeight;
  if (dc.width !== W || dc.height !== H) {
    dc.width = W;
    dc.height = H;
  }
  d.clearRect(0, 0, W, H);
  f++;
  const k = [0.9, 0.45, 0.45, 0.65, 1][at],
    m = Math.max((W - 760) / 2, 0),
    wide = m > 120;
  if (at === 3) {
    d.globalAlpha = 0.14;
    d.fillStyle = "#c9822f";
    d.fillRect(0, 0, W, H);
  }
  for (const p of stars)
    orb(
      p.x * W,
      p.y * H * 0.7,
      p.s + 0.5,
      "#fff6d0",
      (0.45 + 0.45 * Math.sin(f / 30 + p.p)) * k,
    );
  for (let i = 0; i <= W / 40; i++)
    orb(
      i * 40 + 10,
      8 + Math.sin(i * 0.9) * 5,
      3,
      cols[i % 5],
      (0.6 + 0.4 * Math.sin(f / 20 + i)) * k,
    );
  const th = wide ? Math.min(H * 0.45, m * 1.5) : H * 0.17,
    edge = wide ? m / 2 : th * 0.18;
  tree(edge, H - 8, th, k);
  tree(W - edge, H - 8, th, k);
  if (wide) {
    tree(m * 0.85, H - 4, th * 0.55, k * 0.8);
    tree(W - m * 0.85, H - 4, th * 0.55, k * 0.8);
  }
  [
    [0.03, 0.2],
    [0.97, 0.27],
    [0.05, 0.42],
    [0.95, 0.5],
  ].forEach(([x, y], i) => {
    const px = x * W + Math.sin(f / 50 + i) * 6,
      py = y * H;
    d.globalAlpha = k * 0.6;
    d.strokeStyle = "#f4c96b";
    d.beginPath();
    d.moveTo(x * W, 0);
    d.lineTo(px, py);
    d.stroke();
    orb(px, py, wide ? 13 : 8, cols[i], k * 0.85);
  });
  ["🎁", "🎄", "🎅", "🎉", "❤️", "⭐"].forEach((e, i) => {
    const y = H - ((f * (0.35 + i * 0.04) + (i * H) / 6) % (H + 60)),
      x =
        (i % 2 ? W - 10 - m * 0.55 : 10 + m * 0.55) +
        Math.sin(f / 45 + i) * (wide ? 12 : 3);
    emo(e, x, y, wide ? 30 : 15, k * 0.75);
  });
  for (const p of sparks) {
    const a = Math.max(0, Math.sin(f / 25 + p.p * 3)) * k;
    emo("✦", p.x * W, p.y * H, 8 + p.s * 9, a * 0.6);
  }
  if (at === 4) {
    for (let i = 0; i < conf.length; i++) {
      const p = conf[i];
      d.save();
      d.translate(
        p.x * W + Math.sin(f / 30 + p.p) * 20,
        (p.y * H + f * (1 + p.s * 1.5)) % H,
      );
      d.rotate(f / 20 + p.p);
      d.globalAlpha = 0.85;
      d.fillStyle = cols[i % 5];
      d.fillRect(-4, -2, 8, 4 * Math.abs(Math.sin(f / 10 + p.p)) + 1);
      d.restore();
    }
    if (!still.matches && f % 45 === 0) burst();
  }
  const z = wide ? 34 : 20,
    span = W + z * 14,
    sx = W + z - ((f * (wide ? 2 : 1.3) + W * 0.6) % span),
    sy = 38 + Math.sin(f / 40) * 9;
  const a = at === 1 || at === 2 ? 0.65 : 1,
    bob = (i) => Math.sin(f / 8 + i) * 3;
  for (let i = 0; i < 3; i++) emo("🦌", sx + i * z * 1.15, sy + bob(i), z, a);
  d.globalAlpha = a * 0.7;
  d.strokeStyle = "#f4c96b";
  d.beginPath();
  d.moveTo(sx, sy - z * 0.3);
  d.lineTo(sx + z * 4, sy - z * 0.2);
  d.stroke();
  emo("🎅", sx + z * 4.1, sy - z * 0.4, z, a);
  emo("🛷", sx + z * 4, sy + z * 0.25, z * 1.3, a);
  if (((f / 600) | 0) % 2 === 0)
    emo("🎁", sx + z * 5, sy - z * 0.2, z * 0.75, a);
  for (let i = 1; i < 8; i++)
    orb(
      sx + z * 5.4 + i * 14,
      sy + Math.sin(f / 6 + i) * 6,
      1.6,
      "#f4c96b",
      a * (1 - i / 8),
    );
  d.globalAlpha = 1;
  if (!still.matches) requestAnimationFrame(deco);
}
deco();
addEventListener("resize", () => {
  if (still.matches) {
    draw();
    deco();
  }
});
