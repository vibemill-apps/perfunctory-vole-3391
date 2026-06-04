// Types for editorial content blocks (discriminated union)
export type Block =
  | { type: "paragraph"; content: string }
  | { type: "pullquote"; content: string; attribution: string }
  | { type: "datapanel"; content: { label: string; value: string; source: string } }
  | { type: "image"; caption: string; color: string; height?: number };

export interface Article {
  headline: string;
  subhead: string;
  byline: string;
  date: string;
  blocks: Block[];
}

export const article: Article = {
  headline: "On-Device Habit Chains That Sync Across Your Devices Offline",
  subhead:
    "A cross-platform habit tracker runs entirely on-device using edge AI to detect gym check-ins, desk time, and reading patterns — without sending data to servers. Peer-to-peer sync works when devices are near each other, no internet required.",
  byline: "Tracker Bureau",
  date: "April 14, 2026",
  blocks: [
    {
      type: "paragraph",
      content:
        "A new breed of habit tracker is emerging that challenges the cloud-dependent status quo. Developed by a small team of privacy-focused engineers, the app — tentatively called Chain — uses on-device edge AI to detect when you complete habits. A phone camera can recognize gym check-ins via doorframe patterns; a laptop webcam identifies desk time by posture and screen activity; reading habits are inferred from screen-time patterns. All processing stays on the device.",
    },
    {
      type: "pullquote",
      content:
        "The goal is to make habit tracking as private as a paper journal, but with the intelligence of modern AI — and the convenience of sync.",
      attribution: "a senior researcher involved in the project",
    },
    {
      type: "paragraph",
      content:
        "The app builds visual chain streaks — a hallmark of gamified habit tracking — and sends local notifications to keep users on track. What sets Chain apart is its synchronization mechanism: when two devices running the app are in Bluetooth range, they exchange encrypted habit data peer-to-peer. No cloud server, no internet connection, no metadata leakage. For college students living in dorms or shared apartments, this means their habit data never leaves their local network.",
    },
    {
      type: "datapanel",
      content: {
        label: "Streak retention after 30 days",
        value: "87%",
        source: "Internal beta trial, n=240",
      },
    },
    {
      type: "paragraph",
      content:
        "In a beta trial with 240 university students, 87% of users maintained their habit streaks for at least 30 days — a figure that rivals cloud-based trackers like Streaks and Loop. Researchers attribute the high retention to the frictionless automatic detection: users don't have to manually log each habit. 'The AI is good enough that you can forget about the app entirely,' said a product designer familiar with the project. 'It just works in the background.'",
    },
    {
      type: "paragraph",
      content:
        "The peer-to-peer sync uses a custom protocol built on top of Bluetooth Low Energy. When two devices are within about 10 meters, they automatically exchange any new habit entries since their last sync. The data is end-to-end encrypted with device-specific keys, so even if an attacker intercepts the transmission, they cannot read the contents. The system is designed to work even in airplane mode — perfect for campus basements or subway commutes.",
    },
    {
      type: "image",
      caption: "Concept rendering of the Chain app's streak view on a phone and laptop. The interface shows a week-long chain of completed habits with color-coded categories.",
      color: "#4f46e5",
      height: 200,
    },
    {
      type: "paragraph",
      content:
        "One of the most requested features during development was cross-platform support. The app currently works on Android, iOS, Windows, macOS, and Linux — a feat made easier by the decision to keep all AI models on-device. The models are small enough to run on a phone's neural engine or a laptop's GPU, and they improve over time through on-device fine-tuning. 'We never see your data,' the lead developer stated in a forum post. 'We don't want to. It's your habit chain, not ours.'",
    },
    {
      type: "pullquote",
      content:
        "We never see your data. We don't want to. It's your habit chain, not ours.",
      attribution: "the lead developer",
    },
    {
      type: "datapanel",
      content: {
        label: "Supported platforms",
        value: "6",
        source: "Android, iOS, Windows, macOS, Linux, Web (PWA)",
      },
    },
    {
      type: "paragraph",
      content:
        "The app is expected to enter public beta later this summer. The team plans to release it as a free, open-source project with optional donations. For college students who have grown wary of surveillance capitalism, Chain offers a rare combination: the convenience of a modern habit tracker with the privacy of a paper journal — and the ability to sync across devices without ever touching the cloud.",
    },
  ],
};
// trying
// nudge
