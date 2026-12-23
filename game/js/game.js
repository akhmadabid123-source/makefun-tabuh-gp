// game.js — TABUH GP race director: 12 circuits x 2 directions,
// 8 wayang karts, 24 note pads, 16 items, 96 named corners,
// 144 medals. Hit the called pelog notes in order to stack tempo
// boost; the gong ends every race. Keyboard + mouse, offline.
import { TRACKS, CUPS, MEDALS } from "./data-tracks.js";
import { DRIVERS, NOTE_SEQUENCE } from "./data-karts.js";
import { ITEMS, drawItem } from "./data-items.js";
import { buildTrack, nearest, gridSlot, mulberry } from "./track.js";
import { stepKart, hitKart } from "./physics.js";
import { aiInput } from "./ai.js";
import { drawWorld, drawMinimap } from "./render.js";
import { drawHud } from "./hud.js";
import { initAudio, toggleMute, playNote, playGong, playDrum, playSpin, playPickup, playCountdown } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = 1280, H = 720;
const params = new URLSearchParams(location.search);
const demo = params.get("demo");
const keys = {};
let race = null, trackIndex = 0, reverse = false, lastTs = 0, demoStepped = false;

function newRace(ti, rev) {
  trackIndex = ((ti % TRACKS.length) + TRACKS.length) % TRACKS.length;
  reverse = rev;
  const def = TRACKS[trackIndex];
  const track = buildTrack(def, rev);
  const rng = mulberry(def.seed * 31 + (rev ? 7 : 0));
  const karts = DRIVERS.map((driver, i) => {
    const slot = gridSlot(track, i === 0 ? 3 : i < 3 ? i : i + 1);
    return {
      driver, isPlayer: i === 0, x: slot.x, y: slot.y, angle: slot.angle,
      vx: 0, vy: 0, speed: 0, spin: 0, boost: 0, shield: 0, invincible: 0,
      slow: 0, combo: 0, driftCharge: 0, item: null, lap: 1, position: i + 1,
      progress: -60 - i * 30, nearIndex: 0, lastS: 0, finished: false,
      finishTime: 0, skill: 0.9 + rng() * 0.13, lanePhase: rng() * 9,
      noteIdx: 0, padCooldown: 0,
    };
  });
  race = {
    track, cup: CUPS[def.cup], reverse: rev, karts, time: 0,
    countdown: demo === "grid" ? 2.6 : 3.2, finished: false,
    traps: [], projectiles: [], rng, nextNote: NOTE_SEQUENCE[0],
    message: "", messageUntil: 0, playerProgress: 0, medals: MEDALS.length,
    countedDown: 4,
  };
  say(`${def.name} — ${def.corners[0]} first, ${def.laps} laps, follow the gold note`);
}
function say(msg) { race.message = msg; race.messageUntil = race.time + 4.2; }

function useItem(k) {
  if (!k.item || k.finished) return;
  const it = k.item; k.item = null;
  const ahead = race.karts.filter((o) => o !== k && o.progress > k.progress);
  if (it.kind === "boost") { k.boost = Math.max(k.boost, 1.2 + it.power * 0.22); if (it.id === "kempul") k.combo += 2; playDrum(); }
  else if (it.kind === "shield") { k.shield = 9; }
  else if (it.kind === "invincible") { k.invincible = 5; k.boost = Math.max(k.boost, 3); }
  else if (it.kind === "trap") race.traps.push({ x: k.x - Math.cos(k.angle) * 44, y: k.y - Math.sin(k.angle) * 44, kind: it.id === "sambal" ? "sambal" : "stem", owner: k, until: race.time + 26 });
  else if (it.kind === "shot") race.projectiles.push({ x: k.x + Math.cos(k.angle) * 40, y: k.y + Math.sin(k.angle) * 40, vx: Math.cos(k.angle) * 760, vy: Math.sin(k.angle) * 760, owner: k, until: race.time + 1.6 });
  else if (it.kind === "blast") {
    playGong(it.id === "gong-shock");
    for (const o of race.karts) if (o !== k && Math.hypot(o.x - k.x, o.y - k.y) < (it.id === "gong-shock" ? 270 : 170)) if (hitKart(o) === "spun") playSpin();
  }
  else if (it.kind === "slow") for (const o of ahead) o.slow = 2.2;
  else if (it.kind === "warp") {
    const p = race.track.pts[(k.nearIndex + 90) % race.track.pts.length];
    k.x = p.x; k.y = p.y; k.angle = Math.atan2(p.ty, p.tx); k.boost = 1.4; playGong();
  }
  else if (it.kind === "guide") { k.boost = Math.max(k.boost, 1); say("Rebab line drawn — gold pads are your line"); }
  else if (it.kind === "blind") { for (const o of ahead) o.slow = Math.max(o.slow, 1.2); }
  if (k.isPlayer) say(`${it.icon} ${it.name} — ${it.desc}`);
}

