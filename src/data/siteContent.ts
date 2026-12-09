export interface Safari {
  id?: string;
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
  packageId: string;
  tagline: string;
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

export type PackageCategory =
  | "All"
  | "Kenya Safaris"
  | "Hikes & Day Trips"
  | "Cross-Border & Islands";

export interface PriceTier {
  label: string;
  sublabel?: string;
  price: string;
  basis?: string;
  recommended?: boolean;
}

export interface ItineraryDay {
  day: string;
  title: string;
  summary: string;
  meta?: string;
}

export interface SafariPackage {
  id: string;
  title: string;
  region: string;
  duration: string;
  category: Exclude<PackageCategory, "All">;
  badge?: string;
  headlinePrice: string;
  paxBasis: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  priceBreakdownTitle: string;
  priceTiers: PriceTier[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  bookingNote: string;
}

export const featuredSafaris: Safari[] = [
  {
    id: "mara-uncovered",
    title: "The Mara, Uncovered",
    region: "MAASAI MARA, KENYA",
    duration: "4 DAYS / 3 NIGHTS",
    description:
      "A closer connection to the sweeping plains and remarkable wildlife of the Mara.",
    image: "/images/safari-mara.jpg",
    imageAlt: "Wildlife on the Maasai Mara plains",
  },
  {
    id: "beneath-kilimanjaro",
    title: "Beneath Kilimanjaro",
    region: "AMBOSELI, KENYA",
    duration: "3 DAYS / 2 NIGHTS",
    description:
      "Discover open horizons, iconic elephant herds and the mountain beyond.",
    image: "/images/safari-amboseli.jpg",
    imageAlt: "Elephants with Mount Kilimanjaro in the distance",
  },
  {
    id: "great-rift-escape",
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
  {
    name: "Maasai Mara",
    country: "KENYA",
    image: "/images/destination-mara.jpg",
    packageId: "mara-uncovered",
    tagline: "Iconic savannah & Big Five migration plains",
  },
  {
    name: "Amboseli",
    country: "KENYA",
    image: "/images/destination-amboseli.jpg",
    packageId: "beneath-kilimanjaro",
    tagline: "Tusker elephant herds beneath Mt. Kilimanjaro",
  },
  {
    name: "Lake Nakuru",
    country: "KENYA",
    image: "/images/destination-nakuru.jpg",
    packageId: "rift-lakes-mara-5d",
    tagline: "Flamingo shores & black and white rhino sanctuary",
  },
  {
    name: "Lake Naivasha",
    country: "KENYA",
    image: "/images/destination-naivasha.jpg",
    packageId: "great-rift-escape",
    tagline: "Crescent Island walks, boat safaris & Hell's Gate",
  },
];

export const packageCategories: PackageCategory[] = [
  "All",
  "Kenya Safaris",
  "Hikes & Day Trips",
  "Cross-Border & Islands",
];

export const safariPackages: SafariPackage[] = [
  {
    id: "mara-uncovered",
    title: "The Mara, Uncovered",
    region: "MAASAI MARA, KENYA",
    duration: "3–4 DAYS",
    category: "Kenya Safaris",
    badge: "Signature Favorite",
    headlinePrice: "From USD 804 pp",
    paxBasis: "Private 4x4 & group-joining tiers • Full-board accommodation",
    description:
      "From group-joining savannah camps to private 4x4 Land Cruiser expeditions at Mara Maisha, Sentrim, or Sopa Lodge—tailored around golden-hour predator tracking.",
    image: "/images/safari-mara.jpg",
    imageAlt: "Wildlife on the Maasai Mara plains",
    highlights: [
      "Morning & sunset game drives across the Mara reserve",
      "Choice of Safari Van (group-joining) or private 4x4 Land Cruiser",
      "Optional sunrise hot air balloon & Maasai village cultural visit",
    ],
    priceBreakdownTitle: "Quoted Lodge & Vehicle Options",
    priceTiers: [
      {
        label: "3D/2N Mara Group Joining (Enkorock Mara Camp)",
        sublabel: "Resident & small-group safari vehicle • Full board + park fees",
        price: "KSh 218,900",
        basis: "Total for 4 Pax (3 Adults + 1 Child)",
        recommended: true,
      },
      {
        label: "3D/2N Mara Group Joining (Mara Sopa Lodge)",
        sublabel: "Classic hillside lodge overlooking Oloolaimutia Valley",
        price: "KSh 246,400",
        basis: "Total for 4 Pax (3 Adults + 1 Child)",
      },
      {
        label: "3D/2N Private 4x4 Cruiser (Mara Maisha Camp)",
        sublabel: "Private Land Cruiser • Non-resident park fees included",
        price: "USD 2,508",
        basis: "Total for 2 Adults Sharing",
      },
      {
        label: "4D/3N Mara + Amboseli Combo (AA + Olmoran)",
        sublabel: "2 nights Mara + 1 night Amboseli • 4x4 Land Cruiser",
        price: "USD 804 / person",
        basis: "Per person sharing (3 Pax NR)",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi to Maasai Mara & Evening Game Drive",
        summary:
          "Morning pickup from your Nairobi hotel with a scenic Rift Valley viewpoint stop. Arrive at your Mara camp for lunch, check-in, and head out for a sunset game drive.",
      },
      {
        day: "Day 2",
        title: "Full-Day Mara Plains & River Tracking",
        summary:
          "Set off after breakfast with packed picnic lunches for a full day tracking lions, cheetahs, leopards, and elephants across the plains and Mara River.",
      },
      {
        day: "Day 3",
        title: "Sunrise Drive, Optional Balloon & Return",
        summary:
          "Optional sunrise hot air balloon flight or Maasai village visit followed by breakfast and a leisurely return drive back to Nairobi.",
      },
    ],
    inclusions: [
      "Transport in a Safari Van or 4x4 Safari Land Cruiser",
      "Full-board lodge/tented camp accommodation",
      "All Maasai Mara park entry / conservation fees",
      "Exclusive game drives with professional driver-guide",
      "Bottled drinking water throughout the safari",
    ],
    exclusions: [
      "Optional Maasai village visit (~USD 30 per person)",
      "Optional hot air balloon safari",
      "Tips, gratuities & items of personal nature",
    ],
    bookingNote:
      "50% deposit confirms room allocation. Resident (KSh) and Non-Resident (USD) rates adjust by season.",
  },
  {
    id: "beneath-kilimanjaro",
    title: "Beneath Kilimanjaro",
    region: "AMBOSELI, KENYA",
    duration: "2–3 DAYS",
    category: "Kenya Safaris",
    badge: "Most Requested",
    headlinePrice: "From KSh 115,000",
    paxBasis: "2D/1N & 3D/2N private options • Van or 4x4 Land Cruiser",
    description:
      "Witness Amboseli's famous free-ranging elephant herds against the snow-capped silhouette of Mount Kilimanjaro, staying at Sentrim, AA Lodge, Sopa, or Ol Tukai.",
    image: "/images/safari-amboseli.jpg",
    imageAlt: "Elephants with Mount Kilimanjaro in the distance",
    highlights: [
      "Observation Hill panoramas over Amboseli swamps & Kilimanjaro",
      "Departures available from either Nairobi or Mombasa",
      "Flexible Safari Van or 4x4 Land Cruiser pricing",
    ],
    priceBreakdownTitle: "Quoted Package & Vehicle Breakdown",
    priceTiers: [
      {
        label: "2D/1N Express Amboseli (Sentrim Lodge, 3 Pax)",
        sublabel: "Safari Van vs 4x4 Land Cruiser • Park fees & full board included",
        price: "KSh 115,000 – 135,551",
        basis: "Total for 3 Adults (Van / Cruiser)",
      },
      {
        label: "3D/2N Amboseli Private (Sentrim Lodge, 2 Pax NR)",
        sublabel: "4x4 Safari Land Cruiser • Full board + park fees included",
        price: "USD 1,520",
        basis: "Total for 2 Pax (USD 760 pp)",
        recommended: true,
      },
      {
        label: "3D/2N Amboseli Private (Amboseli Sopa Lodge, 2 Pax NR)",
        sublabel: "4x4 Safari Land Cruiser • Full board + park fees included",
        price: "USD 1,650",
        basis: "Total for 2 Pax (USD 825 pp)",
      },
      {
        label: "3D/2N Mombasa–Amboseli Group (AA Lodge, 6 Pax)",
        sublabel: "Excludes park fees (KSh 800 res / USD 80 NR) • Van or Cruiser",
        price: "KSh 139,700 – 172,700",
        basis: "Total for 5 Adults + 1 Child",
      },
      {
        label: "3D/2N Ol Tukai Lodge Private (4 Pax)",
        sublabel: "Prime central-park luxury lodge • Park fees included",
        price: "KSh 240,700",
        basis: "Total for 3 Adults + 1 Child",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi / Mombasa to Amboseli & Evening Drive",
        summary:
          "Morning departure arriving at your Amboseli lodge in time for lunch, followed by a late afternoon game drive as Kilimanjaro clears at sunset.",
      },
      {
        day: "Day 2",
        title: "Full-Day Amboseli Elephant & Swamp Tracking",
        summary:
          "Early morning game viewing when Kilimanjaro's peak is sharpest, visiting Observation Hill and Enkongo Narok swamps filled with elephants, buffaloes, and hippos.",
      },
      {
        day: "Day 3",
        title: "Sunrise Game Drive & Return Drop-off",
        summary:
          "Optional sunrise drive before breakfast, then check out for your comfortable return transfer to Nairobi or Mombasa.",
      },
    ],
    inclusions: [
      "Private transport in Safari Van or 4x4 Land Cruiser",
      "Full-board accommodation at selected Amboseli lodge",
      "Game drives & bottled drinking water",
      "Services of a professional tour guide/driver",
    ],
    exclusions: [
      "Park fees on select resident quotes (KSh 800 res / USD 80 NR)",
      "Optional Maasai village visit & gratuities",
    ],
    bookingNote: "Rates vary slightly between Nairobi and Mombasa departures and peak festive months.",
  },
  {
    id: "great-rift-escape",
    title: "The Great Rift Escape",
    region: "NAIVASHA, HELL'S GATE & LONGONOT",
    duration: "2–3 DAYS",
    category: "Kenya Safaris",
    badge: "Weekend Favorite",
    headlinePrice: "From USD 597 pp",
    paxBasis: "2 Pax weekend getaway • Half-board lodge & activities",
    description:
      "A restorative Rift Valley weekend combining a Lake Naivasha boat safari, Crescent Island walking tour, Hell's Gate cycling, and a morning ascent up Mt. Longonot.",
    image: "/images/safari-rift.jpg",
    imageAlt: "A scenic Rift Valley lake and surrounding landscape",
    highlights: [
      "Rift Valley escarpment panoramic viewpoint stop",
      "Lake Naivasha boat ride & walking safari on Crescent Island",
      "Hell's Gate gorge trek & Mt. Longonot crater hike",
    ],
    priceBreakdownTitle: "Quoted Weekend & Lodge Breakdown",
    priceTiers: [
      {
        label: "3D/2N Rift Weekend + Nairobi National Park Add-on",
        sublabel: "Kongoni Lodge Half-Board • Includes Naivasha boat, Hell's Gate, Longonot & NNP",
        price: "USD 597 / person",
        basis: "USD 1,194 Total (2 Pax)",
        recommended: true,
      },
      {
        label: "Naivasha 1-Night Full-Board: Leisure Apex / Sweet Lake",
        sublabel: "Ideal group or family overnight stay on Lake Naivasha",
        price: "USD 80 – 86 / room",
        basis: "Per Double Room (Full Board)",
      },
      {
        label: "Naivasha 1-Night Full-Board: Masada / Panorama / Blooming",
        sublabel: "Upgraded lakeside & hillside resort options",
        price: "USD 105 – 128 / room",
        basis: "Per Double Room (Full Board)",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi to Naivasha via Escarpment Viewpoint",
        summary:
          "2–3 hour scenic drive from Nairobi with a stop at the Great Rift Valley escarpment, checking in to Kongoni Lodge or your lakeside resort for dinner.",
      },
      {
        day: "Day 2",
        title: "Boat Ride, Crescent Island & Hell's Gate",
        summary:
          "Morning boat cruise past hippo pods and walking safari among giraffes on Crescent Island, followed by afternoon cycling or hiking through Hell's Gate National Park.",
      },
      {
        day: "Day 3",
        title: "Mt. Longonot Crater Hike & Return",
        summary:
          "Check out after breakfast for a morning hike up Mt. Longonot's volcanic rim before returning to Nairobi.",
      },
    ],
    inclusions: [
      "Return transport with professional driver-guide",
      "Lake Naivasha boat ride & Crescent Island tour fees",
      "Park entry fees (Hell's Gate & Mt. Longonot)",
      "Half-board accommodation (dinner & breakfast) + drinking water",
    ],
    exclusions: [
      "Bicycle hire at Hell's Gate (~USD 10–15)",
      "Lunches, hiking gear & personal tips",
    ],
    bookingNote: "Can be paired with Nairobi National Park + Elephant Orphanage on Day 4.",
  },
  {
    id: "amboseli-mara-4d",
    title: "4-Day Amboseli & Maasai Mara",
    region: "AMBOSELI & MAASAI MARA",
    duration: "4 DAYS / 3 NIGHTS",
    category: "Kenya Safaris",
    badge: "Most Requested",
    headlinePrice: "From USD 804 pp",
    paxBasis: "Based on 3 Pax sharing • All park entry fees included",
    description:
      "Kenya's two most iconic wildlife parks in one streamlined four-day journey—one night beneath Kilimanjaro in Amboseli and two nights on the Maasai Mara plains.",
    image: "/images/destination-mara.jpg",
    imageAlt: "Savannah wildlife in Maasai Mara",
    highlights: [
      "1 Night Amboseli + 2 Nights Maasai Mara",
      "4 days private transport in a 4x4 Safari Land Cruiser",
      "Three transparent lodge tiers to match your comfort budget",
    ],
    priceBreakdownTitle: "Lodge Tier Price Breakdown (Per Person)",
    priceTiers: [
      {
        label: "Tier 1: AA Lodge Amboseli + Olmoran Tented Camp",
        sublabel: "Best value full-board safari tier • Includes all park entry fees",
        price: "USD 804 / person",
        basis: "3 Pax Non-Resident (1 Triple)",
        recommended: true,
      },
      {
        label: "Tier 2: Amboseli Sopa + Sentrim Mara Lodge",
        sublabel: "Spacious cottage lodges in prime park locations",
        price: "USD 953 / person",
        basis: "3 Pax Non-Resident (1 Triple)",
      },
      {
        label: "Tier 3: Amboseli Sopa + Simba Oryx Nature Camp",
        sublabel: "Upgraded riverside tented camp experience in the Mara",
        price: "USD 1,036 / person",
        basis: "3 Pax Non-Resident (1 Triple)",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi to Amboseli National Park",
        summary:
          "Morning departure to Amboseli, lunch at your lodge, and afternoon game drive framed by Mount Kilimanjaro.",
      },
      {
        day: "Day 2",
        title: "Amboseli to Maasai Mara",
        summary:
          "Early breakfast and scenic transit across the Rift Valley to Maasai Mara, arriving for an evening game drive.",
      },
      {
        day: "Day 3",
        title: "Full-Day Maasai Mara Exploration",
        summary:
          "Full-day Big Five game drive across the savannah with picnic lunch and optional Maasai village visit.",
      },
      {
        day: "Day 4",
        title: "Morning Drive & Nairobi Drop-Off",
        summary:
          "Final sunrise wildlife viewing, breakfast at camp, and return transfer to Nairobi.",
      },
    ],
    inclusions: [
      "4 days transport in a 4x4 Safari Land Cruiser",
      "3 nights full-board accommodation",
      "All Amboseli & Maasai Mara park entry fees",
      "Exclusive game drives, professional guide & bottled water",
    ],
    exclusions: [
      "Tips & gratuities",
      "Optional Maasai village visit & lunch on final day",
    ],
    bookingNote: "Also available as a 2-pax double-room or family itinerary upon request.",
  },
  {
    id: "rift-lakes-mara-5d",
    title: "5-Day Rift Lakes & Maasai Mara",
    region: "NAIVASHA • NAKURU • MARA",
    duration: "5 DAYS / 4 NIGHTS",
    category: "Kenya Safaris",
    badge: "Van vs 4x4 Options",
    headlinePrice: "USD 3,529 – 3,914",
    paxBasis: "Total group quote for 3 Adults • Great Rift & Sopa Lodges",
    description:
      "The complete Kenyan Rift-to-savannah circuit linking Hell's Gate & Lake Naivasha, rhino-rich Lake Nakuru, and two unforgettable days in the Maasai Mara.",
    image: "/images/destination-nakuru.jpg",
    imageAlt: "Lake Nakuru shoreline and wildlife",
    highlights: [
      "Great Rift Valley Lodge (Naivasha), Nakuru Sopa & Sentrim Mara",
      "Compare Safari Van vs 4x4 Safari Land Cruiser pricing upfront",
      "Hell's Gate, boat ride, rhino sanctuary & Big Five plains",
    ],
    priceBreakdownTitle: "Vehicle Comparison Breakdown (3 Adults)",
    priceTiers: [
      {
        label: "Safari Tour Van (Pop-Up Roof, 5 Days)",
        sublabel: "4 nights accommodation • Full board (Nakuru HB) + guide",
        price: "USD 3,529 total",
        basis: "~USD 1,176 per person (3 Adults)",
      },
      {
        label: "4x4 Safari Land Cruiser (Pop-Up Roof, 5 Days)",
        sublabel: "Heavy-duty 4x4 comfort • 4 nights accommodation + guide",
        price: "USD 3,914 total",
        basis: "~USD 1,305 per person (3 Adults)",
        recommended: true,
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi – Naivasha (Hell's Gate & Boat Ride)",
        summary:
          "Morning transfer to Naivasha for cycling/walking in Hell's Gate and a scenic afternoon boat ride.",
      },
      {
        day: "Day 2",
        title: "Naivasha – Lake Nakuru National Park",
        summary:
          "Short scenic drive to Lake Nakuru for afternoon rhino, Rothschild giraffe, and flamingo tracking.",
      },
      {
        day: "Day 3–4",
        title: "Lake Nakuru – Maasai Mara Reserve",
        summary:
          "Cross into the Maasai Mara for two days of immersive game drives based at Sentrim Mara Lodge.",
      },
      {
        day: "Day 5",
        title: "Maasai Mara – Nairobi",
        summary:
          "Breakfast at camp and morning drive back to Nairobi for airport or hotel drop-off.",
      },
    ],
    inclusions: [
      "5 days transport in Safari Van or 4x4 Safari Land Cruiser",
      "4 nights accommodation (Great Rift Valley Lodge, Nakuru Sopa, Sentrim Mara)",
      "Full board in Naivasha & Mara; Half board at Nakuru",
      "Game drives, bottled drinking water & professional tour guide/driver",
    ],
    exclusions: [
      "Park entry fees (quoted transparently on booking confirmation)",
      "Tips, gratuities & optional excursions",
    ],
    bookingNote: "Lodge alternatives available based on travel season and availability.",
  },
  {
    id: "naivasha-mara-balloon-4d",
    title: "4-Day Naivasha & Mara Hot Air Balloon",
    region: "NAIVASHA & MAASAI MARA",
    duration: "4 DAYS / 3 NIGHTS",
    category: "Kenya Safaris",
    badge: "Includes Balloon",
    headlinePrice: "From USD 3,950 (2 Pax)",
    paxBasis: "2 Pax Non-Residents • Includes Hot Air Balloon & Park Fees",
    description:
      "Elevate your Maasai Mara experience with a dawn hot air balloon flight over the plains, paired with Lake Naivasha Sopa Lodge, Hell's Gate, and Mara Maisha or Jambo Mara.",
    image: "/images/intro-safari.jpg",
    imageAlt: "Golden sunrise over Maasai Mara plains",
    highlights: [
      "Hot air balloon safari over the Maasai Mara included",
      "All Maasai Mara (2 days) & Hell's Gate park fees included",
      "Private 4x4 Safari Land Cruiser for 2 travelers",
    ],
    priceBreakdownTitle: "Lodge Tier Breakdown (Total for 2 Pax)",
    priceTiers: [
      {
        label: "Naivasha Sopa + Jambo Mara Safari Lodge",
        sublabel: "Includes 4x4 Land Cruiser, Balloon Flight, Boat Ride & All Park Fees",
        price: "USD 3,950 total",
        basis: "USD 1,975 per person (2 Pax NR)",
        recommended: true,
      },
      {
        label: "Naivasha Sopa + Mara Maisha Camp",
        sublabel: "Luxury tented upgrade in the Mara + Balloon Flight & All Park Fees",
        price: "USD 4,779 total",
        basis: "USD 2,389.50 per person (2 Pax NR)",
      },
      {
        label: "Without Hot Air Balloon (Mara Maisha + Naivasha Resort)",
        sublabel: "4D/3N 4x4 Safari package with Maasai village highlight option",
        price: "USD 3,085 total",
        basis: "USD 1,542.50 per person (2 Pax NR)",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi – Lake Naivasha & Hell's Gate",
        summary:
          "Drive to Naivasha for Hell's Gate exploration and a tranquil Lake Naivasha boat ride; overnight at Naivasha Sopa Lodge (HB).",
      },
      {
        day: "Day 2",
        title: "Naivasha – Maasai Mara",
        summary:
          "Transfer to Maasai Mara for lunch and an afternoon game drive tracking predators.",
      },
      {
        day: "Day 3",
        title: "Sunrise Hot Air Balloon & Full-Day Safari",
        summary:
          "Pre-dawn transfer to the balloon launch site for a silent drift above the savannah at sunrise, followed by full-day game viewing.",
      },
      {
        day: "Day 4",
        title: "Return to Nairobi",
        summary: "Morning leisure at camp and scenic transfer back to Nairobi.",
      },
    ],
    inclusions: [
      "4 days transport in a private 4x4 Safari Land Cruiser",
      "Hot air balloon safari flight",
      "2 days Maasai Mara & Hell's Gate park entrance fees",
      "Lake Naivasha boat ride, meals as specified & bottled water",
    ],
    exclusions: [
      "Optional Maasai village visit",
      "Tips & anything not mentioned",
    ],
    bookingNote: "Balloon seats are capacity-limited and confirmed immediately on deposit.",
  },
  {
    id: "mt-kenya-sirimon-4d",
    title: "Mount Kenya Sirimon–Naro Moru Trek",
    region: "MOUNT KENYA (POINT LENANA 4,985M)",
    duration: "4 DAYS / 3 NIGHTS",
    category: "Hikes & Day Trips",
    badge: "Alpine Summit",
    headlinePrice: "USD 850 pp",
    paxBasis: "Based on 3 Pax Non-Residents • Full mountain crew included",
    description:
      "Ascend Mount Kenya along the scenic Sirimon trail through alpine moorlands and glacial valleys to catch sunrise atop Point Lenana (4,985m), descending via Naro Moru.",
    image: "/images/service-hiking.jpg",
    imageAlt: "Highland mountain ridge along Mount Kenya trek",
    highlights: [
      "Scenic Sirimon ascent & Naro Moru rainforest descent",
      "Professional mountain guide, porters & skilled expedition cook",
      "Full-board mountain meals, huts/camps & park fees included",
    ],
    priceBreakdownTitle: "Trek Package Breakdown",
    priceTiers: [
      {
        label: "4-Day Sirimon–Naro Moru Complete Expedition",
        sublabel: "Nairobi return transfers, mountain crew, camps/huts, park fees & full-board meals",
        price: "USD 850 / person",
        basis: "3 Pax Non-Resident (guaranteed trek on confirmation)",
        recommended: true,
      },
      {
        label: "AMREF Flying Doctors Evacuation Cover (Add-On)",
        sublabel: "Recommended high-altitude emergency evacuation coverage",
        price: "USD 24 / person",
        basis: "Optional mandatory safety add-on",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi – Sirimon Gate – Old Moses Camp",
        meta: "3–4 hrs • 9 km • 860m ascent (3,300m)",
        summary:
          "Depart Nairobi at 6:00 am for lunch in Nanyuki, proceed to Sirimon Gate (2,440m), and trek through montane forest and heathland to Old Moses Camp.",
      },
      {
        day: "Day 2",
        title: "Old Moses Camp – Shipton Camp",
        meta: "4,200m altitude • Mackinder's Valley",
        summary:
          "Cross the Ontulili and Likii North rivers through dramatic moorland into Mackinder's Valley with panoramic views of the main jagged peaks.",
      },
      {
        day: "Day 3",
        title: "Shipton Camp – Point Lenana – Old Moses",
        meta: "9–12 hrs • 21 km • Summit 4,985m at 6:30 am",
        summary:
          "3:00 am alpine push past lower Hall Tarns to reach Point Lenana for sunrise, descending to Shipton for breakfast and onward to Old Moses.",
      },
      {
        day: "Day 4",
        title: "Rainforest Walk & Return to Nairobi",
        meta: "2 hrs descent",
        summary:
          "Walk down through the lush mountain rainforest after breakfast to meet your vehicle back to Nairobi.",
      },
    ],
    inclusions: [
      "Start & finish transfers from Nairobi to mountain base",
      "All KWS park entrance fees & government taxes",
      "Full-board accommodation in mountain camps/huts (B, L, D)",
      "Professional mountain guide, porters, skilled cook & treated water",
    ],
    exclusions: [
      "AMREF emergency evacuation cover (USD 24)",
      "Personal trekking gear & mountain clothing",
      "Tips, airport transfers & Nairobi pre/post hotel stays",
    ],
    bookingNote: "Custom 5-day Chogoria traverse and resident rates available on request.",
  },
  {
    id: "nairobi-national-park",
    title: "Nairobi National Park Day Safari",
    region: "NAIROBI, KENYA (7 KM FROM CBD)",
    duration: "HALF / FULL DAY",
    category: "Hikes & Day Trips",
    badge: "City Wildlife",
    headlinePrice: "USD 38 – 130 pp",
    paxBasis: "Per person sharing • Scales transparently from 2 to 6 Pax",
    description:
      "Experience lions, black rhinos, leopards, and 400+ bird species framed against Nairobi's city skyline—with optional advance booking for the David Sheldrick Elephant Orphanage.",
    image: "/images/package-nairobi.jpg",
    imageAlt: "Wildlife with Nairobi savannah backdrop",
    highlights: [
      "Kenya's oldest national park (est. 1946) just 7 km from CBD",
      "Hotel pickup & drop-off in Nairobi included",
      "Transparent per-person pricing for 2 to 6 travelers",
    ],
    priceBreakdownTitle: "Transport Charges by Group Size (Per Person Sharing)",
    priceTiers: [
      {
        label: "2 Travelers (2 Pax)",
        sublabel: "Private Safari Van vs 4x4 Land Cruiser",
        price: "USD 110 (Van) / USD 130 (4x4)",
        basis: "Per person sharing",
      },
      {
        label: "3 Travelers (3 Pax)",
        sublabel: "Private Safari Van vs 4x4 Land Cruiser",
        price: "USD 74 (Van) / USD 87 (4x4)",
        basis: "Per person sharing",
      },
      {
        label: "4 Travelers (4 Pax)",
        sublabel: "Private Safari Van vs 4x4 Land Cruiser",
        price: "USD 55 (Van) / USD 65 (4x4)",
        basis: "Per person sharing",
        recommended: true,
      },
      {
        label: "5–6 Travelers (5–6 Pax)",
        sublabel: "Ideal for families & small layover groups",
        price: "USD 38–44 (Van) / USD 45–52 (4x4)",
        basis: "Per person sharing",
      },
    ],
    itinerary: [
      {
        day: "Morning",
        title: "Hotel Pickup & Nairobi National Park Game Drive",
        summary:
          "Early pickup for prime predator tracking across the 117 sq km savannah sanctuary, stopping at the Ivory Burning Site monument.",
      },
      {
        day: "Midday",
        title: "Optional Sheldrick Elephant Orphanage (11:00 am)",
        summary:
          "Visit the famed elephant orphanage (USD 20/adult; requires 48-hour advance booking) before drop-off at your hotel or airport.",
      },
    ],
    inclusions: [
      "Nairobi hotel pickup and drop-off",
      "Private transport in Safari Van or 4x4 Land Cruiser",
      "Exclusive game drive with professional driver/guide",
      "Bottled drinking water",
    ],
    exclusions: [
      "Park entry fee (USD 43 per non-resident adult, paid at gate)",
      "David Sheldrick Elephant Orphanage entry (USD 20/adult, book 48h prior)",
    ],
    bookingNote: "Great for layovers, business travelers, or Day 1 arrival warm-ups.",
  },
  {
    id: "kenya-tanzania-crossborder-5d",
    title: "5-Day Kenya & Tanzania Cross-Border",
    region: "MAASAI MARA • SERENGETI • ARUSHA",
    duration: "5 DAYS / 4 NIGHTS",
    category: "Cross-Border & Islands",
    badge: "Two Countries",
    headlinePrice: "USD 2,183 pp",
    paxBasis: "3 Pax sharing • Mara (AA Lodge) + Serengeti (Embalakai Camp)",
    description:
      "Trace the continuous ecosystem from Kenya's Maasai Mara across the Isebania border straight into Tanzania's Serengeti National Park and Ngorongoro highlands, concluding in Arusha.",
    image: "/images/package-serengeti.jpg",
    imageAlt: "Acacia plains across Maasai Mara and Serengeti",
    highlights: [
      "Seamless Isebania border handover between Kenya & Tanzania guides",
      "2 nights Maasai Mara + 2 nights Serengeti / Ngorongoro tented camp",
      "Clear cost split between Kenya & Tanzania legs",
    ],
    priceBreakdownTitle: "Leg-by-Leg Price Breakdown (Per Adult Sharing)",
    priceTiers: [
      {
        label: "Leg 1: Maasai Mara (3 Days / 2 Nights)",
        sublabel: "AA Lodge Mara full board, game drives & park fees",
        price: "USD 680 / adult",
        basis: "Kenya leg subtotal",
      },
      {
        label: "Leg 2: Serengeti & Ngorongoro Transfer (3 Days / 2 Nights)",
        sublabel: "Embalakai Tented Camp, Serengeti fees & Arusha drop-off",
        price: "USD 1,503 / adult",
        basis: "Tanzania leg subtotal",
      },
      {
        label: "Complete 5-Day Cross-Border Package",
        sublabel: "Combined Nairobi-to-Arusha expedition",
        price: "USD 2,183 / adult",
        basis: "Total per adult sharing",
        recommended: true,
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Nairobi – Maasai Mara",
        summary:
          "Transfer from Nairobi to AA Lodge Mara for lunch and an evening savannah game drive.",
      },
      {
        day: "Day 2",
        title: "Full-Day Maasai Mara",
        summary:
          "Full-day packed-lunch safari exploring the Mara reserve, with optional Maasai village visit.",
      },
      {
        day: "Day 3",
        title: "Maasai Mara – Isebania Border – Serengeti",
        summary:
          "Cross at Isebania to meet your Tanzanian guide and drive straight into Serengeti National Park to Embalakai Tented Camp.",
      },
      {
        day: "Day 4",
        title: "Full-Day Serengeti National Park",
        summary:
          "Sunrise-to-sunset Serengeti game drives tracking wildebeest, lions, and leopards.",
      },
      {
        day: "Day 5",
        title: "Serengeti – Arusha Drop-Off",
        summary:
          "Morning wildlife viewing en route to Arusha hotel or airport.",
      },
    ],
    inclusions: [
      "4x4 Safari vehicle transport in both Kenya and Tanzania",
      "2 nights Mara + 2 nights Serengeti/Ngorongoro full-board stays",
      "All Kenya & Tanzania park entrance fees",
      "English-speaking driver-guides, mineral water & Arusha transfer",
    ],
    exclusions: [
      "Visas, transaction fees & optional Maasai village visit",
      "Tips & gratuities",
    ],
    bookingNote: "Extendable into a 10-day Kenya–Tanzania–Zanzibar circuit (USD 4,775 pp).",
  },
  {
    id: "zanzibar-escape-5d",
    title: "5-Day Zanzibar Island Escape",
    region: "ZANZIBAR, TANZANIA",
    duration: "5 DAYS / 4 NIGHTS",
    category: "Cross-Border & Islands",
    badge: "Flights Included",
    headlinePrice: "From USD 3,470 (Family of 4)",
    paxBasis: "2 Adults & 2 Kids • Return flights, transfers & tours included",
    description:
      "An effortless tropical island getaway pairing return economy flights and Half-Board resort stays with private Stone Town spice tours, Mnemba snorkeling, and dolphin excursions.",
    image: "/images/cta-safari.jpg",
    imageAlt: "White sand and turquoise Indian Ocean shore",
    highlights: [
      "Return economy flight tickets & private Zanzibar airport transfers",
      "Private Stone Town & Spice Farm tour, Mnemba Island & Dolphin tour",
      "Choice of 5 vetted 3* to 5* beachfront & villa resorts",
    ],
    priceBreakdownTitle: "Zanzibar Resort Options (Total Family of 4 Cost)",
    priceTiers: [
      {
        label: "Moja Tuu The Luxury Villas & Nature Retreat 4*",
        sublabel: "Family Room • Half Board + Flights + Private Excursions",
        price: "USD 3,470 total",
        basis: "Family (2 Adults + 2 Kids)",
        recommended: true,
      },
      {
        label: "White Paradise Zanzibar 4*",
        sublabel: "Standard Room • Half Board + Flights + Private Excursions",
        price: "USD 3,778 total",
        basis: "Family (2 Adults + 2 Kids)",
      },
      {
        label: "Pongwe Bay Resort 4* / Jaz Adonia 3*",
        sublabel: "Junior Suite or Family Deluxe Room • Half Board",
        price: "USD 3,872 – 3,927 total",
        basis: "Family (2 Adults + 2 Kids)",
      },
      {
        label: "Tui Blue Bahari Zanzibar 5*",
        sublabel: "Junior Suite • 5-Star Luxury Half Board + Flights",
        price: "USD 3,982 total",
        basis: "Family (2 Adults + 2 Kids)",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & Private Beachfront Transfer",
        summary:
          "Meet-and-greet by our airport representative on arrival in Zanzibar and private transfer to your resort.",
      },
      {
        day: "Day 2",
        title: "Private Stone Town & Spice Farm Tour",
        summary:
          "Explore UNESCO Stone Town's carved doors and alleyways followed by an aromatic spice plantation walk.",
      },
      {
        day: "Day 3",
        title: "Mnemba Island Snorkeling & Dolphin Tour",
        summary:
          "Private boat excursion to Mnemba Atoll reefs for snorkeling and morning dolphin spotting.",
      },
      {
        day: "Day 4–5",
        title: "Beach Leisure & Return Flight",
        summary:
          "Unwind on powder-white sands before private return airport transfer for your flight home.",
      },
    ],
    inclusions: [
      "4 nights Half-Board accommodation at selected resort",
      "Return economy flight tickets & private return airport transfers",
      "Private Stone Town + Spice Farm tour, Mnemba Island & Dolphin tour",
    ],
    exclusions: [
      "Mandatory Zanzibar travel insurance & local infrastructure tax",
      "Lunches & personal gratuities",
    ],
    bookingNote: "Couples and honeymoon packages also available on request.",
  },
  {
    id: "capetown-winelands-5d",
    title: "5-Day Cape Town & Winelands",
    region: "CAPE TOWN, SOUTH AFRICA",
    duration: "5 DAYS / 4 NIGHTS",
    category: "Cross-Border & Islands",
    badge: "Kenya Airways Incl.",
    headlinePrice: "From USD 1,250 pp",
    paxBasis: "Per person sharing (2 Adults) • Return KQ flights included",
    description:
      "Discover Table Mountain's dramatic coastline, historic Stellenbosch winelands, and Boulders Beach penguins with return Kenya Airways flights and curated half-day guided tours.",
    image: "/images/package-capetown.jpg",
    imageAlt: "Cape Town coastline and Table Mountain vista",
    highlights: [
      "Return Kenya Airways flights & return airport transfers",
      "Half-day Cape Town City Tour & Half-day Winelands Tour",
      "Cape Point, Boulders Beach penguins & funicular train ride",
    ],
    priceBreakdownTitle: "Hotel Tier Breakdown (Per Person Sharing)",
    priceTiers: [
      {
        label: "Signature Lux Hotel by Onomo (Foreshore)",
        sublabel: "4 nights B&B + KQ return flights + all 3 excursions",
        price: "USD 1,250 pps",
        basis: "Per person sharing (2 Adults)",
        recommended: true,
      },
      {
        label: "DoubleTree by Hilton Cape Town",
        sublabel: "4 nights B&B + KQ return flights + all 3 excursions",
        price: "USD 1,255 pps",
        basis: "Per person sharing (2 Adults)",
      },
      {
        label: "Signature Lux by Onomo (Waterfront)",
        sublabel: "4 nights B&B near V&A Waterfront + flights + tours",
        price: "USD 1,270 pps",
        basis: "Per person sharing (2 Adults)",
      },
      {
        label: "The Capetonian Hotel",
        sublabel: "4 nights B&B + KQ return flights + all 3 excursions",
        price: "USD 1,300 pps",
        basis: "Per person sharing (2 Adults)",
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Cape Town",
        summary: "Fly Kenya Airways to Cape Town with private transfer to your hotel.",
      },
      {
        day: "Day 2",
        title: "Half-Day City Tour & Winelands",
        summary:
          "Morning heritage city tour followed by an afternoon Winelands tasting excursion.",
      },
      {
        day: "Day 3",
        title: "Cape Point, Boulders Beach & Funicular",
        summary:
          "Scenic coastal peninsula tour visiting Cape Point, the Flying Dutchman funicular, and Boulders Beach penguins.",
      },
      {
        day: "Day 4–5",
        title: "Waterfront Leisure & Return Flight",
        summary: "Free day for Table Mountain cableway or shopping before airport transfer.",
      },
    ],
    inclusions: [
      "4 nights B&B accommodation at chosen hotel",
      "Return flight tickets (Kenya Airways) & return airport transfers",
      "Half-day City Tour, Half-day Winelands Tour & Cape Point + Boulders Beach",
    ],
    exclusions: ["South Africa visa fees & personal expenses"],
    bookingNote: "Flight fares subject to availability at time of confirmation.",
  },
  {
    id: "kenya-bush-lamu-13d",
    title: "13-Day Grand Kenya Bush & Lamu Coast",
    region: "OL PEJETA • NAKURU • MARA • AMBOSELI • TSAVO • LAMU",
    duration: "13 DAYS / 12 NIGHTS",
    category: "Cross-Border & Islands",
    badge: "Grand Circuit",
    headlinePrice: "USD 2,450 pp",
    paxBasis: "Mid-range circuit • Full-board safaris + return Lamu flights",
    description:
      "Kenya's signature coast-to-highlands expedition linking Sweetwaters Ol Pejeta, Lake Nakuru, Maasai Mara, Amboseli, Saltlick Tsavo, and three days at Lamu's Peponi House.",
    image: "/images/destination-amboseli.jpg",
    imageAlt: "Grand Kenya safari circuit from savannah to coast",
    highlights: [
      "10 days in a 4x4 safari jeep + round-trip flights to Lamu",
      "Sweetwaters Serena, Lake Nakuru Lodge, Mara Maisha, Amboseli Sopa & Saltlick",
      "3 nights relaxing at Peponi House on Lamu Island",
    ],
    priceBreakdownTitle: "Complete Circuit Rate",
    priceTiers: [
      {
        label: "13-Day Full Bush & Lamu Island Package",
        sublabel: "Mid-range full-board lodges, all park fees, 4x4 jeep, transfers & Lamu flights",
        price: "USD 2,450 / person",
        basis: "Per person sharing (50% deposit confirms)",
        recommended: true,
      },
    ],
    itinerary: [
      {
        day: "Day 1–3",
        title: "Nairobi, Ol Pejeta Conservancy & Kirinyaga",
        summary:
          "Arrive at Ole Sereni Nairobi, then head north to Serena Sweetwaters in Ol Pejeta for rhino & chimpanzee sanctuary tracking.",
      },
      {
        day: "Day 4–6",
        title: "Lake Nakuru & Two Days in Maasai Mara",
        summary:
          "Game drives at Lake Nakuru Lodge followed by two full days at Mara Maisha Camp on the savannah.",
      },
      {
        day: "Day 7–9",
        title: "Amboseli Sopa & Saltlick Safari Lodge (Tsavo)",
        summary:
          "Track elephants beneath Kilimanjaro in Amboseli, then continue to iconic stilted Saltlick Lodge in Tsavo.",
      },
      {
        day: "Day 10–13",
        title: "Mombasa – Lamu Island (Peponi House) & Return",
        summary:
          "Fly to Lamu for three restorative days at Peponi House before your return flight to Nairobi.",
      },
    ],
    inclusions: [
      "Airport-to-hotel & Lamu airport transfers",
      "10 days transport in a 4x4 safari jeep",
      "Full-board accommodations & all park/conservation fees",
      "Round-trip flights to/from Lamu + professional driver-guide",
    ],
    exclusions: [
      "Optional hot air balloon & Maasai village visit",
      "Tips, gratuities & Kirinyaga night if customized",
    ],
    bookingNote: "50% deposit confirms lodges and Lamu flight allocation.",
  },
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
      "Bespoke African itineraries sculpted around your travel dates, wildlife dreams, and preferred camps—from 4-day Mara & Amboseli classics to 13-day bush-and-Lamu circuits.",
    image: "/images/safari-hero.jpg",
    imageAlt: "Private sunset safari across the African savannah",
    icon: "compass",
    startingPrice: "From USD 804 pp",
    turnaround: "24h itinerary draft",
    highlights: [
      "Private 4x4 Land Cruiser & senior naturalist guide",
      "Handpicked lodges (Sopa, Sentrim, Mara Maisha, Saltlick, Peponi)",
      "Flexible game drives, hot air balloons & cross-border Serengeti links",
    ],
    optionsTitle: "Signature Custom Styles",
    options: [
      {
        name: "Amboseli + Maasai Mara (4D/3N)",
        detail: "1 night Amboseli + 2 nights Mara in 4x4 Cruiser from USD 804–1,036 pp.",
        badge: "Most Requested",
      },
      {
        name: "Kenya–Tanzania Cross-Border",
        detail: "Maasai Mara into Serengeti via Isebania border from USD 2,183 pp.",
      },
      {
        name: "13-Day Grand Kenya & Lamu",
        detail: "Ol Pejeta, Nakuru, Mara, Amboseli, Tsavo & Peponi House Lamu from USD 2,450 pp.",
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
      "Thoughtfully structured group-joining and resident-friendly safaris that keep wildlife encounters extraordinary while keeping Safari Van & camp pricing transparent.",
    image: "/images/service-budget-safari.jpg",
    imageAlt: "Scenic tented camp valley for value safari travelers",
    icon: "wallet",
    startingPrice: "From KSh 115,000 / grp",
    turnaround: "Weekly departures",
    highlights: [
      "Pop-up roof Safari Vans with guaranteed window seats",
      "Vetted camps like Enkorock Mara, AA Lodge, Olmoran & Sentrim",
      "Clear resident (KSh) & non-resident (USD) park fee breakdowns",
    ],
    optionsTitle: "Popular Value Departures",
    options: [
      {
        name: "3D/2N Mara Group Joining",
        detail: "Enkorock Mara Camp (KSh 218,900) or Mara Sopa (KSh 246,400) for 4 pax.",
        badge: "Best Value",
      },
      {
        name: "2D/1N Express Amboseli",
        detail: "Sentrim Amboseli for 3 adults at KSh 115,000 (Van) / KSh 135,551 (4x4).",
      },
      {
        name: "Nairobi National Park Day Trip",
        detail: "2 to 6 pax scaling down to USD 38 pp in a Safari Van.",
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
      "From 4-day alpine ascents up Mount Kenya (Point Lenana 4,985m via Sirimon–Naro Moru) to energizing weekend treks through Hell's Gate and Mt. Longonot.",
    image: "/images/service-hiking.jpg",
    imageAlt: "Hiker overlooking dramatic highland mountain ridges",
    icon: "mountain",
    startingPrice: "From USD 850 (Mt. Kenya)",
    turnaround: "Certified mountain crew",
    highlights: [
      "KWS-certified mountain guides, porters & expedition cooks",
      "Old Moses (3,300m) -> Shipton (4,200m) -> Point Lenana (4,985m) pacing",
      "Full-board mountain huts/camps, park taxes & treated water",
    ],
    optionsTitle: "Trail & Summit Expeditions",
    options: [
      {
        name: "Mt. Kenya Sirimon–Naro Moru (4 Days)",
        detail: "USD 850 pp (3 pax NR) incl. Nairobi base transfers & mountain crew.",
        badge: "Iconic Climb",
      },
      {
        name: "Mt. Longonot & Hell's Gate Weekend",
        detail: "Paired with Lake Naivasha boat rides & Crescent Island from USD 597 pp.",
      },
      {
        name: "Mt. Kilimanjaro Routes",
        detail: "Fully supported Machame and Lemosho ascents with cross-border logistics.",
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
      "Reliable, park-ready 4x4 Safari Land Cruisers, pop-up roof Safari Vans, and executive SUVs—available with a seasoned driver-guide or for confident self-drive.",
    image: "/images/service-car-rental.jpg",
    imageAlt: "4x4 off-road SUV parked along scenic highland terrain",
    icon: "car",
    startingPrice: "From USD 120 / day",
    turnaround: "Instant fleet check",
    highlights: [
      "Extended 4x4 Land Cruisers & pop-up roof Safari Tour Vans",
      "Comprehensive insurance, dual fuel tanks & 24/7 roadside recovery",
      "Transparent Van vs 4x4 Cruiser upgrade pricing on every route",
    ],
    optionsTitle: "Available Fleet",
    options: [
      {
        name: "4x4 Safari Land Cruiser (7-Seater)",
        detail: "Pop-up game viewing roof, VHF radio & heavy-duty suspension.",
        badge: "Park Ready",
      },
      {
        name: "4x4 Safari Tour Van (7-Seater)",
        detail: "Smart budget pop-up roof touring van (saves ~10–18% vs Cruiser).",
      },
      {
        name: "Executive Land Cruiser Prado / TX",
        detail: "Ideal for business, highland road trips, or self-drive escapes.",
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
      "International Kenya Airways ticketing (Cape Town, Zanzibar & beyond), domestic bush flights out of Wilson Airport, and Lamu or Mara air links integrated into your itinerary.",
    image: "/images/service-flights.jpg",
    imageAlt: "Aircraft wing above clouds at golden hour",
    icon: "plane",
    startingPrice: "Live Fare Quotes",
    turnaround: "Same-day ticketing",
    highlights: [
      "Domestic bush flights to Maasai Mara, Amboseli, Samburu, Lamu & Diani",
      "Regional package ticketing (Zanzibar & Cape Town Kenya Airways)",
      "Private Cessna Caravan & executive twin-engine charters on demand",
    ],
    optionsTitle: "Air Travel Solutions",
    options: [
      {
        name: "Domestic Bush & Lamu Flights",
        detail: "Direct connections from Nairobi Wilson to Mara strips and Lamu Island.",
        badge: "Time Saver",
      },
      {
        name: "Zanzibar & Cape Town Packages",
        detail: "Bundled return economy flights with airport meet-and-greet.",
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
      "Punctual, flight-tracked pickups from JKIA, Wilson, Moi, Zanzibar, and Cape Town airports with warm local hosts and seamless inter-hotel connections.",
    image: "/images/service-transfers.jpg",
    imageAlt: "Executive transfer vehicle ready for airport arrival",
    icon: "navigation",
    startingPrice: "From USD 35 / transfer",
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
      "Unwind along the Indian Ocean—from 5-day family packages in Zanzibar (Moja Tuu to Tui Blue Bahari) to Lamu's Peponi House, Diani, and Cape Town coastal tours.",
    image: "/images/cta-safari.jpg",
    imageAlt: "Turquoise Indian Ocean waves along white sandy beach",
    icon: "waves",
    startingPrice: "From USD 420 / escape",
    turnaround: "Bush-to-beach pairing",
    highlights: [
      "Zanzibar family & couples resorts with return flights and Mnemba tours",
      "Lamu Island Peponi House stays paired with bush safaris",
      "Diani & Mombasa departures connected straight to Amboseli & Tsavo",
    ],
    optionsTitle: "Featured Coastal Retreats",
    options: [
      {
        name: "Zanzibar Island (5D/4N)",
        detail: "From USD 3,470 total for a family of 4 incl. flights, Stone Town & Mnemba.",
        badge: "Flights + Tours",
      },
      {
        name: "Lamu Archipelago Heritage",
        detail: "Slow-paced dhow sailing, Shela dunes, and Peponi House charm.",
      },
      {
        name: "Diani & Galu Shores",
        detail: "Barefoot ocean retreats easily combined with Tsavo or Amboseli.",
      },
    ],
  },
  {
    id: "lodge-reservations",
    title: "Lodge, Camp & Villa Stays",
    category: "Stays & Concierge",
    tagline: "WHERE YOU WAKE MATTERS",
    description:
      "Access contracted partner rates across Kenya's favorite safari lodges and lakeside retreats—from Leisure Apex ($80) & Sweet Lake ($86) in Naivasha to Sentrim, Sopa, and Mara Maisha.",
    image: "/images/experience-lodge.jpg",
    imageAlt: "Intimate luxury safari lodge overlooking wilderness",
    icon: "bed",
    startingPrice: "From USD 80 / room",
    turnaround: "Direct camp allocation",
    highlights: [
      "Contracted partner rates at Sopa, Sentrim, AA Lodge, Ol Tukai & Mara Maisha",
      "Lake Naivasha full-board double rooms from USD 80 to USD 128",
      "Honest guidance on seasonal availability and family room setups",
    ],
    optionsTitle: "Partner Stay Categories",
    options: [
      {
        name: "Mara & Amboseli Safari Lodges",
        detail: "Sentrim, AA Lodge, Sopa Lodges, Olmoran, Ol Tukai & Mara Maisha.",
      },
      {
        name: "Naivasha Full-Board Retreats",
        detail: "Leisure Apex ($80), Sweet Lake ($86), Masada ($105), Panorama ($116), Kongoni.",
        badge: "Contracted Rates",
      },
      {
        name: "Zanzibar & Cape Town Hotels",
        detail: "Moja Tuu, Tui Blue Bahari, DoubleTree Hilton & Signature Lux Waterfront.",
      },
    ],
  },
];

export const serviceFaqs: ServiceFaq[] = [
  {
    question: "Can I combine multiple services into one seamless itinerary?",
    answer:
      "Yes—that is what Vespers does best. You can pair a 4x4 rental or budget safari with domestic bush flights, an airport transfer, and a Zanzibar or Diani extension under one coordinated booking.",
  },
  {
    question: "How much difference does Safari Van vs 4x4 Land Cruiser make?",
    answer:
      "Choosing a pop-up roof Safari Van typically saves 10–18% compared to a 4x4 Land Cruiser (for example, USD 3,529 vs USD 3,914 on a 5-day Rift & Mara circuit, or KSh 115,000 vs KSh 135,551 on a 2-day Amboseli trip). Both include pop-up viewing roofs and a professional driver-guide.",
  },
  {
    question: "What is the deposit & booking confirmation policy?",
    answer:
      "All bookings are confirmed upon a 50% deposit, with lodge rooms and flight fares locked in at current contracted rates upon confirmation.",
  },
  {
    question: "Do you handle both Kenyan Resident (KSh) and Non-Resident (USD) rates?",
    answer:
      "Yes! All of our Kenya safaris, Naivasha getaways, and Amboseli/Mara packages can be quoted in Kenyan Shillings for residents/citizens or USD for international visitors, with park entry fees itemized clearly.",
  },
];
