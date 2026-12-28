import * as THREE from 'three';
import { lettering, amber, green, bone, black, disc, border, meter } from './repair-labels.js';

// The north-wall control box in workshop.py. The enamel faces sit on the
// case, not on the camera; the caps follow the two existing moving parts.
export function buildClimate(button, knob) {
  const group = new THREE.Group();
  group.name = 'Workshop climate controls';
  group.visible = false;
  if (typeof document === 'undefined') return { group, show() {} };
  group.position.set((button.x + knob.x) / 2, button.y, button.z);
  const { put, plate, hazard } = lettering(group);
  const sign = hazard('CLIMATE', 0.43, -0.071);
  const panel = plate(330, 430, 0.03, 0.0015);
  const dx = (knob.x - button.x) / 2;
  const cap = put(new THREE.CircleGeometry(0.028, 24), new THREE.MeshBasicMaterial(), -dx, 0, 0);
  const pointer = put(new THREE.PlaneGeometry(0.009, 0.031).translate(0, 0.016, 0),
    new THREE.MeshBasicMaterial(), dx, 0, 0.039);
  function face(step, count) {
    const { g, map } = panel;
    const normal = step === 0, reset = step === 1, dial = step === 2, ok = step === 3;
    const first = normal ? bone : reset ? amber : green, second = ok ? green : dial ? amber : bone;
    const field = g.createLinearGradient(0, 0, 0, 430);
    field.addColorStop(0, '#343a3a'); field.addColorStop(1, '#141a1d');
    border(g, 330, 430, field, '#a18f6e');
    // The original game light projects through this bezel, including its
    // dim flash and the real green confirmation. Do not cover it with text.
    g.fillStyle = black; g.fillRect(97, 62, 136, 66);
    g.font = 'bold 25px Arial, sans-serif';
    g.fillStyle = ok ? green : bone;
    g.fillText(normal ? 'STANDBY' : ok ? 'RESTORED' : 'ALARM', 165, 35);
    for (const [i, ink] of [first, second].entries()) {
      const x = 165 + (i ? dx : -dx) * 1000, live = i ? dial : reset;
      g.fillStyle = ink; g.font = '900 29px Arial, sans-serif';
      g.fillText(i ? '2  DIAL' : '1  RESET', x, 159, 127);
      disc(g, x, 245, 48, live ? amber : '#786d55');
      disc(g, x, 245, live ? 42 : 46, black);
      disc(g, x, 245, i ? 37 : 33, '#61615b');
    }
    // Right to twelve o'clock, looking at the dial from the room.
    const x = 165 + dx * 1000;
    g.strokeStyle = second; g.lineWidth = 7;
    g.beginPath(); g.arc(x, 245, 61, 0, -1.36, true); g.stroke();
    g.fillStyle = second;
    g.beginPath(); g.moveTo(x - 5, 184); g.lineTo(x + 18, 174); g.lineTo(x + 14, 197); g.fill();
    // This meter uses the job's paid time, not the spring-loaded cap. A
    // player who runs for cover can see what survived the interruption.
    meter(g, 32, 322, 266, 20, count, ok);
    g.fillStyle = ok ? green : bone; g.font = 'bold 25px Arial, sans-serif';
    g.fillText(normal ? 'CLIMATE' : ok ? 'SYSTEM OK' : reset ? 'HOLD RESET' : 'TURN DIAL', 165, 389);
    cap.material.color.set(reset ? '#ea8526' : normal ? '#693d2a' : '#40936e');
    pointer.material.color.set(second);
    sign.mat.color.set(normal ? '#544d46' : ok ? '#8f877e' : '#ffffff');
    panel.mat.color.set(normal ? '#888888' : '#ffffff');
    map.needsUpdate = true;
  }
  let lastStep = -1, lastCount = -1;
  function show(reset, dial, job) {
    group.visible = !!(reset?.body && dial?.body);
    if (!group.visible) return;
    cap.position.z = 0.031 + reset.out.value;
    pointer.rotation.z = THREE.MathUtils.degToRad(dial.out.value);
    const step = !job ? 0 : job.fixedAt >= 0 ? 3 : reset.out.inTurn ? 1 : 2;
    const count = !job ? 0 : step === 3 ? 20 : Math.floor(20 * job.prog / job.secs);
    if (step === lastStep && count === lastCount) return;
    face(step, count); lastStep = step; lastCount = count;
  }
  return { group, show };
}
