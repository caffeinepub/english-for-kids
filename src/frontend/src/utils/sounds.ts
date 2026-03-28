let ctx: AudioContext | null = null;

export function unlockAudio() {
  if (!ctx) ctx = new AudioContext();
  ctx.resume().catch(() => {});
}

async function getCtx(): Promise<AudioContext | null> {
  try {
    if (!ctx) ctx = new AudioContext();
    await ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function playTone(
  frequency: number,
  startTime: number,
  duration: number,
  gainValue: number,
  ac: AudioContext,
) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.type = "sine";
  osc.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(gainValue, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

export async function playCorrect() {
  const ac = await getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  playTone(523, t, 0.12, 0.3, ac);
  playTone(659, t + 0.1, 0.12, 0.3, ac);
  playTone(784, t + 0.2, 0.18, 0.35, ac);
}

export async function playWrong() {
  const ac = await getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(200, t);
  osc.frequency.exponentialRampToValueAtTime(100, t + 0.3);
  gain.gain.setValueAtTime(0.2, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  osc.start(t);
  osc.stop(t + 0.35);
}

export async function playComplete() {
  const ac = await getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    playTone(freq, t + i * 0.13, 0.2, 0.3, ac);
  });
}

export function speakWord(word: string) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}
