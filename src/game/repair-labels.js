import * as THREE from 'three';

// Enamel and backlit legends in world space. Millimetre dimensions;
// draw static artwork once, update the rest only on a new repair count.
export const amber = '#ffc15c', green = '#68eca2', bone = '#f6e6c8', black = '#111719';
export function disc(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
export function border(g, w, h, field, edge) {
  g.fillStyle = black; g.fillRect(0, 0, w, h);
  g.fillStyle = edge; g.fillRect(3, 3, w - 6, h - 6);
  g.fillStyle = field; g.fillRect(5, 5, w - 10, h - 10);
  for (const x of [16, w - 16]) for (const y of [16, h - 16]) {
    disc(g, x, y, 6, '#12171b'); disc(g, x, y - 1, 5, '#99896f');
    g.fillStyle = '#34312d'; g.fillRect(x - 4, y - 2, 8, 2);
  }
}

export function meter(g, x, y, width, ticks, paid, complete) {
  g.fillStyle = black; g.fillRect(x, y, width, 38);
  const pitch = (width - 8) / ticks;
  for (let i = 0; i < ticks; i++) {
    g.fillStyle = i < paid ? complete ? green : amber : '#394043';
    g.fillRect(x + 5 + i * pitch, y + 6, pitch - 2.5, 26);
  }
}

export function lettering(group) {
  const put = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  // Draw in millimetres. No DOM, canvas upload or font work per frame.
  function plate(w, h, y, z) {
    const canvas = document.createElement('canvas');
    canvas.width = w * 2; canvas.height = h * 2;
    const g = canvas.getContext('2d');
    g.scale(2, 2);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map, toneMapped: false });
    const mesh = put(new THREE.PlaneGeometry(w / 1000, h / 1000), mat, 0, y, z);
    return { g, mat, map, mesh };
  }

  function hazard(word, y, z) {
    const sign = plate(594, 138, y, z);
    border(sign.g, 594, 138, amber, '#ffd9a3');
    sign.g.fillStyle = black; sign.g.font = '900 100px Arial, sans-serif';
    sign.g.fillText(word, 297, 74, 464);
    for (const x of [27, 537]) for (let i = 0; i < 3; i++) {
      const y = 33 + i * 31;
      sign.g.beginPath();
      sign.g.moveTo(x, y); sign.g.lineTo(x + 30, y - 14);
      sign.g.lineTo(x + 30, y + 3); sign.g.lineTo(x, y + 17); sign.g.fill();
    }
    return sign;
  }
  return { put, plate, hazard };
}
