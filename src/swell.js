// Approximate attenuation behind Karaburun breakwaters. Match water.vert.
function harborExposure(u, v) {
  const f = Math.max(
    0,
    Math.min(1, (Math.max(Math.abs(u + 3310) - 107, Math.abs(v + 2185) - 108) + 12) / 44),
  );
  return 0.23 + 0.77 * f * f * (3 - 2 * f);
}
function wr(i, e) {
  const t = Cr.time.value,
    shoal = wt((Dt(i) - e) / 8);
  return (
    Cr.force.value *
    harborExposure(i, e) *
    (0.052 + 0.948 * shoal * shoal * (3 - 2 * shoal)) *
    (0.48 * me(e * 0.62 - i * 0.22 - 2.1 * t) +
      0.22 * me(i * 0.86 + e * 0.4 - t * 1.45) +
      0.13 * nt(e * 1.32 - i * 0.4 - 2.9 * t))
  );
}
