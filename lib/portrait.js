export const portraitInstruction = 'Write an English image prompt for a single vertical 9:16 film still in cinematic magical realism. Combine one concrete detail from the person’s story and one symbol of the selected card in one small, visually believable miracle. Convey their particular emotion through light on tangible surfaces. Choose a camera position, a textured foreground, an event in the middle distance and a distant light source. Edge-to-edge image, no lettering or border.';

export async function drawPortrait(prompt) {
  if (!process.env.FAL_KEY || !prompt) return null;
  try {
    const response = await fetch('https://fal.run/fal-ai/flux/schnell', {
      method: 'POST',
      headers: { Authorization: 'Key ' + process.env.FAL_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, image_size: { width: 576, height: 1024 }, num_images: 1 }),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error('fal HTTP ' + response.status);
    const data = await response.json();
    return data.images?.[0]?.url || null;
  } catch (error) {
    console.error('Portrait generation failed:', error.message);
    return null;
  }
}
