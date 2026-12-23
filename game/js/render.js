// render.js — canvas drawing: shadow-cloth circuit, bronze edge,
// note pads as saron keys, wayang karts, item boxes, minimap.
export function drawWorld(ctx, W, H, race, cam) {
  const { track } = race;
  ctx.fillStyle = track.def.ground; ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(W / 2 - cam.x, H / 2 - cam.y);
  // ground pattern: kawung circles
  ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.lineWidth = 3;
  for (let gx = Math.floor((cam.x - W / 2) / 180) * 180; gx < cam.x + W / 2; gx += 180)
    for (let gy = Math.floor((cam.y - H / 2) / 180) * 180; gy < cam.y + H / 2; gy += 180) {
      ctx.beginPath(); ctx.arc(gx, gy, 62, 0, Math.PI * 2); ctx.stroke();
    }
  const pts = track.pts;
  const stroke = (width, style, dash) => {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.closePath(); ctx.lineWidth = width; ctx.strokeStyle = style;
    ctx.setLineDash(dash || []); ctx.lineJoin = "round"; ctx.stroke(); ctx.setLineDash([]);
  };
  stroke(track.def.width + 26, track.def.edge);
  stroke(track.def.width + 10, "#f7ead2");
  stroke(track.def.width, "#4a4a52");
  stroke(5, "rgba(255,255,255,0.75)", [26, 30]);
  // start line checkers
  const s0 = pts[0];
  ctx.save(); ctx.translate(s0.x, s0.y); ctx.rotate(Math.atan2(s0.ty, s0.tx));
  for (let r = 0; r < 2; r++) for (let c = 0; c < 10; c++) {
    ctx.fillStyle = (r + c) % 2 ? "#111" : "#fff";
    ctx.fillRect(r * 14 - 14, -track.def.width / 2 + c * track.def.width / 10, 14, track.def.width / 10);
  }
  ctx.restore();
  // note pads: bronze saron keys with degree numbers
  for (const pad of track.notePads) {
    const isNext = pad.degree === race.nextNote;
    ctx.save(); ctx.translate(pad.x, pad.y);
    ctx.fillStyle = isNext ? "#ffd700" : "#b08d4f";
    ctx.strokeStyle = isNext ? "#fff2b0" : "#6e5626"; ctx.lineWidth = isNext ? 4 : 2;
    roundRect(ctx, -30, -20, 60, 40, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#2b1a08"; ctx.font = "bold 26px Georgia, serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(pad.degree), 0, 1);
    ctx.restore();
  }
  // item boxes
  for (const box of track.itemBoxes) {
    if (box.taken > race.time) continue;
    const bob = Math.sin(race.time * 4 + box.x * 0.01) * 4;
    ctx.save(); ctx.translate(box.x, box.y + bob); ctx.rotate(race.time * 1.6);
    ctx.fillStyle = "#e8b053"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 3;
    roundRect(ctx, -17, -17, 34, 34, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#40260a"; ctx.font = "bold 24px Georgia, serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("?", 0, 1);
    ctx.restore();
  }
  // traps and projectiles
  for (const t of race.traps) {
    ctx.fillStyle = t.kind === "sambal" ? "rgba(200,40,30,0.75)" : "#f2d13d";
    ctx.beginPath(); ctx.arc(t.x, t.y, t.kind === "sambal" ? 30 : 15, 0, Math.PI * 2); ctx.fill();
  }
  for (const p of race.projectiles) {
    ctx.fillStyle = "#d9d9d9"; ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, Math.PI * 2); ctx.fill();
  }
  for (const k of race.karts) drawKart(ctx, k, race);
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function drawKart(ctx, k, race) {
  ctx.save(); ctx.translate(k.x, k.y);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath(); ctx.ellipse(4, 8, 30, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.rotate(k.angle);
  if (k.boost > 0) {
    const fl = 26 + Math.sin(race.time * 40 + k.x) * 8;
    ctx.fillStyle = "#ffb35c";
    ctx.beginPath(); ctx.moveTo(-24, -9); ctx.lineTo(-24 - fl, 0); ctx.lineTo(-24, 9); ctx.fill();
    ctx.fillStyle = "#fff2b0";
    ctx.beginPath(); ctx.moveTo(-24, -5); ctx.lineTo(-24 - fl * 0.6, 0); ctx.lineTo(-24, 5); ctx.fill();
  }
  ctx.fillStyle = "#1c1c22";
  for (const [wx, wy] of [[16, -17], [16, 17], [-16, -17], [-16, 17]]) {
    roundRect(ctx, wx - 9, wy - 6, 18, 12, 4); ctx.fill();
  }
  ctx.fillStyle = k.driver.color; ctx.strokeStyle = "#201408"; ctx.lineWidth = 2.5;
  roundRect(ctx, -26, -16, 52, 32, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  roundRect(ctx, -6, -11, 26, 22, 8); ctx.fill();
  // wayang driver silhouette with headdress
  ctx.fillStyle = "#2b1a08";
  ctx.beginPath(); ctx.arc(2, 0, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(10, -20); ctx.lineTo(14, -4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = k.driver.color;
  ctx.font = "bold 15px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText(String(k.driver.note), -16, 5);
  ctx.restore();
  // name plate
  ctx.save(); ctx.translate(k.x, k.y - 44);
  ctx.font = "bold 15px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  const label = `${k.position}. ${k.driver.name}`;
  roundRect(ctx, -ctx.measureText(label).width / 2 - 8, -13, ctx.measureText(label).width + 16, 24, 8); ctx.fill();
  ctx.fillStyle = k.isPlayer ? "#ffd700" : "#fff"; ctx.fillText(label, 0, 4);
  ctx.restore();
  if (k.shield > 0 || k.invincible > 0) {
    ctx.strokeStyle = k.invincible > 0 ? "#ffd700" : "rgba(140,200,255,0.9)";
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(k.x, k.y, 40 + Math.sin(race.time * 6) * 3, 0, Math.PI * 2); ctx.stroke();
  }
}

export function drawMinimap(ctx, W, race) {
  const pts = race.track.pts;
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  for (const p of pts) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); }
  const bw = 210, bh = 150, bx = W - bw - 18, by = 92;
  const sc = Math.min(bw / (maxX - minX), bh / (maxY - minY));
  ctx.fillStyle = "rgba(10,8,18,0.62)"; roundRect(ctx, bx - 8, by - 8, bw + 16, bh + 16, 12); ctx.fill();
  ctx.beginPath();
  pts.forEach((p, i) => {
    const x = bx + (p.x - minX) * sc, y = by + (p.y - minY) * sc;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.closePath(); ctx.strokeStyle = "#e8b053"; ctx.lineWidth = 5; ctx.stroke();
  for (const k of race.karts) {
    ctx.fillStyle = k.isPlayer ? "#ffd700" : k.driver.color;
    ctx.beginPath(); ctx.arc(bx + (k.x - minX) * sc, by + (k.y - minY) * sc, k.isPlayer ? 6 : 4.5, 0, Math.PI * 2); ctx.fill();
  }
}
