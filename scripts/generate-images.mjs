// Renders brand PNGs (Open Graph image, Apple touch icon) into public/ before each build,
// so the repository only holds text sources.
import { Resvg } from '@resvg/resvg-js'
import { mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const font = (pkg, file) => join(dirname(require.resolve(`${pkg}/package.json`)), file)

const fontFiles = [
  font('@expo-google-fonts/cormorant-garamond', '400Regular/CormorantGaramond_400Regular.ttf'),
  font('@expo-google-fonts/cormorant-garamond', '500Medium/CormorantGaramond_500Medium.ttf'),
  font('@expo-google-fonts/cormorant-garamond', '500Medium_Italic/CormorantGaramond_500Medium_Italic.ttf'),
  font('@expo-google-fonts/inter', '400Regular/Inter_400Regular.ttf'),
]

const WORD_X = 735
const bloom = (cx, cy, scale) =>
  `<g transform="translate(${cx - 32 * scale} ${cy - 32 * scale}) scale(${scale})">` +
  [0, 72, 144, 216, 288]
    .map((a) => `<ellipse cx="32" cy="18" rx="8" ry="14" fill="url(#petal)" fill-opacity="0.8" transform="rotate(${a} 32 32)"/>`)
    .join('') +
  `<circle cx="32" cy="32" r="5" fill="#FAF9F6"/></g>`

const brandDefs = `
  <linearGradient id="petal" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F08A62"/><stop offset="0.5" stop-color="#F6B48F"/><stop offset="1" stop-color="#EC8AA6"/>
  </linearGradient>
  <linearGradient id="eey" gradientUnits="userSpaceOnUse" x1="210" y1="0" x2="320" y2="40">
    <stop offset="0" stop-color="#F08A62"/><stop offset="0.5" stop-color="#F6B48F"/><stop offset="1" stop-color="#EC8AA6"/>
  </linearGradient>
  <radialGradient id="dot" cx="0.3" cy="0.25" r="0.95">
    <stop offset="0" stop-color="#F6B48F"/><stop offset="0.45" stop-color="#F08A62"/><stop offset="1" stop-color="#EC8AA6"/>
  </radialGradient>
  <linearGradient id="word" gradientUnits="userSpaceOnUse" x1="${WORD_X}" y1="0" x2="1120" y2="80">
    <stop offset="0" stop-color="#F08A62"/><stop offset="0.48" stop-color="#F6B48F"/><stop offset="1" stop-color="#EC8AA6"/>
  </linearGradient>`

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>${brandDefs}</defs>
  <rect width="1200" height="630" fill="#FAF9F6"/>
  ${bloom(98, 76, 0.62)}
  <text x="126" y="90" font-family="Cormorant Garamond" font-weight="500" font-size="42" fill="#171613">Shopp<tspan font-style="italic" fill="url(#eey)">eeyy</tspan></text>
  <text x="80" y="300" font-family="Inter" font-size="24" fill="#77736E">A little something beautiful is coming.</text>
  <text x="76" y="436" font-family="Cormorant Garamond" font-size="106" fill="#171613">Shopping, made <tspan font-weight="500" font-style="italic" fill="url(#word)">beautiful.</tspan></text>
  <line x1="80" y1="520" x2="1120" y2="520" stroke="#E7E3DC" stroke-width="1"/>
  <text x="80" y="566" font-family="Inter" font-size="20" fill="#77736E">Dresses, jewellery &amp; home decor · Coming soon</text>
</svg>`

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <defs>${brandDefs}</defs>
  <rect width="180" height="180" fill="#FAF9F6"/>
  ${bloom(90, 90, 2.1)}
</svg>`

const render = (svg) =>
  new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Inter' } }).render().asPng()

mkdirSync('public', { recursive: true })
writeFileSync('public/og-image.png', render(og))
writeFileSync('public/apple-touch-icon.png', render(icon))
console.log('Generated public/og-image.png and public/apple-touch-icon.png')
