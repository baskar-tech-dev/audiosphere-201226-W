import { DriverModelType, RoomId } from "./rooms";

export type ProductCategorySlug =
  | "floorstanding-speakers"
  | "bookshelf-speakers"
  | "subwoofers"
  | "av-receivers"
  | "soundbars"
  | "ceiling-speakers"
  | "surround-sound-systems";

export interface ProductItem {
  slug: string;
  name: string;
  manufacturer: string;
  categorySlug: ProductCategorySlug;
  driverType: DriverModelType;
  power: string;
  frequency: string;
  dispersion: string;
  dolbyAtmos: boolean;
  summary: string;
  image: string;
  compatibleRooms: RoomId[];
  highlights: string[];
}

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  image: string;
  driverType: DriverModelType;
  comparisonNote: string;
  products: ProductItem[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "floorstanding-speakers",
    name: "Floorstanding Speakers",
    shortLabel: "Floorstanding",
    seoTitle: "Floorstanding Speakers for Luxury Homes | AudioSphere",
    seoDescription:
      "Explore architectural floorstanding speakers engineered for open-plan living rooms and reference stereo listening in Tirupur and Coimbatore.",
    intro:
      "Full-range architectural towers engineered to anchor sunlit living rooms with effortless dynamic headroom and wide horizontal dispersion.",
    image: "/images/rooms/living-room.jpg",
    driverType: "tower",
    comparisonNote:
      "Best suited for medium-to-large open living rooms where full-range bass and sculptural presence are desired.",
    products: [
      {
        slug: "monolith-t3",
        name: "AudioSphere Monolith T3",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "floorstanding-speakers",
        driverType: "tower",
        power: "280W Tri-Amp",
        frequency: "28 Hz – 32 kHz",
        dispersion: "135° Planar Ribbon",
        dolbyAtmos: true,
        summary:
          "Champagne-anodized & walnut floorstanding tower with dual Kevlar woofers and active room-boundary DSP.",
        image: "/images/rooms/living-room.jpg",
        compatibleRooms: ["living-room", "home-cinema"],
        highlights: [
          "Planar ribbon tweeter for airy high-frequency detail",
          "Dual low-resonance woofers tuned for hardwood & stone floors",
          "Integrates seamlessly into 2.1 stereo or Dolby Atmos front L/R",
        ],
      },
    ],
  },
  {
    slug: "bookshelf-speakers",
    name: "Bookshelf Speakers",
    shortLabel: "Bookshelf",
    seoTitle: "Architectural Bookshelf Speakers | AudioSphere",
    seoDescription:
      "Compact high-clarity bookshelf speakers designed for bedrooms, studies, and near-field residential listening.",
    intro:
      "Compact acoustic monitors crafted in natural oak and matte ivory for intimate bedrooms, reading lounges, and versatile stereo pairs.",
    image: "/images/rooms/bedroom.jpg",
    driverType: "bookshelf",
    comparisonNote:
      "Ideal for bedrooms and compact lounges where balanced vocal presence at low-to-moderate volumes matters most.",
    products: [
      {
        slug: "aura-m1",
        name: "AudioSphere Aura M1",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "bookshelf-speakers",
        driverType: "bookshelf",
        power: "140W Class-D",
        frequency: "42 Hz – 28 kHz",
        dispersion: "120° Silk Dome",
        dolbyAtmos: false,
        summary:
          "Near-field architectural monitor tuned for intimate vocal clarity and warm low-volume presence.",
        image: "/images/rooms/bedroom.jpg",
        compatibleRooms: ["bedroom", "living-room"],
        highlights: [
          "Silk dome tweeter with smooth off-axis dispersion",
          "Night-contour DSP preserves warmth at whisper levels",
          "Credenza, stand, or wall-bracket placement flexibility",
        ],
      },
      {
        slug: "aura-m2",
        name: "AudioSphere Aura M2",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "bookshelf-speakers",
        driverType: "bookshelf",
        power: "160W Class-D",
        frequency: "48 Hz – 26 kHz",
        dispersion: "140° Wide",
        dolbyAtmos: true,
        summary:
          "High-output compact monitor built for stereo listening or rear surround duties in open-plan rooms.",
        image: "/images/rooms/living-room.jpg",
        compatibleRooms: ["living-room", "bedroom"],
        highlights: [
          "Low-latency wireless surround pairing support",
          "Phase-matched to Monolith T3 front towers",
        ],
      },
    ],
  },
  {
    slug: "subwoofers",
    name: "Subwoofers",
    shortLabel: "Subwoofers",
    seoTitle: "Architectural & Cinema Subwoofers | AudioSphere",
    seoDescription:
      "Discover sealed, force-cancelling, and dual LFE subwoofers calibrated for clean, room-filling low frequencies.",
    intro:
      "Precision low-frequency foundations engineered to pressurize cinema rooms or blend invisibly into serene bedrooms and kitchens.",
    image: "/images/rooms/home-cinema.jpg",
    driverType: "subwoofer",
    comparisonNote:
      "Choose sealed compact enclosures for bedrooms, force-cancelling for hardwood living rooms, and dual LFE for dedicated cinemas.",
    products: [
      {
        slug: "force-12",
        name: "AudioSphere Force 12",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "subwoofers",
        driverType: "subwoofer",
        power: "650W DSP",
        frequency: "19 Hz – 110 Hz",
        dispersion: "Omnidirectional",
        dolbyAtmos: true,
        summary:
          "Dual-opposed force-cancelling subwoofer eliminating cabinet vibration on natural oak floors.",
        image: "/images/rooms/living-room.jpg",
        compatibleRooms: ["living-room", "home-cinema"],
        highlights: [
          "Force-cancelling architecture eliminates floor rattle",
          "Room-boundary DSP crossover integration",
        ],
      },
      {
        slug: "sub-zero-8",
        name: "AudioSphere Sub Zero 8",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "subwoofers",
        driverType: "subwoofer",
        power: "350W Sealed",
        frequency: "24 Hz – 120 Hz",
        dispersion: "360° Down-Firing",
        dolbyAtmos: false,
        summary:
          "Compact ivory-and-brass sealed subwoofer delivering controlled bass at whisper volumes.",
        image: "/images/rooms/bedroom.jpg",
        compatibleRooms: ["bedroom", "kitchen-dining"],
        highlights: [
          "Zero port turbulence for quiet bedroom spaces",
          "Compact footprint fits beside credenzas",
        ],
      },
      {
        slug: "abyss-dual-15",
        name: "AudioSphere Abyss Dual 15",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "subwoofers",
        driverType: "subwoofer",
        power: "1200W RMS",
        frequency: "14 Hz – 95 Hz",
        dispersion: "Phase-Locked Dual",
        dolbyAtmos: true,
        summary:
          "Dedicated home cinema subwoofer system engineered for infrasonic LFE impact.",
        image: "/images/rooms/home-cinema.jpg",
        compatibleRooms: ["home-cinema"],
        highlights: [
          "14 Hz extension for reference cinema LFE tracks",
          "Phase-locked dual placement smoothing multi-row bass",
        ],
      },
    ],
  },
  {
    slug: "av-receivers",
    name: "AV Receivers",
    shortLabel: "AV Receivers",
    seoTitle: "AV Receivers & Multi-Room Amplification | AudioSphere",
    seoDescription:
      "Explore multi-channel AV receivers and Dirac-calibrated amplification for Dolby Atmos home cinemas and multi-room audio.",
    intro:
      "The calibration and processing core behind multi-channel Dolby Atmos cinemas, lossless streaming, and whole-home zone routing.",
    image: "/images/rooms/home-cinema.jpg",
    driverType: "subwoofer",
    comparisonNote:
      "Essential for multi-channel surround setups, multi-zone audio distribution, and room-correction calibration.",
    products: [
      {
        slug: "core-av9",
        name: "AudioSphere Core AV9",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "av-receivers",
        driverType: "subwoofer",
        power: "9 × 160W Class-AB/D",
        frequency: "10 Hz – 40 kHz",
        dispersion: "9.2.4 Processing",
        dolbyAtmos: true,
        summary:
          "Multi-channel architectural AV processor and amplifier supporting Dolby Atmos, Dirac room calibration, and multi-room sync.",
        image: "/images/rooms/home-cinema.jpg",
        compatibleRooms: ["home-cinema", "living-room"],
        highlights: [
          "Supports up to 9.2.4 Dolby Atmos configurations",
          "Multi-point Dirac acoustic room correction",
          "AirPlay 2, HDMI eARC, and Control4 / KNX integration",
        ],
      },
    ],
  },
  {
    slug: "soundbars",
    name: "Soundbars",
    shortLabel: "Soundbars",
    seoTitle: "Architectural Soundbars for Modern Interiors | AudioSphere",
    seoDescription:
      "Sleek architectural soundbars crafted for minimalist living rooms and bedrooms without exposed wiring.",
    intro:
      "Minimalist acoustic bars engineered for clean media walls where discrete dialogue clarity and effortless TV integration are priorities.",
    image: "/images/rooms/living-room.jpg",
    driverType: "inwall",
    comparisonNote:
      "Ideal for minimalist bedrooms and secondary TV lounges where floorstanding towers are not planned.",
    products: [
      {
        slug: "linear-bar-s1",
        name: "AudioSphere Linear S1",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "soundbars",
        driverType: "inwall",
        power: "220W Multi-Amp",
        frequency: "48 Hz – 26 kHz",
        dispersion: "150° Beam-Steered",
        dolbyAtmos: true,
        summary:
          "Low-profile brushed champagne architectural soundbar with dedicated center dialogue array and wireless sub pairing.",
        image: "/images/rooms/living-room.jpg",
        compatibleRooms: ["living-room", "bedroom"],
        highlights: [
          "Dedicated center vocal waveguide for crisp dialogue",
          "Dolby Atmos virtual & wireless surround expansion",
        ],
      },
    ],
  },
  {
    slug: "ceiling-speakers",
    name: "Ceiling Speakers",
    shortLabel: "Ceiling Speakers",
    seoTitle: "In-Ceiling & Architectural Speakers | AudioSphere",
    seoDescription:
      "Zero-bezel paintable ceiling speakers for kitchens, dining rooms, and Dolby Atmos overhead height channels.",
    intro:
      "Flush-mount, paintable coaxial speakers designed to disappear into bright plaster ceilings while filling open spaces evenly.",
    image: "/images/rooms/kitchen-dining.jpg",
    driverType: "inwall",
    comparisonNote:
      "Perfect for kitchens, dining spaces, corridors, and overhead Dolby Atmos height channels.",
    products: [
      {
        slug: "arch-c8",
        name: "AudioSphere Arch C8",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "ceiling-speakers",
        driverType: "inwall",
        power: "120W Coaxial",
        frequency: "46 Hz – 25 kHz",
        dispersion: "160° Conical",
        dolbyAtmos: true,
        summary:
          "Paintable zero-bezel architectural ceiling speaker engineered for sunlit open-plan acoustics.",
        image: "/images/rooms/kitchen-dining.jpg",
        compatibleRooms: ["kitchen-dining", "living-room", "home-cinema"],
        highlights: [
          "160° wide conical dispersion eliminates ceiling hot-spots",
          "Moisture-sealed assembly suited for kitchen environments",
        ],
      },
      {
        slug: "arch-c6",
        name: "AudioSphere Arch C6",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "ceiling-speakers",
        driverType: "inwall",
        power: "90W Coaxial",
        frequency: "58 Hz – 24 kHz",
        dispersion: "155° Wide",
        dolbyAtmos: true,
        summary:
          "Compact architectural fill speaker for synchronized island, dining, and ambient zones.",
        image: "/images/rooms/kitchen-dining.jpg",
        compatibleRooms: ["kitchen-dining", "bedroom"],
        highlights: [
          "Color-matched magnetic grille sits flush with plaster",
          "Balanced tonal match to Arch C8",
        ],
      },
    ],
  },
  {
    slug: "surround-sound-systems",
    name: "Surround Sound Systems",
    shortLabel: "Surround Systems",
    seoTitle: "Dolby Atmos & Surround Sound Systems | AudioSphere",
    seoDescription:
      "Complete 5.1 and 7.2.4 Dolby Atmos surround sound systems calibrated for dedicated home cinemas and media rooms.",
    intro:
      "Cohesive multi-channel LCR, surround, height, and dual-subwoofer packages tuned as one unified spatial instrument.",
    image: "/images/rooms/home-cinema.jpg",
    driverType: "inwall",
    comparisonNote:
      "Designed for dedicated home cinemas and media lounges seeking enveloping 3D object-based audio.",
    products: [
      {
        slug: "cinema-pro-lcr",
        name: "AudioSphere Cinema Pro System",
        manufacturer: "AudioSphere Acoustics",
        categorySlug: "surround-sound-systems",
        driverType: "inwall",
        power: "400W Bi-Amp LCR",
        frequency: "35 Hz – 30 kHz",
        dispersion: "90° Controlled",
        dolbyAtmos: true,
        summary:
          "Complete architectural cinema array pairing front LCR channels, coaxial Atmos surrounds, and dual LFE subwoofers.",
        image: "/images/rooms/home-cinema.jpg",
        compatibleRooms: ["home-cinema"],
        highlights: [
          "Constant-directivity waveguides prevent side-wall smear",
          "Calibrated for multi-row tiered cinema seating",
        ],
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}

export function getProductBySlugs(
  categorySlug: string,
  productSlug: string
): { category: ProductCategory; product: ProductItem } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  const product = category.products.find((p) => p.slug === productSlug);
  if (!product) return undefined;
  return { category, product };
}
