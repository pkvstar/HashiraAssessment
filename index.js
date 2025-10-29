const fs = require('fs');

const files = ['input1.json', 'input2.json'];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf-8'));
  const points = [];

  for (const key in data) {
    if (key !== 'keys') {
      const x = BigInt(key);
      const base = parseInt(data[key].base);
      const y = BigInt(parseInt(data[key].value, base));
      points.push({ x, y });
    }
  }

  const [p1, p2, p3] = points;

  function interpolate(a, b, c) {
    const [x1, y1] = [a.x, a.y];
    const [x2, y2] = [b.x, b.y];
    const [x3, y3] = [c.x, c.y];

    const denominator = (x1 - x2) * (x1 - x3) * (x2 - x3);
    const A = ((y1 * (x2 - x3)) + (y2 * (x3 - x1)) + (y3 * (x1 - x2))) / denominator;
    const B = ((y1 * (x3 ** 2n - x2 ** 2n)) + (y2 * (x1 ** 2n - x3 ** 2n)) + (y3 * (x2 ** 2n - x1 ** 2n))) / denominator;
    const C = ((y1 * (x2 * x3 * (x2 - x3))) + (y2 * (x3 * x1 * (x3 - x1))) + (y3 * (x1 * x2 * (x1 - x2)))) / denominator;

    return { A, B, C };
  }

  const { C } = interpolate(p1, p2, p3);
  console.log(`${file} → Secret constant (c): ${C.toString()}`);
}
