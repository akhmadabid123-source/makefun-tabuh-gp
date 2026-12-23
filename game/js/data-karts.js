// data-karts.js — 8 wayang-hero drivers, 8 instrument karts, 24 note
// pads (pelog 1-7 + slendro), stats that trade speed for grip.
export const DRIVERS = [
  { id: "arjuna", name: "Arjuna", kart: "Saron Sprint", color: "#e8b053", speed: 7, accel: 6, grip: 7, weight: 5, note: 1 },
  { id: "bima", name: "Bima", kart: "Gong Ageng Hauler", color: "#c0392b", speed: 8, accel: 5, grip: 5, weight: 9, note: 2 },
  { id: "srikandi", name: "Srikandi", kart: "Gender Glide", color: "#e67e9e", speed: 6, accel: 8, grip: 8, weight: 4, note: 3 },
  { id: "gatotkaca", name: "Gatotkaca", kart: "Kendang Rocket", color: "#3a86ff", speed: 9, accel: 6, grip: 4, weight: 6, note: 4 },
  { id: "semar", name: "Semar", kart: "Bonang Barge", color: "#8a6d3b", speed: 5, accel: 7, grip: 9, weight: 8, note: 5 },
  { id: "petruk", name: "Petruk", kart: "Suling Dart", color: "#2ecc71", speed: 7, accel: 9, grip: 6, weight: 3, note: 6 },
  { id: "kresna", name: "Kresna", kart: "Rebab Ribbon", color: "#7d5ba6", speed: 8, accel: 7, grip: 6, weight: 5, note: 7 },
  { id: "sinta", name: "Sinta", kart: "Kenong Comet", color: "#f2d492", speed: 6, accel: 6, grip: 8, weight: 4, note: 1 },
];

// Pelog scale degrees laid on the track as boost pads. Hit them in the
// order the HUD calls (1-2-3-5-6-7-1...) and each correct note stacks
// a tempo boost; a wrong note breaks the combo.
export const NOTE_PADS = [
  { degree: 1, name: "ji", freq: 261.63 },
  { degree: 2, name: "ro", freq: 293.66 },
  { degree: 3, name: "lu", freq: 329.63 },
  { degree: 4, name: "pat", freq: 349.23 },
  { degree: 5, name: "ma", freq: 392.0 },
  { degree: 6, name: "nem", freq: 440.0 },
  { degree: 7, name: "tu", freq: 493.88 },
];
export const NOTE_SEQUENCE = [1, 2, 3, 5, 6, 7, 6, 5, 3, 2, 1, 2, 3, 5, 6, 7, 1, 7, 6, 5, 3, 2, 1, 1];
