// Site content. Source of truth: Paluck investor presentations (H1 FY2027, FY26) and company profile deck,
// supplemented by palucktechno.com for detail the decks don't cover. Items marked "Placeholder" await Paluck input.
const company = {
  name: 'Paluck Technologies Ltd',
  founded: 2010,
  phone: '+91 95400 57554',
  phoneHref: '+919540057554',
  phone2: '+91 124 434 8353',
  phone2Href: '+911244348353',
  email: 'sales@palucktechno.com',
  investorEmail: 'investors@palucktechno.com',
  hrEmail: 'hr@palucktechno.com',
  csEmail: 'cs@palucktechno.com',
  corporate: 'Unit 261, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana',
  registered: '192/6, Nitin Vihar, Opp. Indian Oil Petrol Pump, near Hero Honda Chowk, Gurugram, Haryana 122001',
  cin: 'U74110HR2010PLC040347',
  gstn: '06AAFCP4027N2Z7',
  tagline: 'Telecom Engineering · Construction Equipment & RMC Rental · Automobile & Power Solutions',
  intro:
    'Paluck Technologies Limited is a diversified engineering-services group serving retail and corporate customers across the telecom, construction and automobile sectors. Incorporated in 2010, it has grown from a diesel-generator service provider into a multi-vertical infrastructure-services platform.',
  intro2:
    'It combines OEM-authorised service networks, one of North India’s largest equipment-rental fleets and a pan-India telecom engineering practice, anchored by stable promoter leadership.',
  welcome:
    'We deliver integrated solutions across telecom, energy, automobile and logistics, with a strong focus on quality, innovation and execution excellence that create value for our clients and stakeholders.',
};

const hero = {
  eyebrow: 'Since 2010',
  badge: 'Listed on BSE SME',
  title: 'Building India’s infrastructure, one partnership at a time.',
  lead: 'A diversified engineering-services group across telecom, construction-equipment rental and automobile & power services, serving 20,000+ retail and corporate customers.',
};

// Home hero slider (L&T-style): full-bleed media, text over it, one slide per lead business.
// media: { video, poster } or { img, pos }. dur = seconds before auto-advancing.
const heroSlides = [
  {
    label: 'BSE SME listing',
    eyebrow: 'Now listed on BSE SME',
    title: 'A new chapter on BSE SME, built on 15 years of execution.',
    lead: 'Since 2010, Paluck has grown into a diversified engineering-services group across telecom, construction-equipment rental and automobile & power, serving 20,000+ retail and corporate customers.',
    media: { video: 'video/hero-desktop.mp4', videoMobile: 'video/hero-mobile.mp4', poster: 'video/hero-poster.png' },
    dur: 9,
    home: true,
  },
  {
    label: 'Telecom engineering',
    eyebrow: 'Telecom Engineering · Since 2011',
    title: 'Keeping India connected across 60,000+ nodes.',
    lead: 'Network build, upgrade and O&M partner to leading telecom OEMs and operators, with delivery across 14+ states.',
    media: { img: 'photos/hero-telecom.jpg', pos: '50% 45%' },
    dur: 4,
    href: '#/services/telecom',
    slug: 'telecom',
  },
  {
    label: 'Equipment & RMC rental',
    eyebrow: 'Construction Equipment & RMC Rental',
    title: 'One of North India’s largest construction-equipment fleets.',
    lead: '92 transit mixers, 13 concrete pumps and 23 trucks moving concrete and materials for marquee infrastructure developers.',
    media: { img: 'photos/hero-rental.jpg', pos: '55% 60%' },
    dur: 4,
    href: '#/services/equipment-rental',
    slug: 'equipment-rental',
  },
  {
    label: 'Automobile & power',
    eyebrow: 'Automobile & Power Solutions',
    title: 'OEM-authorised service for vehicles and gensets.',
    lead: 'Authorised partner for Ashok Leyland, Suzuki and Kirloskar Oil Engines, with service support for Bosch and Turbo Energy.',
    media: { img: 'photos/hero-power.jpg', pos: '50% 40%' },
    dur: 4,
    href: '#/services/kirloskar-dg',
    slug: 'kirloskar-dg',
  },
];

// Page-hero background photos (tinted brand green in CSS). hero-solar.jpg: Unsplash (free licence), photo 1509391366360.
const pageHeroes = {
  about: ['corporate-office.jpg', '50% 38%'],
  services: ['rmc-fleet.jpg', '50% 62%'],
  investors: ['hero-bse-ceremony.jpg', '58% 45%'],
  careers: ['corporate-office-team.jpg', '50% 40%'],
  gallery: ['progrow-lamp-lighting.jpg', '50% 35%'],
  press: ['hero-bse-stage.jpg', '60% 40%'],
  contact: ['corporate-workspace.jpg', '50% 45%'],
  telecom: ['hero-telecom.jpg', '50% 45%'],
  automobile: ['ashok-leyland-dharuhera.jpg', '50% 40%'],
  'kirloskar-dg': ['hero-power.jpg', '50% 40%'],
  'equipment-rental': ['hero-rental.jpg', '55% 55%'],
  logistics: ['paluck-truck.jpg', '50% 50%'],
  'renewable-energy': ['hero-solar.jpg', '50% 60%'],
};

const stats = [
  { n: 15, suffix: '+', label: 'Years of profitable execution' },
  { n: 60000, suffix: '+', label: 'Nodes managed on telecom sites' },
  { n: 20000, suffix: '+', label: 'Retail & corporate customers' },
  { n: 190, suffix: '', label: 'Owned fleet assets' },
  { n: 30, suffix: '+', label: 'States & UTs served' },
];

