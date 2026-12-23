// hud.js — race HUD: position, lap, item slot, next-note call,
// combo meter, standings tower, countdown and finish boards.
export function drawHud(ctx, W, H, race) {
  const p = race.karts[0];
  ctx.textBaseline = "alphabetic";
  // title bar
  ctx.fillStyle = "rgba(10,8,18,0.62)"; rr(ctx, 16, 14, 392, 62, 12); ctx.fill();
  ctx.fillStyle = "#ffd700"; ctx.font = "bold 28px Georgia, serif"; ctx.textAlign = "left";
  ctx.fillText("TABUH GP", 30, 54);
  ctx.fillStyle = "#fff"; ctx.font = "16px system-ui, sans-serif";
  ctx.fillText(`${race.track.def.name}`, 186, 44);
  ctx.fillStyle = "#cfd8ff"; ctx.font = "15px system-ui, sans-serif";
  ctx.fillText(`${race.cup.name} · ${race.reverse ? "REVERSE" : "FORWARD"}`, 186, 66);
  // position + lap
  ctx.fillStyle = "rgba(10,8,18,0.62)"; rr(ctx, 16, H - 118, 300, 102, 14); ctx.fill();
  ctx.fillStyle = "#ffd700"; ctx.font = "bold 64px Georgia, serif";
  ctx.fillText(ordinal(p.position), 34, H - 44);
  ctx.fillStyle = "#fff"; ctx.font = "bold 26px system-ui, sans-serif";
  ctx.fillText(`LAP ${Math.min(p.lap, race.track.def.laps)}/${race.track.def.laps}`, 170, H - 66);
  ctx.font = "20px system-ui, sans-serif"; ctx.fillStyle = "#cfd8ff";
  ctx.fillText(fmtTime(race.time), 170, H - 36);
  // item slot
  ctx.fillStyle = "rgba(10,8,18,0.62)"; rr(ctx, W - 238, H - 118, 222, 102, 14); ctx.fill();
  ctx.fillStyle = "#e8b053"; ctx.font = "bold 17px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("ITEM · SPACE", W - 127, H - 92);
  if (p.item) {
    ctx.font = "44px system-ui, sans-serif"; ctx.fillText(p.item.icon, W - 127, H - 48);
    ctx.fillStyle = "#fff"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(p.item.name, W - 127, H - 24);
  } else {
    ctx.fillStyle = "#8a8fa8"; ctx.font = "20px system-ui, sans-serif";
    ctx.fillText("hit a ? box", W - 127, H - 44);
  }
  ctx.textAlign = "left";
  // next note call + combo
  ctx.fillStyle = "rgba(10,8,18,0.62)"; rr(ctx, W / 2 - 210, 14, 420, 62, 12); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "bold 21px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("NEXT NOTE", W / 2 - 96, 54);
  ctx.fillStyle = "#ffd700"; ctx.beginPath(); ctx.arc(W / 2 + 8, 45, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2b1a08"; ctx.font = "bold 30px Georgia, serif";
  ctx.fillText(String(race.nextNote), W / 2 + 8, 56);
  ctx.fillStyle = p.combo > 1 ? "#ffb35c" : "#8a8fa8"; ctx.font = "bold 21px system-ui, sans-serif";
  ctx.fillText(p.combo > 1 ? `COMBO ×${p.combo}` : "combo ×0", W / 2 + 122, 54);
  ctx.textAlign = "left";
  // standings tower
  ctx.fillStyle = "rgba(10,8,18,0.55)"; rr(ctx, 16, 92, 218, 30 + race.karts.length * 27, 12); ctx.fill();
  ctx.fillStyle = "#e8b053"; ctx.font = "bold 16px system-ui, sans-serif";
  ctx.fillText("STANDINGS", 30, 116);
  [...race.karts].sort((a, b) => a.position - b.position).forEach((k, i) => {
    ctx.fillStyle = k.isPlayer ? "#ffd700" : "#fff";
    ctx.font = `${k.isPlayer ? "bold " : ""}18px system-ui, sans-serif`;
    ctx.fillText(`${k.position}. ${k.driver.name}`, 30, 144 + i * 27);
    ctx.fillStyle = k.driver.color;
    ctx.beginPath(); ctx.arc(206, 138 + i * 27, 7, 0, Math.PI * 2); ctx.fill();
  });
  if (race.countdown > 0) {
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffd700"; ctx.font = "bold 150px Georgia, serif"; ctx.textAlign = "center";
    ctx.fillText(race.countdown > 0.4 ? String(Math.ceil(race.countdown)) : "GO!", W / 2, H / 2 + 40);
    ctx.font = "bold 30px system-ui, sans-serif"; ctx.fillStyle = "#fff";
    ctx.fillText("8 karts on the grid · hit the called note pads in order", W / 2, H / 2 + 100);
    ctx.textAlign = "left";
  }
  if (race.message && race.time < race.messageUntil) {
    ctx.fillStyle = "rgba(10,8,18,0.7)"; rr(ctx, W / 2 - 330, H - 196, 660, 52, 12); ctx.fill();
    ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 25px system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText(race.message, W / 2, H - 162); ctx.textAlign = "left";
  }
  if (race.finished) drawFinish(ctx, W, H, race);
}

function drawFinish(ctx, W, H, race) {
  ctx.fillStyle = "rgba(8,6,16,0.78)"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffd700"; ctx.font = "bold 64px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("🏁 FINISH — GONG AGENG SOUNDS", W / 2, 120);
  ctx.font = "24px system-ui, sans-serif"; ctx.fillStyle = "#fff";
  ctx.fillText(`${race.track.def.name} · ${race.cup.name} · medals earned: ${race.medals}`, W / 2, 162);
  [...race.karts].sort((a, b) => a.position - b.position).forEach((k, i) => {
    const y = 224 + i * 52;
    ctx.fillStyle = k.isPlayer ? "rgba(255,215,0,0.22)" : "rgba(255,255,255,0.07)";
    rr(ctx, W / 2 - 340, y - 36, 680, 46, 10); ctx.fill();
    ctx.fillStyle = k.isPlayer ? "#ffd700" : "#fff";
    ctx.font = "bold 27px system-ui, sans-serif"; ctx.textAlign = "left";
    ctx.fillText(`${k.position}. ${k.driver.name} — ${k.driver.kart}`, W / 2 - 316, y);
    ctx.textAlign = "right"; ctx.fillText(k.finishTime ? fmtTime(k.finishTime) : "—", W / 2 + 316, y);
    ctx.textAlign = "left";
  });
  ctx.fillStyle = "#cfd8ff"; ctx.font = "22px system-ui, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("N next circuit · R reverse rematch · 1-9,0,-,= pick circuit", W / 2, H - 36);
  ctx.textAlign = "left";
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export function ordinal(n) { return n + (["th", "st", "nd", "rd"][n % 10] && ![11, 12, 13].includes(n) ? ["th", "st", "nd", "rd"][n % 10] : "th"); }
export function fmtTime(t) {
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
}
