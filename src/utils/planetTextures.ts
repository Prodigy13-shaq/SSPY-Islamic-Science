import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

export function getPlanetTexture(id: string, baseColor: string): THREE.CanvasTexture {
  const cached = textureCache.get(id);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (id === 'earth') {
    // Deep ocean gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#1e40af');
    grad.addColorStop(0.5, '#1d4ed8');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continents
    ctx.fillStyle = '#22c55e';
    const blobs = [
      [110, 85, 48, 32],
      [155, 130, 32, 42],
      [255, 78, 65, 36],
      [295, 128, 38, 45],
      [385, 95, 55, 38],
      [415, 168, 30, 22],
    ];
    blobs.forEach(([x, y, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Polar ice caps
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, 16);
    ctx.fillRect(0, canvas.height - 16, canvas.width, 16);

    // Soft cloud wisps
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.ellipse(
        (i * 73) % canvas.width,
        30 + ((i * 41) % (canvas.height - 60)),
        34,
        7,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (id === 'jupiter' || id === 'saturn') {
    const bands =
      id === 'jupiter'
        ? ['#c29b61', '#e8d5b7', '#b67b4b', '#d9b382', '#a86438', '#e5cfa8']
        : ['#e9c46a', '#d8b467', '#f1d993', '#c8a15a', '#e6c97a'];

    const bandHeight = canvas.height / (bands.length * 2);
    for (let i = 0; i < bands.length * 2; i++) {
      ctx.fillStyle = bands[i % bands.length];
      ctx.fillRect(0, i * bandHeight, canvas.width, bandHeight + 1);
    }

    if (id === 'jupiter') {
      // Great Red Spot
      ctx.fillStyle = '#c2410c';
      ctx.beginPath();
      ctx.ellipse(330, 152, 26, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fed7aa';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (id === 'mars') {
    ctx.fillStyle = '#b45309';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(
        (i * 97) % canvas.width,
        (i * 53) % canvas.height,
        6 + (i % 14),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, 10);
    ctx.fillRect(0, canvas.height - 10, canvas.width, 10);
  } else if (id === 'sun') {
    const grad = ctx.createRadialGradient(256, 128, 10, 256, 128, 256);
    grad.addColorStop(0, '#FEF08A');
    grad.addColorStop(0.6, '#FDB813');
    grad.addColorStop(1, '#EA580C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let i = 0; i < 55; i++) {
      ctx.beginPath();
      ctx.arc((i * 89) % 512, (i * 67) % 256, 4 + (i % 9), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'uranus' || id === 'neptune') {
    const bandColor = id === 'uranus' ? 'rgba(255,255,255,0.12)' : 'rgba(30,58,138,0.35)';
    ctx.fillStyle = bandColor;
    for (let y = 0; y < canvas.height; y += 22) {
      ctx.fillRect(0, y, canvas.width, 9);
    }
  } else {
    // Mercury / Moon / Venus subtle surface variation
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let i = 0; i < 45; i++) {
      ctx.beginPath();
      ctx.arc(
        (i * 83) % canvas.width,
        (i * 47) % canvas.height,
        4 + (i % 11),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(id, texture);
  return texture;
}