// Logo files live in media/logos/<slug>.png (optimised into site/assets by `npm run images`)
const L = (slug, name) => ({ slug, name });
const logos = {
  oem: [
    L('ashok-leyland', 'Ashok Leyland'),
    L('suzuki', 'Suzuki'),
    L('kirloskar', 'Kirloskar Oil Engines'),
    L('bosch', 'Bosch'),
    L('tel-turbo', 'Turbo Energy (TEL)'),
  ],
  telecom: [
    L('ericsson', 'Ericsson'),
    L('nokia-siemens', 'Nokia Siemens Networks'),
    L('huawei', 'Huawei'),
    L('zte', 'ZTE'),
    L('samsung', 'Samsung'),
    L('bsnl', 'BSNL'),
    L('jio', 'Jio'),
    L('vi', 'Vi'),
    L('idea', 'Idea'),
  ],
  infra: [
    L('ultratech', 'UltraTech Concrete'),
    L('larsen-toubro', 'Larsen & Toubro'),
    L('tata-projects', 'Tata Projects'),
    L('adani', 'Adani'),
    L('acc', 'ACC Concrete'),
    L('nuvoco', 'Nuvoco'),
    L('prism-johnson', 'Prism Johnson'),
    L('meil', 'Megha Engineering & Infrastructures'),
    L('sobha', 'Sobha'),
    L('signature-global', 'Signature Global'),
    L('rmc', 'RMC Readymix'),
    L('shivalaya', 'Shivalaya'),
    L('xp-india', 'XP India'),
  ],
  corporate: [
    L('reliance-retail', 'Reliance Retail'),
    L('whirlpool', 'Whirlpool'),
    L('allcargo', 'Allcargo Logistics'),
  ],
};
const featuredLogos = [
  'ultratech',
  'larsen-toubro',
  'tata-projects',
  'adani',
  'acc',
  'nuvoco',
  'ericsson',
  'zte',
  'huawei',
  'samsung',
  'ashok-leyland',
  'kirloskar',
].map((s) =>
  Object.values(logos)
    .flat()
    .find((l) => l.slug === s),
);

const verticals = [
  {
    id: 'aes',
    name: 'Automobile & Engineering Services',
    share: 51,
    revenue: '₹56.66 Cr',
    desc: 'Telecom engineering, OEM-authorised automobile servicing and Kirloskar DG & power solutions.',
  },
  {
    id: 'ler',
    name: 'Logistics & Equipment Rental Services',
    share: 49,
    revenue: '₹54.44 Cr',
    desc: 'Construction-equipment & RMC rental and fleet-based logistics for infrastructure projects.',
  },
];

