export interface Safari {
  id?: number;
  title: string;
  region: string;
  duration: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Destination {
  name: string;
  country: string;
  image: string;
}

export type ServiceCategory =
  | "All"
  | "Safaris"
  | "Adventures"
  | "Mobility & Air"
  | "Stays & Concierge";

export type ServiceIconKey =
  | "compass"
  | "wallet"
  | "mountain"
  | "car"
  | "plane"
  | "navigation"
  | "waves"
  | "bed";

export interface ServiceOption {
  name: string;
  detail: string;
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconKey;
  startingPrice: string;
  turnaround: string;
  highlights: string[];
  optionsTitle: string;
  options: ServiceOption[];
  isCoreRequest?: boolean;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export const featuredSafaris: Safari[] = [
  {
    title: "The Mara, Uncovered",
    region: "MAASAI MARA, KENYA",
    duration: "4 DAYS / 3 NIGHTS",
    description:
      "A closer connection to the sweeping plains and remarkable wildlife of the Mara.",
    image: "/images/safari-mara.jpg",
    imageAlt: "Wildlife on the Maasai Mara plains",
  },
  {
    title: "Beneath Kilimanjaro",
    region: "AMBOSELI, KENYA",
    duration: "3 DAYS / 2 NIGHTS",
    description:
      "Discover open horizons, iconic elephant herds and the mountain beyond.",
    image: "/images/safari-amboseli.jpg",
    imageAlt: "Elephants with Mount Kilimanjaro in the distance",
  },
  {
    title: "The Great Rift Escape",
    region: "NAKURU & NAIVASHA, KENYA",
    duration: "3 DAYS / 2 NIGHTS",
    description:
      "A restorative escape through lakeside landscapes and rich natural beauty.",
    image: "/images/safari-rift.jpg",
    imageAlt: "A scenic Rift Valley lake and surrounding landscape",
  },
];

export const destinations: Destination[] = [
  { name: "Maasai Mara", country: "KENYA", image: "/images/destination-mara.jpg" },
  { name: "Amboseli", country: "KENYA", image: "/images/destination-amboseli.jpg" },
  { name: "Lake Nakuru", country: "KENYA", image: "/images/destination-nakuru.jpg" },
  { name: "Lake Naivasha", country: "KENYA", image: "/images/destination-naivasha.jpg" },
];

export const serviceCategories: ServiceCategory[] = [
  "All",
  "Safaris",
  "Adventures",
  "Mobility & Air",
  "Stays & Concierge",
];

export const vespersServices: ServiceItem[] = [
  {
    id: "custom-safari",
    title: "Custom Private Safaris",
    category: "Safaris",
    tagline: "TAILORED TO YOUR PACE",
    description:
      "Bespoke African itineraries sculpted around your travel dates, wildlife dreams, and preferred camps—with a dedicated specialist from touchdown to farewell.",
    image: "/images/safari-hero.jpg",
    imageAlt: "Private sunset safari across the African savannah",
    icon: "compass",
    startingPrice: "Tailored Quote",
    turnaround: "24h itinerary draft",
    highlights: [
      "Private 4x4 Land Cruiser & senior naturalist guide",
      "Handpicked luxury lodges, fly-in camps, or family villas",
      "Flexible game-drive hours, balloon flights & bush dining",
    ],
    optionsTitle: "Signature Custom Styles",
    options: [
      {
        name: "Fly-In Mara & Samburu",
        detail: "Skip long road transfers with scenic bush flights straight to private conservancies.",
        badge: "Most Requested",
      },
      {
        name: "Honeymoon Bush & Coast",
        detail: "Intimate candlelit savannah camps paired with barefoot coastal seclusion.",
      },
      {
        name: "Photography & Conservation",
        detail: "Extended golden-hour drives with beanbag mounts and conservancy access.",
      },
    ],
    isCoreRequest: true,
  },
  {
    id: "budget-safari",
    title: "Budget Safari Packages",
    category: "Safaris",
    tagline: "SMART VALUE, FULL WONDER",
    description:
      "Thoughtfully structured group-joining and mid-range safaris that keep wildlife encounters extraordinary while keeping pricing transparent and accessible.",
    image: "/images/service-budget-safari.jpg",
    imageAlt: "Scenic tented camp valley for value safari travelers",
    icon: "wallet",
    startingPrice: "From $380 / person",
    turnaround: "Weekly departures",
    highlights: [
      "Shared pop-up roof safari vehicles with guaranteed window seats",
      "Vetted mid-range camps & eco-lodges with full-board dining",
      "Transparent park fee breakdown with zero hidden surcharges",
    ],
    optionsTitle: "Popular Value Departures",
    options: [
      {
        name: "3-Day Mara Group Explorer",
        detail: "Daily Nairobi departures with full-day Mara plains tracking and cosy camp stays.",
        badge: "Best Value",
      },
      {
        name: "4-Day Rift Lakes & Mara",
        detail: "Combines Lake Nakuru flamingos and Naivasha boat rides with the Maasai Mara.",
      },
      {
        name: "Resident & Student Weekend Specials",
        detail: "Curated seasonal rates for East African residents and small friend groups.",
      },
    ],
    isCoreRequest: true,
  },
  {
    id: "hiking",
    title: "Guided Hiking & Peaks",
    category: "Adventures",
    tagline: "SUMMITS, RIDGES & CRATERS",
    description:
      "From alpine ascents up Mount Kenya and Kilimanjaro to energizing day treks through Hell's Gate, Mount Longonot, and the Aberdare moorlands.",
    image: "/images/service-hiking.jpg",
    imageAlt: "Hiker overlooking dramatic highland mountain ridges",
    icon: "mountain",
    startingPrice: "From $95 / trek",
    turnaround: "Certified mountain crew",
    highlights: [
      "KWS-certified mountain guides, porters & camp chefs",
      "Acclimatization pacing, altitude safety checks & emergency plan",
      "Quality sleeping gear, thermal layers & trekking poles on request",
    ],
    optionsTitle: "Trail & Summit Expeditions",
    options: [
      {
        name: "Mt. Kenya Point Lenana (4,985m)",
        detail: "4 to 5-day Sirimon–Chogoria traverse past glacial tarns and alpine valleys.",
        badge: "Iconic Climb",
      },
      {
        name: "Mt. Kilimanjaro Routes",
        detail: "Fully supported Machame and Lemosho ascents with cross-border logistics.",
      },
      {
        name: "Rift Valley Day Treks",
        detail: "Guided climbs of Mt. Longonot, Hell's Gate gorges, Ololokwe & Aberdares.",
      },
    ],
    isCoreRequest: true,
  },
  {
    id: "car-rental",
    title: "4x4 & Safari Car Rental",
    category: "Mobility & Air",
    tagline: "BUILT FOR AFRICAN ROADS",
    description:
      "Reliable, expedition-ready 4x4 Land Cruisers, safari tour vans, and executive SUVs available either with a seasoned driver-guide or for confident self-drive.",
    image: "/images/service-car-rental.jpg",
    imageAlt: "4x4 off-road SUV parked along scenic highland terrain",
    icon: "car",
    startingPrice: "From $120 / day",
    turnaround: "Instant fleet check",
    highlights: [
      "Extended 4x4 Land Cruisers with pop-up roofs, inverters & cooler boxes",
      "Comprehensive insurance, spare tires & 24/7 roadside recovery",
      "Flexible pickup in Nairobi, Mombasa, Nanyuki, or airport arrival",
    ],
    optionsTitle: "Available Fleet",
    options: [
      {
        name: "4x4 Safari Land Cruiser (7-Seater)",
        detail: "Pop-up game viewing roof, dual fuel tanks, VHF radio & heavy-duty suspension.",
        badge: "Park Ready",
      },
      {
        name: "Executive Land Cruiser Prado / TX",
        detail: "Ideal for business, highland road trips, or self-drive family escapes.",
      },
      {
        name: "4x4 Safari Tour Van (7-Seater)",
        detail: "Budget-friendly pop-up roof touring vehicle with seasoned driver-guide.",
      },
    ],
    isCoreRequest: true,
  },
  {
    id: "flight-booking",
    title: "Flight Booking & Air Charters",
    category: "Mobility & Air",
    tagline: "SEAMLESS SKIES & BUSH STRIPS",
    description:
      "Effortless international ticketing, scheduled domestic bush flights out of Wilson Airport, and private aircraft charters directly to remote safari airstrips.",
    image: "/images/service-flights.jpg",
    imageAlt: "Aircraft wing above clouds at golden hour",
    icon: "plane",
    startingPrice: "Live Fare Quotes",
    turnaround: "Same-day ticketing",
    highlights: [
      "Scheduled bush flights to Maasai Mara, Amboseli, Samburu, Lamu & Diani",
      "Multi-leg international & regional East Africa itinerary coordination",
      "Private Cessna Caravan & executive twin-engine charters on demand",
    ],
    optionsTitle: "Air Travel Solutions",
    options: [
      {
        name: "Domestic Bush Flights",
        detail: "Direct connections from Nairobi Wilson to park airstrips with lodge meet-ups.",
        badge: "Time Saver",
      },
      {
        name: "Coast & Island Hops",
        detail: "Quick air links to Diani (Ukunda), Malindi, Lamu, and Zanzibar.",
      },
      {
        name: "Private Air Charters",
        detail: "On-schedule private aircraft for families, executives, and film crews.",
      },
    ],
    isCoreRequest: true,
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers & Concierge",
    category: "Mobility & Air",
    tagline: "ARRIVE WITHOUT FRICTION",
    description:
      "Punctual, tracked pickups from JKIA, Wilson, Moi, and SGR terminals with warm local hosts, chilled refreshments, and seamless luggage handling.",
    image: "/images/service-transfers.jpg",
    imageAlt: "Executive transfer vehicle ready for airport arrival",
    icon: "navigation",
    startingPrice: "From $35 / transfer",
    turnaround: "Flight-tracked 24/7",
    highlights: [
      "Real-time flight tracking so delays never leave you waiting",
      "JKIA to Wilson Airport cross-town connections & city hotel drops",
      "SGR Madaraka Express station transfers in Nairobi & Mombasa",
    ],
    optionsTitle: "Transfer Tiers",
    options: [
      {
        name: "Executive Sedan / SUV Pickup",
        detail: "Private air-conditioned transfer with bottled water and Wi-Fi onboard.",
      },
      {
        name: "Group Sprinter / Coaster",
        detail: "Spacious luggage-friendly shuttles for teams, families, and retreats.",
      },
      {
        name: "VIP Fast-Track Meet & Greet",
        detail: "Personal tarmac-to-lounge assistance through immigration and customs.",
        badge: "Concierge",
      },
    ],
  },
  {
    id: "coastal-escapes",
    title: "Coastal & Island Escapes",
    category: "Stays & Concierge",
    tagline: "AFTER THE SAVANNAH, THE SEA",
    description:
      "Unwind along the Swahili coast—powder-white sands in Diani, coral reefs in Watamu, timeless stone alleys in Lamu, or spice-scented evenings in Zanzibar.",
    image: "/images/cta-safari.jpg",
    imageAlt: "Turquoise Indian Ocean waves along white sandy beach",
    icon: "waves",
    startingPrice: "From $420 / escape",
    turnaround: "Bush-to-beach pairing",
    highlights: [
      "Boutique beachfront resorts, private ocean villas & Swahili townhouses",
      "Traditional sunset dhow cruises, Kisite marine snorkeling & kitesurfing",
      "Seamless flight or SGR rail links straight from your safari park",
    ],
    optionsTitle: "Featured Coastal Retreats",
    options: [
      {
        name: "Diani & Galu Shores",
        detail: "3 to 5-night barefoot luxury stays with marine park dhow excursions.",
        badge: "Bush + Beach",
      },
      {
        name: "Lamu Archipelago Heritage",
        detail: "Slow-paced dhow sailing, Shela dunes, and UNESCO Old Town charm.",
      },
      {
        name: "Zanzibar Island Extension",
        detail: "Stone Town cultural walks paired with Nungwi and Paje reef resorts.",
      },
    ],
  },
  {
    id: "lodge-reservations",
    title: "Lodge, Camp & Villa Stays",
    category: "Stays & Concierge",
    tagline: "WHERE YOU WAKE MATTERS",
    description:
      "Access curated partner rates at Kenya's most atmospheric tented camps, conservation-led eco-lodges, and private multi-bedroom bush and coastal villas.",
    image: "/images/experience-lodge.jpg",
    imageAlt: "Intimate luxury safari lodge overlooking wilderness",
    icon: "bed",
    startingPrice: "Preferred Partner Rates",
    turnaround: "Direct camp allocation",
    highlights: [
      "Honest firsthand guidance on camp locations, seasons & family rooms",
      "Preferred contracted rates often better than public booking portals",
      "Special celebration setups for anniversaries, proposals & milestones",
    ],
    optionsTitle: "Accommodation Categories",
    options: [
      {
        name: "Luxury Tented Savannah Camps",
        detail: "Canvas suites with private decks overlooking rivers and migration corridors.",
      },
      {
        name: "Private Houses & Villas",
        detail: "Staffed exclusive-use homes in Laikipia, Naivasha, and Diani for groups.",
        badge: "Groups & Families",
      },
      {
        name: "Eco-Boutique Highland Lodges",
        detail: "Fireside mountain retreats around Mt. Kenya, Aberdares, and Nanyuki.",
      },
    ],
  },
];

export const serviceFaqs: ServiceFaq[] = [
  {
    question: "Can I combine multiple services into one seamless itinerary?",
    answer:
      "Yes—that is what Vespers does best. You can pair a 4x4 rental or budget safari with domestic bush flights, an airport transfer, and a coastal Diani extension under one coordinated booking and single point of contact.",
  },
  {
    question: "Do your 4x4 car rentals include a driver-guide or self-drive?",
    answer:
      "We offer both. For national parks and multi-park safaris, most travelers prefer our seasoned driver-guides who handle park navigation and wildlife spotting. Self-drive 4x4 SUVs are available for licensed drivers exploring highways and highlands.",
  },
  {
    question: "What is the difference between Custom Safaris and Budget Packages?",
    answer:
      "Custom Safaris are 100% private and built from scratch around your exact dates, preferred lodges, and pace. Budget Safari Packages use scheduled group departures or smart mid-range camps to keep per-person costs accessible without sacrificing game-drive quality.",
  },
  {
    question: "How far in advance should I book domestic flights and hikes?",
    answer:
      "For Great Migration months (July–October) and festive periods, we recommend booking bush flights and Mt. Kenya/Kilimanjaro permits at least 4–8 weeks ahead. Day hikes, airport transfers, and car rentals can often be confirmed within 24–48 hours.",
  },
];