function update(dt) {
  if (race.countdown > 0) {
    race.countdown -= dt;
    const c = Math.ceil(race.countdown);
    if (c !== race.countedDown && c >= 0) { race.countedDown = c; playCountdown(c === 0); }
    if (race.countdown <= 0) say("GO! Hit note " + race.nextNote + " first");
    return;
  }
  race.time += dt;
  const player = race.karts[0];
  for (const k of race.karts) {
    let input;
    if (k.isPlayer && !demo) {
      input = {
        steer: (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0),
        throttle: keys.ArrowUp || keys.KeyW ? 1 : 0,
        brake: !!(keys.ArrowDown || keys.KeyS),
        drift: !!(keys.ShiftLeft || keys.ShiftRight),
      };
      if (keys.Space) { keys.Space = false; useItem(k); }
    } else {
      input = aiInput(k, race.track, race, race.rng);
      if (input.useItem) useItem(k);
    }
    if (k.slow > 0) input.throttle *= 0.62;
    const near = nearest(race.track, k.x, k.y, k.nearIndex);
    k.nearIndex = near.index;
    const onTrack = Math.abs(near.lateral) <= race.track.def.width / 2 + 8;
    if (!k.finished) stepKart(k, input, dt, onTrack);
    // progress: unwrap centerline distance, count laps at the line
    let ds = near.s - k.lastS;
    if (ds < -race.track.length / 2) { ds += race.track.length; if (race.time > 4) { k.lap++; if (k.isPlayer && k.lap <= race.track.def.laps) { playGong(); say(`LAP ${k.lap}/${race.track.def.laps} — ${race.track.def.corners[(k.lap * 3) % 8]}`); } } }
    if (ds > race.track.length / 2) ds -= race.track.length;
    k.progress += ds; k.lastS = near.s;
    if (k.lap > race.track.def.laps && !k.finished) {
      k.finished = true; k.finishTime = race.time;
      if (k.isPlayer) { race.finished = true; playGong(true); }
    }
    // note pads: the called degree stacks tempo, wrong degree breaks it
    if (k.padCooldown > 0) k.padCooldown -= dt;
    if (k.padCooldown <= 0) for (const pad of race.track.notePads) {
      if (Math.hypot(pad.x - k.x, pad.y - k.y) < 46) {
        k.padCooldown = 0.9;
        if (pad.degree === NOTE_SEQUENCE[k.noteIdx % NOTE_SEQUENCE.length]) {
          k.noteIdx++; k.combo = Math.min(12, k.combo + 1);
          k.boost = Math.max(k.boost, 0.85 + k.combo * 0.16);
          if (k.isPlayer) { race.nextNote = NOTE_SEQUENCE[k.noteIdx % NOTE_SEQUENCE.length]; playNote(pad.degree, k.combo); if (k.combo >= 4) say(`♪ combo ×${k.combo} — tempo rising, next note ${race.nextNote}`); }
        } else if (k.combo > 0) {
          k.combo = 0;
          if (k.isPlayer) say(`✗ wrong note ${pad.degree} — combo broken, called note is ${race.nextNote}`);
        }
        break;
      }
    }
    // item boxes
    if (!k.item) for (const box of race.track.itemBoxes) {
      if (box.taken <= race.time && Math.hypot(box.x - k.x, box.y - k.y) < 42) {
        box.taken = race.time + 7;
        k.item = drawItem(k.position, race.karts.length, race.rng);
        if (k.isPlayer) { playPickup(); say(`${k.item.icon} ${k.item.name} — SPACE to use`); }
        break;
      }
    }
  }
  // kart contact: heavier kart holds its line, invincible spins rivals
  for (let i = 0; i < race.karts.length; i++) for (let j = i + 1; j < race.karts.length; j++) {
    const a = race.karts[i], b = race.karts[j];
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d > 0 && d < 52) {
      const push = (52 - d) / 2, ux = dx / d, uy = dy / d;
      a.x -= ux * push; a.y -= uy * push; b.x += ux * push; b.y += uy * push;
      if (a.invincible > 0) hitKart(b); if (b.invincible > 0) hitKart(a);
    }
  }
  race.traps = race.traps.filter((t) => t.until > race.time);
  for (const t of race.traps) for (const k of race.karts)
    if (k !== t.owner && Math.hypot(k.x - t.x, k.y - t.y) < 34 && hitKart(k) === "spun") { playSpin(); t.until = 0; }
  race.projectiles = race.projectiles.filter((p) => p.until > race.time);
  for (const p of race.projectiles) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    for (const k of race.karts)
      if (k !== p.owner && Math.hypot(k.x - p.x, k.y - p.y) < 36 && hitKart(k) === "spun") { playSpin(); p.until = 0; }
  }
  const sorted = [...race.karts].sort((a, b) => (b.finished - a.finished) || (b.progress - a.progress));
  sorted.forEach((k, i) => k.position = i + 1);
  race.playerProgress = player.progress;
  if (race.karts.every((k) => k.finished)) race.finished = true;
}

