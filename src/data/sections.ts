import { DriverModelType } from "./rooms";

export interface SolutionItem {
  id: string;
  category: string;
  name: string;
  tagline: string;
  power: string;
  priceTier: string;
  driverType: DriverModelType;
  specs: string[];
  image: string;
}

export interface SmartHomeScene {
  id: string;
  title: string;
  subtitle: string;
  protocol: string;
  description: string;
  image: string;
  roomLabel: string;
}

export interface InstallStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  room: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "monolith-t3",
    category: "Floorstanding Reference",
    name: "Monolith T3",
    tagline:
      "Sculptural champagne-anodized & walnut precision for sunlit living rooms.",
    power: "280W Tri-Amped",
    priceTier: "Flagship Series",
    driverType: "tower",
    specs: ["28 Hz – 32 kHz", "Planar Ribbon Tweeter", "Active Room DSP"],
    image: "/images/rooms/living-room.jpg",
  },
  {
    id: "cinema-pro",
    category: "Architectural Cinema",
    name: "Cinema Pro LCR",
    tagline:
      "Behind-slat theater acoustics engineered for warm architectural cinemas.",
    power: "400W Bi-Amped",
    priceTier: "THX Reference",
    driverType: "inwall",
    specs: ["Dolby Atmos Ready", "Constant Directivity", "14 Hz Dual Sub"],
    image: "/images/rooms/home-cinema.jpg",
  },
  {
    id: "aura-m1",
    category: "Intimate Spatial",
    name: "Aura M1 Studio",
    tagline:
      "Whisper-quiet clarity crafted in natural oak & brass for sanctuaries.",
    power: "140W Class-D",
    priceTier: "Personal Space",
    driverType: "bookshelf",
    specs: ["42 Hz – 28 kHz", "Night Contour DSP", "Zero-Resonance Sub"],
    image: "/images/rooms/bedroom.jpg",
  },
  {
    id: "arch-c8",
    category: "Invisible In-Ceiling",
    name: "Arch C8 Coaxial",
    tagline:
      "Paintable zero-bezel speakers seamlessly integrated into bright ceilings.",
    power: "120W Coaxial",
    priceTier: "Architectural",
    driverType: "subwoofer",
    specs: ["160° Dispersion", "Moisture Sealed", "Toe-Kick Sub Option"],
    image: "/images/rooms/kitchen-dining.jpg",
  },
];

export const SMART_HOME_SCENES: SmartHomeScene[] = [
  {
    id: "integrated-audio",
    title: "Integrated Audio",
    subtitle: "Architectural Invisible Sound",
    protocol: "AirPlay 2 • Lossless",
    description:
      "Flush-mount ceiling and wall transducers color-matched to plaster and oak, delivering effortless room-filling warmth.",
    image: "/images/rooms/kitchen-dining.jpg",
    roomLabel: "Kitchen & Dining",
  },
  {
    id: "lighting-automation",
    title: "Lighting Automation",
    subtitle: "Circadian Daylight & Audio Scenes",
    protocol: "Lutron • KNX Bus",
    description:
      "One tap dims recessed cove lighting, opens sheer linen shades, and cues your afternoon acoustic profile.",
    image: "/images/rooms/bedroom.jpg",
    roomLabel: "Master Bedroom",
  },
  {
    id: "multi-room-audio",
    title: "Multi-Room Audio",
    subtitle: "Sub-10ms Whole-Home Sync",
    protocol: "Matter • Thread",
    description:
      "Walk from the kitchen island to the sunlit terrace with phase-locked music following every room seamlessly.",
    image: "/images/rooms/living-room.jpg",
    roomLabel: "Living Room",
  },
  {
    id: "home-entertainment",
    title: "Home Entertainment",
    subtitle: "One-Touch Cinema Transformation",
    protocol: "Control4 • Savant",
    description:
      "Projector, acoustic curtains, and 7.2.4 Dolby Atmos calibration engage together in under three seconds.",
    image: "/images/rooms/home-cinema.jpg",
    roomLabel: "Home Cinema",
  },
  {
    id: "smart-controls",
    title: "Smart Controls",
    subtitle: "Tactile Keypads & Voice Precision",
    protocol: "Siri • Alexa • App",
    description:
      "Engraved brass wall keypads and intuitive room presets put effortless control at every doorway.",
    image: "/images/rooms/living-room.jpg",
    roomLabel: "Whole Residence",
  },
];

export const INSTALL_STEPS: InstallStep[] = [
  {
    step: "01",
    title: "3D Acoustic Mapping",
    duration: "Day 1",
    description:
      "Our engineers laser-scan room geometry, daylight glass, and ceiling heights to model ideal speaker coordinates.",
  },
  {
    step: "02",
    title: "Concealed Integration",
    duration: "Days 2–4",
    description:
      "Zero-bezel ceiling speakers, hidden wall conduits, and custom rack organization replace exposed clutter.",
  },
  {
    step: "03",
    title: "Dirac Room Calibration",
    duration: "Day 5",
    description:
      "Multi-point microphone sweeps tune phase, time alignment, and subwoofer crossover to your seating.",
  },
  {
    step: "04",
    title: "Scene Handover",
    duration: "Day 5",
    description:
      "Custom presets—Morning Lounge, THX Reference, Sunday Brunch—ready on wall keypads and phone.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Our sunlit living room used to echo off the glass windows. AudioSphere calibrated the Monolith towers so every corner feels warm and balanced.",
    author: "Aarav Mehta",
    role: "Principal Architect, Studio M",
    room: "Living Room & Bedroom",
  },
  {
    quote:
      "We wanted a bright, welcoming home cinema rather than a black cave. The travertine acoustic walls and Atmos calibration sound extraordinary.",
    author: "Elena Rostova",
    role: "Film Producer",
    room: "Home Cinema 7.2.4",
  },
  {
    quote:
      "Zero visible wires in our kitchen and dining space—the flush ceiling speakers disappear completely while filling the room with clarity.",
    author: "Marcus Vance",
    role: "Interior Designer",
    room: "Kitchen & Dining",
  },
];
