// Project details used by /Projects and /Projects/[projectname].
export const projectsdata = () => [
  {
    title: "MERN Stack Application",
    name: "KISAN",
    banner: "/kisanthumb.png",
    bannerPosition: "center 18%",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "PWA",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    description:
      "Helping Farmers Sell Products Online through a progressive web application.",
    link: null,
    github: null,
    logo: "/kisanthumb.png",
    features: [
      "Developed a MERN-based progressive web application enabling farmers to sell fresh produce directly to customers.",
      "Reduced intermediary costs and improved farmer profitability through direct-to-consumer workflows.",
    ],
    snapshots: ["/kisanthumb.png", "/homeautomation.png"],
    height: 1200,
    others: [
      {
        link: "/Projects/2",
        thumbnail: "/homeautomation.png",
        logo: "/homeautomation.png",
        title: "Voice Controlled Home Automation",
        description:
          "Arduino, Google Assistant, and MQTT based appliance control system.",
      },
    ],
  },
  {
    title: "Arduino, Google Assistant, MQTT",
    name: "Voice Controlled Home Automation",
    banner: "/homeautomation.png",
    bannerPosition: "center top",
    skills: [
      "Arduino",
      "Google Assistant",
      "MQTT",
      "Adafruit MQTT",
      "Arduino IDE",
      "Embedded Systems",
    ],
    description:
      "A voice-controlled system to turn home appliances on and off using Google Assistant.",
    link: null,
    github: null,
    logo: "/homeautomation.png",
    features: [
      "Built a voice-controlled system to turn home appliances on and off using Google Assistant.",
      "Implemented MQTT-based communication using Arduino IDE and Adafruit MQTT libraries.",
    ],
    snapshots: ["/homeautomation.png", "/kisanthumb.png"],
    height: 1200,
    others: [
      {
        link: "/Projects/1",
        thumbnail: "/kisanthumb.png",
        logo: "/kisanthumb.png",
        title: "KISAN",
        description:
          "MERN-based PWA helping farmers sell produce directly to customers.",
      },
    ],
  },
  {
    title: "Accessible Browser Game",
    name: "Memory Game",
    banner: "/memory-game.svg",
    bannerPosition: "center",
    skills: ["HTML", "CSS", "JavaScript", "ARIA", "Local Storage"],
    description:
      "A responsive, keyboard-accessible concentration game with 4x4 and 6x6 boards, theme selection, and persistent high scores.",
    link: "/memory-game.html",
    github: "https://github.com/SangeetaPatel25/memory-game",
    logo: "/memory-game.svg",
    features: [
      "Play the classic matching game on 4x4 and 6x6 boards.",
      "Use keyboard-accessible controls on a responsive layout with animated card flips.",
      "Track time, moves, and stars while saving high scores and theme preference in browser storage.",
    ],
    snapshots: ["/memory-game.svg"],
    height: 1200,
    others: [
      {
        link: "/Projects/1",
        thumbnail: "/kisanthumb.png",
        logo: "/kisanthumb.png",
        title: "KISAN",
        description:
          "MERN-based PWA helping farmers sell produce directly to customers.",
      },
      {
        link: "/Projects/2",
        thumbnail: "/homeautomation.png",
        logo: "/homeautomation.png",
        title: "Voice Controlled Home Automation",
        description:
          "Arduino, Google Assistant, and MQTT based appliance control system.",
      },
    ],
  },
  {
    title: "ATS-Friendly Resume Builder",
    name: "Resume Maker",
    banner: "/resume-maker.svg",
    bannerPosition: "center",
    skills: ["Next.js", "React", "TypeScript", "CSS", "Local Storage"],
    description:
      "Create and update a clean, text-based resume with a live preview and browser-based PDF printing.",
    link: "/ResumeMaker",
    github: null,
    logo: "/resume-maker.svg",
    features: [
      "Edit contact details, summary, experience, education, skills, courses, and projects.",
      "Preview a single-column resume using standard ATS-readable headings.",
      "Save a draft locally in the browser and print or save it as a PDF.",
    ],
    snapshots: ["/resume-maker.svg"],
    height: 1200,
    others: [
      {
        link: "/Projects/3",
        thumbnail: "/memory-game.svg",
        logo: "/memory-game.svg",
        title: "Memory Game",
        description:
          "Responsive concentration game with keyboard controls and persistent scores.",
      },
      {
        link: "/Projects/1",
        thumbnail: "/kisanthumb.png",
        logo: "/kisanthumb.png",
        title: "KISAN",
        description:
          "MERN-based PWA helping farmers sell produce directly to customers.",
      },
    ],
  },
];
