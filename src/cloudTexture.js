// Paints transparent cloud images on a canvas, so no image files are needed.
const hash = (x, y, s) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
  return n - Math.floor(n);
};
const smooth = (t) => t * t * (3 - 2 * t);
const step = (a, b, v) => smooth(Math.min(1, Math.max(0, (v - a) / (b - a))));
function noise(x, y, s) {
  const i = Math.floor(x), j = Math.floor(y);
  const u = smooth(x - i), v = smooth(y - j);
  const top = hash(i, j, s) * (1 - u) + hash(i + 1, j, s) * u;
  const bottom = hash(i, j + 1, s) * (1 - u) + hash(i + 1, j + 1, s) * u;
  return top * (1 - v) + bottom * v;
}
function fbm(x, y, s) {
  let sum = 0, amp = 0.5;
  for (let o = 0; o < 5; o++, x *= 2.03, y *= 2.03, amp *= 0.5) sum += amp * noise(x, y, s + o);
  return sum;
}

// puffs: [centreX, centreY, radiusX, radiusY] as fractions of the canvas
export function makeCloud({ puffs, seed = 1, width = 640, height = 400,
  light = [255, 255, 255], shade = [176, 205, 236],
  rough = 0.9, soft = 0.35, stretch = [7, 5] }) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(width, height);
  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      const x = px / width, y = py / height;
      let d = -1;
      for (const [cx, cy, rx, ry] of puffs) d = Math.max(d, 1 - Math.hypot((x - cx) / rx, (y - cy) / ry));
      const n = fbm(x * stretch[0], y * stretch[1], seed);
      d += (n - 0.48) * rough;
      const edge = step(0, 0.08, Math.min(x, 1 - x, y, 1 - y));
      const alpha = step(0, soft, d) * edge;
      const t = step(0.42, 0.85, y + (fbm(x * 9, y * 9, seed + 9) - 0.5) * 0.7);
      const i = (py * width + px) * 4;
      for (let c = 0; c < 3; c++) image.data[i + c] = light[c] * (1 - t) + shade[c] * t;
      image.data[i + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

const fluffy = [[.5, .52, .26, .34], [.32, .6, .2, .24], [.68, .59, .21, .26], [.41, .42, .16, .23],
  [.6, .39, .17, .24], [.2, .66, .13, .16], [.81, .66, .12, .15], [.5, .66, .36, .18]];

export function makeAllClouds() {
  return {
    hero: makeCloud({ puffs: fluffy, seed: 3, width: 960, height: 600 }),
    puff: makeCloud({ puffs: fluffy, seed: 11 }),
    choices: [
      { name: 'Thunder', src: makeCloud({ puffs: fluffy, seed: 21, light: [150, 148, 180], shade: [52, 52, 88] }) },
      { name: 'Cumulus', src: makeCloud({ puffs: fluffy, seed: 34, shade: [188, 208, 240], rough: 0.7, soft: 0.2 }) },
      { name: 'Cirrus', src: makeCloud({ puffs: [[.5, .38, .42, .12], [.42, .56, .36, .1], [.62, .68, .3, .09]],
          seed: 47, rough: 2, soft: 0.8, stretch: [4, 22], shade: [222, 236, 255] }) },
      { name: 'Stratus', src: makeCloud({ puffs: [[.5, .42, .44, .11], [.43, .55, .4, .12], [.58, .67, .39, .09]],
          seed: 52, stretch: [4, 14], light: [248, 246, 252], shade: [180, 188, 220] }) },
      { name: 'Nimbus', src: makeCloud({ puffs: [[.5, .36, .2, .28], [.37, .5, .2, .24], [.65, .49, .21, .24], [.5, .6, .38, .17]],
          seed: 68, light: [206, 218, 238], shade: [87, 108, 150] }) },
    ],
  };
}