function frame(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
  lastTs = ts;
  if (demo && !demoStepped) {
    demoStepped = true;
    const steps = { grid: 0, race: 640, items: 980, finish: 9000 }[demo] ?? 900;
    race.countdown = 0;
    for (let i = 0; i < steps; i++) update(1 / 30);
    if (demo === "grid") race.countdown = 2.6;
    if (demo === "items") { race.karts[0].item = ITEMS[0]; say("◉ Gong Shockwave ready — SPACE rings every kart ahead"); }
    if (demo === "finish") { race.finished = true; race.karts.forEach((k, i) => { if (!k.finishTime) k.finishTime = race.time + i * 1.7; }); }
  } else if (!demo) update(dt);
  const p = race.karts[0];
  const cam = { x: p.x + p.vx * 0.32, y: p.y + p.vy * 0.32 };
  drawWorld(ctx, W, H, race, cam);
  drawMinimap(ctx, W, race);
  drawHud(ctx, W, H, race);
  requestAnimationFrame(frame);
}

addEventListener("keydown", (e) => {
  keys[e.code] = true; initAudio();
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
  if (e.code === "KeyM") say(toggleMute() ? "muted" : "gamelan on");
  if (e.code === "KeyN") newRace(trackIndex + 1, reverse);
  if (e.code === "KeyR") newRace(trackIndex, !reverse);
  const picks = ["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal"];
  const pi = picks.indexOf(e.code);
  if (pi >= 0) newRace(pi, reverse);
});
addEventListener("keyup", (e) => keys[e.code] = false);
canvas.addEventListener("pointerdown", () => { initAudio(); if (race.karts[0].item) useItem(race.karts[0]); });

newRace(Number(params.get("track") || 0), params.get("reverse") === "1");
requestAnimationFrame(frame);
