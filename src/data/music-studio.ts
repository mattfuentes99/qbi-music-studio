import iconBurger from "@/assets/icons/burger.png";
import iconBurgerFries from "@/assets/icons/burger-fries.png";
import iconBurgerFriesSoda from "@/assets/icons/burger-fries-soda.png";
import sirFraktal from "@/assets/team/sir-fraktal.jpg.asset.json";
import juliaMarro from "@/assets/team/julia-marro.png.asset.json";
import tinYanChan from "@/assets/team/tin-yan-chan.png.asset.json";
import marcosCantun from "@/assets/team/marcos-cantun.png.asset.json";
import maxNunes from "@/assets/team/max-nunes.png.asset.json";

/**
 * QBI! Music Studio — landing content.
 * All conversion CTAs open the booking popup; BOOKING_URL (the inquiry form
 * section) stays as their href, the fallback when scripts are off.
 */
export const BOOKING_URL = "#inquiry";

/** zcal booking page shown in the booking popup. */
export const ZCAL_URL = "https://zcal.co/i/55SocyVK";

export const studioNavLinks = [
  { label: "Pricing", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Our Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export type Package = {
  label: string;
  name: string;
  icon: string;
  iconAlt: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  popular?: boolean;
  note?: string;
};

export const packages: Package[] = [
  {
    label: "THE SINGLE",
    name: "Custom Production",
    icon: iconBurger,
    iconAlt: "Cheeseburger icon",
    price: "$100",
    tagline: "Your idea, turned into an original beat.",
    features: [
      "One custom instrumental produced from scratch",
      "A dedicated discovery call",
      "A one-on-one creative session with your producer",
      "Initial delivery within 7 calendar days of brief approval",
      "Unlimited revisions",
      "Final instrumental as a high-quality WAV file",
      "MP3 reference file",
      "You own your beat & master — no royalties, no extra fees",
      "Guidance on next steps for recording your vocals",
    ],
    cta: "START WITH THE SINGLE",
  },
  {
    name: "Production + Mixing",
    label: "THE COMBO",
    icon: iconBurgerFries,
    iconAlt: "Cheeseburger and fries icon",
    price: "$180",
    tagline: "Your custom beat, mixed around your vocals.",
    popular: true,
    features: [
      "Everything in THE SINGLE",
      "Professional mixing of your vocals with the instrumental",
      "Vocal balance, EQ, compression, effects and sonic cohesion",
      "Initial delivery within 10 calendar days of brief + vocals",
      "Unlimited revisions to production and mix",
      "Final stereo WAV and MP3 files",
      "You own your beat & master — no royalties, no extra fees",
      "A final version designed to sound cohesive and release-ready",
    ],
    note: "Vocal mixing begins once you record and submit your vocals over the approved instrumental, following the technical instructions we provide.",
    cta: "BUILD MY RECORD",
  },
  {
    name: "Production + Mixing + Mastering",
    label: "THE FULL MEAL",
    icon: iconBurgerFriesSoda,
    iconAlt: "Cheeseburger, fries and soda icon",
    price: "$250",
    tagline: "Everything you need to take your track from idea to release-ready.",
    features: [
      "Everything in THE COMBO",
      "Professional stereo mastering after mix approval",
      "Final loudness and tonal balance optimization",
      "Initial delivery within 12 calendar days of brief + vocals",
      "Unlimited revisions across production, mix and master",
      "Final mastered WAV and MP3 files",
      "You own your beat & master — no royalties, no extra fees",
      "Final quality-control review of the delivered audio",
    ],
    cta: "GET MY TRACK RELEASE-READY",
  },
];

export const steps = [
  {
    number: "01",
    title: "PLACE YOUR ORDER",
    description:
      "A discovery call to understand your sound, goals and references. A playlist or a voice note is more than enough.",
  },
  {
    number: "02",
    title: "CONFIRM IT",
    description:
      "We agree on the package, scope and timeline. Once signed, we start cooking.",
  },
  {
    number: "03",
    title: "WE COOK, YOU TASTE",
    description:
      "You refine the direction with your producer and get a first version within your package's timeline.",
  },
  {
    number: "04",
    title: "ORDER UP!",
    description:
      "We refine, mix and master where applicable, and deliver your final release-ready audio.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  location: string;
  bio: string;
  specialties: string[];
  photo: string;
  alt: string;
  website?: string;
};

export const team: TeamMember[] = [
  {
    name: "Sir Fraktal",
    role: "PRODUCER",
    location: "BUENOS AIRES, AR",
    bio: "His sound is built around sampling, layered synthesizers, hard-hitting drums, and dark, cinematic textures. He moves between rap, trap, and atmospheric production, creating nocturnal soundscapes where every artist can find their own space.",
    specialties: ["Sampling", "Rap", "Trap", "Dark & Cinematic Production"],
    photo: sirFraktal.url,
    alt: "Portrait of Sir Fraktal, producer at QBI! Music Studio",
  },
  {
    name: "Julia Marro",
    role: "PRODUCER",
    location: "BOSTON, MA",
    bio: "Producer with a wide-ranging musical palette, from pop, electronic music, R&B, and Latin music to hip-hop, rock, disco, and tango. With a degree in Independent Recording & Production, and a minor in Psychology, from Berklee College of Music.",
    specialties: ["Pop", "R&B", "Electronic", "Latin", "Hip-Hop", "Genre-Blending"],
    photo: juliaMarro.url,
    alt: "Portrait of Julia Marro, producer at QBI! Music Studio",
    website: "https://juliamarro.com/",
  },
  {
    name: "Tin Yan Chan",
    role: "MIXING ENGINEER",
    location: "Hong Kong",
    bio: "From a background in classical music to audio engineering, Tin Yan brings a musician's ear and a detail-oriented approach to mixing. Berklee MPTI, Class of 2025.",
    specialties: ["Mixing", "Musical Detail", "Sonic Balance"],
    photo: tinYanChan.url,
    alt: "Portrait of Tin Yan Chan, mixing engineer at QBI! Music Studio",
  },
  {
    name: "Marcos Cantún",
    role: "MIXING & MASTERING ENGINEER",
    location: "MONTERREY, MX",
    bio: "Recording and mixing engineer. Berklee MPTI, Class of 2025, bringing a focused, technical approach to the final sound of every track.",
    specialties: ["Recording", "Mixing", "Mastering"],
    photo: marcosCantun.url,
    alt: "Portrait of Marcos Cantún, mixing and mastering engineer at QBI! Music Studio",
  },
  {
    name: "Max Nunes",
    role: "MIXING & MASTERING ENGINEER",
    location: "NEW YORK, NY",
    bio: "Singer, songwriter, and producer at The Ballroom Nashville. Max combines an artist's perspective with a production-driven approach to mixing and mastering, helping songs feel cohesive and finished.",
    specialties: ["Songwriting", "Production", "Mixing", "Mastering"],
    photo: maxNunes.url,
    alt: "Portrait of Max Nunes, mixing and mastering engineer at QBI! Music Studio",
    website: "https://www.sundaes.band/",
  },
];

export const faqs = [
  {
    question: "What exactly is custom beat production?",
    answer:
      "We create an original instrumental specifically for your project. Rather than selecting an existing beat from a catalog, we work with your references, ideas, and artistic direction to build something that fits you.",
  },
  {
    question: "How do I record my vocals?",
    answer:
      "We take care of the beatmaking, but to deliver a complete mix and/or master, we'll need your vocals recorded over the instrumental. You can record at home using your computer, home studio, or whatever equipment you have available. We'll work with your recordings to make your track sound as professional as possible. Prefer a professional recording environment? You can also record at an external studio. We'll discuss your setup and recording options during the discovery call to find what works best for your project.\n\nIf you'd like to record in person, we can arrange studio sessions in Boston, MA; Valencia (ES); or Buenos Aires (AR), for an additional fee.",
  },
  {
    question: "Do I need to know exactly what I want?",
    answer:
      "Not at all. You can bring reference songs, a playlist, a voice note, lyrics, or just a feeling. We'll help you translate that into a clear creative direction.",
  },
  {
    question: "How long does the process take?",
    answer:
      "Our initial delivery timelines depend on the package: up to 7 calendar days for THE SINGLE, 10 for THE COMBO, and 12 for THE FULL MEAL. For packages involving mixing and mastering, the timeline starts once we have the approved brief and the required vocal recordings. We'll confirm the exact schedule before starting.",
  },
  {
    question: "What if I want changes to the beat?",
    answer:
      "Every package includes unlimited revisions. We'll gather your feedback and keep refining the production together until it sounds exactly the way you want.",
  },
  {
    question: "How does mixing work if I choose THE COMBO or THE FULL MEAL?",
    answer:
      "Once your instrumental is approved, you'll record your vocals over it and send us the files following our recording guidelines. Our engineer will then mix your vocals with the production. THE FULL MEAL also includes mastering after the mix is approved.",
  },
  {
    question: "Can I release and monetize my song on Spotify, Apple Music, and other platforms?",
    answer:
      "Absolutely. Once you purchase your production, you own the final master recording and can release, distribute, and monetize your song without owing us royalties or additional fees. All we ask is that you credit the producer and, where applicable, the mixing and mastering engineers in your release credits.\n\nIf your beat uses royalty-free sounds, social media monetization has one limit: see the question about samples.",
  },
  {
    question: "Do I own the beat?",
    answer:
      "Yes. Once you purchase your custom production, the beat and the resulting master recording are yours. You can release, distribute, and monetize your music without owing us royalties or additional fees. All we ask is that you credit the producer and, where applicable, the mixing and mastering engineers.\n\nThe beat is made for your music, so you can't resell it on its own. And if it uses royalty-free sounds, those can't be exclusive to anyone: see the question about samples.",
  },
  {
    question: "Can I register the song in my name? What if my beat uses samples?",
    answer:
      "Yes. The song is yours, so you can register it in your name, distribute it and collect your royalties.\n\nThere's one exception, and only if your beat uses royalty-free sounds from libraries like Splice or Cymatics. Other artists can use those same sounds, so you can't extract them, reuse them in other projects or resell them on their own, and you can't add your song to automated claim systems. That means YouTube Content ID, Meta Rights Manager, Audible Magic and similar tools on any platform, including the “social media monetization” add-ons some distributors offer. You can still release your song on streaming platforms and collect your royalties. When we deliver your beat, we'll tell you in writing whether it uses sounds like these.",
  },
  {
    question: "What if I don't know which package to choose?",
    answer:
      "Start with a conversation. Tell us what you want to make, and we'll help you decide whether you need production only, production and mixing, or the full production, mixing, and mastering process.",
  },
  {
    question: "Can I work remotely?",
    answer:
      "Absolutely. Discovery calls, creative sessions, feedback, and file delivery can all happen remotely. Our team works across different cities and countries.",
  },
  {
    question: "What happens after I contact you?",
    answer:
      "We'll arrange a discovery call, learn about your project, recommend a suitable package, and explain the next steps. If we're a good fit, we'll confirm the scope and timeline in an agreement before production begins.",
  },
];
