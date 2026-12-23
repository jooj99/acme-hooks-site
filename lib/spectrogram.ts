export type Sound = "pump-room" | "support-call" | "dawn-chorus";

export const recordingSeconds = 12;

/** Sounds in the pump room recording. Frequencies run from 0 (low) to 1 (high). */
export const pumpRoomSounds = {
  valve: { label: "valve opens", start: 2, end: 3.4, low: 0.32, high: 0.88 },
  knock: { label: "bearing knock", start: 5, end: 8, low: 0, high: 0.6 },
  alarm: { label: "door alarm", start: 9.6, end: 11.2, low: 0.56, high: 0.78 },
};

export const knockInterval = 0.5;
export const beepInterval = 0.2;

/** Small seeded random generator, so every render draws the same picture. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const bump = (value: number, center: number, width: number) =>
  Math.exp(-(((value - center) / width) ** 2));

const within = (time: number, { start, end }: { start: number; end: number }) =>
  time >= start && time < end;

type Energy = (time: number, frequency: number, noise: number) => number;

const pumpRoom: Energy = (time, frequency, noise) => {
  const { valve, knock, alarm } = pumpRoomSounds;
  let energy = 0.08 + noise * 0.14 * (1 - frequency * 0.6);

  for (let harmonic = 1; harmonic <= 4; harmonic++) {
    energy += (0.7 / harmonic) * bump(frequency, 0.06 * harmonic, 0.014);
  }
  if (within(time, valve) && frequency > valve.low && frequency < valve.high) {
    energy += 0.25 + noise * 0.4;
  }
  if (within(time, knock)) {
    const sinceKnock = (time - knock.start) % knockInterval;
    energy += Math.exp(-sinceKnock * 11) * Math.max(0, 1 - frequency / knock.high);
  }
  if (within(time, alarm)) {
    const beep = Math.floor((time - alarm.start) / beepInterval);
    const sounding = (time - alarm.start) % beepInterval < beepInterval * 0.75;
    if (sounding) energy += bump(frequency, beep % 2 ? 0.62 : 0.72, 0.02);
  }

  return energy;
};

function createVoices(): Energy {
  const random = createRandom(7);
  const turns = [
    { start: 0.4, end: 4, pitch: 0.036 },
    { start: 4.7, end: 7.4, pitch: 0.058 },
    { start: 8.1, end: 11.7, pitch: 0.036 },
  ];
  const syllables = turns.flatMap(({ start, end, pitch }) => {
    const spoken = [];
    for (let time = start; time < end; ) {
      const length = 0.12 + random() * 0.2;
      spoken.push({
        start: time,
        end: time + length,
        pitch: pitch * (0.9 + random() * 0.25),
        formant: 0.18 + random() * 0.3,
        hiss: random() < 0.25,
      });
      time += length + 0.04 + (random() < 0.2 ? 0.25 : 0);
    }
    return spoken;
  });

  return (time, frequency, noise) => {
    let energy = 0.04 + noise * 0.08;
    const syllable = syllables.find((candidate) => within(time, candidate));
    if (!syllable) return energy;

    if (syllable.hiss) return energy + (frequency > 0.5 ? 0.2 + noise * 0.4 : 0);

    const offset = (frequency / syllable.pitch) % 1;
    const harmonic = bump(Math.min(offset, 1 - offset), 0, 0.3);
    const shape =
      bump(frequency, 0.08, 0.1) +
      0.8 * bump(frequency, syllable.formant, 0.09) +
      0.35 * bump(frequency, syllable.formant + 0.3, 0.08);
    energy += harmonic * shape * 0.95;
    return energy;
  };
}

function createBirds(): Energy {
  const random = createRandom(21);
  const chirps = Array.from({ length: 46 }, () => {
    const start = random() * 11.6;
    const from = 0.38 + random() * 0.45;
    return {
      start,
      end: start + 0.12 + random() * 0.35,
      from,
      to: from + (random() - 0.5) * 0.35,
      level: 0.5 + random() * 0.5,
    };
  });

  return (time, frequency, noise) => {
    let energy = 0.05 + noise * 0.1 + 0.25 * bump(frequency, 0, 0.12);
    for (const chirp of chirps) {
      if (!within(time, chirp)) continue;
      const progress = (time - chirp.start) / (chirp.end - chirp.start);
      const center = chirp.from + (chirp.to - chirp.from) * progress;
      energy += chirp.level * Math.sin(Math.PI * progress) * bump(frequency, center, 0.022);
    }
    return energy;
  };
}

/** Rows of values from 0 to 1, highest frequency first, as one flat array. */
export function createSpectrogram(sound: Sound, width: number, height: number): Float32Array {
  const energy =
    sound === "pump-room" ? pumpRoom : sound === "support-call" ? createVoices() : createBirds();
  const random = createRandom(3);
  const values = new Float32Array(width * height);

  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const time = (column / width) * recordingSeconds;
      const frequency = 1 - (row + 0.5) / height;
      values[row * width + column] = Math.min(1, energy(time, frequency, random()));
    }
  }

  return values;
}
