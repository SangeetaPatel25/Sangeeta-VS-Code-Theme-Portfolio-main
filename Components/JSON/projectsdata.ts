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
];