const services = [
  {
    slug: 'telecom',
    icon: 'telecom',
    since: 2011,
    vertical: 'aes',
    name: 'Telecom Engineering Services',
    navName: 'Telecom Engineering',
    short: 'Network build, upgrade and O&M for leading telecom OEMs, across 60,000+ nodes.',
    intro:
      'A trusted implementation and operations & maintenance partner to leading telecom OEMs and operators since 2011, managing 60,000+ nodes on telecom sites across 14+ states.',
    photo: 'Paluck engineer at a telecom tower',
    img: ['telecom-tower.jpg', 'Telecom tower above the clouds', '', '56% 50%'],
    pageImg: ['telecom-tower.jpg', 'Telecom tower above the clouds', '54% 50%'],
    facts: [
      ['60,000+', 'Nodes on telecom sites managed'],
      ['14+', 'States with telecom operations'],
      ['All major', 'Telecom OEMs on annual contracts'],
    ],
    sections: [
      {
        title: 'Capabilities',
        items: [
          'BTS installation, commissioning & maintenance',
          'OFC (optical fibre cable) deployment & fiberisation',
          'End-to-end services: survey → installation → maintenance',
          'Network rollout & upgrades (2G/3G to 4G/5G)',
          'Microwave antenna alignment, tower installation & integration',
          'Passive infra management: power, grounding & earthing',
        ],
      },
      {
        title: 'OEM network & operator reach',
        items: [
          'Annual contracts with all major telecom OEMs for network build, upgrade & maintenance',
          'BTS & OFC maintenance partner for telecom OEMs',
          'Service reach across Kolkata, Bihar, UP, Delhi-NCR, Maharashtra, Tamil Nadu & more',
        ],
      },
      {
        title: 'Scale & reliability',
        items: [
          '60,000+ nodes managed with deep O&M expertise',
          'Long-standing client retention',
          'Adherence to OEM quality protocols, with field audits',
          '24/7 maintenance & back-end support; mobile units for quick dispatch',
        ],
      },
      {
        title: 'Growth drivers',
        items: [
          'Rapid 5G rollout',
          'Fibre network expansion (OFC, FTTH)',
          'Rising data consumption',
          'Rural connectivity & fiberisation',
        ],
      },
    ],
    logos: logos.telecom,
  },
  {
    slug: 'automobile',
    icon: 'automobile',
    since: 2012,
    vertical: 'aes',
    name: 'Automobile Services',
    navName: 'Automobile Services',
    short: 'Authorised Ashok Leyland and Suzuki service, with Bosch & Turbo Energy support.',
    intro:
      'Comprehensive servicing for commercial vehicles and two-wheelers as an authorised service partner for Ashok Leyland trucks and Suzuki two-wheelers, with service support for Bosch Automotive Components and Turbo Energy Limited.',
    photo: 'Ashok Leyland service bay, Dharuhera',
    img: [
      'ashok-leyland-dharuhera.jpg',
      'Ashok Leyland authorised service centre run by Paluck, Dharuhera',
      '',
      '50% 40%',
    ],
    pageImg: [
      'ashok-leyland-dharuhera.jpg',
      'Ashok Leyland authorised service centre run by Paluck, Dharuhera',
      '50% 45%',
    ],
    // service-page photo mosaic: [file, alt, object-position, caption]
    pageImgs: [
      [
        'ashok-leyland-dharuhera.jpg',
        'Ashok Leyland authorised service centre run by Paluck, Dharuhera',
        '50% 45%',
        'Ashok Leyland service centre, Dharuhera',
      ],
      ['suzuki-showroom.webp', 'Paluck Suzuki two-wheeler showroom at night', '50% 45%', 'Paluck Suzuki showroom'],
      [
        'bosch-bilaspur.jpg',
        'Bosch Diesel Service centre run by Paluck, Bilaspur',
        '50% 50%',
        'Bosch Diesel Service, Bilaspur',
      ],
    ],
    facts: [
      ['Ashok Leyland', 'Authorised commercial-vehicle service'],
      ['Suzuki', 'Authorised two-wheeler service centre'],
      ['OEM-standard', 'Diagnostics & genuine spare parts'],
    ],
    sections: [
      {
        title: 'Services',
        items: [
          'Commercial-vehicle & two-wheeler servicing',
          'Preventive & breakdown maintenance for high uptime',
          'OEM-standard diagnostics & repair',
          'Genuine spare parts support',
          'Fleet maintenance programmes',
          'Commercial & passenger vehicle sales and spare-parts distribution',
        ],
      },
      {
        title: 'OEM partnerships',
        items: [
          'Ashok Leyland: authorised service centre',
          'Suzuki: authorised two-wheeler service centre',
          'Bosch Automotive Components: service support',
          'Turbo Energy Ltd: service support',
        ],
      },
      {
        title: 'Who we serve',
        items: [
          'Fleet owners & operators',
          'Logistics companies',
          'Retail vehicle owners',
          'Corporate & government fleets',
        ],
      },
      {
        title: 'Growth opportunities',
        items: [
          'Expand the Suzuki service network in urban & semi-urban areas',
          'More authorised service centres (CV & 2W)',
          'Growing aftermarket for two-wheelers & commercial vehicles',
          'Long-term relationships with fleet operators',
        ],
      },
    ],
    logos: logos.oem.filter((l) => ['ashok-leyland', 'suzuki', 'bosch', 'tel-turbo'].includes(l.slug)),
  },
  {
    slug: 'kirloskar-dg',
    icon: 'dg',
    since: 2012,
    vertical: 'aes',
    name: 'Kirloskar DG & Power Solutions',
    navName: 'Kirloskar DG & Power',
    short: 'Authorised KOEL partner: DG servicing, dual-fuel conversion and RECD retrofits.',
    intro:
      'Authorised partner of Kirloskar Oil Engines Limited (KOEL) for end-to-end DG set servicing, maintenance and overhauls, specialising in dual-fuel conversion and Retro Emission Control Devices (RECD) that keep gensets compliant with NGT emission norms.',
    photo: 'Kirloskar DG set retrofit on site',
    img: ['kirloskar-faridabad.jpg', 'Kirloskar Care service outlet run by Paluck, Faridabad', '', '50% 60%'],
    pageImg: ['kirloskar-genset.jpg', 'Kirloskar CPCB IV+ diesel genset', '50% 50%'],
    facts: [
      ['KOEL', 'Authorised partner since 2012'],
      ['4', 'NCR dealerships: Gurugram, Faridabad, Ghaziabad, Rewari'],
      ['NGT', 'Compliant DG sets, dual-fuel kits & RECDs'],
    ],
    sections: [
      {
        title: 'Services',
        items: [
          'End-to-end DG set servicing & maintenance',
          'Overhauls with genuine KOEL parts',
          'Dual-fuel conversion (diesel + gas) for cost savings',
          'RECD installation for NGT compliance',
          'Annual maintenance contracts',
          'Long-term service agreements',
        ],
      },
      {
        title: 'Regulatory tailwinds',
        text: 'NGT emission norms are driving demand for DG retrofits across Delhi-NCR. Paluck helps owners convert existing gensets to dual-fuel operation or fit RECDs instead of replacing them.',
      },
      {
        title: 'Who we serve',
        items: [
          'Industrial & commercial buildings',
          'Telecom tower sites',
          'Housing societies',
          'Hospitals & institutions',
          'Data centres',
          'Government offices',
        ],
      },
      {
        title: 'Coverage',
        items: ['Gurugram', 'Faridabad', 'Ghaziabad', 'Rewari', 'Other Delhi-NCR industrial zones'],
      },
    ],
    logos: logos.oem.filter((l) => l.slug === 'kirloskar'),
  },
  {
    slug: 'equipment-rental',
    icon: 'rental',
    since: 2016,
    vertical: 'ler',
    name: 'Construction Equipment & RMC Rental',
    navName: 'Equipment & RMC Rental',
    short: 'One of North India’s largest fleets: 92 transit mixers, 13 concrete pumps.',
    intro:
      'One of North India’s largest construction-equipment rental fleets, providing end-to-end concrete transportation, RMC supply and infrastructure-equipment rental for marquee developers.',
    photo: 'Transit mixer fleet at a project site',
    img: ['transit-mixer.jpg', 'Paluck transit mixer on an Ashok Leyland chassis', '', '45% 55%'],
    pageImg: ['rmc-fleet.jpg', 'Paluck transit mixer fleet at a batching plant', '50% 60%'],
    facts: [
      ['92', 'Transit mixers'],
      ['13', 'Concrete pumps'],
      ['192', 'Skilled workforce'],
    ],
    sections: [
      {
        title: 'Core services',
        items: [
          'End-to-end concrete transportation & supply',
          'Equipment rental for residential, commercial & public infrastructure',
          'Ready-Mix Concrete (RMC) plant set-up & operations',
          'Long-term rental contracts with construction companies',
        ],
      },
      {
        title: 'Why an owned fleet',
        items: [
          'High availability and better margins',
          'Reduced dependency on third-party equipment',
          'Technology-driven operations (ERP, SAP, GPS)',
          'Proven execution on large-scale infrastructure projects',
        ],
      },
      {
        title: 'Geographic coverage',
        items: ['Delhi-NCR', 'Haryana', 'Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Odisha', 'Jammu & Kashmir'],
      },
      {
        title: 'Growth: RMC plants',
        text: 'Paluck plans to set up or acquire two Ready-Mix Concrete plants, creating captive demand for its transit mixers and logistics fleet, improving margin control across the value chain and opening the high-demand construction-materials segment.',
      },
    ],
    logos: logos.infra,
  },
  {
    slug: 'logistics',
    icon: 'logistics',
    since: 2022,
    vertical: 'ler',
    name: 'Logistics Services',
    navName: 'Logistics',
    short: 'Fleet-based transport with ERP, SAP and GPS for real-time tracking.',
    intro:
      'A fleet-based logistics transportation model supported by ERP, SAP and GPS tracking for real-time monitoring and operational control, ensuring timely and efficient material movement for infrastructure, industrial and corporate clients.',
    photo: 'GPS-tracked logistics trucks',
    img: ['paluck-truck.jpg', 'Paluck-branded container truck', '', '55% 50%'],
    pageImg: ['paluck-truck.jpg', 'Paluck-branded container truck', '50% 50%'],
    facts: [
      ['23', 'Logistics trucks'],
      ['GPS', 'Real-time vehicle tracking'],
      ['ERP · SAP', 'Integrated operations'],
    ],
    sections: [
      {
        title: 'Services',
        items: [
          'Full truckload (FTL) & part truckload (PTL)',
          'Route-based deployment',
          'Route planning & driver management',
          'Emergency support & load tracking',
          'Tarpaulin & weather-protection add-ons',
        ],
      },
      {
        title: 'Technology',
        items: [
          'Integrated ERP / SAP / GPS system',
          'Trip management & settlement',
          'Driver tracking',
          'Fuel-efficiency analysis',
          'Tyre monitoring & servicing analytics',
        ],
      },
      {
        title: 'Commercial model',
        items: ['Per-km or per-trip contracts', 'Fixed rental contracts', 'Incentive-based driver settlements'],
      },
    ],
    logos: logos.corporate,
  },
  {
    slug: 'renewable-energy',
    icon: 'renewable',
    since: 2017,
    vertical: null,
    placeholder: true,
    name: 'Renewable & Clean Energy',
    navName: 'Renewable Energy',
    short: 'Clean-energy solutions aligned with India’s emission norms.',
    intro:
      'Paluck’s clean-energy work builds on its DG expertise, with dual-fuel and RECD solutions aligned with emission norms. Solar services started in 2017.',
    photo: 'Solar installation',
    facts: [
      ['2017', 'Solar services started'],
      ['—', 'Placeholder: capacity installed'],
      ['—', 'Placeholder: projects delivered'],
    ],
    sections: [
      {
        title: 'Services',
        placeholder: true,
        text: 'Placeholder: list clean-energy offerings, e.g. rooftop / ground-mount solar EPC, O&M, solar for telecom sites.',
      },
      {
        title: 'Projects',
        placeholder: true,
        text: 'Placeholder: featured projects with location, capacity and client.',
      },
      {
        title: 'Who we serve',
        placeholder: true,
        text: 'Placeholder: target customers (industrial, commercial, telecom infrastructure, etc.).',
      },
    ],
    logos: [],
  },
];

