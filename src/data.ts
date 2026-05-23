import { Product } from './types';

export const CATEGORIES = ['All', 'Workspace', 'Wearables', 'Electronics'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'AeroTune Max Hybrid ANC Headphones',
    price: 299,
    originalPrice: 349,
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Experience deep acoustic immersion with hybrid active noise cancellation, high-resolution custom drivers, and spatial audio head tracking. Designed to elevate focus during intensive research and development sessions.',
    features: [
      'Hybrid Active Noise Cancellation up to 45dB',
      '40mm custom-engineered bio-cellulose drivers',
      'Up to 50 hours of battery life with Fast Charge',
      'Advanced AI-powered beamforming microphones for crystal-clear calls',
      'Multipoint connection to switch seamlessly between your laptop and phone'
    ],
    specs: {
      'Driver Size': '40 mm Dynamic',
      'Frequency Response': '20Hz - 40kHz (Hi-Res Audio Wireless)',
      'Connectivity': 'Bluetooth® 5.3 & AUX 3.5mm Codec Support',
      'Battery Life': '50 Hours (ANC Off) / 38 Hours (ANC On)',
      'Charging Duration': 'Full charge in 1.5 hours via USB-C'
    },
    isFeatured: true,
    isNew: false
  },
  {
    id: '2',
    title: 'KeebCraft Pro Mechanical Keyboard',
    price: 189,
    category: 'Workspace',
    rating: 4.9,
    reviewCount: 96,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Featuring hot-swappable linear switches, premium double-shot PBT keycaps, and a robust CNC aluminum frame. Pre-lubed stabs and sound-dampening foam deliver a satisfyingly deep "thocky" sound signature.',
    features: [
      'Gasket-mounted plate design for dynamic typing feedback',
      'South-facing RGB backlighting with customizable developer effects',
      'Triple-mode connectivity: 2.4Ghz wireless, Bluetooth 5.1, and USB-C',
      'Fully customizable layers via open-source QMK/VIA keymap editor',
      'Hot-swappable socket support for both 3-pin and 5-pin key switches'
    ],
    specs: {
      'Layout Formula': '75% Compact Layout (84 Keys)',
      'Structure material': 'CNC Anodized Aluminum Housing',
      'Default Switch': 'Pre-lubed Lavender Linear Switches (45g actuation)',
      'Keycap Set': 'Double-shot PBT OEM Profile Keyboard Caps',
      'Battery Capacity': '4000mAh rechargeable lithium-polymer'
    },
    isFeatured: true,
    isNew: true
  },
  {
    id: '3',
    title: 'VividArc 34 Ultrawide Curved Display',
    price: 649,
    originalPrice: 799,
    category: 'Workspace',
    rating: 4.7,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Enhance your programming flow or timeline editing with a sweeping 21:9 aspect ratio display. Features brilliant quantum-dot technology, accurate pre-calibrated SRGB colors, and fluid refresh performance.',
    features: [
      '34-inch Panoramic Ultra-Wide Quad HD (3440 x 1440) panel',
      'Deeply immersive 1500R curved screen contour',
      'Silky 144Hz high refresh rate with FreeSync premium stability',
      'Integrated USB-C docking port with 90W laptop power delivery',
      'Built-in dual high-fidelity stereo workspace speakers'
    ],
    specs: {
      'Aspect Ratio': '21:9 aspect ratio',
      'Peak Contrast Ratio': '3000:1 static contrast',
      'Matrix panel': 'VA with Quantum Dot Film tint',
      'Color Gamut Range': '98% DCI-P3 digital cinema covering',
      'Dynamic Brightness': 'HDR 400 certified brightness peak'
    },
    isFeatured: false,
    isNew: false
  },
  {
    id: '4',
    title: 'StellarRing S1 Obsidian Smart Ring',
    price: 249,
    category: 'Wearables',
    rating: 4.6,
    reviewCount: 56,
    image: 'https://images.unsplash.com/photo-1629581678313-36cf745a9af9?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1629581678313-36cf745a9af9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A masterpiece of wellness tech wrapped in military-grade ceramic outer shell and surgical titanium inner skin. Tracks sleep, activity, stress, and temperature with unparalleled lightweight discretion.',
    features: [
      'Weighs only 3 grams, completely water resistant up to 100 meters',
      'Continuous medical-grade PPG sensor tracking for resting HR',
      'Advanced 3D sleep stage scoring (REM, Deep, Light, Waketime)',
      'Up to 7 days of constant monitoring on a single 30-min charge',
      'Ad-free dedicated cloud app with comprehensive AI insights export'
    ],
    specs: {
      'Material Build': 'Titanium inner core with scratchproof diamond-like carbon shell',
      'Waterproof Standard': 'IP68 certified deep submerge (up to 100m depth)',
      'Sensor Elements': 'Medical PPG, skin temperature thermistor, 3-axis accelerometer',
      'Connectivity': 'Bluetooth low energy secure pairing',
      'Form factor': 'Sizes 6 to 13, seamless ring finish'
    },
    isFeatured: true,
    isNew: true
  },
  {
    id: '5',
    title: 'NovaHub AI Conversational Smart Hub',
    price: 129,
    originalPrice: 159,
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 71,
    image: 'https://images.unsplash.com/photo-1543512214-0010403ace53?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1543512214-0010403ace53?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558089687-f282ffcbd1d5?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Control your environment using on-device neural language models. This smart speaker and display centerpiece coordinates calendar items, playlists, and hardware switches with offline voice privacy encryption.',
    features: [
      'Local CPU-accelerated offline natural language comprehension',
      'Brilliant 5.5-inch responsive organic touch screen display',
      'Rich 360-degree acoustic projection with deep passive subwoofers',
      'Built-in secure physical camera hatch and master mic-mute switch',
      'Universal Zigbee & Thread smart network routing built-in'
    ],
    specs: {
      'Device Core': 'Quad-Core NPU enabled application processor',
      'Speaker Matrix': '1.75-inch full range speaker with dual bass radiators',
      'Wireless Tech': 'Wi-Fi 6 (Dual Band) / Bluetooth BLE 5.2 / Zigbee 3.0',
      'Camera Sensor': '5MP widescreen with automated portrait auto-crop focus',
      'Operating System': 'Privacy-first SecureRT OS'
    },
    isFeatured: false,
    isNew: false
  },
  {
    id: '6',
    title: 'ErgoFlow X Modular Office Chair',
    price: 459,
    category: 'Workspace',
    rating: 4.8,
    reviewCount: 114,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580481072958-18251357c373?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Reclaim your physical posture and eliminate long-session fatigue. Engineered with responsive mesh matrix, adjustable 4D armrests, and automatic weight-sensing tilt tension adjustments.',
    features: [
      'Flexible self-adjusting lumbar support following spinal curve',
      'Ultra-breathable weave mesh preventing sweat build-up',
      'Adjustable seat pan depth and recline limiter with tilt stops',
      'Heavy-duty class 4 pneumatic cylinder lifting support',
      'Soft-glide silent nylon twin casters for hardwood or carpet floors'
    ],
    specs: {
      'Weight capacity': 'Supported up to 330 lbs (150 kg)',
      'Frame construction': 'Reinforced glass-fiber nylon with heavy steel mechanisms',
      'Armrest adjustability': 'Height, angle, depth, and pivot (4D customizable)',
      'Recline scope': 'Range starting at 90° upright up to 135° flat support',
      'Certification check': 'ANSI/BIFMA office ergonomic safety certified'
    },
    isFeatured: false,
    isNew: false
  },
  {
    id: '7',
    title: 'VoltSync Trio Wireless MagSafe Stand',
    price: 89,
    category: 'Electronics',
    rating: 4.7,
    reviewCount: 219,
    image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622445262111-f25036e52c8a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Consolidate workspace battery needs. Wirelessly fast-charges phone, smart watch, and active earbuds simultaneously in a beautiful weighted pedestal of cold-rolled aluminum and vegan leather.',
    features: [
      'Official MagSafe magnetic lock with 15W high-speed output for phones',
      'Dedicated elevated base dock charging AirPods up to 5W',
      'Integrated rotatable fast charger prong for Series 7+ watches',
      'Premium metal alloy design prevents shifting during pick-up',
      'Includes 30W high-output PD wall adaptor with premium braided cable'
    ],
    specs: {
      'Total max power': 'Combined concurrent output up to 25 Watts',
      'Material surface': 'Anodization aerospace aluminum, anti-slip rubberized bottom',
      'Safety sensors': 'Temperature protection, FOD detection, surge shield',
      'Angle structure': 'Ergonomic 60-degree phone support angle for video calls',
      'Accessories list': '30W USB-C Charger and 1.5m braided cable included'
    },
    isFeatured: true,
    isNew: false
  },
  {
    id: '8',
    title: 'TeraDrive Carbon 2TB Rugged SSD',
    price: 159,
    originalPrice: 199,
    category: 'Electronics',
    rating: 4.9,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Engineered for high-performing developer workloads. Transfer massive datasets, source folders, or AI checkpoints instantly under brutal site conditions inside a secure IP67 silicon-carbon casing.',
    features: [
      'Blazing read speeds up to 2000MB/s via NVMe interface over USB 3.2 Gen 2x2',
      'Encased in an authentic lightweight carbon fiber heat-sink shield',
      'IP67 certified dust and water barrier, plus drop resilience up to 3 meters',
      'AES 256-bit password software protection to secure secret repos',
      'Includes dual USB-C to USB-C and USB-C to USB-A reinforced cables'
    ],
    specs: {
      'Capacity limits': '2 Terabytes high density flash NAND',
      'Max Read Speed': 'Up to 2000 Megabytes per second',
      'Max Write Speed': 'Up to 1950 Megabytes per second',
      'Interface wire': 'USB Type-C 3.2 Gen 2x2 connection Standard',
      'Host system care': 'Windows® 10+, macOS 11+, Android™, Linux compatible'
    },
    isFeatured: false,
    isNew: true
  }
];

export const PROFILE = {
  name: 'Kashish Singh',
  role: 'CSE (AIML) Student',
  email: 'kashishsingh2308@gmail.com',
  github: 'https://github.com/kashishsingh2308',
  linkedin: 'https://linkedin.com/in/kashish-singh-cse',
  college: 'Computer Science and Engineering (AIML)',
  intro: 'I am a highly motivated computer science student specializing in Artificial Intelligence and Machine Learning. I craft modern full-stack web architectures combined with intelligent data pipelines. This e-commerce applet showcases modular web layout, pure client-side routing, advanced product sorting engines, and a clean user-centric experience optimized for interactive speed.',
  skills: [
    'React & TypeScript',
    'Tailwind CSS',
    'Python & Machine Learning Essentials',
    'AI Integration & API Design',
    'UI/UX Architecture'
  ]
};
