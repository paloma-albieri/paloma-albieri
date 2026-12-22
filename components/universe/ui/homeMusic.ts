/**
 * Musiquinha de caixinha de música, tocada pelo próprio navegador (Web Audio).
 * Composição original e simples: quatro acordes em arpejo, volume baixo. Só começa com um clique.
 */
const chords = [
  [261.63, 329.63, 392, 493.88],
  [220, 261.63, 329.63, 392],
  [174.61, 220, 261.63, 329.63],
  [196, 246.94, 293.66, 349.23]
];
const pattern = [0, 2, 1, 3, 2, 1, 3, 2];
const BEAT = 0.36;

let context: AudioContext | null = null;
let master: GainNode | null = null;
let timer: number | null = null;
let next = 0;
let beat = 0;

function pluck(at: number, frequency: number, volume: number) {
  if (!context || !master) return;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = 'triangle';
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.1);
  osc.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + 1.2);
}

function schedule() {
  if (!context) return;
  while (next < context.currentTime + 0.6) {
    const chord = chords[Math.floor(beat / pattern.length) % chords.length];
    pluck(next, chord[pattern[beat % pattern.length]] * 2, 0.11);
    if (beat % pattern.length === 0) pluck(next, chord[0] / 2, 0.09);
    next += BEAT;
    beat++;
  }
}

export function startMusic() {
  const Audio = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Audio) return;
  context ??= new Audio();
  void context.resume();
  if (!master) {
    master = context.createGain();
    master.connect(context.destination);
  }
  master.gain.cancelScheduledValues(context.currentTime);
  master.gain.setTargetAtTime(1, context.currentTime, 0.2);
  if (timer !== null) return;
  next = context.currentTime + 0.05;
  beat = 0;
  schedule();
  timer = window.setInterval(schedule, 200);
}

export function stopMusic() {
  if (timer !== null) window.clearInterval(timer);
  timer = null;
  if (context && master) master.gain.setTargetAtTime(0, context.currentTime, 0.15);
}
