export const HERO_VIDEO_URL =
  'https://github.com/amethochi001-lab/superbike/raw/refs/heads/main/video%20of%20motto2.mp4';

export const ASSETS = {
  machineProfile: '/src/assets/images/machine_profile_studio_1798292181556.jpg',
  chassisDetail: '/src/assets/images/engineering_chassis_detail_1798292182596.jpg',
  aeroWinglet: '/src/assets/images/engineering_aero_winglet_1798292182596.jpg',
  brakingSystem: '/src/assets/images/gallery_braking_system_1798292184017.jpg',
  rearCockpit: '/src/assets/images/gallery_rear_cockpit_1798292184739.jpg',
  circuitDeparture: '/src/assets/images/final_circuit_departure_1798292185524.jpg',
} as const;

export interface HeroChapter {
  id: string;
  start: number;
  end: number;
  label: string;
  caption: string;
}

export const HERO_CHAPTERS: HeroChapter[] = [
  {
    id: 'stance',
    start: 0,
    end: 0.32,
    label: '01 · Presence',
    caption: 'Autoclaved carbon shell with cobalt aero blades piercing wet night air.',
  },
  {
    id: 'profile',
    start: 0.32,
    end: 0.68,
    label: '02 · Architecture',
    caption: 'Exposed titanium trellis chassis wrapped around a forged single-sided swingarm.',
  },
  {
    id: 'rollout',
    start: 0.68,
    end: 1.0,
    label: '03 · Departure',
    caption: 'The rear drive engages as 242 horsepower puts heat straight into the tarmac.',
  },
];

export interface MachineMetric {
  label: string;
  numericValue: number;
  decimals?: number;
  suffix: string;
  note: string;
}

export const MACHINE_METRICS: MachineMetric[] = [
  {
    label: 'Dry Weight',
    numericValue: 162,
    suffix: ' kg',
    note: 'Carbon monocoque & magnesium wheels',
  },
  {
    label: 'Peak Output',
    numericValue: 242,
    suffix: ' hp',
    note: 'Measured at 14,500 rpm (ram-air)',
  },
  {
    label: 'Top Speed',
    numericValue: 348,
    suffix: ' km/h',
    note: 'Electronically delimited track tune',
  },
  {
    label: 'Series Run',
    numericValue: 75,
    suffix: ' units',
    note: 'Hand-assembled & chassis-numbered',
  },
];

export interface EngineeringSystem {
  id: string;
  index: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
}

export const ENGINEERING_SYSTEMS: EngineeringSystem[] = [
  {
    id: 'aerodynamics',
    index: '01',
    title: 'Aerodynamics',
    headline: 'Downforce sculpted around wet-track stability',
    description:
      'Every fairing edge is formed in pre-preg satin carbon and wind-tunnel balanced at 300 km/h. Twin front winglet channels house razor-thin cobalt optical blades while generating front-axle load without destabilizing high-speed turn-in.',
    image: ASSETS.aeroWinglet,
    imageAlt: 'Close-up of matte carbon-fiber aerodynamic winglet with electric cobalt LED blade',
    specs: [
      { label: 'Front Downforce', value: '38 kg @ 290 km/h' },
      { label: 'Body Construction', value: 'Autoclaved T1000 carbon' },
      { label: 'Drag Coefficient', value: '0.29 Cd (tucked rider)' },
      { label: 'Cooling Ducts', value: 'Dual ram-air NACA intakes' },
    ],
  },
  {
    id: 'chassis',
    index: '02',
    title: 'Trellis Chassis',
    headline: 'Exposed titanium rigidity with surgical feedback',
    description:
      'Instead of hiding structural engineering beneath plastic covers, VELOCITY X exposes its hand-welded titanium-alloy trellis frame. Controlled lateral flex keeps mid-corner contact patches composed over uneven curbing.',
    image: ASSETS.chassisDetail,
    imageAlt: 'Macro photograph of exposed raw-welded titanium trellis frame and carbon panels',
    specs: [
      { label: 'Main Frame', value: 'TIG-welded titanium trellis' },
      { label: 'Swingarm', value: 'Single-sided forged billet' },
      { label: 'Exhaust System', value: 'Full raw titanium 4-2-1' },
      { label: 'Wheelbase', value: '1,445 mm' },
    ],
  },
  {
    id: 'braking',
    index: '03',
    title: 'Braking & Forks',
    headline: 'Zero-fade stopping power on every braking marker',
    description:
      'Dual 330 mm floating drilled rotors are clamped by billet radial monobloc calipers paired with semi-active gold anodized USD forks. Damping valves recalculate compression every two milliseconds based on pitch and lean angle.',
    image: ASSETS.brakingSystem,
    imageAlt: 'Forged wheel, floating drilled dual brake rotors, monobloc caliper, and gold USD fork',
    specs: [
      { label: 'Front Rotors', value: 'Dual 330 mm floating steel' },
      { label: 'Calipers', value: 'Radial 4-piston monobloc' },
      { label: 'Front Fork', value: '43 mm electronic USD' },
      { label: 'Wheels', value: 'Forged magnesium 17-inch' },
    ],
  },
  {
    id: 'cockpit',
    index: '04',
    title: 'Rider Cockpit',
    headline: 'Every millimeter tuned to rider focus at speed',
    description:
      'A CNC-milled billet triple clamp bridges narrow clip-on bars over a frameless cobalt-backlit TFT instrument panel. Suede Alcantara bolsters anchor body weight under hard braking while stripping visual noise down to lean, rpm, and gear.',
    image: ASSETS.rearCockpit,
    imageAlt: 'Rider perspective over carbon fuel tank, billet triple clamp, and glowing cobalt TFT cockpit',
    specs: [
      { label: 'Display', value: '5.5" optically bonded TFT' },
      { label: 'Top Yoke', value: '7075-T6 CNC billet aluminum' },
      { label: 'Saddle', value: 'Weather-sealed Alcantara' },
      { label: 'Seat Height', value: '828 mm (adjustable ±10 mm)' },
    ],
  },
];