const process = [
  'Business development & order finalisation',
  'Project planning & technical assessment',
  'Resource allocation: manpower, equipment, fleet',
  'On-ground execution & deployment',
  'Monitoring, quality control & compliance',
  'Project completion & client handover',
  'AMC, after-sales support & relationship management',
];

const strengths = [
  [
    'shield',
    'OEM-authorised network',
    'Ashok Leyland, Suzuki, Kirloskar, Bosch and Turbo Energy partnerships ensure consistent business flow.',
  ],
  [
    'rental',
    'Largest rental fleet in North India',
    '92 transit mixers, 13 concrete pumps and 23 trucks serving marquee infrastructure developers.',
  ],
  [
    'telecom',
    'Marquee telecom relationships',
    'Annual contracts with leading telecom OEMs; BTS & OFC maintenance partner.',
  ],
  [
    'globe',
    'Proven execution at scale',
    'O&M across 60,000+ nodes on telecom sites, with pan-India delivery across 14+ states.',
  ],
  [
    'dg',
    'Emission expertise',
    'NGT-compliant DG sets, dual-fuel kits and RECDs, positioned for Delhi-NCR retrofit demand.',
  ],
  ['users', 'Stable, experienced leadership', 'Promoter-led, with the core management team retained for 10+ years.'],
];

const journey = [
  [2010, 'Incorporated; DG maintenance & power-generation services.'],
  [2011, 'Entered telecom with passive-infrastructure projects.'],
  [2012, 'Power-generation & off-highway business; Kirloskar Gurugram and Bosch Bilaspur.'],
  [2014, 'Started installation & commissioning of telecom equipment.'],
  [2016, 'Kirloskar Faridabad dealership; began construction-equipment rental with transit mixers.'],
  [2017, 'Recognised by OEM principal for a high-potential business; started solar services.'],
  [2018, 'Managed-services association with all major telecom equipment OEMs.'],
  [2019, 'Commercial-vehicle partnership with Ashok Leyland; Kirloskar Gurugram Urban.'],
  [2020, 'Partnered with Suzuki.'],
  [2021, 'Converted into a public limited company.'],
  [2022, 'Launched logistics; formed the Logistics & Equipment Rental vertical.'],
  [2024, 'Opened Ghaziabad office; Kirloskar Ghaziabad & Rewari dealerships; crossed ₹100 Cr revenue.'],
  [2026, 'Successful SME IPO on BSE.'],
];
const keyYears = [2010, 2011, 2019, 2021, 2022, 2026];

const awards = [
  [2015, ['Kirloskar “Service Leaders’ Meet”: 1st runner-up (2014–15)', 'Bosch: best BDS performance']],
  [2016, ['ZTE India Partners Meet: Best Supporting Partner (BSNL & Airtel projects)']],
  [
    2017,
    [
      'Kirloskar: Best Debutant Dealer (2016–17)',
      'Huawei: Excellent Collaboration, SEA Core Partner Convention',
      'Huawei: Best Supporting Partner, Bihar & Delhi circles',
    ],
  ],
  [2018, ['Huawei: Delivery Excellence Silver Award']],
  [
    2020,
    [
      'ZTE: Gold AMC Partner',
      'Kirloskar: North-1 Zone Service Excellence',
      'Kirloskar: Consistent Revenue Growth (2017–20)',
      'Ashok Leyland: Best Authorised Service Centre',
    ],
  ],
  [2021, ['Authorised dealer, Suzuki Motorcycle India', 'Ashok Leyland: appreciation for 101st vehicle delivered']],
  [2022, ['Appreciation from Universal Sompo General Insurance']],
  [2023, ['Ericsson: appreciation for G20 events, Delhi']],
  [2024, ['ZTE: Long-Term Value Partner', 'ZTE: Certificate of Appreciation']],
  [2025, ['ACC Ltd: Trusted Service Partner, Delhi']],
];

const leaders = [
  {
    name: 'Navin Katiyar',
    photo: 'navin-katiyar',
    role: 'Promoter & Managing Director',
    bio: '27 years of experience in the telecommunication and automobile industries; diploma in Electrical Engineering. Leads strategic planning, financial management and stakeholder engagement.',
  },
  {
    name: 'Sumit Bajaj',
    photo: 'sumit-bajaj',
    role: 'Promoter, Executive Director & CEO',
    bio: '15 years of experience; B.Sc. Oversees corporate strategy, financial planning, technology implementation, stakeholder engagement and business growth.',
  },
  {
    name: 'Praveen Katiyar',
    photo: 'praveen-katiyar',
    role: 'Promoter & Executive Director',
    bio: 'Over 15 years of professional experience. Oversees day-to-day operations, sales & business development, P&L management, client relationships and regulatory compliance.',
  },
];
const mdMessage = {
  quote:
    'Our focus is not just growth, but building a scalable and sustainable business driven by execution excellence.',
  body: 'At Paluck Technologies Ltd, our journey is defined by a vision for sustainable growth across the telecom, energy, automobile and logistics sectors. Our success is backed by a strong foundation of operational excellence and a commitment to quality. As we move forward, we remain focused on expanding our presence, enhancing our service offerings and leveraging emerging opportunities in India’s infrastructure and digital landscapes.',
  name: 'Navin Katiyar',
  role: 'Managing Director',
};

