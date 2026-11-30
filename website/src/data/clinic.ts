export interface LocalizedText {
  en: string;
  bn: string;
}

export interface BranchHoursRow {
  days: LocalizedText;
  evening: LocalizedText;
  morning: LocalizedText;
  isClosed?: boolean;
}

export interface BranchInfo {
  slug: string;
  name: LocalizedText;
  locality: LocalizedText;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  phoneDisplay: string;
  phoneHref: string;
  mapUrl: string;
  hours: BranchHoursRow[];
  holidayNote: LocalizedText;
}

export interface ClinicianInfo {
  id: string;
  name: LocalizedText;
  qualification: string;
  role: LocalizedText;
  registrationNote: LocalizedText;
  availability: LocalizedText;
  branchSlug: string;
}

export interface ServiceInfo {
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  consultationDetails: LocalizedText;
  suitabilityNote: LocalizedText;
  branchSlugs: string[];
}

export const CLINIC_PROFILE = {
  name: "CARE 32 Dental Clinic & Implant Centre",
  shortName: "CARE 32",
  tagline: {
    en: "We Care for Your Smile",
    bn: "আমরা আপনার হাসির যত্ন নিই",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://care32dentalclinic.net",
  lastUpdated: "28 November 2026",
};

export const BRANCHES: Record<string, BranchInfo> = {
  chingrighata: {
    slug: "chingrighata",
    name: {
      en: "CARE 32 — Chingrighata Branch",
      bn: "কেয়ার ৩২ — চিংড়িঘাটা শাখা",
    },
    locality: {
      en: "Chingrighata, Kolkata",
      bn: "চিংড়িঘাটা, কলকাতা",
    },
    addressLine1: "B/112, S. C. Banerjee Road",
    addressLine2: "Gagan Sarkar Road, Chingrighata",
    cityStatePin: "Kolkata, West Bengal 700010",
    phoneDisplay: "+91 90513 99960",
    phoneHref: "tel:+919051399960",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=B%2F112+S.+C.+Banerjee+Road+Gagan+Sarkar+Road+Chingrighata+Kolkata+700010",
    hours: [
      {
        days: { en: "Monday – Saturday", bn: "সোমবার – শনিবার" },
        evening: { en: "6:00 PM – 9:00 PM", bn: "সন্ধ্যা ৬:০০ – রাত ৯:০০" },
        morning: {
          en: "Call clinic to confirm morning hours",
          bn: "সকালের সময় জানতে ক্লিনিকে ফোন করুন",
        },
      },
      {
        days: { en: "Sunday", bn: "রবিবার" },
        evening: { en: "Closed", bn: "বন্ধ" },
        morning: { en: "Closed", bn: "বন্ধ" },
        isClosed: true,
      },
    ],
    holidayNote: {
      en: "Public holiday hours may vary. Please call +91 90513 99960 before visiting.",
      bn: "সরকারি ছুটির দিনে সময় পরিবর্তন হতে পারে। আসার আগে অনুগ্রহ করে +91 90513 99960 নম্বরে ফোন করুন।",
    },
  },
};

export const DEFAULT_BRANCH = BRANCHES.chingrighata;

export const CLINICIANS: ClinicianInfo[] = [
  {
    id: "dr-neha-roy",
    name: {
      en: "Dr. Neha Roy",
      bn: "ডাঃ নেহা রায়",
    },
    qualification: "BDS (Hons.), WBUHS",
    role: {
      en: "Dental Practitioner",
      bn: "ডেন্টাল প্র্যাকটিশনার",
    },
    registrationNote: {
      en: "Registration number: Pending clinic verification",
      bn: "রেজিস্ট্রেশন নম্বর: ক্লিনিক যাচাইকরণ প্রক্রিয়াধীন",
    },
    availability: {
      en: "Chingrighata Branch — Please call +91 90513 99960 to confirm practitioner schedule.",
      bn: "চিংড়িঘাটা শাখা — চিকিৎসকের সময়সূচি জানতে অনুগ্রহ করে +91 90513 99960 নম্বরে ফোন করুন।",
    },
    branchSlug: "chingrighata",
  },
  {
    id: "dr-prakash-mishra",
    name: {
      en: "Dr. Prakash Mishra",
      bn: "ডাঃ প্রকাশ মিশ্র",
    },
    qualification: "BDS (Hons.), WBUHS",
    role: {
      en: "Dental Practitioner",
      bn: "ডেন্টাল প্র্যাকটিশনার",
    },
    registrationNote: {
      en: "Registration number: Pending clinic verification",
      bn: "রেজিস্ট্রেশন নম্বর: ক্লিনিক যাচাইকরণ প্রক্রিয়াধীন",
    },
    availability: {
      en: "Chingrighata Branch — Please call +91 90513 99960 to confirm practitioner schedule.",
      bn: "চিংড়িঘাটা শাখা — চিকিৎসকের সময়সূচি জানতে অনুগ্রহ করে +91 90513 99960 নম্বরে ফোন করুন।",
    },
    branchSlug: "chingrighata",
  },
];

export const SERVICES: ServiceInfo[] = [
  {
    slug: "dental-examination",
    title: {
      en: "General Dental Examination & Consultation",
      bn: "সাধারণ দাঁতের পরীক্ষা ও পরামর্শ",
    },
    shortDescription: {
      en: "Routine oral health check-up, assessment of teeth and gums, and discussion of findings.",
      bn: "দাঁত ও মাড়ির নিয়মিত স্বাস্থ্য পরীক্ষা এবং প্রাথমিক পরামর্শ।",
    },
    overview: {
      en: "A general dental examination helps assess the condition of your teeth, gums, and oral tissues. During the visit, the dentist reviews your concerns, examines the oral cavity, and explains whether any further investigation or care is needed.",
      bn: "সাধারণ দাঁতের পরীক্ষার মাধ্যমে আপনার দাঁত, মাড়ি ও মুখগহ্বরের অবস্থা মূল্যায়ন করা হয়। চিকিৎসক আপনার সমস্যা শুনে পরীক্ষা করেন এবং পরবর্তী কোনো চিকিৎসা বা পরীক্ষার প্রয়োজন আছে কি না তা বুঝিয়ে বলেন।",
    },
    consultationDetails: {
      en: "Consultation includes a visual oral examination and discussion of care options. Diagnostic radiographs or tests, if needed, are discussed separately.",
      bn: "পরামর্শের মধ্যে মুখগহ্বরের প্রাথমিক পরীক্ষা এবং সম্ভাব্য চিকিৎসা বিকল্প নিয়ে আলোচনা অন্তর্ভুক্ত থাকে। প্রয়োজনে এক্স-রে বা অন্যান্য পরীক্ষার বিষয়ে আলাদাভাবে জানানো হয়।",
    },
    suitabilityNote: {
      en: "Suitability, alternatives, and fees depend on an individual dental examination at the clinic.",
      bn: "উপযুক্ততা, বিকল্প এবং ফি ক্লিনিকে ব্যক্তিগত পরীক্ষার পর নির্ধারিত হয়।",
    },
    branchSlugs: ["chingrighata"],
  },
  {
    slug: "preventive-care",
    title: {
      en: "Preventive Care & Scaling",
      bn: "প্রতিরোধমূলক যত্ন ও স্কেলিং",
    },
    shortDescription: {
      en: "Removal of plaque and tartar deposits and guidance on everyday oral hygiene.",
      bn: "দাঁতের প্লাক ও টার্টার পরিষ্কার করা এবং দৈনন্দিন মুখের যত্নের নির্দেশনা।",
    },
    overview: {
      en: "Preventive dental care focuses on keeping teeth and gums clean and identifying early signs of decay or gum inflammation. Scaling removes hardened deposits (calculus) that regular brushing cannot remove.",
      bn: "প্রতিরোধমূলক যত্নের লক্ষ্য হলো দাঁত ও মাড়ি সুস্থ রাখা এবং ক্ষয় বা মাড়ির প্রদাহের প্রাথমিক লক্ষণ শনাক্ত করা। স্কেলিংয়ের মাধ্যমে জমে থাকা শক্ত টার্টার পরিষ্কার করা হয়।",
    },
    consultationDetails: {
      en: "The dentist examines gum health first to decide whether routine scaling or additional gum care is appropriate.",
      bn: "মাড়ির অবস্থা পরীক্ষা করে সাধারণ স্কেলিং বা অতিরিক্ত মাড়ির যত্ন প্রয়োজন কি না তা নির্ধারণ করা হয়।",
    },
    suitabilityNote: {
      en: "Suitability, number of sittings, and fees depend on an individual dental examination.",
      bn: "উপযুক্ততা, সেশনের সংখ্যা এবং ফি ব্যক্তিগত পরীক্ষার পর নির্ধারিত হয়।",
    },
    branchSlugs: ["chingrighata"],
  },
  {
    slug: "restorative-fillings",
    title: {
      en: "Restorative Tooth Fillings",
      bn: "দাঁতের ফিলিং (ক্ষয় পূরণ)",
    },
    shortDescription: {
      en: "Repairing teeth affected by dental caries or minor structural wear.",
      bn: "ক্ষয়প্রাপ্ত বা সামান্য ভেঙে যাওয়া দাঁত মেরামতের জন্য ফিলিং।",
    },
    overview: {
      en: "When tooth decay or minor wear affects a tooth, restorative fillings help restore its form and function after removing decayed tissue. The choice of filling material depends on the tooth's location and clinical condition.",
      bn: "দাঁতে ক্ষয় বা সামান্য ভাঙন দেখা দিলে ক্ষতিগ্রস্ত অংশ পরিষ্কার করে ফিলিংয়ের মাধ্যমে দাঁতের গঠন ও কার্যকারিতা ফিরিয়ে আনা হয়।",
    },
    consultationDetails: {
      en: "During consultation, the dentist evaluates the depth of decay and explains suitable restorative options.",
      bn: "পরামর্শের সময় চিকিৎসক ক্ষয়ের গভীরতা পরীক্ষা করে উপযুক্ত ফিলিংয়ের ধরন সম্পর্কে জানান।",
    },
    suitabilityNote: {
      en: "Suitability, material choice, and fees depend on an individual dental examination.",
      bn: "উপযুক্ততা, উপাদানের ধরন এবং ফি ব্যক্তিগত পরীক্ষার পর নির্ধারিত হয়।",
    },
    branchSlugs: ["chingrighata"],
  },
  {
    slug: "root-canal-care",
    title: {
      en: "Root Canal Consultation & Care",
      bn: "রুট ক্যানেল পরামর্শ ও চিকিৎসা",
    },
    shortDescription: {
      en: "Clinical assessment for teeth with deep decay, pulp involvement, or persistent sensitivity.",
      bn: "গভীর ক্ষয় বা দাঁতের ভেতরের অংশে সংক্রমণের ক্ষেত্রে মূল্যায়ন ও চিকিৎসা।",
    },
    overview: {
      en: "Root canal treatment is considered when the inner pulp of a tooth becomes inflamed or infected due to deep decay, cracks, or trauma. It aims to clean and seal the root canals so the natural tooth can be preserved where feasible.",
      bn: "দাঁতের ভেতরের অংশে গভীর ক্ষয় বা সংক্রমণ হলে প্রাকৃতিক দাঁতটি সংরক্ষণের জন্য রুট ক্যানেল চিকিৎসা বিবেচনা করা হয়।",
    },
    consultationDetails: {
      en: "Clinical examination and diagnostic imaging help determine whether root canal care or another option is appropriate.",
      bn: "ক্লিনিক্যাল পরীক্ষা ও প্রয়োজনীয় এক্স-রের মাধ্যমে রুট ক্যানেল বা অন্য বিকল্প উপযুক্ত কি না তা নির্ধারণ করা হয়।",
    },
    suitabilityNote: {
      en: "Suitability, number of visits, and fees depend on an individual dental examination.",
      bn: "উপযুক্ততা, ভিজিটের সংখ্যা এবং ফি ব্যক্তিগত পরীক্ষার পর নির্ধারিত হয়।",
    },
    branchSlugs: ["chingrighata"],
  },
  {
    slug: "crowns-and-bridges",
    title: {
      en: "Crowns & Bridges Consultation",
      bn: "ক্রাউন ও ব্রিজ পরামর্শ",
    },
    shortDescription: {
      en: "Prosthetic options to protect weakened teeth or replace missing teeth.",
      bn: "দুর্বল দাঁত সুরক্ষা বা ফাঁকা দাঁতের স্থানে প্রতিস্থাপনের জন্য ক্রাউন ও ব্রিজ।",
    },
    overview: {
      en: "Dental crowns cover and protect teeth that have lost significant structure, while bridges can replace one or more missing teeth by anchoring to adjacent teeth when clinically suitable.",
      bn: "ক্ষতিগ্রস্ত বা দুর্বল দাঁতকে সুরক্ষা দিতে ক্রাউন এবং এক বা একাধিক দাঁত না থাকলে পাশের দাঁতের সহায়তায় ব্রিজ ব্যবহার করা হয়।",
    },
    consultationDetails: {
      en: "The dentist assesses supporting teeth, bite alignment, and gum health before recommending prosthetic options.",
      bn: "চিকিৎসক সহায়ক দাঁত, কামড়ের সামঞ্জস্য এবং মাড়ির স্বাস্থ্য পরীক্ষা করে উপযুক্ত বিকল্প জানান।",
    },
    suitabilityNote: {
      en: "Suitability, material options, and fees depend on an individual dental examination.",
      bn: "উপযুক্ততা, উপাদানের ধরন এবং ফি ব্যক্তিগত পরীক্ষার পর নির্ধারিত হয়।",
    },
    branchSlugs: ["chingrighata"],
  },
  {
    slug: "dental-implants",
    title: {
      en: "Dental Implants Consultation",
      bn: "ডেন্টাল ইমপ্ল্যান্ট পরামর্শ",
    },
    shortDescription: {
      en: "Evaluation for replacing missing teeth with implant-supported prosthetics.",
      bn: "হারানো দাঁত প্রতিস্থাপনের জন্য ডেন্টাল ইমপ্ল্যান্ট সংক্রান্ত মূল্যায়ন।",
    },
    overview: {
      en: "A dental implant is a surgical fixture placed in the jawbone to support a replacement tooth or bridge. Careful assessment of bone volume, general health, and oral hygiene is essential before planning implant treatment.",
      bn: "ডেন্টাল ইমপ্ল্যান্ট হলো চোয়ালের হাড়ে স্থাপিত একটি কাঠামো যা কৃত্রিম দাঁত বা ব্রিজ ধরে রাখতে সাহায্য করে। এর আগে হাড়ের অবস্থা ও সামগ্রিক স্বাস্থ্য পরীক্ষা করা জরুরি।",
    },
    consultationDetails: {
      en: "Consultation includes reviewing medical history, oral examination, and discussing imaging requirements and timeline.",
      bn: "পরামর্শের সময় চিকিৎসক মৌখিক পরীক্ষা করেন এবং প্রয়োজনীয় স্ক্যান, সময়সীমা ও বিকল্পগুলো ব্যাখ্যা করেন।",
    },
    suitabilityNote: {
      en: "Suitability, timeline, alternatives, and fees depend on an individual dental examination.",
      bn: "উপযুক্ততা, সময়সীমা, বিকল্প এবং ফি ব্যক্তিগত পরীক্ষার পর নির্ধারিত হয়।",
    },
    branchSlugs: ["chingrighata"],
  },
];
