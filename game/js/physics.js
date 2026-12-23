// physics.js — kart motion: throttle, steering, drift with charge,
// off-track drag, spin, boost stacking. One kart, one step.
export function stepKart(k, input, dt, onTrack) {
  const top = 300 + k.driver.speed * 16 + (k.boost > 0 ? 150 + k.combo * 12 : 0);
  if (k.spin > 0) {
    k.spin -= dt;
    k.angle += dt * 11;
    k.vx *= Math.pow(0.12, dt); k.vy *= Math.pow(0.12, dt);
  } else {
    const steer = input.steer * (0.55 + Math.min(1, k.speed / 260) * 0.75);
    k.angle += steer * dt * (input.drift ? 3.4 : 2.35) * (k.speed < -5 ? -1 : 1);
    const fx = Math.cos(k.angle), fy = Math.sin(k.angle);
    const accel = input.throttle * (150 + k.driver.accel * 26);
    k.vx += fx * accel * dt; k.vy += fy * accel * dt;
    if (input.brake) { k.vx -= fx * 260 * dt; k.vy -= fy * 260 * dt; }
    // grip: kill lateral velocity, less while drifting
    const lat = -fx * 0 + (k.vx * -fy + k.vy * fx);
    const grip = (input.drift ? 2.2 : 5 + k.driver.grip * 0.55);
    k.vx -= -fy * lat * Math.min(1, grip * dt);
    k.vy -= fx * lat * Math.min(1, grip * dt);
    if (input.drift && Math.abs(input.steer) > 0.1 && k.speed > 170) {
      k.driftCharge = Math.min(1.6, k.driftCharge + dt);
    } else if (k.driftCharge > 0.45) {
      k.boost = Math.max(k.boost, 0.5 + k.driftCharge * 0.7);
      k.driftCharge = 0;
    } else k.driftCharge = Math.max(0, k.driftCharge - dt * 2);
  }
  k.speed = Math.hypot(k.vx, k.vy);
  const cap = onTrack ? top : top * 0.42;
  if (k.speed > cap) {
    const f = Math.pow(cap / k.speed, Math.min(1, dt * 2.4));
    k.vx *= f; k.vy *= f; k.speed = Math.hypot(k.vx, k.vy);
  }
  const drag = onTrack ? 0.35 : 1.5;
  k.vx *= Math.pow(Math.exp(-drag), dt); k.vy *= Math.pow(Math.exp(-drag), dt);
  k.x += k.vx * dt; k.y += k.vy * dt;
  if (k.boost > 0) k.boost -= dt;
  if (k.shield > 0) k.shield -= dt;
  if (k.invincible > 0) k.invincible -= dt;
  if (k.slow > 0) k.slow -= dt;
}

export function hitKart(k, source) {
  if (k.invincible > 0 || k.finished) return "immune";
  if (k.shield > 0) { k.shield = 0; return "blocked"; }
  k.spin = 0.95; k.combo = 0;
  k.vx *= 0.25; k.vy *= 0.25;
  return "spun";
}