// [name, role, photo in media/team]. Photos: palucktechno.com About page.
const team = [
  {
    group: 'Board of Directors',
    people: [
      ['Navin Katiyar', 'Promoter & Managing Director', 'navin-katiyar'],
      ['Sumit Bajaj', 'Promoter, Executive Director & CEO', 'sumit-bajaj'],
      ['Praveen Katiyar', 'Promoter & Executive Director', 'praveen-katiyar'],
      ['Sarika Katiyar', 'Promoter', 'sarika-katiyar'],
      ['Arun Kumar', 'Independent Director', 'arun-kumar'],
      ['Pallvi Sharma', 'Independent Director', 'pallvi-sharma'],
      ['Gopal Krishan', 'Independent Director', 'gopal-krishan'],
    ],
  },
  {
    group: 'Key Managerial Personnel',
    people: [
      ['Chirag Manni', 'Chief Financial Officer · MBA, 10 yrs in finance', 'chirag-manni'],
      ['Sumit Kumar', 'Company Secretary · ACS, B.Com, LLB', 'sumit-kumar'],
    ],
  },
  {
    group: 'Senior Management',
    people: [
      ['Alok Kumar', 'GM, Automotive Division', 'alok-kumar'],
      ['Ashish Kumar Gupta', 'Business Head, Automobile', 'ashish-gupta'],
      ['Parash Ram', 'Accounts & Finance Head', 'parash-ram'],
      ['Neeraj Kamboj', 'Manager, PMO', 'neeraj-kamboj'],
      ['Satvinder Meel', 'Business Head, CED', 'satvinder-meel'],
      ['Shammi Chawla', 'O&M Head, Telecom', 'shammi-chawla'],
      ['Ravinder Singh', 'Sales & Marketing, CED', 'ravinder-singh'],
      ['Sumit Bhawsar', 'Operations, Logistics', 'sumit-bhawsar'],
      ['Mohan Sharma', 'Manager Operations, Automobile', 'mohan-sharma'],
      ['Gaurav Bali', 'Sales Manager, Automobile', 'gaurav-bali'],
      ['Rahul Jain', 'Service Manager, Automobile', 'rahul-jain'],
      ['Rahul Kumar', 'Workshop Manager', 'rahul-kumar'],
      ['Ankit Katiyar', 'Manager, Admin & HR', 'ankit-katiyar'],
    ],
  },
];

// [name, address, states/regions it sits in] (the third field drives the About › Presence filter)
const offices = [
  [
    'Corporate Office',
    'Unit 261, JMD Megapolis, Sohna Road, Sector 48, Gurugram',
    ['Delhi-NCR', 'Haryana'],
    'corporate-office-jmd.webp',
  ],
  [
    'Registered Office',
    '192/6, Nitin Vihar, near Hero Honda Chowk, Gurugram 122001',
    ['Delhi-NCR', 'Haryana'],
    'registered-office.jpg',
  ],
  [
    'Bosch Diesel Service, Bilaspur',
    'Bilaspur–Pataudi Road, Bilaspur, Gurugram 122001',
    ['Delhi-NCR', 'Haryana'],
    'bosch-service.jpg',
  ],
  [
    'Kirloskar, Faridabad',
    '3E/15, BP NIT-3, Faridabad, Haryana 121001',
    ['Delhi-NCR', 'Haryana'],
    'kirloskar-faridabad.jpg',
  ],
  [
    'Ashok Leyland Division, Dharuhera',
    'NH-48, Khijuri, Dharuhera, Rewari 123106',
    ['Delhi-NCR', 'Haryana'],
    'ashok-leyland-yard.jpg',
  ],
  [
    'Ghaziabad Office',
    'Plot 40, NCR Industrial Area, Ghaziabad 201007',
    ['Delhi-NCR', 'Uttar Pradesh'],
    'ghaziabad-office.jpg',
  ],
  ['Gurugram Branch', 'Plot 52, Atul Kataria Marg, Gurugram', ['Delhi-NCR', 'Haryana'], 'gurugram-branch.jpg'],
  ['Suzuki, Gurugram', 'Basement, 364/2, MG Road, Gurugram', ['Delhi-NCR', 'Haryana'], 'paluck-suzuki.jpg'],
];
const regions = [
  'Delhi-NCR',
  'Haryana',
  'Rajasthan',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Gujarat',
  'Jammu & Kashmir',
  'Andhra Pradesh',
  'Odisha',
  'Bihar',
  'Maharashtra',
  'Karnataka',
  'Tamil Nadu',
  'West Bengal',
];

const testimonials = [
  {
    quote:
      'Placeholder: a short quote from an infrastructure or RMC client about fleet availability and on-site support.',
    name: 'Client name',
    role: 'Designation, Company',
  },
  {
    quote: 'Placeholder: a quote from a telecom OEM or operator about rollout quality and turnaround times.',
    name: 'Client name',
    role: 'Designation, Company',
  },
  {
    quote: 'Placeholder: a quote from a fleet operator about Ashok Leyland servicing and breakdown support.',
    name: 'Client name',
    role: 'Designation, Company',
  },
];

const careers = {
  intro:
    'People are Paluck’s greatest strength. Our 190+ team members work across telecom engineering, automobile & power services, construction-equipment rental and logistics.',
  why: [
    ['briefcase', 'Multi-sector projects', 'Exposure to diverse projects and modern technologies.'],
    ['users', 'Industry leaders', 'Work alongside leading OEM partners and marquee clients.'],
    ['spark', 'Learning culture', 'Teamwork, innovation and continuous learning.'],
    ['chart', 'Growth & rewards', 'Competitive pay and clear career progression in a growing listed company.'],
  ],
  life: [
    ['corporate-office-team.jpg', 'Our corporate office team, Gurugram', '45% 50%'],
    ['team-conference.jpg', 'Team Paluck at the annual business conference', '50% 50%'],
    ['progrow-lamp-lighting.jpg', 'Lamp lighting at Paluck Progrow', '50% 40%'],
  ],
  openings: [
    ['Project Engineer', 'Telecom Services'],
    ['Site Operations Executive', 'Logistics & Equipment'],
    ['Business Development Manager', 'Renewable Energy'],
    ['Finance & Accounts Executive', 'Finance'],
  ],
  faq: [
    [
      'What job opportunities does Paluck have?',
      'Opportunities span several locations and business functions. Email your resume to hr@palucktechno.com with the role you are interested in.',
    ],
    [
      'What happens after I send my resume?',
      'Our recruiters review every application. If a role fits, we contact you; if not, your resume is kept in our database for future openings.',
    ],
    [
      'How often should I send my resume?',
      'Once received, your resume stays on file. You are welcome to send an updated version at any time.',
    ],
    [
      'How do I know my resume was received?',
      'Every email gets a reply, including a confirmation when no role currently matches.',
    ],
  ],
};

