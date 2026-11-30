// Single source of truth for business details (NAP). Keep identical to the Google Business Profile.
export const SITE = {
  url: 'https://southamelectrical.co.uk',
  name: 'Southam Bros Electrical',
  legalName: 'Southam Bros Electrical Ltd',
  companyNumber: '7588284',
  phoneDisplay: '07920 043082',
  phoneHref: 'tel:07920043082',
  phoneE164: '+447920043082',
  smsHref: 'sms:07920043082',
  email: 'southambros@gmail.com',
  address: {
    street: '37 Ashfield Road',
    locality: 'Carterton',
    region: 'Oxfordshire',
    postcode: 'OX18 3RD',
    country: 'GB',
  },
  // TODO: confirm exact pin from your Google Business Profile (these are Carterton town-centre coordinates).
  geo: { lat: 51.7597, lng: -1.5935 },
  radiusMiles: 15,
  facebook: 'https://www.facebook.com/southambroselectrical',
  formspree: 'https://formspree.io/f/xwvjkzyz',
  yearsExperience: '17+',
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00', label: 'Mon–Fri 8am–6pm' },
    { days: ['Saturday'], opens: '08:00', closes: '13:00', label: 'Sat 8am–1pm' },
  ],
  accreditations: ['NICEIC Approved Contractor', 'MCS Certified', 'RECC Member', 'Part P Certified', 'OZEV-Authorised Installer'],
} as const;

export type Review = { text: string; author: string; location?: string };

// Real customer reviews from the existing site.
export const REVIEWS: Review[] = [
  { text: 'They offer a professional service from start to finish and nothing is too much for the team. They are easy to communicate with and are always there when they say they will. We would highly recommend them.', author: 'Daniel Sollis — Carpet Options Ltd, Witney', location: 'witney' },
  { text: 'Fast and professional service and even came back months later when my kids managed to blow a fuse playing with the light switch — for free. Highly recommend.', author: 'Declan Duffy' },
  { text: 'Mark and his team wired our whole new-build and did an excellent job from start to finish!', author: 'Pete Randal' },
  { text: 'We needed an electrical inspection urgently. Mark confirmed they could do the inspection within 48 hours. The report was delivered the same day. Super happy with the service.', author: 'R Connell' },
  { text: 'He is very professional, super friendly and reliable. Nothing was too much trouble and he was very transparent regarding costs.', author: 'Sam Goodwin' },
  { text: 'We are so pleased with the end result. They are very professional, nothing is too much trouble and all work is carried out to a high standard. Can\'t fault them at all.', author: 'Chris Giddins' },
];

export const abs = (path: string) => new URL(path, SITE.url).href;
