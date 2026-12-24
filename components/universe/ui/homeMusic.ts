/**
 * As faixas da vitrola, tocadas pelo próprio navegador (Web Audio), sem arquivo de áudio.
 * Cada faixa é uma composição original que só lembra o CLIMA de um gênero (pop coreano, pagode,
 * pop brasileiro, modão de viola, R&B de diva). Nenhuma copia melodia de música existente.
 * Toca uma vez, uns 10 segundos, e para sozinha.
 */
type Instrument = 'lead' | 'voice' | 'pluck' | 'cavaco' | 'viola' | 'bell' | 'keys' | 'pad' | 'bass' | 'whistle' | 'kick' | 'surdo' | 'clap' | 'snap' | 'hat' | 'shaker';
type Note = { at: number; midi: number; beats: number; inst: Instrument; vol: number };
interface Track { bpm: number; beats: number; notes: Note[] }

const NAMES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** "C#5" → número MIDI. */
function midi(name: string) {
  const match = /^([A-G])(#|b)?(\d)$/.exec(name);
  if (!match) throw new Error(`Nota inválida: ${name}`);
  return 12 * (Number(match[3]) + 1) + NAMES[match[1]] + (match[2] === '#' ? 1 : match[2] === 'b' ? -1 : 0);
}

/** Melodia em texto: uma nota por passo, "-" estende a anterior, "." é pausa, "+" junta notas. */
function line(notes: Note[], text: string, start: number, step: number, inst: Instrument, vol: number) {
  let last: Note[] = [];
  text.trim().split(/\s+/).forEach((token, i) => {
    if (token === '-') { for (const note of last) note.beats += step; return; }
    last = [];
    if (token === '.') return;
    for (const name of token.split('+')) {
      const note: Note = { at: start + i * step, midi: midi(name), beats: step, inst, vol };
      notes.push(note);
      last.push(note);
    }
  });
}

/** Batida: "x" toca, "." pausa, um caractere por passo, repetida a cada compasso. */
function beat(notes: Note[], pattern: string, step: number, inst: Instrument, vol: number, bars: number, barBeats: number) {
  for (let bar = 0; bar < bars; bar++) {
    [...pattern].forEach((hit, i) => {
      if (hit === 'x') notes.push({ at: bar * barBeats + i * step, midi: 0, beats: step, inst, vol });
    });
  }
}

/** Um acorde por compasso, tocado nos tempos de `hits`. */
function chords(notes: Note[], names: string[], barBeats: number, inst: Instrument, vol: number, hits = [0]) {
  names.forEach((chord, bar) => {
    hits.forEach((at, i) => {
      const length = (hits[i + 1] ?? barBeats) - at;
      for (const name of chord.split('+')) notes.push({ at: bar * barBeats + at, midi: midi(name), beats: length, inst, vol });
    });
  });
}

/** 0. Pop coreano: synth brilhante, bumbo reto e palma no 2 e 4. */
function army(): Track {
  const n: Note[] = [];
  line(n, 'E5 - E5 D5 C5 D5 E5 -   A5 - G5 E5 D5 - C5 -   G5 - E5 G5 A5 - G5 E5   D5 E5 D5 C5 B4 - - -   A4+C5+E5 - - -', 0, 0.5, 'lead', 0.06);
  line(n, 'A2 A2 A2 A2 A2 A2 A2 A2   F2 F2 F2 F2 F2 F2 F2 F2   C3 C3 C3 C3 C3 C3 C3 C3   G2 G2 G2 G2 G2 G2 G2 G2   A2 - - -', 0, 0.5, 'bass', 0.15);
  chords(n, ['A3+C4+E4', 'F3+A3+C4', 'C4+E4+G4', 'G3+B3+D4'], 4, 'pad', 0.03);
  beat(n, 'x...x...x...x...', 0.25, 'kick', 0.5, 4, 4);
  beat(n, '....x.......x...', 0.25, 'clap', 0.2, 4, 4);
  beat(n, '..x...x...x...x.', 0.25, 'hat', 0.06, 4, 4);
  n.push({ at: 16, midi: 0, beats: 1, inst: 'kick', vol: 0.5 });
  return { bpm: 118, beats: 19, notes: n };
}

/** 1. Pagode: cavaquinho sincopado, surdo marcando, ganzá e uma voz alegre. */
function pagode(): Track {
  const n: Note[] = [];
  line(n, 'G4 A4 C5 - C5 D5 E5 -   E5 D5 C5 A4 - - . .   F4 A4 D5 - D5 E5 F5 E5   D5 C5 B4 C5 D5 - - -   C5 - - -', 0, 0.5, 'voice', 0.06);
  const strum = 'x.x.xx.xx.xx.x.x';
  ['C4+E4+G4', 'A3+C4+E4', 'D4+F4+A4', 'G3+B3+F4'].forEach((chord, bar) => {
    [...strum].forEach((hit, i) => {
      if (hit === 'x') for (const name of chord.split('+')) n.push({ at: bar * 4 + i * 0.25, midi: midi(name), beats: 0.2, inst: 'cavaco', vol: 0.04 });
    });
  });
  line(n, 'C3 . G2 . C3 . G2 .   A2 . E2 . A2 . E2 .   D3 . A2 . D3 . A2 .   G2 . D3 . G2 . B2 .   C3 - - -', 0, 0.5, 'bass', 0.15);
  beat(n, '....x.......x...', 0.25, 'surdo', 0.45, 4, 4);
  beat(n, 'x.xxx.xxx.xxx.xx', 0.25, 'shaker', 0.05, 4, 4);
  return { bpm: 100, beats: 18, notes: n };
}

/** 2. Pop brasileiro sonhador: sinos, pad suave e estalo de dedos. */
function pedrada(): Track {
  const n: Note[] = [];
  line(n, 'A4 - D5 - E5 F5 E5 D5   D5 - C5 - A4 - - -   A4 C5 F5 - E5 D5 C5 -   C5 D5 E5 - E5 - - -   D5 - - -', 0, 0.5, 'bell', 0.07);
  chords(n, ['D3+F3+A3+C4', 'Bb2+D3+F3+A3', 'F3+A3+C4+E4', 'C3+E3+G3+D4', 'D3+F3+A3'], 4, 'pad', 0.04);
  line(n, 'D2 - - - - - - -   Bb1 - - - - - - -   F2 - - - - - - -   C2 - - - - - - -   D2 - - -', 0, 0.5, 'bass', 0.14);
  beat(n, 'x.......x.......', 0.25, 'kick', 0.35, 4, 4);
  beat(n, '....x.......x...', 0.25, 'snap', 0.15, 4, 4);
  return { bpm: 78, beats: 19, notes: n };
}

/** 3. Modão de viola: valsinha em 3, duas vozes em terças, como as duplas antigas. */
function modao(): Track {
  const n: Note[] = [];
  line(n, 'B4 - D5   C5 B4 A4   A4 - C5   B4 A4 G4   D5 - B4   A4 B4 C5   B4 - A4   G4 - -', 0, 1, 'viola', 0.06);
  line(n, 'G4 - B4   A4 G4 F#4   F#4 - A4   G4 F#4 E4   B4 - G4   F#4 G4 A4   G4 - F#4   D4 - -', 0, 1, 'viola', 0.045);
  const harmony = ['G3+B3+D4', 'D3+F#3+C4', 'D3+F#3+C4', 'G3+B3+D4', 'G3+B3+D4', 'D3+F#3+C4', 'D3+F#3+C4', 'G3+B3+D4'];
  const roots = ['G2', 'D2', 'D2', 'G2', 'G2', 'D2', 'D2', 'G2'];
  harmony.forEach((chord, bar) => {
    n.push({ at: bar * 3, midi: midi(roots[bar]), beats: 1, inst: 'bass', vol: 0.16 });
    for (const at of [1, 2]) for (const name of chord.split('+')) n.push({ at: bar * 3 + at, midi: midi(name), beats: 0.5, inst: 'pluck', vol: 0.035 });
  });
  return { bpm: 132, beats: 26, notes: n };
}

/** 4. R&B de diva: acordes macios, estalos e, no fim, notas agudíssimas de assobio. */
function diva(): Track {
  const n: Note[] = [];
  line(n, '. . G4 Bb4 C5 - Bb4 G4   F4 - G4 - . . Ab4 G4   F4 Eb4 F4 - G4 - . .   B4 - D5 - F5 - - -', 0, 0.5, 'voice', 0.06);
  chords(n, ['C3+Eb3+G3+Bb3', 'F3+Ab3+C4+Eb4', 'Ab2+C3+Eb3+G3', 'G2+B2+D3+F3'], 4, 'keys', 0.045, [0, 2.5]);
  line(n, 'C2 - - C2 . . Bb1 -   F1 - - F1 . . Eb2 -   Ab1 - - Ab1 . . G1 -   G1 - - - - - - -', 0, 0.5, 'bass', 0.16);
  beat(n, 'x.....x.x.......', 0.25, 'kick', 0.45, 4, 4);
  beat(n, '....x.......x...', 0.25, 'snap', 0.18, 4, 4);
  beat(n, 'x.x.x.x.x.x.x.x.', 0.25, 'hat', 0.035, 4, 4);
  line(n, 'G6 C7 Eb7 G7 C8 - - -', 16, 0.25, 'whistle', 0.04);
  return { bpm: 84, beats: 19, notes: n };
}

const tracks = [army, pagode, pedrada, modao, diva];

let context: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function audio() {
  const Audio = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Audio) return null;
  context ??= new Audio();
  void context.resume();
  if (!noise) {
    noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return context;
}

const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);

