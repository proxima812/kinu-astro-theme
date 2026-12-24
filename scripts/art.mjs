// Generate Kinu's textile-inspired covers, studies, and social images.
// Add a picture by giving it a unique name, palette colors, and a motif in ART.
// Without a size, an entry makes a cover, two studies, and an OG crop.
// A size makes a single site image. Run with npm run art or node scripts/art.mjs.

import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ART = [
  { name: 'ai-to-jikan', colors: ['ai', 'kon', 'asagi', 'kinari'], motif: 'shibori' },
  { name: 'kamigata-no-nai-fuku', colors: ['kinari', 'cha', 'sumi', 'beni'], motif: 'pattern' },
  { name: 'seigaiha', colors: ['asagi', 'ai', 'kinari', 'wakatake'], motif: 'waves' },
  { name: 'yohaku', colors: ['kinari', 'kaki', 'yamabuki', 'fuji'], motif: 'enso' },
  { name: 'mimi', colors: ['kinari', 'wakatake', 'cha', 'yamabuki'], motif: 'warp' },
  { name: 'dougu', colors: ['kinari', 'sakura', 'sumi', 'beni'], motif: 'seam' },
  { name: 'home', colors: ['kinari', 'sakura', 'asagi', 'yamabuki'], motif: 'waves', size: [1600, 560] },
  { name: 'about', colors: ['kinari', 'ai', 'sakura'], motif: 'enso', size: [1200, 1500] },
  { name: 'about', colors: ['kinari', 'ai', 'sakura'], motif: 'enso', size: [1200, 630], file: 'about.png' },
  { name: 'og', colors: ['kinari', 'ai', 'beni'], motif: 'seal', size: [1200, 630], file: '../og.png' },
];

const PALETTE = {
  kinari: '#f6f1e6', sumi: '#1f1d1a', ai: '#2b4c7e', kon: '#1b2a4a',
  asagi: '#4f9ea3', sakura: '#f0cfd2', beni: '#b5382c', kaki: '#d9773f',
  yamabuki: '#e8a73a', wakatake: '#79ae8f', fuji: '#9a8cc2', cha: '#8a6a4f',
};

