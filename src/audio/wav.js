// A .wav read and written in code. A kept take is a .wav file (src/audio/kept/); it is read here, by the same code in
// every browser and in Node, and by no decoder of the browser: the same file gives the same samples everywhere.
// Read: plain PCM of 8, 16, 24 or 32 bits and 32-bit floats, one or two channels, any rate (the bank says which rate
// it takes). Anything else is refused with a reason in plain words; nothing is guessed.

const tag = (v, o) => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3));

// bytes: an ArrayBuffer or a typed array. Returns { rate, bits, float, ch: [Float32Array, ...] } or throws an Error.
export function readWav(bytes) {
  const u = bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const v = new DataView(u.buffer, u.byteOffset, u.byteLength), end = u.byteLength;
  if (end < 12 || tag(v, 0) !== 'RIFF' || tag(v, 8) !== 'WAVE') throw new Error('not a .wav file (no RIFF and WAVE at its start)');
  let fmt = null, data = null;
  for (let o = 12; o + 8 <= end;) {
    const id = tag(v, o), size = v.getUint32(o + 4, true), at = o + 8, n = Math.min(size, end - at);
    if (id === 'fmt ' && n >= 16) {
      fmt = { kind: v.getUint16(at, true), channels: v.getUint16(at + 2, true), rate: v.getUint32(at + 4, true), block: v.getUint16(at + 12, true), bits: v.getUint16(at + 14, true) };
      if (fmt.kind === 0xfffe && n >= 26) fmt.kind = v.getUint16(at + 24, true);      // the long form of the header: the kind is the start of its last field
    } else if (id === 'data' && !data) data = { at, n };
    o = at + size + (size & 1);                                                        // a part of odd length is followed by one empty byte
  }
  if (!fmt) throw new Error('the .wav has no header of its format');
  if (!data) throw new Error('the .wav has no samples');
  const float = fmt.kind === 3;
  if (fmt.kind !== 1 && !float) throw new Error(`the .wav is packed (kind ${fmt.kind}); plain PCM or 32-bit floats are read`);
  if (fmt.channels < 1 || fmt.channels > 2) throw new Error(`the .wav has ${fmt.channels} channels; one or two are read`);
  if (float ? fmt.bits !== 32 : ![8, 16, 24, 32].includes(fmt.bits)) throw new Error(`the .wav has ${fmt.bits} bits a sample${float ? ' as floats' : ''}; 8, 16, 24 or 32 bits, or 32-bit floats, are read`);
  const width = fmt.bits / 8, frame = width * fmt.channels, n = Math.floor(data.n / frame);
  if (!(fmt.rate > 0) || n < 1) throw new Error('the .wav is empty');
  const ch = []; for (let c = 0; c < fmt.channels; c++) ch.push(new Float32Array(n));
  for (let i = 0; i < n; i++) for (let c = 0; c < fmt.channels; c++) {
    const o = data.at + i * frame + c * width; let x;
    if (float) x = v.getFloat32(o, true);
    else if (width === 1) x = (v.getUint8(o) - 128) / 128;
    else if (width === 2) x = v.getInt16(o, true) / 32768;
    else if (width === 3) x = ((v.getInt8(o + 2) << 16) | (v.getUint8(o + 1) << 8) | v.getUint8(o)) / 8388608;
    else x = v.getInt32(o, true) / 2147483648;
    if (!(x === x) || x === Infinity || x === -Infinity) throw new Error('the .wav holds a sample that is not a number');
    ch[c][i] = x;
  }
  return { rate: fmt.rate, bits: fmt.bits, float, ch };
}

// ch: one or two Float32Arrays of the same length. Returns the bytes of a 16-bit PCM .wav (a Uint8Array).
export function writeWav(ch, rate) {
  const k = ch.length, n = ch[0].length, bytes = new Uint8Array(44 + n * k * 2), v = new DataView(bytes.buffer);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) bytes[o + i] = s.charCodeAt(i); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * k * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, k, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * k * 2, true); v.setUint16(32, k * 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * k * 2, true);
  for (let i = 0; i < n; i++) for (let c = 0; c < k; c++) v.setInt16(44 + (i * k + c) * 2, Math.round(Math.max(-1, Math.min(1, ch[c][i])) * 32767), true);
  return bytes;
}
