# Kubernauts Brand Assets — v1 concept

The chosen direction is **Platform Hex + Compass**, with rounded multicolor hexagon, geometric K and navigation orbit.

## Assets

- `public/brand/kubernauts-hexagon.svg` — transparent-background vector signet; primary editable implementation.
- `public/brand/kubernauts-hexagon-dark.svg` — dark-background presentation variant.

These SVGs are a manually reconstructed **vector interpretation** of the approved generative design, not a pixel-perfect trace. For a full brand release we still need a finalized wordmark, monochrome variants, minimum-size readability tests, accessibility contrast checks, and a visual comparison with the approved concept.

The original PNG preview is not yet in the repository. PNGs can be rendered from the SVG during the asset export phase.

## Usage

Use the transparent signet on suitable dark backgrounds. Keep sufficient padding and avoid reshaping, recoloring individual parts, or applying extra glow effects.

### Initial palette
- Deep navy: `#081421`
- Blue: `#087FED`
- Teal: `#25C5CE`
- Green: `#61CE4D`
- Yellow: `#FFD227`
- Orange: `#FF781B`

The production corporate website remains untouched.

## Wordmark and website integration

- `public/brand/kubernauts-wordmark-light.svg` and `kubernauts-wordmark-dark.svg` are **draft** wordmark explorations. Their live SVG text relies on installed fonts; for production export, convert approved type to vector outlines and check kerning.
- The bilingual site header and footer currently use real SVG signet plus styled live HTML text for crisp responsiveness and accessibility.
- Do not ship brand assets as final before checking icon shape, color consistency, legibility, and trademark conflicts.

## Kubernauts and Kubernautic wordmarks

- Kubernauts uses `src/components/FamilyWordmark.astro` with `name="kubernauts"` and the light or dark theme.
- Kubernautic uses `public/brand/kubernautic-mark-v2.svg` and the Clouds Sky gradient wordmark in `src/components/KubernauticBrandLockup.astro`. The Clouds Sky wordmark is styled text, so the component carries over the original gradient stops and typography.
- The signet bytes match both published sources. Keep the SVG view box and colors intact. Use the lockup on the existing dark product surface. [Clouds Sky artwork](https://github.com/cloudssky/cloudssky-website/blob/bc5c82f19d396fb01174123f8cb35c293b82413b/public/brand/kubernautic-mark-v2.svg) · [Clouds Sky wordmark stylesheet](https://github.com/cloudssky/cloudssky-website/blob/bc5c82f19d396fb01174123f8cb35c293b82413b/assets/site.css) · [Kubernautic signet](https://kubernautic.com/kubernautic-mark.svg)

## Approved OpenKubes Cube v2
The eight-color study at `public/brand/openkubes-cube-v2.svg` was selected for the Kubernauts Platforms & Innovation showcase on 2026-11-08. The prior `openkubes-cube-illustration.svg` remains as V1 reference. Both hero artwork and small wordmark signet in `InnovationPlatforms.astro` use V2. This applies to the Kubernauts website; updating the independent OpenKubes master identity requires a separate decision.
