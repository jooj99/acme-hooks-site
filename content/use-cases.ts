import type { Sound } from "@/lib/spectrogram";

export type UseCase = {
  slug: string;
  name: string;
  title: string;
  description: string;
  /** Spectrogram shown with this use case. */
  sound: Sound;
  /** Requests a team might give its agent. */
  requests: string[];
  benefits: { title: string; body: string }[];
};

export const useCases: UseCase[] = [
  {
    slug: "machines",
    name: "Machines",
    title: "Hear the fault before the shutdown",
    description:
      "Put a microphone in the plant room, and let your agent tell you when something starts to sound wrong.",
    sound: "pump-room",
    requests: [
      "What changed in the pump room between Monday and Friday?",
      "Find every start-up that took longer than ten seconds.",
      "Tell the maintenance channel when you hear this knock again.",
    ],
    benefits: [
      {
        title: "Start with one example",
        body: "Mark a fault once and ask for others like it. Your agent collects the examples a detector needs.",
      },
      {
        title: "Compare any two days",
        body: "Ask what is new, what is louder and what has stopped. Every answer comes with timestamps to play.",
      },
      {
        title: "Works on old machines",
        body: "A microphone does not care how old the pump is, or whether it was built with a data port.",
      },
    ],
  },
  {
    slug: "support-calls",
    name: "Support calls",
    title: "Read the call, and hear it too",
    description:
      "Find the long silences, the interruptions and the third transfer that a transcript leaves out.",
    sound: "support-call",
    requests: [
      "Which calls had more than a minute of hold music?",
      "Find calls where both people talk at once.",
      "Show me where callers ask to cancel, and what happened just before.",
    ],
    benefits: [
      {
        title: "More than the words",
        body: "Pauses, overlaps and hold time are searchable, next to what was said.",
      },
      {
        title: "Every call, not a sample",
        body: "Review all of them against the same questions, then listen to the few that matter.",
      },
      {
        title: "Checkable answers",
        body: "Each result links to the moment in the call, so a person can listen before anyone acts on it.",
      },
    ],
  },
  {
    slug: "field-recording",
    name: "Field recording",
    title: "A season of audio, sorted by morning",
    description:
      "Turn months of recordings from the field into a list of species, times and places you can check.",
    sound: "dawn-chorus",
    requests: [
      "When does the first bird call each morning at site four?",
      "Find anything that sounds like a chainsaw.",
      "Train a detector on these six owl calls and run it on the whole season.",
    ],
    benefits: [
      {
        title: "Skip the wind",
        body: "Rain, wind and empty hours are set aside first, so you only review what is left.",
      },
      {
        title: "Your species, your labels",
        body: "Train on the calls you care about, including the ones no public model has heard of.",
      },
      {
        title: "Nothing to move",
        body: "Recordings stay in your own storage. We read them there and write back the results.",
      },
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((useCase) => useCase.slug === slug);
}
