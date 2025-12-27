export function heart() {
  const p = [];
  for (let i = 0; i < 2000; i++) {
    const t = Math.random() * Math.PI * 2;
    p.push({
      x: 16 * Math.pow(Math.sin(t), 3),
      y: 13 * Math.cos(t) - 5 * Math.cos(2 * t),
      z: (Math.random() - 0.5) * 30
    });
  }
  return p;
}

export function flower() {
  const p = [];
  for (let i = 0; i < 2500; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sin(6 * a) * 40;
    p.push({
      x: Math.cos(a) * r,
      y: Math.sin(a) * r,
      z: (Math.random() - 0.5) * 20
    });
  }
  return p;
}

export function saturn() {
  const p = [];
  for (let i = 0; i < 3000; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 40 + Math.random() * 20;
    p.push({
      x: Math.cos(a) * r,
      y: (Math.random() - 0.5) * 5,
      z: Math.sin(a) * r
    });
  }
  return p;
}

export function fireworks() {
  const p = [];
  for (let i = 0; i < 2000; i++) {
    const t = Math.random() * Math.PI * 2;
    const p2 = Math.random() * Math.PI;
    const r = Math.random() * 60;
    p.push({
      x: r * Math.sin(p2) * Math.cos(t),
      y: r * Math.sin(p2) * Math.sin(t),
      z: r * Math.cos(p2)
    });
  }
  return p;
}
