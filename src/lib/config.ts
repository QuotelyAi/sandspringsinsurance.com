// SITE & AGENCY CONFIGURATION
// All values must be real, documented, and verifiable

export const siteConfig = {
  name: 'Sand Springs Insurance',
  domain: 'sandspringsinsurance.com',
  url: 'https://sandspringsinsurance.com',
  tagline: 'Protecting Sand Springs Families Since Day One',
  description: 'Sand Springs Insurance provides affordable home and auto insurance to Sand Springs, OK and surrounding communities. Proudly serving the Sandite community.',
  category: 'insurance',
};

export const agencyConfig = {
  name: 'Sand Springs Insurance',
  legalName: 'Sand Springs Insurance',
  address: {
    street: '203 N Main St. Suite A',
    city: 'Sand Springs',
    state: 'OK',
    zip: '74063',
    full: '203 N Main St. Suite A, Sand Springs, OK 74063',
  },
  phone: '(918) 245-3360',
  phoneHref: 'tel:+19182453360',

  geo: {
    latitude: 36.1398,
    longitude: -96.1089,
  },

  hours: {
    weekdays: { open: '09:00', close: '17:00' },
    saturday: null,
    sunday: null,
  },

  oklahomaLicenseNumber: '3003308992',

  carriers: [
    { name: 'Progressive', id: 'progressive' },
    { name: 'Equity Insurance', id: 'equity' },
    { name: 'Harbor Insurance', id: 'harbor' },
    { name: 'Bristol West', id: 'bristol-west' },
    { name: 'National General', id: 'national-general' },
    { name: 'Mercury Insurance', id: 'mercury' },
    { name: 'Safeco', id: 'safeco' },
    { name: 'Falcon Insurance', id: 'falcon' },
    { name: 'Assurance America', id: 'assurance-america' },
  ],

  services: ['Home Insurance', 'Auto Insurance'],
};

export const communityConfig = {
  city: 'Sand Springs',
  mascot: 'Sandites',
  school: 'Charles Page High School',
  founder: 'Charles Page',
  founderDescription: 'Philanthropist and oil pioneer who founded Sand Springs in 1911 as a home for widows and orphans, building a community rooted in generosity and mutual care.',
  championship: {
    year: 2025,
    sport: 'Football',
    title: '2025 Oklahoma State Football Champions',
    team: 'Charles Page High School Sandites',
  },
  colors: {
    primary: 'Black',
    secondary: 'Gold',
  },
};

export const oklahomaCompliance = {
  regulatoryBody: 'Oklahoma Insurance Department',
  regulatoryUrl: 'https://www.oid.ok.gov/',

  minimumCoverage: {
    bodilyInjuryPerPerson: 25000,
    bodilyInjuryPerAccident: 50000,
    propertyDamage: 25000,
    description: '25/50/25 minimum liability coverage required by Oklahoma law',
  },

  disclosures: {
    notAllCarriers: 'Not all insurance carriers are represented. Coverage options and pricing vary by carrier and individual circumstances.',
    individualResults: 'Individual results may vary. Savings claims are based on customers who switched and saved; not all customers will experience the same savings.',
    quoteAccuracy: 'Online quotes are estimates only. Final rates are determined by the insurance carrier after full underwriting review.',
  },
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
  { label: 'Get a Quote', href: '/quote' },
];

export default siteConfig;
