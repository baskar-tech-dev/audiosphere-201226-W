import { RoomId } from "./rooms";
import { ProductCategorySlug } from "./products";

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationPageConfig {
  slug: string;
  city: "Tirupur" | "Coimbatore";
  serviceFocus: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  heroImage: string;
  highlightsTitle: string;
  highlights: { title: string; detail: string }[];
  recommendedRooms: RoomId[];
  recommendedCategories: ProductCategorySlug[];
  faqs: LocationFaq[];
}

export const LOCATION_PAGES: Record<string, LocationPageConfig> = {
  "home-audio-tirupur": {
    slug: "home-audio-tirupur",
    city: "Tirupur",
    serviceFocus: "Whole-Home Audio & Architectural Sound",
    seoTitle: "Home Audio Systems in Tirupur | AudioSphere",
    metaDescription:
      "Explore luxury home audio systems, multi-room sound, and architectural speaker integration in Tirupur with AudioSphere.",
    h1: "Bringing Better Sound to Tirupur.",
    intro:
      "Thoughtfully calibrated residential audio systems for modern villas, duplex residences, and sunlit living spaces across Tirupur.",
    heroImage: "/images/rooms/living-room.jpg",
    highlightsTitle: "Tailored for Tirupur Residences",
    highlights: [
      {
        title: "Open-Plan Villa Acoustics",
        detail:
          "Double-height living halls and granite or Italian marble floors are acoustically mapped so music stays warm without harsh echo.",
      },
      {
        title: "Multi-Room Seamless Control",
        detail:
          "Link your living lounge, master bedroom, kitchen, and courtyard terrace with synchronized lossless playback.",
      },
      {
        title: "Concealed Architectural Integration",
        detail:
          "Flush ceiling speakers and minimal floorstanding towers preserve clean interior aesthetics.",
      },
    ],
    recommendedRooms: ["living-room", "bedroom", "kitchen-dining"],
    recommendedCategories: [
      "floorstanding-speakers",
      "ceiling-speakers",
      "bookshelf-speakers",
    ],
    faqs: [
      {
        question:
          "Can AudioSphere design multi-room audio for an existing Tirupur home?",
        answer:
          "Yes. We evaluate your room layout and offer both concealed wired solutions for renovations and low-clutter architectural setups for finished homes.",
      },
      {
        question:
          "How do you handle echo in marble and glass-heavy living rooms?",
        answer:
          "We combine strategic speaker dispersion angles with multi-point Dirac room calibration to tame early reflections.",
      },
    ],
  },

  "home-theatre-tirupur": {
    slug: "home-theatre-tirupur",
    city: "Tirupur",
    serviceFocus: "Private Home Theatre & Dolby Atmos Cinema",
    seoTitle: "Home Theatre Installation in Tirupur | AudioSphere",
    metaDescription:
      "Explore premium home theatre systems, Dolby Atmos calibration, and private cinema design in Tirupur with AudioSphere.",
    h1: "Private Home Theatre Systems in Tirupur.",
    intro:
      "Custom-calibrated Dolby Atmos home cinemas with balanced architectural lighting, multi-row acoustic seating alignment, and concealed LCR arrays.",
    heroImage: "/images/rooms/home-cinema.jpg",
    highlightsTitle: "Cinema Engineering in Tirupur",
    highlights: [
      {
        title: "Dolby Atmos Spatial Calibration",
        detail:
          "Time-aligned front LCR, side surrounds, overhead height channels, and dual subwoofers tuned to every recliner row.",
      },
      {
        title: "Warm Architectural Treatments",
        detail:
          "Acoustic wood slats and fabric wall panels integrate cleanly without turning your home cinema into a harsh dark box.",
      },
      {
        title: "One-Tap Cinema Scenes",
        detail:
          "Coordinate projection, lighting dimmers, and surround modes from a single wall keypad or mobile interface.",
      },
    ],
    recommendedRooms: ["home-cinema", "living-room"],
    recommendedCategories: [
      "surround-sound-systems",
      "subwoofers",
      "av-receivers",
    ],
    faqs: [
      {
        question:
          "What room size is needed for a dedicated home theatre in Tirupur?",
        answer:
          "We calibrate systems for compact media rooms as well as large multi-row villa cinemas, tailoring speaker dispersion and subwoofer placement to your exact dimensions.",
      },
      {
        question:
          "Do you coordinate with interior designers during construction?",
        answer:
          "Yes, we provide conduit routing, speaker cut-out dimensions, and acoustic wall drawings early in your interior build.",
      },
    ],
  },

  "audio-installation-tirupur": {
    slug: "audio-installation-tirupur",
    city: "Tirupur",
    serviceFocus: "Turnkey Acoustic & Audio Installation",
    seoTitle: "Professional Audio Installation in Tirupur | AudioSphere",
    metaDescription:
      "Turnkey residential audio installation, concealed wiring, and Dirac room calibration services in Tirupur by AudioSphere.",
    h1: "Professional Audio Installation in Tirupur.",
    intro:
      "End-to-end acoustic planning, concealed cabling, rack organization, and microphone-verified calibration for Tirupur homes.",
    heroImage: "/images/rooms/kitchen-dining.jpg",
    highlightsTitle: "Our 4-Stage Installation Process",
    highlights: [
      {
        title: "Pre-Wiring & Conduit Blueprints",
        detail:
          "Clean speaker routing plans coordinated with your electrical and false-ceiling teams.",
      },
      {
        title: "Precision Mounting & Rack Dressing",
        detail:
          "Zero exposed cables, ventilated equipment racks, and flush ceiling speaker alignment.",
      },
      {
        title: "Acoustic Measurement & Handover",
        detail:
          "Every channel is phase-checked and calibrated for your primary seating before final handover.",
      },
    ],
    recommendedRooms: ["kitchen-dining", "living-room", "home-cinema"],
    recommendedCategories: [
      "ceiling-speakers",
      "av-receivers",
      "soundbars",
    ],
    faqs: [
      {
        question:
          "When is the best stage to engage AudioSphere for installation in Tirupur?",
        answer:
          "Ideally before false ceiling framing and plastering, though we also execute clean retrofit installations in completed residences.",
      },
    ],
  },

  "home-audio-coimbatore": {
    slug: "home-audio-coimbatore",
    city: "Coimbatore",
    serviceFocus: "Premium Home Audio & Multi-Room Systems",
    seoTitle: "Premium Home Audio & Home Theatre in Coimbatore | AudioSphere",
    metaDescription:
      "Discover luxury home audio systems, architectural speakers, and multi-room sound integration in Coimbatore with AudioSphere.",
    h1: "Experience Premium Audio in Coimbatore.",
    intro:
      "Bespoke residential audio experiences crafted for contemporary apartments, gated villas, and architectural residences across Coimbatore.",
    heroImage: "/images/rooms/living-room.jpg",
    highlightsTitle: "Engineered for Coimbatore Homes",
    highlights: [
      {
        title: "Apartment & Villa Flexibility",
        detail:
          "Controlled bass management and near-field dispersion deliver rich sound without disturbing neighbouring residences.",
      },
      {
        title: "Daylight-First Aesthetic Integration",
        detail:
          "Natural oak, champagne aluminum, and paintable ceiling arrays complement bright modern interiors.",
      },
      {
        title: "Whole-Home Streaming",
        detail:
          "Effortless playback via AirPlay 2, Tidal, Spotify Connect, and architectural wall keypads.",
      },
    ],
    recommendedRooms: ["living-room", "bedroom", "kitchen-dining"],
    recommendedCategories: [
      "floorstanding-speakers",
      "bookshelf-speakers",
      "soundbars",
    ],
    faqs: [
      {
        question:
          "Can AudioSphere calibrate systems for high-rise apartments in Coimbatore?",
        answer:
          "Yes. Our sealed and force-cancelling subwoofers plus night-contour EQ keep bass tight and musical without floor transmission.",
      },
      {
        question: "Can I preview speaker placements before installation?",
        answer:
          "Yes—use our interactive 3D room showroom or book a consultation to review room-specific speaker layouts.",
      },
    ],
  },

  "home-theatre-coimbatore": {
    slug: "home-theatre-coimbatore",
    city: "Coimbatore",
    serviceFocus: "Dolby Atmos Home Cinema Design",
    seoTitle: "Home Theatre & Dolby Atmos Cinema in Coimbatore | AudioSphere",
    metaDescription:
      "Custom home theatre systems, Dolby Atmos surround sound, and acoustic room design in Coimbatore by AudioSphere.",
    h1: "Tailored Home Cinema Solutions in Coimbatore.",
    intro:
      "Immersive multi-channel home cinema environments engineered for crisp dialogue, deep infrasonic bass, and refined architectural comfort.",
    heroImage: "/images/rooms/home-cinema.jpg",
    highlightsTitle: "Coimbatore Cinema Craftsmanship",
    highlights: [
      {
        title: "Reference LCR & Atmos Arrays",
        detail:
          "Constant-directivity cinema speakers ensure every listener hears balanced dialogue and spatial effects.",
      },
      {
        title: "Dual-Subwoofer Room Smoothing",
        detail:
          "Phase-locked dual subwoofers eliminate bass dead zones across tiered seating.",
      },
      {
        title: "Smart Lighting & AV Automation",
        detail:
          "Seamless integration with Lutron, KNX, and Control4 scene controllers.",
      },
    ],
    recommendedRooms: ["home-cinema", "living-room"],
    recommendedCategories: [
      "surround-sound-systems",
      "av-receivers",
      "subwoofers",
    ],
    faqs: [
      {
        question:
          "Does AudioSphere support both living-room media setups and dedicated cinemas in Coimbatore?",
        answer:
          "Yes. We design discreet living-room surround systems as well as dedicated acoustically treated cinema rooms.",
      },
    ],
  },

  "audio-installation-coimbatore": {
    slug: "audio-installation-coimbatore",
    city: "Coimbatore",
    serviceFocus: "Architectural Audio Installation & Calibration",
    seoTitle: "Audio Installation Services in Coimbatore | AudioSphere",
    metaDescription:
      "Professional home audio installation, ceiling speaker integration, and acoustic calibration services in Coimbatore with AudioSphere.",
    h1: "Architectural Audio Installation in Coimbatore.",
    intro:
      "Clean, reliable audio integration from acoustic mapping and concealed cabling to final Dirac room calibration across Coimbatore.",
    heroImage: "/images/rooms/bedroom.jpg",
    highlightsTitle: "Precision Execution Across Every Room",
    highlights: [
      {
        title: "Architect & Interior Coordination",
        detail:
          "Detailed placement drawings and speaker finish matching for seamless visual integration.",
      },
      {
        title: "Invisible Ceiling & Wall Integration",
        detail:
          "Zero-bezel ceiling arrays for dining rooms, bedrooms, and open kitchens.",
      },
      {
        title: "Calibrated Handover & Support",
        detail:
          "Custom listening presets configured for morning ambience, entertaining, and cinema nights.",
      },
    ],
    recommendedRooms: ["bedroom", "kitchen-dining", "living-room"],
    recommendedCategories: [
      "ceiling-speakers",
      "bookshelf-speakers",
      "av-receivers",
    ],
    faqs: [
      {
        question:
          "How long does a residential audio installation take in Coimbatore?",
        answer:
          "Most multi-room and cinema installations are completed across structured pre-wire and 1–2 day final mounting and calibration phases.",
      },
    ],
  },
};

export const LOCATION_SLUGS = Object.keys(LOCATION_PAGES);
