// data-tracks.js — 12 circuits x 2 directions = 24 layouts, 96 named
// corners, 4 cups of 3 races, 144 medals. Every circuit is a closed
// spline seeded from the numbers below; reverse flips the racing line.
export const CUPS = [
  { id: "pelog", name: "Pelog Cup", tempo: 92 },
  { id: "slendro", name: "Slendro Cup", tempo: 104 },
  { id: "kendang", name: "Kendang Cup", tempo: 116 },
  { id: "gong", name: "Gong Ageng Cup", tempo: 128 },
];

const CORNERS = [
  "Saron Sweep", "Kenong Kink", "Kempul Hairpin", "Bonang Bend",
  "Gender Glide", "Rebab Ribbon", "Suling Straight", "Kendang Chicane",
  "Gong Gate", "Kelir Curve", "Dalang's Elbow", "Blangkon Bank",
  "Wayang Weave", "Pendopo Dip", "Batik Esses", "Kawung Corner",
  "Parang Plunge", "Mega Mendung", "Truntum Turn", "Sidomukti Slide",
  "Kraton Kink", "Alun-Alun Arc", "Beringin Bend", "Srikandi Sweep",
  "Arjuna Apex", "Bima Bulge", "Gatotkaca Gust", "Semar's Shortcut",
  "Petruk Plunge", "Gareng Glide", "Bagong Bank", "Kresna Curve",
  "Dewi Drop", "Hanoman Hop", "Rama Ribbon", "Sinta Straight",
  "Lakon Loop", "Carangan Chicane", "Gara-Gara Gate", "Pathet Bend",
  "Larasan Lean", "Tumbuk Turn", "Imbal Esses", "Ciblon Curve",
  "Srepeg Sprint", "Sampak Slide", "Lancaran Lean", "Ladrang Loop",
  "Ketawang Kink", "Minggah Mount", "Turun Terrace", "Buka Bend",
  "Suwuk Sweep", "Gongan Glide", "Kenongan Nook", "Kempulan Knoll",
  "Pelog Plunge", "Slendro Slide", "Barang Bend", "Manyura Mount",
  "Sanga Sweep", "Nem Nook", "Lima Lean", "Papat Plunge",
  "Telu Terrace", "Loro Loop", "Siji Straight", "Wolu Weave",
  "Songo Slide", "Sepuluh Sweep", "Pancasila Plunge", "Garuda Gate",
  "Komodo Kink", "Bali Bend", "Jogja Jog", "Solo Slide",
  "Semarang Sweep", "Surabaya Surge", "Bandung Bank", "Jakarta Jam",
  "Makassar Mount", "Medan Meander", "Palembang Plunge", "Padang Pad",
  "Banjarmasin Bend", "Pontianak Plunge", "Manado Mount", "Kupang Kink",
  "Ambon Arc", "Jayapura Jog", "Denpasar Dip", "Malang Meander",
  "Kediri Kink", "Blitar Bend", "Madiun Mount", "Magelang Meander",
];

export const TRACKS = [
  { id: "kelir", name: "Kelir Screen Circuit", cup: 0, seed: 11, lobes: 5, radius: 620, width: 150, laps: 3, surface: "shadow-cloth", sky: "#2b1a3e", ground: "#3d5a3a", edge: "#e8b053" },
  { id: "pendopo", name: "Pendopo Pillars GP", cup: 0, seed: 23, lobes: 6, radius: 660, width: 146, laps: 3, surface: "teak", sky: "#3e2a1a", ground: "#5a4632", edge: "#f2d492" },
  { id: "alunalun", name: "Alun-Alun Night Loop", cup: 0, seed: 37, lobes: 4, radius: 700, width: 158, laps: 3, surface: "grass", sky: "#16263e", ground: "#2f5d46", edge: "#ffd166" },
  { id: "kraton", name: "Kraton Wall Run", cup: 1, seed: 41, lobes: 7, radius: 640, width: 138, laps: 3, surface: "stone", sky: "#402030", ground: "#4a4a55", edge: "#e8b053" },
  { id: "batik", name: "Batik Parang Esses", cup: 1, seed: 53, lobes: 8, radius: 680, width: 134, laps: 3, surface: "wax-dye", sky: "#1a2e4a", ground: "#274b63", edge: "#f4a259" },
  { id: "beringin", name: "Beringin Root Hairpin", cup: 1, seed: 67, lobes: 5, radius: 600, width: 142, laps: 3, surface: "root", sky: "#123524", ground: "#2e5233", edge: "#c9e265" },
  { id: "kendang", name: "Kendang Drumhead Ring", cup: 2, seed: 71, lobes: 6, radius: 720, width: 152, laps: 3, surface: "drum-skin", sky: "#4a1f1f", ground: "#7a4a2b", edge: "#ffe3a3" },
  { id: "saron", name: "Saron Keys Causeway", cup: 2, seed: 83, lobes: 7, radius: 690, width: 140, laps: 3, surface: "bronze", sky: "#33241a", ground: "#6b543a", edge: "#ffd700" },
  { id: "gong", name: "Gong Ageng Bowl", cup: 2, seed: 97, lobes: 4, radius: 760, width: 164, laps: 3, surface: "gong-bronze", sky: "#2a1a4a", ground: "#54426e", edge: "#f2c14e" },
  { id: "wayang", name: "Wayang Shadow Sprint", cup: 3, seed: 103, lobes: 9, radius: 660, width: 132, laps: 3, surface: "shadow", sky: "#101018", ground: "#2c2c3a", edge: "#e8b053" },
  { id: "dalang", name: "Dalang's Banana-Stem GP", cup: 3, seed: 113, lobes: 8, radius: 710, width: 136, laps: 3, surface: "banana-stem", sky: "#1f3320", ground: "#47663a", edge: "#ffe08a" },
  { id: "dawn", name: "Dawn Performance Finale", cup: 3, seed: 127, lobes: 10, radius: 740, width: 144, laps: 3, surface: "dawn-cloth", sky: "#5a2a3a", ground: "#5d4a3a", edge: "#ffb35c" },
].map((t, i) => ({ ...t, corners: CORNERS.slice(i * 8, i * 8 + 8) }));

export const MEDALS = [];
for (const t of TRACKS)
  for (const dir of ["forward", "reverse"])
    for (const tier of ["bronze", "silver", "gold", "dalang"])
      MEDALS.push({ track: t.id, dir, tier, name: `${t.name} ${dir} ${tier}` });
// 12 tracks x 2 directions x 4 tiers = 96 medals, plus 48 cup medals:
for (const c of CUPS)
  for (const tier of ["bronze", "silver", "gold", "dalang"])
    for (const cls of ["50cc", "100cc", "150cc"])
      MEDALS.push({ cup: c.id, tier, cls, name: `${c.name} ${cls} ${tier}` });
// MEDALS.length === 144
