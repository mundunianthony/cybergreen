import type { IconName } from "../components/icons";
import { routes } from "./site";

export interface ServiceList {
  heading: string;
  items: readonly string[];
}

/** Photo files live in public/assets/photos as <name>-1200.webp and <name>-640.webp (3:2). */
export interface ServicePhoto {
  name: string;
  alt: string;
  /** Photographer and Unsplash page, kept as the licence record. Not shown on the site. */
  credit: string;
  creditUrl: string;
  /** CSS object-position, to keep the subject in frame when the photo is cropped. */
  position?: string;
}

export interface Service {
  /** Anchor id on /services. Linked from the footer and home page; do not rename. */
  id: "e-waste" | "online-safety" | "engineering" | "consultancy" | "research" | "child-protection";
  /** Short name used in the services sub-nav, footer and home cards. */
  label: string;
  /** Heading on the services page. */
  heading: string;
  icon: IconName;
  lead: string;
  body: string;
  cta: { label: string; href: string };
  lists: readonly ServiceList[];
  photo: ServicePhoto;
  /** Home page card summary. Services without one are not shown as a home card. */
  card?: { num: string; text: string };
}

export const services: readonly Service[] = [
  {
    id: "e-waste",
    label: "E-waste management",
    heading: "E-waste management",
    icon: "ewaste",
    lead: "Environmentally responsible handling of electronic waste that also protects the information stored on it.",
    body: "We serve institutions retiring whole computer labs and households with a drawer of old phones. Everything is logged, data is dealt with first, working devices are refurbished, and the rest goes to licensed handlers.",
    cta: { label: "E-waste pickup and data destruction", href: routes.ewaste },
    lists: [
      {
        heading: "Services",
        items: [
          "E-waste collection",
          "Transportation",
          "Sorting and segregation",
          "Device repair and refurbishment",
          "Secure data sanitisation",
          "Certified data destruction",
          "Asset disposal",
          "Sustainability reporting",
          "Regulatory compliance support",
        ],
      },
      {
        heading: "Benefits",
        items: [
          "Environmental protection",
          "Secure disposal of information",
          "Circular economy",
          "Less waste in dumpsites and landfill",
          "Support for ESG reporting",
        ],
      },
    ],
    photo: {
      name: "e-waste",
      alt: "Circuit boards from a discarded monitor lying on bare ground",
      credit: "banah",
      creditUrl: "https://unsplash.com/photos/discarded-electronic-circuit-boards-on-the-ground-4ORzA3kWBiw",
    },
    card: {
      num: "01",
      text: "Collection, sorting, refurbishment and certified data destruction for retired electronics.",
    },
  },
  {
    id: "online-safety",
    label: "Online safety and cybersecurity",
    heading: "Online safety and cybersecurity training",
    icon: "shield",
    lead: "Practical digital safety knowledge for individuals, families, schools and organisations.",
    body: "Our sessions use real examples from Uganda: mobile money reversal scams, fake job and scholarship offers, WhatsApp account takeovers and cyberbullying among learners. People leave knowing what to do, not just what to fear.",
    cta: { label: "Programmes for schools and communities", href: routes.onlineSafety },
    lists: [
      {
        heading: "Services",
        items: [
          "Online safety education",
          "Cybersecurity awareness training",
          "Digital citizenship",
          "Parent awareness programmes",
          "Child online protection",
          "Social media safety",
          "Phishing awareness",
          "Cyber hygiene workshops",
          "School internet safety programmes",
          "SME cybersecurity awareness",
          "Community digital literacy campaigns",
        ],
      },
    ],
    photo: {
      name: "online-safety",
      alt: "A young man working on a laptop",
      credit: "Kojo Kwarteng",
      creditUrl: "https://unsplash.com/photos/man-in-gray-crew-neck-t-shirt-using-laptop-computer-KUzlAah2dog",
    },
    card: { num: "02", text: "Practical sessions for learners, parents, teachers, communities and small businesses." },
  },
  {
    id: "engineering",
    label: "Engineering",
    heading: "Engineering",
    icon: "tower",
    lead: "Telecommunication and radio-network works, from masts and radio links to the short-range networks inside a building or campus.",
    body: "Our engineers survey, install and maintain the infrastructure that keeps organisations connected. Every project starts with engineering advice on what will work, last and be affordable to run, and we favour sustainable options such as solar power wherever they fit.",
    cta: { label: "Discuss a project", href: routes.contact },
    lists: [
      {
        heading: "Telecommunication and radio-network works",
        items: [
          "Mast and tower installation and maintenance",
          "Antenna and feeder installation",
          "Microwave and point-to-point radio links",
          "Two-way radio (VHF and UHF) systems",
          "Site surveys and radio coverage planning",
        ],
      },
      {
        heading: "Short-range communications",
        items: [
          "Wi-Fi and campus wireless networks",
          "Wireless bridges between buildings",
          "Bluetooth and IoT sensor networks",
          "RFID and NFC systems",
          "Structured cabling and local networks",
        ],
      },
      {
        heading: "Engineering advisory and implementation",
        items: [
          "Engineering advisory",
          "Sustainable technology implementation",
          "Solar power for telecom and ICT sites",
          "Feasibility studies and technical specifications",
        ],
      },
    ],
    photo: {
      name: "engineering",
      alt: "A telecommunication mast with microwave dishes above a forest",
      credit: "Dušan veverkolog",
      creditUrl: "https://unsplash.com/photos/red-and-grey-cell-site-8q-g0uY6jU8",
    },
    card: {
      num: "03",
      text: "Telecommunication and radio-network works, short-range communications, and sustainable engineering advice.",
    },
  },
  {
    id: "consultancy",
    label: "ICT consultancy",
    heading: "ICT consultancy",
    icon: "chip",
    lead: "Practical advice on selecting, planning and managing information and communication technologies.",
    body: "We help organisations make sound ICT decisions, from planning an ICT space or infrastructure to considering digital transformation, security awareness, technology policy and the lifecycle of equipment. Our advice focuses on secure, efficient and sustainable technology that can be maintained over time.",
    cta: { label: "Discuss an ICT project", href: routes.contact },
    lists: [
      {
        heading: "ICT consultancy services",
        items: [
          "ICT laboratory and infrastructure planning",
          "Digital transformation",
          "Information security awareness",
          "Technology policy guidance",
          "Risk management",
          "ICT asset lifecycle and disposal guidance",
        ],
      },
    ],
    photo: {
      name: "consultancy",
      alt: "Three colleagues in a planning meeting with laptops",
      credit: "UK Black Tech",
      creditUrl: "https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-with-laptops-dfmsZyFVi_I",
    },
    card: {
      num: "04",
      text: "Planning and guidance for ICT infrastructure, technology choices and responsible digital transformation.",
    },
  },
  {
    id: "research",
    label: "Research and capacity building",
    heading: "Research and capacity building",
    icon: "book",
    lead: "Applied research that supports evidence-based policy and sustainable technology adoption.",
    body: "Uganda has good e-waste policies on paper but little data on what actually happens to devices at the end of their life. We gather that evidence, share it with partners and turn it into training and learning materials.",
    cta: { label: "Partner on research", href: routes.contact },
    lists: [
      {
        heading: "Activities",
        items: [
          "Research studies",
          "Training programmes",
          "Community outreach",
          "School engagements",
          "Awareness campaigns",
          "Educational content development",
          "Workshops and seminars",
        ],
      },
    ],
    photo: {
      name: "research",
      alt: "Participants listening closely during a workshop",
      credit: "Ufoma Ojo",
      creditUrl: "https://unsplash.com/photos/three-adults-sitting-in-row-MDcaad-_hv0",
      position: "50% 20%",
    },
    card: {
      num: "05",
      text: "Applied studies, training programmes and learning materials that support better policy.",
    },
  },
  {
    id: "child-protection",
    label: "Child online protection",
    heading: "Child online protection",
    icon: "child",
    lead: "Helping children in Uganda use the internet safely, and helping the adults around them protect them.",
    body: "Most online abuse of children is carried out by someone the child already knows, and most children tell no one. Our programmes give schools, parents and child-focused organisations the knowledge, policies and referral routes to prevent harm and act quickly when it happens.",
    cta: { label: "Child online protection", href: routes.childProtection },
    lists: [
      {
        heading: "Services",
        items: [
          "School child online protection programmes",
          "Teacher and counsellor training",
          "Parent and caregiver sessions",
          "Safeguarding and online safety policies",
          "Child-friendly learning materials",
          "Digital Safety Clubs",
          "Community and radio campaigns",
          "Research on children's online experiences",
        ],
      },
    ],
    photo: {
      name: "child-protection",
      alt: "Two girls using a computer with an adult guiding them",
      credit: "UK Black Tech",
      creditUrl: "https://unsplash.com/photos/a-couple-of-kids-that-are-looking-at-a-computer-screen-gHaWLerZXBg",
    },
  },
];

export const serviceHref = (id: Service["id"]): string => `${routes.services}#${id}`;
