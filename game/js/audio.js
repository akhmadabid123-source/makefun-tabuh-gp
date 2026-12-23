// audio.js — synthesized gamelan: metallophone note pads, gong,
// kendang drum, engine hum. No samples, no network.
import { NOTE_PADS } from "./data-karts.js";
let ctx = null, master = null, muted = false;
export function initAudio() {
  if (ctx) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  } catch { ctx = null; }
}
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; return muted; }
function tone(freq, dur, gain, type = "sine", slide = 0) {
  if (!ctx || muted) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), ctx.currentTime + dur);
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  o.connect(g); g.connect(master); o.start(); o.stop(ctx.currentTime + dur);
}
export function playNote(degree, combo = 0) {
  const pad = NOTE_PADS.find((p) => p.degree === degree) || NOTE_PADS[0];
  tone(pad.freq * (1 + combo * 0.03), 0.9, 0.22);
  tone(pad.freq * 2.76, 0.35, 0.07);
  tone(pad.freq * 5.4, 0.16, 0.03);
}
export function playGong(big = false) {
  tone(big ? 98 : 147, 2.6, 0.4); tone(big ? 196 : 294, 1.8, 0.16); tone(392, 1.1, 0.07);
}
export function playDrum() { tone(120, 0.16, 0.3, "sine", -60); }
export function playSpin() { tone(620, 0.5, 0.14, "triangle", -480); }
export function playPickup() { tone(880, 0.18, 0.14); tone(1318, 0.3, 0.1); }
export function playCountdown(final) { tone(final ? 880 : 440, final ? 0.7 : 0.25, 0.2, "square"); }