function seededRandom(name) {
  let state = 2166136261;
  for (const letter of name) state = Math.imul(state ^ letter.codePointAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const range = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');
const path = (data, attributes = '') => `<path d="${data}" ${attributes}/>`;
const circle = (x, y, radius, attributes = '') =>
  `<circle cx="${x}" cy="${y}" r="${radius}" ${attributes}/>`;
const rect = (x, y, width, height, attributes = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" ${attributes}/>`;

function drawMotif(motif, random, width, height) {
  const ink = PALETTE.sumi;
  const paper = PALETTE.kinari;
  switch (motif) {
    case 'shibori':
      return `<g stroke="${paper}" stroke-width="2.8" opacity=".43">${range(8, row =>
        range(15, col => {
          const x = col * 118 + (row % 2) * 58 + random() * 32;
          const y = 45 + row * 115 + random() * 32;
          const radius = 8 + random() * 15;
          return `<g transform="translate(${x} ${y}) scale(1 .8)">${circle(0, 0, radius)}
            ${circle(1, 0, radius * .62)}${circle(-1, 1, 2, 'fill="currentColor"')}</g>`;
        }))}</g>`;
    case 'pattern':
      return `<g transform="translate(440 160) rotate(-6 360 280)" stroke="${ink}" stroke-width="3" opacity=".46">
        ${rect(5, 40, 175, 210)}${rect(550, 40, 175, 210)}
        ${rect(208, 15, 142, 510)}${rect(373, 15, 142, 510)}
        ${rect(55, 325, 48, 250)}${rect(575, 345, 130, 98)}
        ${path('M225 18V520 M497 18V520 M7 226H179 M551 226H724', 'stroke-dasharray="5 9" opacity=".55"')}
        ${path('M64 451H95 M268 250H290 M431 250H453', `stroke="${PALETTE.beni}" stroke-width="5"`)}
      </g>`;
    case 'waves':
      return `<g stroke="${ink}" stroke-width="2.8">${range(7, row => range(12, col => {
        const x = 38 + col * 155 + (row % 2) * 77;
        const y = height * .22 + row * 105;
        return `<g opacity="${(.05 + .39 * (x / 1900) ** 1.6).toFixed(3)}">${range(5, ring => {
          const radius = 19 + ring * 15;
          return path(`M${x - radius} ${y}a${radius} ${radius} 0 0 1 ${radius * 2} 0`);
        })}</g>`;
      }))}</g>`;
    case 'enso': {
      // Vary the edges and taper both ends of the open brush stroke.
      const edge = (side, index) => {
        const progress = index / 100;
        const angle = -.54 + progress * 5.65;
        const stroke = 14 * Math.sin(progress * Math.PI) ** .65;
        const radius = 210 + 5 * Math.sin(angle * 4) + side * (stroke + random() * 4);
        return `${(width * .69 + Math.cos(angle) * radius).toFixed(1)},${(height * .52 + Math.sin(angle) * radius).toFixed(1)}`;
      };
      const outer = Array.from({ length: 101 }, (_, index) => edge(1, index));
      const inner = Array.from({ length: 101 }, (_, index) => edge(-1, 100 - index));
      return path(`M${[...outer, ...inner].join(' L')}Z`, `fill="${ink}" opacity=".31"`);
    }
    case 'warp':
      return `<g transform="rotate(-11 800 450)">${range(160, index => {
        const x = -150 + index * 12 + random() * 4;
        const wobble = (random() - .5) * 16;
        return path(`M${x} -210 q${wobble} 325 0 650 t0 650`,
          `stroke="${index % 5 === 0 ? PALETTE.cha : ink}" stroke-width="1.4" opacity="${.13 + random() * .22}"`);
      })}${range(38, index => path(`M${1230 + index * 3.1} -210 q12 325 0 650 t0 650`,
        `stroke="${PALETTE.cha}" opacity="${.23 * Math.sin(Math.PI * (index + 1) / 39)}" stroke-width="1"`))}</g>`;
    case 'seam':
      return `<g transform="rotate(-9 800 450)" stroke="${ink}" opacity=".46">
        ${path('M290 665 Q540 430 815 405 T1370 230', 'stroke-width="4" stroke-dasharray="12 15"')}
        ${path('M555 180L984 665 M435 539L1020 284 M898 247L1140 615', 'stroke-width="3"')}
        ${path('M548 166q-11 -13 -17 -7t5 18l19 16q10 4 8-4z', 'stroke-width="2"')}
        ${circle(1020, 284, 9, `fill="${PALETTE.beni}"`)}
        ${circle(898, 247, 7, `fill="${PALETTE.beni}"`)}
        ${circle(378, 581, 5, `fill="${ink}"`)}
      </g>`;
    default:
      return '';
  }
}

function artwork(entry, width, height, variant) {
  // Keep social crops on the same canvas and seed as their covers.
  const w = entry.name === 'about' ? 900 : 1600;
  const h = entry.name === 'about' ? 1125 : 900;
  const random = seededRandom(variant ? `${entry.name}-${variant}` : entry.name);
  const [base, ...colors] = entry.colors;
  const meshRandom = seededRandom(variant ? `${entry.name}-${variant}` : entry.name);
  const blur = w * .15;
  const blobs = range(8, index => {
    const color = colors[index % colors.length];
    const column = index % 4;
    const row = Math.floor(index / 4);
    const x = w * (-.22 + column * .48 + (meshRandom() - .5) * .3);
    const y = h * (-.12 + row * 1.24 + (meshRandom() - .5) * .45);
    const rx = w * (.35 + meshRandom() * .23);
    const ry = w * (.35 + meshRandom() * .2);
    const opacity = color === 'sumi' ? .42 : color === 'beni' ? .55 : .78;
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${PALETTE[color]}" opacity="${opacity}"/>`;
  });

  // Map output-pixel coordinates through the centered social crop.
  const scale = width / w;
  const sealX = (width - 78) / scale;
  const sealY = h / 2 + (height / 2 - 78) / scale;
  const sealSize = 44 / scale;
  const seal = entry.motif === 'seal'
    ? rect(sealX - sealSize / 2, sealY - sealSize / 2, sealSize, sealSize,
      `fill="${PALETTE.beni}" transform="rotate(-3 ${sealX} ${sealY})"`)
    : '';
  // Keep the existing motif and grain seed sequence.
  for (let index = 0; index < colors.length * 5; index++) random();
  const motif = variant === 1 ? '' : drawMotif(entry.motif, random, w, h);
  const zoom = variant === 2 ? 'translate(-590 -235) scale(1.7)' : '';
  const social = width === 1200 && height === 630;
  // Soften the dense threads in the smaller crop and let them supply its texture.
  const socialWarp = social && entry.motif === 'warp';
  const motifOpacity = entry.name === 'home' ? .43 : socialWarp ? .25 : 1;
  const grainSeed = 1 + Math.floor(random() * 999);
  const grainOpacity = socialWarp ? 0 : social ? .004 : .16;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
      viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="base" x2="100%" y2="100%">
        <stop stop-color="${PALETTE[base]}"/>
        <stop offset="1" stop-color="${PALETTE[colors[0]]}"/>
      </linearGradient>
      <filter id="mesh" filterUnits="userSpaceOnUse" x="${-1.5 * w}" y="${-1.5 * w}"
          width="${4 * w}" height="${h + 3 * w}" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="${blur}"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".69" numOctaves="3" seed="${grainSeed}"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
    ${rect(0, 0, w, h, 'fill="url(#base)"')}
    <g filter="url(#mesh)">${blobs}</g>
    <g fill="none" transform="${zoom}" opacity="${motifOpacity}">${motif}</g>
    ${seal}
    ${rect(0, 0, w, h, `filter="url(#grain)" opacity="${grainOpacity}"`)}
  </svg>`;
}

const output = new URL('../public/art/', import.meta.url);
await mkdir(new URL('og/', output), { recursive: true });

async function writeImage(entry, file, width, height, variant = 0) {
  const image = sharp(Buffer.from(artwork(entry, width, height, variant))).removeAlpha();
  const destination = fileURLToPath(new URL(file, output));
  const encoded = file.endsWith('.png')
    ? image.png({ palette: true, colors: 256, dither: .6, effort: 9 })
    : image.webp({ quality: 82 });
  const { size } = await encoded.toFile(destination);
  console.log(`${file}\t${size} bytes`);
}

for (const entry of ART) {
  const { name, size, file } = entry;
  if (size) {
    await writeImage(entry, file ?? `${name}.webp`, ...size);
    continue;
  }
  await writeImage(entry, `${name}.webp`, 1600, 900);
  await writeImage(entry, `${name}-1.webp`, 1600, 1000, 1);
  await writeImage(entry, `${name}-2.webp`, 1600, 1000, 2);
  await writeImage(entry, `og/${name}.png`, 1200, 630);
}
