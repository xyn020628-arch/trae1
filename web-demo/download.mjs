import fs from 'fs';
import path from 'path';

// Generate some nice colored SVG placeholders with location names
const spots = [
  { id: 'gugong', name: '北京故宫', color: '#E53935' },
  { id: 'yiheyuan', name: '颐和园', color: '#43A047' },
  { id: 'xihu', name: '西湖', color: '#1E88E5' },
  { id: 'huangshan', name: '黄山', color: '#8E24AA' },
  { id: 'bingmayong', name: '兵马俑', color: '#F4511E' },
  { id: 'zhangjiajie', name: '张家界', color: '#00897B' },
  { id: 'budalagong', name: '布达拉宫', color: '#3949AB' },
];

const dir = './public/images';
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateSVG(name, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <rect width="800" height="600" fill="${color}" opacity="0.8" />
  <rect width="800" height="600" fill="url(#grad)" />
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.2" />
      <stop offset="100%" style="stop-color:#000000;stop-opacity:0.3" />
    </linearGradient>
  </defs>
  <text x="400" y="300" font-family="sans-serif" font-size="64" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">
    ${name}
  </text>
  <text x="400" y="380" font-family="sans-serif" font-size="24" fill="rgba(255,255,255,0.8)" text-anchor="middle" dominant-baseline="middle">
    Travel Check-in App
  </text>
</svg>`;
}

function main() {
  for (const spot of spots) {
    const dest = path.join(dir, `${spot.id}.svg`);
    fs.writeFileSync(dest, generateSVG(spot.name, spot.color));
    console.log(`Generated ${spot.id}.svg`);
  }
  console.log('All local SVG assets generated successfully!');
}

main();