// [file in media/photos, caption, category]. Sources: palucktechno.com, company profile and investor decks.
const gallery = [
  ['progrow-leadership.jpg', 'Leadership team at Paluck Progrow', 'Events'],
  ['transit-mixer.jpg', 'Paluck transit mixer', 'Fleet & operations'],
  ['award-huawei.jpg', 'Huawei Delivery Excellence Silver Award', 'Recognition'],
  ['corporate-office.jpg', 'Corporate office, JMD Megapolis, Gurugram', 'Offices & workshops'],
  ['progrow-speaker.jpg', 'Addressing the team at Paluck Progrow', 'Events'],
  ['ashok-leyland-dharuhera.jpg', 'Ashok Leyland authorised service centre, Dharuhera', 'Offices & workshops'],
  ['award-zte-trophy.jpg', 'ZTE Long Term Value Partner Award 2024', 'Recognition'],
  ['rmc-fleet.jpg', 'Transit mixer fleet and batching plant', 'Fleet & operations'],
  ['corporate-workspace.jpg', 'Corporate office workspace', 'Offices & workshops'],
  ['progrow-lamp-lighting.jpg', 'Lamp lighting at Paluck Progrow', 'Events'],
  ['kirloskar-faridabad.jpg', 'Kirloskar Care outlet, Faridabad', 'Offices & workshops'],
  ['award-zte-certificate.jpg', 'ZTE Certificate of Appreciation', 'Recognition'],
  ['telecom-tower.jpg', 'Telecom infrastructure', 'Fleet & operations'],
  ['bosch-bilaspur.jpg', 'Bosch Diesel Service, Bilaspur', 'Offices & workshops'],
  ['gurugram-branch.jpg', 'Gurugram branch, Atul Kataria Marg', 'Offices & workshops'],
  ['paluck-truck.jpg', 'Paluck container truck', 'Fleet & operations'],
  ['ghaziabad-office.jpg', 'Ghaziabad office, NCR Industrial Area', 'Offices & workshops'],
  ['registered-office.jpg', 'Registered office, Nitin Vihar, Gurugram', 'Offices & workshops'],
  ['suzuki-gurugram.jpg', 'Suzuki workshop, MG Road, Gurugram', 'Offices & workshops'],
  ['corporate-office-team.jpg', 'Corporate office team, Gurugram', 'Events'],
  ['paluck-suzuki.jpg', 'Paluck Suzuki showroom, Gurugram', 'Offices & workshops'],
  ['kirloskar-gurugram.jpg', 'Kirloskar Care, Gurugram', 'Offices & workshops'],
  ['team-conference.jpg', 'Team Paluck at the annual business conference', 'Events'],
  ['kirloskar-ghaziabad.jpg', 'Kirloskar Care, Ghaziabad', 'Offices & workshops'],
  ['koel-care.jpg', 'KOEL Care outlet', 'Offices & workshops'],
];

// Headlines derived from the linked articles; dates to be confirmed.
const press = [
  {
    outlet: 'Moneycontrol',
    title: 'Paluck Technologies IPO subscribed 253 times on final day',
    lang: 'EN',
    url: 'https://www.moneycontrol.com/news/business/ipo/paluck-technologies-ipo-subscribed-253-times-on-final-day-gmp-spikes-over-40-14020124.html',
  },
  {
    outlet: 'The Hindu BusinessLine',
    title: 'Paluck Technologies to raise ₹33 crore via IPO on BSE SME',
    lang: 'EN',
    url: 'https://www.thehindubusinessline.com/markets/paluck-technologies-to-raise-33-crore-via-ipo-on-bse-sme/article71384318.ece',
  },
  {
    outlet: 'LiveMint',
    title: 'Paluck Technologies IPO: BSE SME issue opening date declared, price band fixed at ₹46–48',
    lang: 'EN',
    url: 'https://www.livemint.com/market/stock-market-news/paluck-technologies-ipo-bse-sme-declares-ipo-opening-date-fixes-price-band-at-rs-46-to-rs-48-11787582226301.html',
  },
  {
    outlet: 'The Economic Times',
    title: 'Paluck Technologies, Complete Sports Management SME IPOs open today: what GMPs indicate',
    lang: 'EN',
    url: 'https://economictimes.indiatimes.com/markets/ipos/fpos/paluck-technologies-complete-sports-management-sme-ipos-open-today-heres-what-gmps-indicate/articleshow/133582969.cms',
  },
  {
    outlet: 'Konexio Network',
    title: 'Paluck Technologies Limited IPO opens on Friday, August 28, 2026',
    lang: 'EN',
    url: 'https://konexionetwork.com/finance-economy/paluck-technologies-limited-ipo-opens-on-friday-august-28-2026/',
  },
  {
    outlet: 'The Economic Times (Hindi)',
    title: 'Paluck Technologies SME IPO opens today: GMP, price band and other details',
    lang: 'HI',
    url: 'https://hindi.economictimes.com/markets/ipo/news/paluck-technologies-sme-ipo-opens-today-check-gmp-price-band-and-other-details/articleshow/133582325.cms',
  },
  {
    outlet: 'The Economic Times (Hindi)',
    title: 'Paluck Technologies SME IPO: GMP, subscription status and price band',
    lang: 'HI',
    url: 'https://hindi.economictimes.com/markets/ipo/news/paluck-technologies-sme-ipo-gmp-subscription-status-price-band/articleshow/133666398.cms',
  },
  {
    outlet: 'IPO Central',
    title: 'Paluck Technologies IPO: GMP, review, price and allotment',
    lang: 'EN',
    url: 'https://ipocentral.in/paluck-technologies-ipo-gmp-review-price-allotment/',
  },
  {
    outlet: 'Angel One',
    title: 'Paluck Technologies IPO allotment status',
    lang: 'EN',
    url: 'https://www.angelone.in/news/ipos/paluck-technologies-ipo-allotment-status',
  },
];

