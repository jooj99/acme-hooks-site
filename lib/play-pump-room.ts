import { beepInterval, knockInterval, pumpRoomSounds, recordingSeconds } from "@/lib/spectrogram";

/** Synthesizes the pump room recording with Web Audio. Returns a function that stops it. */
export function playPumpRoom(): () => void {
  const context = new AudioContext();
  const output = new GainNode(context, { gain: 0.25 });
  output.connect(context.destination);

  const start = context.currentTime + 0.05;
  const { valve, knock, alarm } = pumpRoomSounds;

  const noise = new AudioBuffer({
    length: context.sampleRate * 2,
    sampleRate: context.sampleRate,
  });
  const samples = noise.getChannelData(0);
  for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;

  const playNoise = (from: number, length: number, level: number, filter: BiquadFilterOptions) => {
    const source = new AudioBufferSourceNode(context, { buffer: noise, loop: true });
    const gain = new GainNode(context, { gain: 0 });
    gain.gain.setValueAtTime(level, start + from);
    gain.gain.exponentialRampToValueAtTime(0.001, start + from + length);
    source.connect(new BiquadFilterNode(context, filter)).connect(gain).connect(output);
    source.start(start + from);
    source.stop(start + from + length);
  };

  const playTone = (from: number, length: number, level: number, options: OscillatorOptions) => {
    const source = new OscillatorNode(context, options);
    source.connect(new GainNode(context, { gain: level })).connect(output);
    source.start(start + from);
    source.stop(start + from + length);
  };

  [110, 220, 330, 440].forEach((frequency, index) => {
    playTone(0, recordingSeconds, 0.3 / (index + 1), { type: "sine", frequency });
  });

  playNoise(valve.start, valve.end - valve.start, 0.5, { type: "highpass", frequency: 2500 });

  for (let time = knock.start; time < knock.end; time += knockInterval) {
    playNoise(time, 0.18, 1.6, { type: "lowpass", frequency: 900 });
  }

  const beeps = Math.round((alarm.end - alarm.start) / beepInterval);
  for (let beep = 0; beep < beeps; beep++) {
    playTone(alarm.start + beep * beepInterval, beepInterval * 0.75, 0.12, {
      type: "sine",
      frequency: beep % 2 ? 1700 : 2000,
    });
  }

  return () => void context.close();
}
