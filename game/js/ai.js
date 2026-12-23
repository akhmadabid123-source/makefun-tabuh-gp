// ai.js — rival drivers: racing line with per-driver offset, corner
// braking, rubber-banding that keeps the pack honest, item use.
export function aiInput(k, track, race, rng) {
  const pts = track.pts, n = pts.length;
  const look = 26 + Math.floor(k.speed / 14);
  const target = pts[(k.nearIndex + look) % n];
  const lane = Math.sin(race.time * 0.35 + k.lanePhase) * track.def.width * 0.27;
  const tx = target.x + target.nx * lane, ty = target.y + target.ny * lane;
  const want = Math.atan2(ty - k.y, tx - k.x);
  let diff = want - k.angle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  const ahead = pts[(k.nearIndex + 60) % n];
  const curve = Math.abs(Math.atan2(ahead.ty, ahead.tx) - Math.atan2(target.ty, target.tx));
  const rubber = k.progress < race.playerProgress - 900 ? 1.09
    : k.progress > race.playerProgress + 900 ? 0.94 : 1;
  return {
    steer: Math.max(-1, Math.min(1, diff * 2.1)),
    throttle: (curve > 0.85 && k.speed > 300 ? 0.35 : 1) * rubber * k.skill,
    brake: curve > 1.25 && k.speed > 380,
    drift: Math.abs(diff) > 0.62 && k.speed > 240,
    useItem: k.item && rng() < 0.006,
  };
}
