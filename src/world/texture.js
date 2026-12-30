import { TextureLoader } from 'three';

// Only the private player ships its WebGL images in the room packs.
// Three normally requests them with <img>, which skips the pack reader.
// Give the same decoder a short-lived URL for the exact unpacked bytes.
export async function loadTexture(url) {
  const loader = new TextureLoader();
  if (typeof __HVG_PLAYTEST_TAB__ === 'undefined' || !__HVG_PLAYTEST_TAB__) {
    return loader.loadAsync(url);
  }
  const reply = await fetch(url);
  if (!reply.ok) throw new Error('Museum texture failed to load (' + reply.status + ').');
  const picture = URL.createObjectURL(await reply.blob());
  try {
    return await loader.loadAsync(picture);
  } finally {
    URL.revokeObjectURL(picture);
  }
}
