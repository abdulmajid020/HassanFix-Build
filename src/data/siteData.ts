export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  bgImage: string;
  subtitle: string;
  bullets: string[];
}

export interface ServiceItem {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  sector: string;
  client: string;
  year: string;
  image: string;
  summary: string;
  scope: string[];
}

export interface RecentDevelopmentItem {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  image: string;
  href: string;
}

export const BRAND = {
  name: "HASSAN FIX AND BUILD",
  shortName: "Hassan Fix & Build",
  slogan: "Building Your Vision. Creating Lasting Value.",
  pillars: "Design • Construct • Build Better",
  location: "Medie, Accra, Ghana",
  email: "hassanfixandbuildconstruction@gmail.com",
  website: "https://hassanconstruction.com",
  whatsappUrl:
    "https://wa.me/233244353326?text=Hello%20Hassan%20Fix%20and%20Build%2C%20I%20would%20like%20to%20request%20a%20quote.",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "vision",
    eyebrow: "Medie, Accra",
    titleLine1: "Design, Build &",
    titleAccent: "Finish Right.",
    bgImage: "/images/Slide-1.jpeg",
    subtitle:
      "House plans, land surveys, concrete works, and full building construction in Accra.",
    bullets: [
      "Residential & Commercial Builds",
      "Architectural Drawings & Site Surveys",
      "Full MEP & Interior Finishing",
    ],
  },
  {
    id: "plans",
    eyebrow: "Surveying & Architecture",
    titleLine1: "Clear Drawings.",
    titleAccent: "Exact Site Lines.",
    bgImage: "/images/Legon-Stadium.jpg",
    subtitle:
      "Boundary surveys, floor plans, and structural layouts before the first block is laid.",
    bullets: [
      "Boundary & Topographic Surveys",
      "Permit-Ready House Plans",
      "Reinforced Concrete & Civil Works",
    ],
  },
  {
    id: "craft",
    eyebrow: "Carpentry • MEP • Finishing",
    titleLine1: "Every Trade",
    titleAccent: "Under One Roof.",
    bgImage: "/images/Slide-3.jpeg",
    subtitle:
      "Woodwork, wiring, plumbing, tiling, painting, and compound paving.",
    bullets: [
      "Custom Woodwork, Cabinets & Doors",
      "Electrical Wiring & Plumbing Systems",
      "Tiling, Painting & Compound Landscaping",
    ],
  },
  {
    id: "trust",
    eyebrow: "New Builds & Renovations",
    titleLine1: "New Homes &",
    titleAccent: "Full Upgrades.",
    bgImage: "/images/mps.webp",
    subtitle:
      "From bare plots in Medie to modernizing older homes across Greater Accra.",
    bullets: [
      "Ground-Up Residential Construction",
      "Complete Home & Office Renovations",
      "Based in Medie, Accra, Ghana",
    ],
  },
];

