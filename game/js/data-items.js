// data-items.js — 16 item kinds. Comeback weighting: the further back
// you run, the stronger the draw, so last place is never dead.
export const ITEMS = [
  { id: "gong-shock", name: "Gong Shockwave", icon: "◉", kind: "blast", power: 9, desc: "Ring every kart ahead within 260px: one spin, once." },
  { id: "kendang-beat", name: "Kendang Tempo", icon: "♩", kind: "boost", power: 6, desc: "Drumbeat boost for 2.4s, steering stays live." },
  { id: "saron-triple", name: "Saron Triple Note", icon: "♬", kind: "boost", power: 8, desc: "Three stacked note boosts, tap to spend each." },
  { id: "banana-stem", name: "Banana Stem", icon: "🍌", kind: "trap", power: 4, desc: "Drop the dalang's puppet stem: slip and spin." },
  { id: "keris-dart", name: "Keris Dart", icon: "†", kind: "shot", power: 6, desc: "Straight dart, first kart hit spins once." },
  { id: "wayang-shadow", name: "Wayang Shadow", icon: "👤", kind: "shield", power: 5, desc: "Your shadow takes the next hit for you." },
  { id: "blangkon", name: "Blangkon Guard", icon: "🎩", kind: "shield", power: 4, desc: "Absorb one spin, keep your line." },
  { id: "sambal", name: "Sambal Slick", icon: "🌶", kind: "trap", power: 5, desc: "Chili oil patch: grip gone for 1.2s." },
  { id: "ketupat", name: "Ketupat Bomb", icon: "◆", kind: "blast", power: 7, desc: "Lobbed rice cake, blast radius 150px." },
  { id: "angklung", name: "Angklung Rattle", icon: "♫", kind: "slow", power: 5, desc: "Shake the field: rivals ahead slow 20% for 2s." },
  { id: "rebab-line", name: "Rebab Racing Line", icon: "∿", kind: "guide", power: 3, desc: "The bow draws your ideal line for 6s." },
  { id: "gamelan-rain", name: "Gamelan Rain", icon: "☂", kind: "slow", power: 8, desc: "Bronze rain slows everyone but you." },
  { id: "dalang-hand", name: "Dalang's Hand", icon: "✋", kind: "warp", power: 10, desc: "The puppet master lifts you to the next corner." },
  { id: "oil-lamp", name: "Oil Lamp Flare", icon: "🪔", kind: "blind", power: 6, desc: "Lamp flare whites out rivals' screens 1.5s." },
  { id: "kempul", name: "Kempul Chime", icon: "♪", kind: "boost", power: 5, desc: "Mid-gong chime: instant note-combo +2." },
  { id: "kenong", name: "Kenong Crown", icon: "♛", kind: "invincible", power: 10, desc: "Crowned and untouchable for 5s, contact spins rivals." },
];

export function drawItem(position, fieldSize, rng) {
  const backness = fieldSize <= 1 ? 0 : (position - 1) / (fieldSize - 1);
  const pool = ITEMS.filter((it) => {
    if (position === 1) return it.power <= 5;
    if (backness > 0.7) return it.power >= 5;
    return true;
  });
  return pool[Math.floor(rng() * pool.length)];
}