// ---- Financials (₹ Lakhs unless noted). Source: investor presentations.
const fin = {
  years: ['FY23', 'FY24', 'FY25', 'FY26'],
  revenue: [9225.57, 10073.54, 10281.0, 11109.4],
  ebitda: [1481.55, 1326.59, 1899.48, 2509.77],
  pat: [217.83, 343.33, 963.38, 1406.09],
  netWorth: [1504.52, 1847.85, 3181.87, 4602.39],
  ebitdaMargin: [16.06, 13.17, 18.48, 22.59],
  patMargin: [2.36, 3.41, 9.37, 12.66],
  roe: [14.42, 18.58, 30.28, 30.55],
  roce: [17.31, 23.49, 37.87, 45.86],
  de: [2.66, 1.63, 0.55, 0.28],
  eps: [7.44, 11.73, 31.51, 10.08],
};
const fy26 = [
  ['₹111.1 Cr', 'Revenue from operations'],
  ['22.6%', 'EBITDA margin'],
  ['₹14.1 Cr', 'Profit after tax'],
  ['30.6%', 'Return on equity'],
];
const h1fy27 = {
  label: 'H1 FY2027 (Apr–Sep 2026, unaudited)',
  tiles: [
    ['₹51.0 Cr', 'Revenue from operations', '+33.6% YoY'],
    ['₹5.1 Cr', 'Profit after tax', '+41.7% YoY'],
    ['₹79.6 Cr', 'Net worth', '+126% YoY'],
    ['0.12×', 'Debt / equity', 'from 0.46×'],
    ['₹13.2 Cr', 'Cash & equivalents', 'Net cash positive'],
    ['24.8×', 'Interest cover', 'from 3.2×'],
  ],
  commentary:
    'H1 FY2027 was a strong half. Revenue from operations grew 33.6% year on year and PAT rose 41.7%. The IPO has transformed our financial position: we are now net cash positive, and finance cost fell 87%. We are guiding to revenue and PAT growth of around 25% for FY2027, and expect FY2028 growth to be higher as IPO proceeds are fully utilised.',
};
const rationale = [
  [
    'Diversified, de-risked model',
    'Complementary verticals smooth cyclicality; FY26 revenue of ₹111.1 Cr across the mix.',
  ],
  [
    'Strong regulatory tailwinds',
    'NGT emission norms drive DG-retrofit demand; India infra capex CAGR of 11.4% (FY21–26).',
  ],
  ['Strong profit momentum', 'PAT up ~6.5× from ₹2.2 Cr (FY23) to ₹14.1 Cr (FY26); EBITDA margin expanded to 22.6%.'],
  ['Asset-backed', '190-unit fleet among North India’s largest, with a recurring, lease-based cash-flow profile.'],
  ['Decisive deleveraging', 'Debt/equity cut from 2.66× to 0.28× (FY23–FY26); net worth tripled to ₹46.0 Cr.'],
  ['Proven, promoter-led execution', '60,000+ nodes managed across 14+ states; core team retained for 10+ years.'],
];

// ---- Investor documents: tabs → sub-category dropdown → year accordions → documents
const d = (title, date) => ({ title, date });
const many = (prefix, dates, total) => ({ docs: dates.map((x) => d(prefix, x)), more: total - dates.length });