export const CORE_VALUES = [
  {
    name: "Quality",
    description: "Solid workmanship and durable materials on every job.",
  },
  {
    name: "Integrity",
    description: "Honest pricing, clear scopes, and straightforward communication.",
  },
  {
    name: "Reliability",
    description: "We show up, stick to agreed timelines, and finish what we start.",
  },
  {
    name: "Innovation",
    description: "Practical, modern building methods suited to local conditions.",
  },
  {
    name: "Customer Satisfaction",
    description: "Your requirements guide every decision from plan to handover.",
  },
  {
    name: "Safety",
    description: "Clean, well-supervised sites that protect our crew, clients, and neighbors.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "building-and-construction",
    category: "01 / Building",
    title: "Building and Construction",
    description:
      "New residential homes and commercial builds constructed with solid structural integrity and neat finishing.",
    image: "/images/620d9b1a5653b78043b7d65d_Cover.jpeg",
    highlights: [
      "Residential Homes & Apartments",
      "Commercial & Mixed-Use Builds",
      "Full Structural & Masonry Works",
    ],
  },
  {
    slug: "land-surveying",
    category: "02 / Surveying",
    title: "Land Surveying",
    description:
      "Accurate boundary checks, site measurements, and setting-out before construction begins.",
    image: "/images/ahafo-aerial-shot.webp",
    highlights: [
      "Boundary & Site Measurements",
      "Topographic & Level Surveys",
      "Building Setting-Out",
    ],
  },
  {
    slug: "civil-engineering",
    category: "03 / Civil",
    title: "Civil Engineering",
    description:
      "Foundations, drainage systems, retaining walls, and site earthworks engineered for safety and durability.",
    image: "/images/620da10620e69a1a4a371950_MPS-Tema.jpg",
    highlights: [
      "Foundations & Reinforced Concrete",
      "Stormwater Drainage & Culverts",
      "Site Grading & Retaining Walls",
    ],
  },
  {
    slug: "architectural-drawings",
    category: "04 / Architecture",
    title: "Architectural Drawings",
    description:
      "Practical house plans, building layouts, and permit-ready working drawings tailored to your plot.",
    image: "/images/GNPC-RATC-Render-SUS.jpg",
    highlights: [
      "House Plans & Floor Layouts",
      "Permit-Ready Working Drawings",
      "3D Elevations & Space Planning",
    ],
  },
  {
    slug: "woodworking",
    category: "05 / Carpentry",
    title: "Woodworking and Carpentry",
    description:
      "Custom kitchen cabinets, wardrobes, hardwood doors, and roofing timber crafted to fit cleanly.",
    image: "/images/Legon-Stadium.jpg",
    highlights: [
      "Kitchen Cabinets & Wardrobes",
      "Hardwood Doors & Frames",
      "Roofing Timber & Formwork",
    ],
  },
  {
    slug: "electrical-installation",
    category: "06 / Electrical",
    title: "Electrical Installation",
    description:
      "Safe building wiring, distribution boards, indoor/outdoor lighting, and backup power connections.",
    image: "/images/620d8e545aee5b5178678f03_Minning.png",
    highlights: [
      "Full Conduit & Surface Wiring",
      "Lighting & Socket Fittings",
      "Distribution Panels & Earthing",
    ],
  },
  {
    slug: "plumbing",
    category: "07 / Plumbing",
    title: "Plumbing",
    description:
      "Clean water supply piping, bathroom and kitchen fittings, drainage lines, and ongoing repairs.",
    image: "/images/62226b3a9ed1a21a7a2ba81d_BP.jpeg",
    highlights: [
      "Water Supply & Borehole Piping",
      "Sanitaryware & Drainage Lines",
      "Leak Repairs & Maintenance",
    ],
  },
  {
    slug: "painting",
    category: "08 / Painting",
    title: "Painting",
    description:
      "Interior and exterior wall skimming, priming, and weather-resistant coats for a clean, lasting finish.",
    image: "/images/Slide-1.jpeg",
    highlights: [
      "Wall Skimming & Preparation",
      "Interior & Exterior Painting",
      "Weatherproof Protective Coats",
    ],
  },
  {
    slug: "tiling",
    category: "09 / Tiling",
    title: "Tiling",
    description:
      "Level, neatly aligned floor and wall tiling for living areas, kitchens, bathrooms, and terraces.",
    image: "/images/Slide-3.jpeg",
    highlights: [
      "Porcelain & Ceramic Floor Tiling",
      "Kitchen & Bathroom Wall Tiling",
      "Screeding & Waterproofing",
    ],
  },
  {
    slug: "landscaping",
    category: "10 / Landscaping",
    title: "Landscaping",
    description:
      "Interlocking paved driveways, walkways, garden beds, and outdoor spaces that elevate your property.",
    image: "/images/Legon-Stadium.jpg",
    highlights: [
      "Interlocking Driveways & Walkways",
      "Lawns & Garden Planting",
      "Perimeter & Courtyard Finishing",
    ],
  },
  {
    slug: "renovation",
    category: "11 / Renovation",
    title: "Renovation",
    description:
      "Upgrading older homes and commercial spaces with structural repairs, modern layouts, and fresh finishes.",
    image: "/images/About-Us.webp",
    highlights: [
      "Home & Office Remodeling",
      "Roof, Facade & Room Upgrades",
      "MEP & Interior Modernization",
    ],
  },
];