export type DriveModeKey = 'track' | 'sport' | 'rain';

export interface DriveModeData {
  key: DriveModeKey;
  label: string;
  summary: string;
  horsepower: number;
  torqueNm: number;
  zeroToHundred: string;
  throttleMap: string;
  tractionLevel: string;
  suspension: string;
  /** Normalized RPM points 4k..15k (12 samples) */
  powerCurve: number[];
  torqueCurve: number[];
}

export const RPM_LABELS = [
  '4k',
  '5k',
  '6k',
  '7k',
  '8k',
  '9k',
  '10k',
  '11k',
  '12k',
  '13k',
  '14k',
  '15k',
];

export const DRIVE_MODES: Record<DriveModeKey, DriveModeData> = {
  track: {
    key: 'track',
    label: 'Track',
    summary: 'Unrestricted top-end delivery with razor throttle response and minimal electronic intervention.',
    horsepower: 242,
    torqueNm: 138,
    zeroToHundred: '2.5 s',
    throttleMap: 'Direct 1:1',
    tractionLevel: 'Level 2 (Slip)',
    suspension: 'Race Firm',
    powerCurve: [58, 76, 98, 124, 152, 178, 200, 218, 232, 240, 242, 234],
    torqueCurve: [92, 101, 111, 121, 130, 136, 138, 135, 131, 125, 117, 106],
  },
  sport: {
    key: 'sport',
    label: 'Sport',
    summary: 'Linear midrange surge tuned for fast mountain roads and spirited canyon transitions.',
    horsepower: 215,
    torqueNm: 129,
    zeroToHundred: '2.7 s',
    throttleMap: 'Progressive',
    tractionLevel: 'Level 5 (Balanced)',
    suspension: 'Dynamic Street',
    powerCurve: [54, 71, 90, 113, 138, 161, 180, 195, 207, 214, 215, 206],
    torqueCurve: [88, 96, 104, 113, 121, 127, 129, 126, 122, 115, 108, 98],
  },
  rain: {
    key: 'rain',
    label: 'Rain',
    summary: 'Calm initial torque, softer rear damping, and proactive six-axis cornering stability for wet tarmac.',
    horsepower: 165,
    torqueNm: 106,
    zeroToHundred: '3.2 s',
    throttleMap: 'Soft Wet',
    tractionLevel: 'Level 8 (Maximum)',
    suspension: 'Compliant Wet',
    powerCurve: [46, 59, 73, 90, 108, 124, 138, 149, 158, 164, 165, 156],
    torqueCurve: [72, 79, 86, 93, 99, 104, 106, 103, 99, 93, 86, 78],
  },
};

export interface PerformanceSpecGroup {
  category: string;
  rows: { name: string; value: string }[];
}

