export function drawNight(ctx: CanvasRenderingContext2D) {
  const { width: w, height: h } = ctx.canvas;
  let seed = 381;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const horizon = Math.floor(h * .78);
  const moonX = Math.round(w * (w < 280 ? .82 : .74));
  const moonY = Math.round(h * (w < 280 ? .56 : .54));
  const radius = Math.min(27, Math.floor(w * .062));
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#0c0b11");
  sky.addColorStop(.48, "#171127");
  sky.addColorStop(.76, "#462574");
  sky.addColorStop(1, "#b576d5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon);

  const halo = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, radius * 5);
  halo.addColorStop(0, "#f1b2ff87");
  halo.addColorStop(1, "#af55ef00");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, horizon);
  for (let i = 0; i < w * .7; i++) {
    const x = Math.floor(random() * w);
    const y = Math.floor(random() * horizon);
    ctx.fillStyle = `rgba(231,211,255,${random() * .68 + .13})`;
    ctx.fillRect(x, y, 1, 1);
    if (random() > .96) {
      ctx.fillRect(x - 1, y, 3, 1);
      ctx.fillRect(x, y - 2, 1, 5);
    }
  }
  for (let dy = -radius; dy <= radius; dy++) {
    const dx = Math.round(Math.sqrt(radius ** 2 - dy ** 2));
    ctx.fillStyle = dy < radius / 2 ? "#fff1f9" : "#f6d5ff";
    ctx.fillRect(moonX - dx, moonY + dy, dx * 2 + 1, 1);
  }
  for (let i = 0; i < 48; i++) {
    const y = Math.floor(h * (.54 + random() * .21));
    const x = Math.floor(w * random());
    ctx.fillStyle = "#d5a2f238";
    ctx.fillRect(x, y, Math.floor(8 + random() * 56), 1);
  }

  function pine(x: number, bottom: number, height: number) {
    ctx.fillRect(x, bottom - height, 1, height);
    for (let y = 2; y < height * .9; y++) {
      const spread = y * (.11 + (y % 6) * .019);
      const left = Math.floor(spread * (.45 + random()));
      const right = Math.floor(spread * (.45 + random()));
      ctx.fillRect(x - left, bottom - height + y, left + right + 1, 1);
    }
  }

  // Uneven ridgelines get darker toward the viewer.
  const layers = [
    { color: "#623f93", peaks: [68, 105, 62, 78, 45, 57, 30, 61, 47, 77, 48, 91, 73] },
    { color: "#432971", peaks: [110, 67, 78, 36, 48, 21, 40, 34, 55, 29, 70, 52, 93] },
    { color: "#2a194d", peaks: [66, 49, 28, 39, 15, 24, 10, 23, 19, 35, 24, 59, 64] },
    { color: "#170f2d", peaks: [47, 33, 18, 9, 12, 3, 6, 2, 12, 9, 24, 27, 42] },
  ];
  layers.forEach(({ peaks, color }, layer) => {
    ctx.fillStyle = color;
    let noise = 0;
    for (let x = 0; x < w; x++) {
      const pos = x / w * (peaks.length - 1);
      const i = Math.floor(pos);
      const ridge = peaks[i] + (peaks[i + 1] - peaks[i]) * (pos - i);
      noise = noise * .89 + (random() - .5) * 4;
      const top = horizon - Math.max(1, Math.round(ridge + noise));
      ctx.fillRect(x, top, 1, horizon - top);
      if (layer >= 2 && random() < .4) pine(x, top + 3, Math.floor(4 + random() * layer * 3));
    }
  });

  const lake = ctx.createLinearGradient(0, horizon, 0, h);
  lake.addColorStop(0, "#70419c");
  lake.addColorStop(.5, "#21143e");
  lake.addColorStop(1, "#0d0d0d");
  ctx.fillStyle = lake;
  ctx.fillRect(0, horizon, w, h - horizon);
  for (let i = 0; i < w * 2; i++) {
    const x = Math.floor(random() * w);
    const d = random();
    ctx.fillStyle = Math.abs(x - moonX) < radius * random() * 1.4 ? "#f7c9ff" : "#aa71de";
    ctx.globalAlpha = random() * (1 - d) * .8;
    ctx.fillRect(x, horizon + Math.floor(d * (h - horizon)), Math.ceil(random() * 12), 1);
  }
  ctx.globalAlpha = 1;
  for (const side of [0, 1]) {
    ctx.fillStyle = "#0c0a15";
    for (let i = 0; i < w * .48; i++) {
      const x = side ? w - i - 1 : i;
      const distance = i / w;
      const y = Math.floor(horizon - 22 + 285 * distance + random() * 4);
      ctx.fillRect(x, y, 1, h - y);
      if (random() < .32) pine(x, y + 4, Math.floor((1 - distance * 2) ** 3 * (40 + random() * 120)));
    }
  }
}
