# Restoring Without the Home Particle Effect

The Home page `<ParticleRays />` background effect is isolated on branch `particle-style`.

To drop the particle effect and ship every other update without it, deploy branch `bls-2027-updates` instead:

```bash
git checkout bls-2027-updates
```

`bls-2027-updates` contains all summit updates, theme/text changes, and components without `<ParticleRays />` in `components/Hero.tsx`.