export const FULL_SPEC_GROUPS: PerformanceSpecGroup[] = [
  {
    category: 'Powertrain',
    rows: [
      { name: 'Engine Architecture', value: '998 cc inline-four, titanium valves' },
      { name: 'Peak Horsepower', value: '242 hp @ 14,500 rpm (ram-air)' },
      { name: 'Peak Torque', value: '138 Nm @ 10,800 rpm' },
      { name: 'Redline', value: '15,200 rpm' },
      { name: 'Compression Ratio', value: '13.8 : 1' },
      { name: 'Transmission', value: '6-speed cassette, up/down quickshifter' },
    ],
  },
  {
    category: 'Chassis & Geometry',
    rows: [
      { name: 'Frame', value: 'TIG-welded titanium tubular trellis' },
      { name: 'Subframe', value: 'Self-supporting carbon monocoque' },
      { name: 'Rake / Trail', value: '23.8° / 98 mm' },
      { name: 'Wheelbase', value: '1,445 mm' },
      { name: 'Dry Weight', value: '162 kg' },
      { name: 'Weight Distribution', value: '52.5% front / 47.5% rear' },
    ],
  },
  {
    category: 'Suspension & Brakes',
    rows: [
      { name: 'Front Suspension', value: '43 mm electronic USD, 120 mm travel' },
      { name: 'Rear Suspension', value: 'Single-sided progressive link monoshock' },
      { name: 'Front Brakes', value: '2 × 330 mm floating steel discs, radial monobloc' },
      { name: 'Rear Brake', value: '220 mm disc, dual-piston caliper' },
      { name: 'Tires', value: '120/70 ZR17 front · 200/55 ZR17 rear' },
    ],
  },
  {
    category: 'Electronics & Dimensions',
    rows: [
      { name: 'IMU', value: '6-axis cornering traction, slide & wheelie control' },
      { name: 'Launch Control', value: '3-stage track launch calibration' },
      { name: 'Fuel Capacity', value: '17.0 L carbon tank' },
      { name: 'Seat Height', value: '828 mm' },
      { name: 'Base Allocation', value: '$84,500 USD (numbered edition)' },
    ],
  },
];

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  title: string;
  detail: string;
  meta: string;
  layoutClass: string;
}

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'profile',
    src: ASSETS.machineProfile,
    alt: 'VELOCITY X full side profile inside dark concrete pavilion',
    title: 'Lateral Silhouette',
    detail: 'Balanced mass centralized around the exposed trellis core.',
    meta: 'Studio Pavilion · Full Profile',
    layoutClass: 'md:col-span-8 md:row-span-1 aspect-[16/9]',
  },
  {
    id: 'cockpit',
    src: ASSETS.rearCockpit,
    alt: 'Rider cockpit over carbon fuel tank and CNC triple clamp',
    title: 'Cockpit Focus',
    detail: 'Machined billet clamp framing the cobalt night-mode TFT display.',
    meta: 'Pit Lane · Rider POV',
    layoutClass: 'md:col-span-4 md:row-span-2 aspect-[3/4] md:aspect-auto md:h-full',
  },
  {
    id: 'winglet',
    src: ASSETS.aeroWinglet,
    alt: 'Carbon-fiber nose fairing with electric cobalt LED blade in rain',
    title: 'Cobalt Aero Blade',
    detail: 'Water beads across autoclaved satin weave and downforce channels.',
    meta: 'Aerodynamics · Wet Test',
    layoutClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'chassis',
    src: ASSETS.chassisDetail,
    alt: 'Exposed welded titanium trellis frame and exhaust headers',
    title: 'Raw Weld Craft',
    detail: 'Hand-laid heat-tinted titanium tubing meeting matte carbon bodywork.',
    meta: 'Frame Shop · Macro Detail',
    layoutClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'braking',
    src: ASSETS.brakingSystem,
    alt: 'Floating dual drilled brake rotors and gold anodized front fork',
    title: 'Radial Braking Hardware',
    detail: '330 mm floating discs and forged magnesium rim built for late braking.',
    meta: 'Front Axle · Hardware Study',
    layoutClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'departure',
    src: ASSETS.circuitDeparture,
    alt: 'VELOCITY X rear view at night on wet circuit straight with red taillight',
    title: 'Final Straight',
    detail: 'Crimson split taillight reflecting across midnight rain and cobalt mist.',
    meta: 'Circuit Night Run · Rear View',
    layoutClass: 'md:col-span-7 aspect-[16/9] md:aspect-auto md:h-full',
  },
];

export const STORY_CHAPTERS = [
  {
    number: '01',
    title: 'Built Without Excess',
    body: 'Most superbikes layer electronics and bodywork to mask compromise. VELOCITY X begins with subtraction: strip every gram that does not carry load, cut drag, or translate road texture directly into the rider’s palms.',
  },
  {
    number: '02',
    title: 'Sculpted for Night Circuits',
    body: 'Tested under rain-soaked floodlights rather than sterile brochures, its cobalt optical signatures and matte carbon shell were tuned for razor clarity when visibility drops and speed climbs past three hundred kilometers per hour.',
  },
  {
    number: '03',
    title: 'Seventy-Five Machines Only',
    body: 'Each chassis is welded, balanced, and dyno-verified by one dedicated lead technician over 190 build hours. Owners receive a bespoke riding geometry fitting, private circuit handover, and lifetime build dossier.',
  },
];
