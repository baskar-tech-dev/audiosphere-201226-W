export type RoomId =
  | "living-room"
  | "home-cinema"
  | "bedroom"
  | "kitchen-dining";

export type SpeakerCategory = "front" | "surround" | "subwoofer";
export type DriverModelType = "tower" | "bookshelf" | "inwall" | "subwoofer";

export interface SpeakerNode {
  id: string;
  label: string;
  category: SpeakerCategory;
  driverType: DriverModelType;
  model: string;
  power: string;
  frequency: string;
  dispersion: string;
  /** Position on the 16:9 stage (%) */
  x: number;
  y: number;
  /** Position on the circular floor mini-map (%) */
  mapX: number;
  mapY: number;
  description: string;
}

export interface RoomPreset {
  id: string;
  name: string;
  description: string;
  front: boolean;
  surround: boolean;
  subwoofer: boolean;
  zoneScale: number;
  eqProfile: string;
}

export interface RoomRecommendation {
  title: string;
  subtitle: string;
  badge: string;
  presetId: string;
}

export interface RoomConfig {
  id: RoomId;
  name: string;
  shortName: string;
  headlineLines: string[];
  description: string;
  seoTitle: string;
  seoDescription: string;
  acousticRequirements: string[];
  installationNotes: string[];
  faqs: { question: string; answer: string }[];
  image: string;
  ambientGlow: string;
  zoneCenter: { x: number; y: number };
  zoneSize: { rx: number; ry: number };
  sweetSpotLabel: string;
  coverageDb: string;
  speakers: SpeakerNode[];
  presets: RoomPreset[];
  recommendations: RoomRecommendation[];
}

export const ROOM_ORDER: RoomId[] = [
  "living-room",
  "home-cinema",
  "bedroom",
  "kitchen-dining",
];