const investor = {
  general: {
    incorporation:
      'Incorporated on 8 April 2010 as Paluck Technologies Private Limited under the Companies Act, 1956 (RoC Delhi & Haryana). Converted to a public limited company in 2021 and renamed Paluck Technologies Limited; fresh certificate of incorporation dated 22 October 2021. Listed on BSE SME in 2026.',
    grievance: ['Sumit Kumar', 'Company Secretary & Compliance Officer', 'cs@palucktechno.com'],
    rta: [
      'Bigshare Services Pvt. Ltd.',
      '302, Kusal Bazar, Nehru Place, New Delhi 110019',
      '011-42425004 · ipo@bigshareonline.com',
    ],
  },
  latest: d('H1 FY2027 Investor Presentation', 'Oct 2026'),
  tabs: [
    {
      id: 'results',
      label: 'Results & Presentations',
      subs: [
        {
          id: 'presentations',
          label: 'Investor Presentations',
          years: [
            ['FY 2026-27', [d('Investor Presentation, H1 FY2027', 'Oct 2026')]],
            ['FY 2025-26', [d('Investor Presentation, FY26', '2026'), d('Company Profile Presentation', '2026')]],
          ],
        },
        {
          id: 'announcements',
          label: 'Corporate Announcements',
          years: [['2026', [d('Corporate Announcements', '2026')]]],
        },
      ],
    },
    {
      id: 'financials',
      label: 'Financials',
      subs: [
        {
          id: 'balance-sheets',
          label: 'Balance Sheets',
          years: ['2024-25', '2023-24', '2022-23', '2021-22', '2020-21'].map((y) => [
            `FY ${y}`,
            [d('Balance Sheet', `FY ${y}`)],
          ]),
        },
        {
          id: 'audit',
          label: 'Independent Audit Reports',
          years: ['2025', '2024', '2023', '2022', '2021'].map((y) => [y, [d('Independent Auditor’s Report', y)]]),
        },
        {
          id: 'annual-reports',
          label: 'Annual & Board Reports',
          years: [
            ['2026', [d('Annual Report', '2026')]],
            ...['2024', '2023', '2022', '2021', '2020'].map((y) => [y, [d('Board’s Report', y)]]),
          ],
        },
        {
          id: 'mgt7',
          label: 'Annual Returns (MGT-7)',
          years: ['2023-24', '2022-23', '2021-22', '2020-21'].map((y) => [`FY ${y}`, [d('Form MGT-7', `FY ${y}`)]]),
        },
      ],
    },
    {
      id: 'meetings',
      label: 'General Meetings',
      subs: [
        {
          id: 'agm-notices',
          label: 'AGM Notices',
          years: [
            ['2026', [d('AGM Intimation', '2026')]],
            ['2024', [d('Notice of AGM', '30 Sep 2024')]],
            ['2023', [d('Notice of AGM', '30 Sep 2023')]],
            ['2022', [d('Notice of AGM', '30 Sep 2022')]],
            ['2021', [d('Notice of AGM', '30 Nov 2021')]],
            ['2020', [d('Notice of AGM', '31 Dec 2020')]],
          ],
        },
        {
          id: 'agm-minutes',
          label: 'AGM Minutes',
          years: [
            ['2024', [d('Minutes of AGM', '30 Sep 2024')]],
            ['2023', [d('Minutes of AGM', '30 Sep 2023')]],
            ['2022', [d('Minutes of AGM', '30 Sep 2022')]],
            ['2021', [d('Minutes of AGM', '30 Nov 2021')]],
            ['2020', [d('Minutes of AGM', '31 Dec 2020')]],
          ],
        },
        {
          id: 'agm-attendance',
          label: 'AGM Attendance Sheets',
          years: [
            ['2024', [d('AGM Attendance Sheet', '30 Sep 2024')]],
            ['2023', [d('AGM Attendance Sheet', '30 Sep 2023')]],
            ['2022', [d('AGM Attendance Sheet', '30 Sep 2022')]],
            ['2021', [d('AGM Attendance Sheet', '30 Nov 2021')]],
            ['2020', [d('AGM Attendance Sheet', '31 Dec 2020')]],
          ],
        },
        {
          id: 'egm',
          label: 'Extraordinary General Meetings',
          years: [
            ['2022', [d('EGM', '01 Feb 2022')]],
            ['2021', [d('EGM', '07 Oct 2021'), d('EGM', '01 Mar 2021')]],
            ['2019', [d('EGM', '08 Aug 2019')]],
            ['2018', [d('EGM', '10 Nov 2018')]],
            ['2017', [d('EGM', '16 Sep 2017')]],
            ['2015', [d('EGM', '01 Apr 2015')]],
            ['2013', [d('EGM', '31 Mar 2013')]],
          ],
        },
      ],
    },
    {
      id: 'board',
      label: 'Board Meetings',
      subs: [
        {
          id: 'board-notices',
          label: 'Board Meeting Notices',
          years: [
            ['FY 2026-27', [d('Board Meeting Notice', '21 Sep 2026')]],
            ['2024', [d('Board Meeting Notice', '16 Feb 2024'), d('Board Meeting Notice', '02 Feb 2024')]],
            [
              '2023',
              many(
                'Board Meeting Notice',
                [
                  '04 Sep 2023',
                  '03 Sep 2023',
                  '07 Jul 2023',
                  '10 May 2023',
                  '06 May 2023',
                  '07 Apr 2023',
                  '12 Feb 2023',
                  '03 Jan 2023',
                ],
                28,
              ),
            ],
            [
              '2022',
              many(
                'Board Meeting Notice',
                [
                  '04 Sep 2022',
                  '02 Sep 2022',
                  '01 Aug 2022',
                  '01 Jun 2022',
                  '04 Mar 2022',
                  '01 Mar 2022',
                  '01 Feb 2022',
                  '02 Jan 2022',
                ],
                38,
              ),
            ],
            [
              '2021',
              many(
                'Board Meeting Notice',
                [
                  '12 Dec 2021',
                  '01 Dec 2021',
                  '14 Aug 2021',
                  '11 Jul 2021',
                  '10 Apr 2021',
                  '01 Apr 2021',
                  '11 Mar 2021',
                  '01 Feb 2021',
                ],
                25,
              ),
            ],
          ],
        },
        {
          id: 'board-minutes',
          label: 'Minutes & Attendance',
          years: [
            ['2024', [d('Board Minutes & Attendance', '22 Feb 2024'), d('Board Minutes & Attendance', '14 Feb 2024')]],
            [
              '2023',
              many(
                'Board Minutes & Attendance',
                [
                  '02 Nov 2023',
                  '05 Sep 2023',
                  '04 Sep 2023',
                  '06 Jul 2023',
                  '05 Jun 2023',
                  '05 May 2023',
                  '04 Apr 2023',
                  '05 Jan 2023',
                ],
                27,
              ),
            ],
            [
              '2022',
              many(
                'Board Minutes & Attendance',
                [
                  '27 Dec 2022',
                  '27 Oct 2022',
                  '28 Aug 2022',
                  '23 Jun 2022',
                  '28 Feb 2022',
                  '25 Feb 2022',
                  '25 Jan 2022',
                  '23 Jan 2022',
                ],
                39,
              ),
            ],
            [
              '2021',
              many(
                'Board Minutes & Attendance',
                [
                  '02 Dec 2021',
                  '07 Sep 2021',
                  '04 Jun 2021',
                  '16 Apr 2021',
                  '11 Apr 2021',
                  '16 Feb 2021',
                  '11 Feb 2021',
                  '05 Jan 2021',
                ],
                26,
              ),
            ],
          ],
        },
      ],
    },
    {
      id: 'policies',
      label: 'Policies & Codes',
      subs: [
        {
          id: 'governance',
          label: 'Governance Policies',
          years: [
            [
              'All policies',
              [
                'Code of Conduct for Directors',
                'Code for Independent Directors',
                'Code of Fair Disclosure Practices & Procedures',
                'Corporate Governance',
                'Criteria for Making Payments to Non-Executive Directors',
                'Familiarisation Programme for Independent Directors',
                'Director Performance Evaluation Policy',
                'Policy on Preservation of Documents',
                'Nomination & Remuneration Policy',
                'Policy for Determination of Materiality',
                'Policy for Determining Material Subsidiaries',
                'Policy for Identification of Group Companies',
                'Policy on Prevention of Sexual Harassment at Workplace',
                'Related Party Transactions Policy',
                'Risk Management Policy',
                'Terms & Conditions of Appointment of Independent Directors',
                'Whistle Blower Policy',
              ].map((t) => d(t, '')),
            ],
          ],
        },
        {
          id: 'employee',
          label: 'Employee Policies',
          years: [
            [
              'All policies',
              ['Code of Conduct', 'Grading Structure', 'Leave Policy', 'Travel Policy'].map((t) => d(t, '')),
            ],
          ],
        },
        {
          id: 'charter',
          label: 'Articles & Memorandum',
          years: [
            ['Current', [d('Articles of Association (updated)', ''), d('Memorandum of Association (updated)', '')]],
          ],
        },
      ],
    },
    {
      id: 'offer',
      label: 'Offer Documents',
      subs: [
        {
          id: 'ipo-docs',
          label: 'IPO Documents',
          years: [
            [
              'BSE SME IPO, 2026',
              [
                d('Prospectus', ''),
                d('Red Herring Prospectus (RHP)', ''),
                d('Draft Red Herring Prospectus (DRHP)', ''),
                d('Addendum', ''),
              ],
            ],
          ],
        },
      ],
    },
  ],
};

module.exports = {
  company,
  hero,
  heroSlides,
  pageHeroes,
  stats,
  logos,
  featuredLogos,
  verticals,
  services,
  process,
  strengths,
  journey,
  keyYears,
  awards,
  leaders,
  mdMessage,
  team,
  offices,
  regions,
  testimonials,
  careers,
  gallery,
  press,
  fin,
  fy26,
  h1fy27,
  rationale,
  investor,
};