export const WORKING_PROCESS = [
  {
    step: "01",
    title: "Consultation",
    description: "We review your site, requirements, and budget.",
  },
  {
    step: "02",
    title: "Planning and Design",
    description: "We prepare drawings, measurements, and cost estimates.",
  },
  {
    step: "03",
    title: "Project Execution",
    description: "Our crew builds to spec with regular quality checks.",
  },
  {
    step: "04",
    title: "Finishing and Delivery",
    description: "We complete final touches and hand over your project.",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: "medie-executive-residence",
    title: "Medie Two-Storey Residence",
    location: "Medie, Accra, Ghana",
    sector: "Residential Buildings",
    client: "Private Homeowner",
    year: "2026",
    image: "/images/projects/agl-operations-building-benin.jpg",
    summary:
      "Two-storey family residence built from architectural drawings through structural framing, MEP installation, tiling, and landscaped courtyard.",
    scope: [
      "Architectural drawings & land surveying",
      "Reinforced concrete structure & roofing",
      "Tiling, painting, carpentry & paved driveway",
    ],
  },
  {
    slug: "accra-commercial-renovation",
    title: "Interior Remodel & Custom Carpentry",
    location: "Accra, Ghana",
    sector: "Renovation and Finishing",
    client: "Private Client",
    year: "2025",
    image: "/images/projects/agl-head-office-building.png",
    summary:
      "Full interior upgrade featuring custom cabinetry, porcelain floor tiling, electrical rewiring, plumbing, and smooth wall finishes.",
    scope: [
      "Space reconfiguration & wall skimming",
      "Electrical lighting & plumbing upgrades",
      "Custom woodwork, tiling & interior painting",
    ],
  },
  {
    slug: "greater-accra-architectural-design-build",
    title: "Site Survey & Residential Design-Build",
    location: "Greater Accra, Ghana",
    sector: "Architectural Designs",
    client: "Property Developer",
    year: "2025",
    image: "/images/projects/msc-head-office-building.png",
    summary:
      "Boundary survey, floor plan design, and structural foundation works for a multi-unit residential plot.",
    scope: [
      "Topographic survey & plot setting-out",
      "Working architectural & structural drawings",
      "Drainage, foundations & blockwork",
    ],
  },
];

export const RECENT_DEVELOPMENTS: RecentDevelopmentItem[] = [
  {
    id: "dev-1",
    title: "Residential Structural Works",
    subtitle: "Concrete framing, blockwork, and roofing in progress",
    status: "Ongoing",
    image: "/images/620d9b1a5653b78043b7d65d_Cover.jpeg",
    href: "/projects/medie-executive-residence",
  },
  {
    id: "dev-2",
    title: "Site Survey & House Plans",
    subtitle: "Plot measurements and permit-ready floor layouts",
    status: "Design & Survey",
    image: "/images/ahafo-aerial-shot.webp",
    href: "/projects/greater-accra-architectural-design-build",
  },
  {
    id: "dev-3",
    title: "Interior Finishing & Carpentry",
    subtitle: "Custom cabinetry, tiling, lighting, and painting",
    status: "Completed",
    image: "/images/About-Us.webp",
    href: "/projects/accra-commercial-renovation",
  },
];

export const ABOUT_DROPDOWN = [
  { label: "About Hassan Fix and Build", href: "/about-us" },
  { label: "Our Mission & Vision", href: "/about-us#mission-vision" },
  { label: "Our Core Values", href: "/about-us#core-values" },
];

export const SERVICES_DROPDOWN = [
  { label: "All Services", href: "/services" },
  ...SERVICES.map((s) => ({
    label: s.title,
    href: `/services/${s.slug}`,
  })),
];
