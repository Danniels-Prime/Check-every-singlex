export async function playAudio(url: string): Promise<void> {
  try {
    const audio = new Audio(url);
    await audio.play();
  } catch {
    // Silently fail — mobile may require a prior user gesture
  }
}