function envelope(ctx: AudioContext, out: AudioNode, at: number, peak: number, attack: number, decay: number) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  gain.connect(out);
  return gain;
}

function tone(ctx: AudioContext, at: number, freq: number, type: OscillatorType, into: AudioNode, length: number, detune = 0) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  osc.detune.value = detune;
  osc.connect(into);
  osc.start(at);
  osc.stop(at + length + 0.05);
  return osc;
}

function filtered(ctx: AudioContext, type: BiquadFilterType, freq: number, into: AudioNode) {
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.connect(into);
  return filter;
}

function hit(ctx: AudioContext, out: AudioNode, at: number, vol: number, type: BiquadFilterType, freq: number, length: number) {
  if (!noise) return;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.connect(filtered(ctx, type, freq, envelope(ctx, out, at, vol, 0.002, length)));
  src.start(at);
  src.stop(at + length + 0.05);
}

function drop(ctx: AudioContext, out: AudioNode, at: number, vol: number, from: number, to: number, length: number) {
  const osc = tone(ctx, at, from, 'sine', envelope(ctx, out, at, vol, 0.003, length), length);
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length * 0.85);
}

function play(ctx: AudioContext, out: AudioNode, note: Note, at: number, secs: number) {
  const f = hz(note.midi);
  const { vol } = note;
  switch (note.inst) {
    case 'kick': return drop(ctx, out, at, vol, 150, 45, 0.28);
    case 'surdo': return drop(ctx, out, at, vol, 90, 55, 0.5);
    case 'clap': return hit(ctx, out, at, vol, 'bandpass', 1400, 0.16);
    case 'snap': return hit(ctx, out, at, vol, 'highpass', 2600, 0.06);
    case 'hat': return hit(ctx, out, at, vol, 'highpass', 7000, 0.04);
    case 'shaker': return hit(ctx, out, at, vol, 'highpass', 5000, 0.07);
    case 'bass': tone(ctx, at, f, 'triangle', envelope(ctx, out, at, vol, 0.01, Math.max(0.2, secs)), secs + 0.2); return;
    case 'pad': {
      const lowpass = filtered(ctx, 'lowpass', 1400, envelope(ctx, out, at, vol, 0.4, secs));
      for (const detune of [-7, 7]) tone(ctx, at, f, 'sawtooth', lowpass, secs + 0.4, detune);
      return;
    }
    case 'keys':
      tone(ctx, at, f, 'sine', envelope(ctx, out, at, vol, 0.01, secs + 0.3), secs + 0.3);
      tone(ctx, at, f * 2, 'triangle', envelope(ctx, out, at, vol * 0.25, 0.01, 0.5), 0.5);
      return;
    case 'bell':
      tone(ctx, at, f, 'sine', envelope(ctx, out, at, vol, 0.005, 1.6), 1.6);
      tone(ctx, at, f * 3, 'sine', envelope(ctx, out, at, vol * 0.3, 0.005, 0.5), 0.5);
      return;
    case 'pluck': tone(ctx, at, f, 'triangle', envelope(ctx, out, at, vol, 0.004, 0.35), 0.4); return;
    case 'cavaco': tone(ctx, at, f * 2, 'sawtooth', filtered(ctx, 'lowpass', 3200, envelope(ctx, out, at, vol, 0.002, 0.18)), 0.2); return;
    case 'viola': {
      // Viola caipira: cordas em par, a segunda uma oitava acima e levemente desafinada.
      const lowpass = filtered(ctx, 'lowpass', 2400, envelope(ctx, out, at, vol, 0.003, Math.max(0.6, secs)));
      tone(ctx, at, f, 'sawtooth', lowpass, secs + 0.6);
      tone(ctx, at, f * 2, 'sawtooth', lowpass, secs + 0.6, 6);
      return;
    }
    case 'whistle': {
      const osc = tone(ctx, at, f, 'sine', envelope(ctx, out, at, vol, 0.01, Math.max(0.25, secs + 0.3)), secs + 0.4);
      const wobble = ctx.createOscillator();
      const depth = ctx.createGain();
      wobble.frequency.value = 6;
      depth.gain.value = f * 0.012;
      wobble.connect(depth).connect(osc.frequency);
      wobble.start(at);
      wobble.stop(at + secs + 0.4);
      return;
    }
    case 'lead':
    case 'voice': {
      const lead = note.inst === 'lead';
      const lowpass = filtered(ctx, 'lowpass', lead ? 3000 : 1800, envelope(ctx, out, at, vol, 0.02, Math.max(0.15, secs * 0.9)));
      tone(ctx, at, f, lead ? 'square' : 'triangle', lowpass, secs);
      if (!lead) tone(ctx, at, f, 'square', lowpass, secs, 8);
    }
  }
}

/** Toca a faixa uma vez e chama `onEnd` no fim. Devolve a função que para na hora. */
export function playTrack(index: number, onEnd: () => void): () => void {
  const ctx = audio();
  if (!ctx) return () => undefined;
  const track = tracks[((index % tracks.length) + tracks.length) % tracks.length]();
  const spb = 60 / track.bpm;
  const out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(ctx.destination);
  const start = ctx.currentTime + 0.08;
  for (const note of track.notes) play(ctx, out, note, start + note.at * spb, note.beats * spb);
  const timer = window.setTimeout(onEnd, (track.beats * spb + 0.3) * 1000);
  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    window.clearTimeout(timer);
    out.gain.cancelScheduledValues(ctx.currentTime);
    out.gain.setTargetAtTime(0, ctx.currentTime, 0.04);
    window.setTimeout(() => out.disconnect(), 400);
  };
}
