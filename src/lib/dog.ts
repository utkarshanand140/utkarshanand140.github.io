// The walking robot. Used by the chapter bar and the stop demo. Markup: src/components/Dog.astro.
const hips = [-62, 62, -62, 62], phases = [0.5, 0, 0, 0.5], L = 56; // trot: diagonal pairs together

// Two-link inverse kinematics: place the foot, solve for the knee.
function leg(hx: number, hy: number, fx: number, fy: number) {
  const dx = fx - hx, dy = fy - hy, d = Math.min(Math.hypot(dx, dy), 2 * L - 1);
  const a = Math.atan2(dy, dx) + Math.acos(d / (2 * L));
  return `${hx},${hy} ${hx + L * Math.cos(a)},${hy + L * Math.sin(a)} ${fx},${fy}`;
}

// t: position in the gait. down: 0 standing, 1 lying on its folded legs.
export function pose(dog: SVGElement, t: number, down = 0) {
  const drop = 46 * down + Math.sin(t * Math.PI * 4) * 2 * (1 - down);
  dog.querySelector('[data-body]')!.setAttribute('transform', `translate(0 ${drop})`);
  dog.querySelectorAll('[data-legs] polyline').forEach((el, i) => {
    const c = (((t + phases[i]) % 1) + 1) % 1, stance = c < 0.5;
    const s = stance ? 1 - c * 4 : -1 + (c - 0.5) * 4;
    const lift = stance ? 0 : -Math.sin((c - 0.5) * 2 * Math.PI) * 18 * (1 - down);
    el.setAttribute('points', leg(hips[i], -90 + drop, hips[i] + s * 24, lift));
  });
}
