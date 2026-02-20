export function simpleGravity(m1, m2, r) {
  const G = 6.67430e-11
  return (G * m1 * m2) / (r * r)
}
