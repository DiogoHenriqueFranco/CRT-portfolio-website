export const tags = [
  { tag: "All", color: "var(--accentColor)" },
  { tag: "Glitch", color: "var(--greenColor)" },
  { tag: "Feedback", color: "var(--blueColor)" },
  { tag: "Circuit", color: "var(--yellowColor)" },
  { tag: "CRT", color: "var(--greenColor)" },
  { tag: "Live Signal", color: "var(--redColor)" },
];

export const projects = [
  {
    id: 1,
    page_id: "210",
    title: "Signal Decay",
    description:
      "A CRT-based visual experiment exploring analog distortion and signal degradation through recursive video feedback.",
    project_summary:
      "Digital footage was processed through a closed analog feedback system and re-recorded to create textured glitch compositions for a live audiovisual performance.",
    video: "./assets/videos/signal-decay.mp4",
    tags: ["CRT", "Glitch", "Feedback"],
    techniques: [
      "Video Feedback",
      "CRT Processing",
      "Signal Distortion",
      "Analog Capture",
    ],
    client: "VOID//MEDIA",
    purpose:
      "Create immersive visuals for a live electronic music performance.",
    featured: true,
  },
  {
    id: 2,
    page_id: "220",
    title: "Raster Shift",
    description:
      "Experimental manipulation of CRT scanlines and unstable analog transmission signals.",
    project_summary:
      "Analog distortions were captured directly from manipulated CRT displays to create visuals for a fashion campaign inspired by retro-futurist aesthetics.",
    video: "./assets/videos/raster-shift.mp4",
    tags: ["Circuit", "Live Signal", "Glitch"],
    techniques: [
      "Circuit Bending",
      "Raster Manipulation",
      "Signal Interference",
    ],
    client: "NEON DISTRICT",
    purpose: "Visual campaign for an underground fashion collection.",
    featured: true,
  },
  {
    id: 3,
    page_id: "230",
    title: "Feedback Loop",
    description:
      "Abstract motion visuals generated through recursive analog video feedback systems.",
    project_summary:
      "The project produced seamless looping glitch visuals designed for projection in an interactive gallery installation.",
    video: "./assets/videos/feedback-loop.mp4",
    tags: ["Feedback", "CRT"],
    techniques: ["Recursive Feedback", "Live Mixing", "Analog Processing"],
    client: "STATIC FORM",
    purpose: "Create looping visuals for gallery installation screens.",
    featured: false,
  },
  {
    id: 4,
    page_id: "240",
    title: "Ghost Frequency",
    description:
      "A visual interpretation of corrupted television broadcasts and unstable analog frequencies.",
    project_summary:
      "Custom glitch sequences and CRT recordings were created to support the release visuals of an experimental short film.",
    video: "./assets/videos/ghost-frequency.mp4",
    tags: ["CRT", "Glitch", "Live Signal"],
    techniques: ["Signal Corruption", "CRT Recording", "Video Synthesis"],
    client: "POLYFRAME",
    purpose: "Promotional visuals for an experimental short film release.",
    featured: true,
  },
];