export const ROOMS: Record<RoomId, RoomConfig> = {
  "living-room": {
    id: "living-room",
    name: "Living Room",
    shortName: "Living Room",
    headlineLines: ["Your Home.", "Your Sound.", "Your Experience."],
    description:
      "Discover how perfectly designed audio transforms the way you experience everyday living.",
    seoTitle: "Living Room Home Audio Solutions | AudioSphere",
    seoDescription:
      "Explore sunlit living room audio systems, floorstanding speakers, and room calibration for Tirupur and Coimbatore homes.",
    acousticRequirements: [
      "Wide horizontal dispersion to cover open-plan seating and dining areas evenly",
      "Reflection control for floor-to-ceiling daylight glass and stone feature walls",
      "Force-cancelling subwoofer isolation for natural oak and marble flooring",
    ],
    installationNotes: [
      "Speaker toe-in angled toward the primary sectional sweet spot",
      "Concealed floor or baseboard conduits for clean visual lines",
      "Multi-point Dirac calibration balancing stereo and social listening modes",
    ],
    faqs: [
      {
        question: "What speaker setup works best for an open-plan living room?",
        answer:
          "A pair of architectural floorstanding towers paired with a compact force-cancelling subwoofer delivers effortless clarity, with optional ceiling or rear surrounds for cinema evenings.",
      },
    ],
    image: "/images/rooms/living-room.jpg",
    ambientGlow:
      "radial-gradient(circle at 22% 18%, rgba(255, 244, 214, 0.34), rgba(198, 155, 80, 0.08) 45%, rgba(247, 245, 240, 0.05) 100%)",
    zoneCenter: { x: 48, y: 74 },
    zoneSize: { rx: 35, ry: 12 },
    sweetSpotLabel: "Sunlit Lounge Zone",
    coverageDb: "76 dB Warm",
    speakers: [
      {
        id: "liv-front-l",
        label: "Tower Left",
        category: "front",
        driverType: "tower",
        model: "AudioSphere Monolith T3",
        power: "280W Tri-Amp",
        frequency: "28 Hz – 32 kHz",
        dispersion: "135° Ribbon",
        x: 50.8,
        y: 56,
        mapX: 28,
        mapY: 25,
        description:
          "Champagne-anodized & walnut architectural tower with dual Kevlar woofers and planar ribbon tweeter.",
      },
      {
        id: "liv-front-r",
        label: "Tower Right",
        category: "front",
        driverType: "tower",
        model: "AudioSphere Monolith T3",
        power: "280W Tri-Amp",
        frequency: "28 Hz – 32 kHz",
        dispersion: "135° Ribbon",
        x: 84.5,
        y: 55,
        mapX: 72,
        mapY: 25,
        description:
          "Time-aligned stereo partner engineered to counter sunlit glass reflections in open-plan living rooms.",
      },
      {
        id: "liv-surr-l",
        label: "Ceiling Left",
        category: "surround",
        driverType: "bookshelf",
        model: "AudioSphere Aura M2",
        power: "160W Class-D",
        frequency: "48 Hz – 26 kHz",
        dispersion: "140° Wide",
        x: 55.5,
        y: 17,
        mapX: 18,
        mapY: 74,
        description:
          "Architectural ceiling surround channel creating seamless 360° musical immersion.",
      },
      {
        id: "liv-surr-r",
        label: "Lounge Right",
        category: "surround",
        driverType: "bookshelf",
        model: "AudioSphere Aura M2",
        power: "160W Class-D",
        frequency: "48 Hz – 26 kHz",
        dispersion: "140° Wide",
        x: 73,
        y: 72,
        mapX: 82,
        mapY: 74,
        description:
          "Wireless low-latency rear surround module with concealed cable routing.",
      },
      {
        id: "liv-sub",
        label: "Force Subwoofer",
        category: "subwoofer",
        driverType: "subwoofer",
        model: "AudioSphere Force 12",
        power: "650W DSP",
        frequency: "19 Hz – 110 Hz",
        dispersion: "Omnidirectional",
        x: 77.5,
        y: 63.5,
        mapX: 56,
        mapY: 32,
        description:
          "Dual-opposed force-cancelling subwoofer eliminating cabinet resonance on oak floors.",
      },
    ],
    presets: [
      {
        id: "morning-lounge",
        name: "Morning Lounge",
        description: "Warm, airy acoustic stage for sunlit coffee and vinyl.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.0,
        eqProfile: "Warm Daylight",
      },
      {
        id: "audiophile-stereo",
        name: "Audiophile Stereo",
        description: "Pure 2.1 reference imaging for hi-res lossless.",
        front: true,
        surround: false,
        subwoofer: true,
        zoneScale: 0.94,
        eqProfile: "Reference Flat",
      },
      {
        id: "social-wide",
        name: "Social Gathering",
        description: "Uniform 360° dispersion across the entire open-plan floor.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.15,
        eqProfile: "Wide Stage +2dB",
      },
    ],
    recommendations: [
      {
        title: "Glass-Wall Reflection Tuning",
        subtitle:
          "Active DSP smooths early reflections from floor-to-ceiling daylight windows.",
        badge: "Acoustic AI",
        presetId: "morning-lounge",
      },
      {
        title: "Full-Floor Entertaining",
        subtitle:
          "Unlocks all 5 channels for even SPL coverage from sofa to terrace.",
        badge: "Entertaining",
        presetId: "social-wide",
      },
    ],
  },

  "home-cinema": {
    id: "home-cinema",
    name: "Home Cinema",
    shortName: "Home Cinema",
    headlineLines: ["Balanced Light.", "Pure Cinema.", "Zero Compromise."],
    description:
      "Dedicated architectural cinema with warm travertine acoustics and Dolby Atmos precision.",
    seoTitle: "Home Cinema & Dolby Atmos Room Solutions | AudioSphere",
    seoDescription:
      "Design a calibrated Dolby Atmos home cinema with architectural acoustic walls and dual subwoofers in Tirupur and Coimbatore.",
    acousticRequirements: [
      "Constant-directivity front LCR channels for pinpoint dialogue intelligibility",
      "Overhead and side surround Atmos placement covering tiered seating rows",
      "Phase-locked dual subwoofers to eliminate standing-wave bass peaks",
    ],
    installationNotes: [
      "Acoustic wood-slat and fabric wall treatment integration",
      "Pre-wired conduit paths for front LCR, surrounds, and ceiling Atmos",
      "One-touch scene linking projector, cove lighting, and THX reference level",
    ],
    faqs: [
      {
        question: "Can a home cinema stay bright and welcoming instead of pitch black?",
        answer:
          "Yes. Using warm travertine acoustic panels and controllable architectural cove lighting keeps the room inviting before the film begins.",
      },
    ],
    image: "/images/rooms/home-cinema.jpg",
    ambientGlow:
      "radial-gradient(circle at 50% 25%, rgba(255, 240, 210, 0.25), rgba(198, 155, 80, 0.08) 50%, transparent 100%)",
    zoneCenter: { x: 50, y: 72 },
    zoneSize: { rx: 36, ry: 12 },
    sweetSpotLabel: "Dolby Atmos Sweet Spot",
    coverageDb: "92 dB Reference",
    speakers: [
      {
        id: "cin-front-l",
        label: "LCR Left",
        category: "front",
        driverType: "inwall",
        model: "AudioSphere Cinema Pro L",
        power: "400W Bi-Amp",
        frequency: "35 Hz – 30 kHz",
        dispersion: "90° Controlled",
        x: 53.2,
        y: 41.5,
        mapX: 24,
        mapY: 22,
        description:
          "Architectural oak-slat cinema array delivering pinpoint dialogue and effortless dynamic range.",
      },
      {
        id: "cin-front-r",
        label: "LCR Right",
        category: "front",
        driverType: "inwall",
        model: "AudioSphere Cinema Pro R",
        power: "400W Bi-Amp",
        frequency: "35 Hz – 30 kHz",
        dispersion: "90° Controlled",
        x: 79.2,
        y: 48.5,
        mapX: 76,
        mapY: 22,
        description:
          "Constant-directivity waveguide speaker matched to travertine acoustic walls.",
      },
      {
        id: "cin-surr-l",
        label: "Atmos Side L",
        category: "surround",
        driverType: "inwall",
        model: "AudioSphere Atmos S4",
        power: "200W Class-D",
        frequency: "55 Hz – 26 kHz",
        dispersion: "140° Coaxial",
        x: 21.5,
        y: 38.5,
        mapX: 16,
        mapY: 64,
        description:
          "Coaxial surround & height-array module placing overhead effects with lifelike realism.",
      },
      {
        id: "cin-surr-r",
        label: "Atmos Side Mid",
        category: "surround",
        driverType: "inwall",
        model: "AudioSphere Atmos S4",
        power: "200W Class-D",
        frequency: "55 Hz – 26 kHz",
        dispersion: "140° Coaxial",
        x: 38.8,
        y: 41,
        mapX: 84,
        mapY: 64,
        description:
          "Precision-angled surround array calibrated for both tiered lounger rows.",
      },
      {
        id: "cin-sub",
        label: "Dual LFE Sub",
        category: "subwoofer",
        driverType: "subwoofer",
        model: "AudioSphere Abyss Dual 15",
        power: "1200W RMS",
        frequency: "14 Hz – 95 Hz",
        dispersion: "Phase-Locked Dual",
        x: 48.5,
        y: 56,
        mapX: 30,
        mapY: 32,
        description:
          "Infrasonic dual-subwoofer system pressurizing the room down to 14 Hz.",
      },
    ],
    presets: [
      {
        id: "imax-reference",
        name: "THX Reference",
        description: "Full 7.2.4 Atmos calibration with maximum dynamic headroom.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.08,
        eqProfile: "Dolby Atmos Ref",
      },
      {
        id: "dialogue-boost",
        name: "Director's Dialogue",
        description: "Prioritizes vocal intelligibility during complex mixes.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 0.96,
        eqProfile: "Center +3.5dB",
      },
      {
        id: "concert-hall",
        name: "Live Concert",
        description: "Expands surround hall ambience for live performances.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.15,
        eqProfile: "Hall Reverb +2dB",
      },
    ],
    recommendations: [
      {
        title: "Dual-Row Seat Calibration",
        subtitle:
          "Applies 18ms delay alignment so both tiered seating rows share the exact Atmos sweet spot.",
        badge: "THX Certified",
        presetId: "imax-reference",
      },
      {
        title: "Evening LFE Contour",
        subtitle:
          "Keeps dialogue crisp while smoothing sub-20Hz peaks after hours.",
        badge: "Smart Limit",
        presetId: "dialogue-boost",
      },
    ],
  },

  bedroom: {
    id: "bedroom",
    name: "Bedroom",
    shortName: "Bedroom",
    headlineLines: ["Relax. Unwind.", "Feel Every Beat."],
    description:
      "Create a serene, sunlit audio sanctuary tailored to your personal space.",
    seoTitle: "Bedroom Audio & Serene Sound Solutions | AudioSphere",
    seoDescription:
      "Discreet architectural bedroom speakers and whisper-quiet subwoofer calibration for serene residential spaces.",
    acousticRequirements: [
      "Near-field vocal clarity that stays rich at low evening listening levels",
      "Zero-booming sealed subwoofer tuning to avoid wall transfer",
      "Seamless integration with sheer curtains and bedside lighting scenes",
    ],
    installationNotes: [
      "Credenza or flush wall-mount speaker positioning flanking the bed",
      "Night-contour EQ preset programmed onto bedside keypads",
    ],
    faqs: [
      {
        question: "Will a bedroom subwoofer disturb adjacent rooms?",
        answer:
          "Our compact sealed Sub Zero 8 and night-contour DSP maintain warm low-end presence at low volume without structural floor vibration.",
      },
    ],
    image: "/images/rooms/bedroom.jpg",
    ambientGlow:
      "radial-gradient(circle at 75% 24%, rgba(255, 246, 224, 0.35), rgba(198, 155, 80, 0.08) 50%, transparent 100%)",
    zoneCenter: { x: 50, y: 74 },
    zoneSize: { rx: 32, ry: 11 },
    sweetSpotLabel: "Sanctuary Acoustic Halo",
    coverageDb: "66 dB Serene",
    speakers: [
      {
        id: "bed-front-l",
        label: "Front Left",
        category: "front",
        driverType: "bookshelf",
        model: "AudioSphere Aura M1",
        power: "140W Class-D",
        frequency: "42 Hz – 28 kHz",
        dispersion: "120° Silk Dome",
        x: 53.2,
        y: 55,
        mapX: 25,
        mapY: 28,
        description:
          "Near-field architectural monitor tuned for intimate vocal clarity and warm low-volume presence.",
      },
      {
        id: "bed-front-r",
        label: "Front Right",
        category: "front",
        driverType: "bookshelf",
        model: "AudioSphere Aura M1",
        power: "140W Class-D",
        frequency: "42 Hz – 28 kHz",
        dispersion: "120° Silk Dome",
        x: 84.5,
        y: 55,
        mapX: 75,
        mapY: 28,
        description:
          "Phase-aligned partner monitor creating a wide, floating phantom center stage across the bed.",
      },
      {
        id: "bed-surr-l",
        label: "Ambient Left",
        category: "surround",
        driverType: "inwall",
        model: "AudioSphere Flush S2",
        power: "90W Bi-Amp",
        frequency: "65 Hz – 24 kHz",
        dispersion: "150° Waveguide",
        x: 41.5,
        y: 18,
        mapX: 20,
        mapY: 70,
        description:
          "Flush-mounted side acoustic diffuser enveloping the room in gentle spatial soundscapes.",
      },
      {
        id: "bed-surr-r",
        label: "Ambient Right",
        category: "surround",
        driverType: "inwall",
        model: "AudioSphere Flush S2",
        power: "90W Bi-Amp",
        frequency: "65 Hz – 24 kHz",
        dispersion: "150° Waveguide",
        x: 74,
        y: 18,
        mapX: 80,
        mapY: 70,
        description:
          "Balanced rear-side fill with automatic room-boundary EQ compensation.",
      },
      {
        id: "bed-sub",
        label: "Corner Subwoofer",
        category: "subwoofer",
        driverType: "subwoofer",
        model: "AudioSphere Sub Zero 8",
        power: "350W Sealed",
        frequency: "24 Hz – 120 Hz",
        dispersion: "360° Down-Firing",
        x: 38.8,
        y: 67,
        mapX: 22,
        mapY: 46,
        description:
          "Ivory-and-brass sealed-enclosure subwoofer delivering tactile bass at whisper volumes.",
      },
    ],
    presets: [
      {
        id: "serene-night",
        name: "Serene Acoustic",
        description: "Warm vocal focus with gentle low-frequency contour.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1,
        eqProfile: "Warm +2dB @ 120Hz",
      },
      {
        id: "spatial-sleep",
        name: "Spatial Rest",
        description: "360° enveloping ambient soundscape with soft roll-off.",
        front: true,
        surround: true,
        subwoofer: false,
        zoneScale: 1.12,
        eqProfile: "Airy -4dB Sub",
      },
      {
        id: "morning-clarity",
        name: "Morning Clarity",
        description: "Crisp acoustic presence for morning playlists.",
        front: true,
        surround: false,
        subwoofer: false,
        zoneScale: 0.85,
        eqProfile: "Vocal +3dB @ 2kHz",
      },
    ],
    recommendations: [
      {
        title: "Whisper-Level Contour",
        subtitle:
          "Engages dynamic loudness so bass stays rich at 45 dB without disturbing adjacent rooms.",
        badge: "Recommended",
        presetId: "serene-night",
      },
      {
        title: "Morning Sunlight Scene",
        subtitle:
          "Pairs crisp Front channel clarity with automated sheer curtain opening.",
        badge: "Wellness",
        presetId: "morning-clarity",
      },
    ],
  },

  "kitchen-dining": {
    id: "kitchen-dining",
    name: "Kitchen & Dining",
    shortName: "Kitchen & Dining",
    headlineLines: ["Gather. Dine.", "Elevate Every Moment."],
    description:
      "Invisible architectural sound that flows seamlessly from travertine island to dining table.",
    seoTitle: "Kitchen & Dining Architectural Audio | AudioSphere",
    seoDescription:
      "Invisible flush-mount ceiling speakers and toe-kick subwoofers for sunlit kitchens and dining spaces.",
    acousticRequirements: [
      "160° wide conical ceiling dispersion for uniform background music",
      "High-frequency smoothing calibrated for stone, marble, and glass surfaces",
      "Moisture-sealed drivers suited for open kitchen environments",
    ],
    installationNotes: [
      "Zero-bezel paintable ceiling speakers aligned with pendant lighting grid",
      "Concealed toe-kick bandpass subwoofer inside kitchen cabinetry",
    ],
    faqs: [
      {
        question: "Can kitchen ceiling speakers sync with the living room?",
        answer:
          "Yes. Both zones link with sub-10ms synchronization so music flows evenly during family gatherings.",
      },
    ],
    image: "/images/rooms/kitchen-dining.jpg",
    ambientGlow:
      "radial-gradient(circle at 30% 20%, rgba(255, 246, 224, 0.3), rgba(131, 169, 181, 0.08) 55%, transparent 100%)",
    zoneCenter: { x: 50, y: 74 },
    zoneSize: { rx: 34, ry: 11 },
    sweetSpotLabel: "Island & Dining Canopy",
    coverageDb: "72 dB Ambient",
    speakers: [
      {
        id: "kit-front-l",
        label: "Ceiling Zone L",
        category: "front",
        driverType: "inwall",
        model: "AudioSphere Arch C8",
        power: "120W Coaxial",
        frequency: "46 Hz – 25 kHz",
        dispersion: "160° Conical",
        x: 27.2,
        y: 6,
        mapX: 28,
        mapY: 30,
        description:
          "Paintable zero-bezel architectural ceiling speaker engineered for sunlit open-plan acoustics.",
      },
      {
        id: "kit-front-r",
        label: "Ceiling Zone R",
        category: "front",
        driverType: "inwall",
        model: "AudioSphere Arch C8",
        power: "120W Coaxial",
        frequency: "46 Hz – 25 kHz",
        dispersion: "160° Conical",
        x: 63.5,
        y: 15,
        mapX: 72,
        mapY: 30,
        description:
          "Moisture-sealed architectural driver delivering warm background jazz over the dining table.",
      },
      {
        id: "kit-surr-l",
        label: "In-Wall Left",
        category: "surround",
        driverType: "inwall",
        model: "AudioSphere Arch C6",
        power: "90W Coaxial",
        frequency: "58 Hz – 24 kHz",
        dispersion: "155° Wide",
        x: 6.5,
        y: 45,
        mapX: 22,
        mapY: 70,
        description:
          "Concealed flush in-wall speaker keeping music balanced across the dining table.",
      },
      {
        id: "kit-surr-r",
        label: "Ceiling Dining",
        category: "surround",
        driverType: "inwall",
        model: "AudioSphere Arch C6",
        power: "90W Coaxial",
        frequency: "58 Hz – 24 kHz",
        dispersion: "155° Wide",
        x: 27.8,
        y: 25.5,
        mapX: 78,
        mapY: 70,
        description:
          "Synchronized multi-zone speaker eliminating hot-spots near honed travertine surfaces.",
      },
      {
        id: "kit-sub",
        label: "In-Cabinet Sub",
        category: "subwoofer",
        driverType: "subwoofer",
        model: "AudioSphere Plinth Sub 10",
        power: "300W Bandpass",
        frequency: "28 Hz – 115 Hz",
        dispersion: "Slot-Ported",
        x: 69,
        y: 72,
        mapX: 68,
        mapY: 48,
        description:
          "Concealed toe-kick bandpass subwoofer adding effortless warmth without floor clutter.",
      },
    ],
    presets: [
      {
        id: "sunday-brunch",
        name: "Sunday Brunch",
        description: "Crisp acoustic brightness for sunlit morning playlists.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.04,
        eqProfile: "Bright Acoustic",
      },
      {
        id: "dinner-lounge",
        name: "Dinner Lounge",
        description: "Balanced conversational clarity across island and table.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.0,
        eqProfile: "Warm Jazz EQ",
      },
      {
        id: "cocktail-evening",
        name: "Hosting Mode",
        description: "Deep plinth bass and full-room energy for entertaining.",
        front: true,
        surround: true,
        subwoofer: true,
        zoneScale: 1.15,
        eqProfile: "Hosting +3dB Bass",
      },
    ],
    recommendations: [
      {
        title: "Travertine Surface Tuning",
        subtitle:
          "Calibrates high-frequency dispersion to stay silky against stone countertops.",
        badge: "Architectural",
        presetId: "sunday-brunch",
      },
      {
        title: "Multi-Zone Sync Ready",
        subtitle:
          "Link Kitchen & Dining seamlessly with Living Room for open-house entertaining.",
        badge: "Whole Home",
        presetId: "cocktail-evening",
      },
    ],
  },
};
