// Source of truth: "Partner Offers – Revision Brief" (PDF) + partner links (DOCX).
// Nothing here is invented: where the brief gives no percentage, the offer says so.

const ALL = 'Applicable to all customers.'

export const categories = [
  {
    slug: 'lifestyle',
    n: '01',
    name: 'Lifestyle',
    short: 'Wardrobe & eyewear',
    blurb: 'Clothing, accessories and eyewear from four partners, with one rule they share: every offer is open to all customers.',
    bg: '#FF6B4A', fg: '#17130F', soft: '#FFC9BC', deep: '#C73E22',
    note: null,
  },
  {
    slug: 'restaurant',
    n: '02',
    name: 'Restaurant',
    short: 'Tables worth booking',
    blurb: 'Three tables to book, including a brand-new 12% off the total bill.',
    bg: '#F4B73F', fg: '#17130F', soft: '#FBE2A6', deep: '#B97F0B',
    note: null,
  },
  {
    slug: 'automobile',
    n: '03',
    name: 'Automobile',
    short: 'Showroom & drive',
    blurb: 'Apex Automobiles joins the line-up. Added to, and retained in, the partner list.',
    bg: '#2F4BFF', fg: '#FFF7E8', soft: '#B9C3FF', deep: '#1A2EC2',
    note: null,
  },
  {
    slug: 'hotels-resorts',
    n: '04',
    name: 'Hotels & Resorts',
    short: 'Stay a little longer',
    blurb: 'Room rates, banquets, spas and conference halls, with discounts that climb as high as 55%.',
    bg: '#1F5A45', fg: '#FFF7E8', soft: '#A9D3C1', deep: '#103B2C',
    note: null,
  },
  {
    slug: 'beauty-wellness',
    n: '05',
    name: 'Beauty & Wellness',
    short: 'Rest & restore',
    blurb: 'Two partners keep their existing offers: up to 50% on wellness and 25% on skin, hair and laser care.',
    bg: '#F2A7B8', fg: '#17130F', soft: '#FADBE2', deep: '#B95C73',
    note: null,
  },
  {
    slug: 'travel-ota',
    n: '06',
    name: 'Travel & OTA',
    short: 'Fly, pay over time',
    blurb: 'Two airlines, InstaBuy offers retained, and instalments stretched to a maximum of 12 months.',
    bg: '#7CC6E8', fg: '#17130F', soft: '#CDEBF7', deep: '#2F86AE',
    note: 'The maximum instalment tenure is up to 12 months for the applicable partners in this category.',
  },
]

const o = (figure, title, detail, chips = [], kicker) => ({ figure, title, detail, chips, kicker })

const allCustomers = (extra) => [
  o('For all', 'Open to every customer', ALL, ['No percentage published in the brief'], extra),
]

export const partners = [
  /* ───────── 01 Lifestyle ───────── */
  {
    slug: 'urban-attire', name: 'Urban Attire', category: 'lifestyle',
    logo: 'logos/urban-attire.webp', logoArt: true, url: 'https://urban-attire.com/',
    teaser: 'Open to all customers',
    offers: allCustomers(),
  },
  {
    slug: 'heritage-and-co', name: 'Heritage & Co.', category: 'lifestyle',
    logo: 'logos/heritage-co.webp', logoArt: true, url: 'https://www.heritageandco.co.uk/',
    teaser: 'Open to all customers',
    offers: allCustomers(),
  },
  {
    slug: 'trend-avenue', name: 'Trend Avenue', category: 'lifestyle',
    logo: 'logos/trend-avenue.webp', logoArt: true, url: 'https://trendavenue.net/en/',
    teaser: 'Open to all customers',
    offers: allCustomers(),
  },
  {
    slug: 'vision-optics', name: 'Vision Optics', category: 'lifestyle',
    logo: 'logos/vision-optics.webp', logoArt: true, logoFill: '#446183', url: 'https://www.voptics.com/',
    teaser: 'Open to all customers',
    offers: allCustomers(),
  },

  /* ───────── 02 Restaurant ───────── */
  {
    slug: 'the-grand-bistro', name: 'The Grand Bistro', category: 'restaurant',
    logo: 'logos/grand-bistro.webp', logoArt: true, url: 'https://grandbistro.in/',
    teaser: 'Open to all customers',
    offers: allCustomers(),
  },
  {
    slug: 'the-food-collective', name: 'The Food Collective', category: 'restaurant',
    logo: 'logos/food-collective.webp', logoArt: true, url: 'https://the-food-collective.com/', isNew: true,
    teaser: '12% off the total bill',
    offers: [o('12%', 'Off the total bill', 'A 12% discount on the total bill, applicable to all customers.', ['New partner', 'All customers'])],
  },
  {
    slug: 'plate-and-palate', name: 'Plate & Palate', category: 'restaurant',
    logo: 'logos/plate-palate.webp', logoArt: true, url: 'https://palateandplate.com/', isNew: true,
    teaser: 'Newly added partner',
    offers: [o('New', 'Newly added partner', 'Plate & Palate joins the programme in this revision.', ['New partner', 'No percentage published in the brief'])],
  },

  /* ───────── 03 Automobile ───────── */
  {
    slug: 'apex-automobiles', name: 'Apex Automobiles', category: 'automobile',
    logo: 'logos/apex-automobiles.webp', logoBg: 'dark', url: 'https://sites.google.com/view/apex-automobiles-ltd/home',
    teaser: 'Added & retained',
    offers: [o('Add', 'Added & retained', 'Apex Automobiles is added to the list and retained as a partner.', ['No percentage published in the brief'])],
  },

  /* ───────── 04 Hotels & Resorts ───────── */
  {
    slug: 'green-valley-resort', name: 'Green Valley Resort', category: 'hotels-resorts',
    logo: 'logos/green-valley.webp', logoArt: true, url: 'https://greenvalley.com.np/',
    teaser: 'Up to 55% off rooms',
    offers: [
      o('55%', 'Selected room categories', '55% discount on selected room categories: Deluxe King/Twin, Premium Twin and Executive Suite.', ['May – September', 'Deluxe King/Twin', 'Premium Twin', 'Executive Suite'], 'Season one'),
      o('50%', 'Selected room categories', '50% discount on selected room categories: Deluxe King/Twin, Premium Twin and Executive Suite.', ['October – April', 'Deluxe King/Twin', 'Premium Twin', 'Executive Suite'], 'Season two'),
    ],
  },
  {
    slug: 'the-highland-grand', name: 'The Highland Grand', category: 'hotels-resorts',
    logo: 'logos/highland-grand.webp', logoArt: true, url: 'https://www.grandhighlandhotel.com/',
    teaser: '45% off rooms & banquets',
    offers: [
      o('45%', 'Published room rack rate', '45% discount on the published room rack rate.', ['Rooms']),
      o('45%', 'Published banquet rack rate', '45% discount on the published banquet rack rate, subject to availability.', ['Banquet', 'Minimum 120 guests', 'Subject to availability']),
      o('12%', 'Spa', 'SPA: 12% discount.', ['Spa']),
      o('10%', 'Food & Beverage', '10% discount on the à la carte menu.', ['À la carte menu']),
      o('5%', 'Hotel Shop & Travel Desk', 'Hotel Shop & Travel Desk: 5% discount.', ['Shop', 'Travel desk']),
      o('10%', 'Gym', '10% discount on yearly membership.', ['Yearly membership']),
    ],
  },
  {
    slug: 'ocean-crest-resort', name: 'Ocean Crest Resort', category: 'hotels-resorts',
    logo: 'logos/ocean-crest.webp', logoArt: true, url: 'https://www.oceancrestresort.com/overview',
    teaser: 'Up to 50% off rooms',
    offers: [
      o('50%', 'Up to, on published room rates', 'Up to 50% discount on published room rates.', ['Up to', 'Room rates'], 'Choose one'),
      o('12%', 'On ongoing resort promotions', 'Alternatively, a 12% discount on ongoing resort promotional offers.', ['Alternative', 'Promotional offers'], 'Or'),
    ],
  },
  {
    slug: 'lakeview-resort-purbachal', name: 'Lakeview Resort Purbachal', category: 'hotels-resorts',
    logo: 'logos/lakeview.webp', logoArt: true, url: 'https://www.hotellakeview.com.bd/', nameNote: 'Resort name revised',
    teaser: 'Listed partner',
    offers: [o('Stay', 'Listed partner', 'Written as “Lakeview Resort Purbachal” in the revised list.', ['Name revision', 'No percentage published in the brief'])],
  },
  {
    slug: 'lakeview-resort-gazipur', name: 'Lakeview Resort Gazipur', category: 'hotels-resorts',
    logo: 'logos/lakeview.webp', logoArt: true, url: 'https://www.hotellakeview.com.bd/', nameNote: 'Resort name revised',
    teaser: 'Listed partner',
    offers: [o('Stay', 'Listed partner', 'Written as “Lakeview Resort Gazipur” in the revised list.', ['Name revision', 'No percentage published in the brief'])],
  },
  {
    slug: 'valley-conference-centre-rajendrapur', name: 'Valley Conference Centre – Rajendrapur', category: 'hotels-resorts',
    logo: null, url: null, kind: 'Conference & Development Centre',
    teaser: 'Valid until 15 Dec 2030',
    offers: [o('2030', 'Valid until 15 December 2030', 'Validity until 15 December 2030.', ['Conference & Development Centre', 'Rajendrapur'])],
  },
  {
    slug: 'valley-conference-centre-savar', name: 'Valley Conference Centre – Savar', category: 'hotels-resorts',
    logo: null, url: null, kind: 'Conference & Development Centre',
    teaser: 'Valid until 15 Dec 2030',
    offers: [o('2030', 'Valid until 15 December 2030', 'Validity until 15 December 2030.', ['Conference & Development Centre', 'Savar'])],
  },
  {
    slug: 'mountain-escape-resorts', name: 'Mountain Escape Resorts', category: 'hotels-resorts',
    logo: 'logos/mountain-escape.webp', logoArt: true, url: 'https://mountainescape.com.au/',
    teaser: 'Up to 50% off rooms',
    offers: [
      o('50%', 'Room accommodation', '50% discount on room accommodation during the Off-Peak Season.', ['Off-Peak', 'April – October'], 'Off-peak'),
      o('45%', 'Room accommodation', '45% discount on room accommodation during the Peak Season.', ['Peak', 'November – March'], 'Peak'),
      o('35%', 'Room accommodation', '35% discount on room accommodation during the Super-Peak Season.', ['Super-Peak'], 'Super-peak'),
      o('45%', 'Conference Hall facilities', '45% discount on Conference Hall facilities.', ['Conference hall', 'Year-round']),
      o('12%', 'Food & Beverage', '12% discount on Food & Beverage services from the à la carte menu.', ['À la carte menu', 'Year-round']),
    ],
  },

  /* ───────── 05 Beauty & Wellness ───────── */
  {
    slug: 'glow-beauty-and-wellness', name: 'Glow Beauty & Wellness', category: 'beauty-wellness',
    logo: null, url: null, retained: true,
    teaser: 'Up to 50% off wellness',
    offers: [
      o('50%', 'Wellness & slimming packages', 'Up to 50% discount on selected wellness and slimming packages.', ['Up to', 'Selected packages', 'Existing offer retained']),
      o('25%', 'Skin, hair & laser care', '25% discount on dermatology services, laser treatments, beauty and skincare packages, and hair treatments.', ['Dermatology', 'Laser', 'Skincare', 'Hair', 'Existing offer retained']),
    ],
  },
  {
    slug: 'wellcare-medical-centre', name: 'Wellcare Medical Centre', category: 'beauty-wellness',
    logo: 'logos/wellcare.webp', logoArt: true, url: 'https://welcare.co.in/', retained: true,
    teaser: 'Up to 50% off wellness',
    offers: [
      o('50%', 'Wellness & slimming packages', 'Up to 50% discount on selected wellness and slimming packages.', ['Up to', 'Selected packages', 'Existing offer retained']),
      o('25%', 'Skin, hair & laser care', '25% discount on dermatology services, laser treatments, beauty and skincare packages, and hair treatments.', ['Dermatology', 'Laser', 'Skincare', 'Hair', 'Existing offer retained']),
    ],
  },

  /* ───────── 06 Travel & OTA ───────── */
  {
    slug: 'skyroute-airlines', name: 'SkyRoute Airlines', category: 'travel-ota',
    logo: 'logos/skyroute.webp', logoArt: true, url: 'https://skyroutetravel.com/',
    teaser: 'InstaBuy retained',
    offers: [
      o('InstaBuy', 'InstaBuy offers retained', 'InstaBuy offers are retained.', ['Retained'], 'Kept as is'),
      o('Revised', 'Discount offer revised', 'The discount offer is revised as applicable.', ['As applicable'], 'Updated'),
      o('12', 'Months, maximum instalment', 'The maximum instalment tenure is up to 12 months.', ['Instalments', 'Up to 12 months']),
    ],
  },
  {
    slug: 'horizon-airways', name: 'Horizon Airways', category: 'travel-ota',
    logo: 'logos/horizon.webp', logoArt: true, url: 'https://horizonairways.com/',
    teaser: 'Up to 12% off',
    offers: [
      o('12%', 'Up to, discount', 'Up to 12% discount.', ['Up to']),
      o('12', 'Months, maximum instalment', 'The maximum instalment tenure is up to 12 months.', ['Instalments', 'Up to 12 months']),
    ],
  },
]

export const bySlug = (slug) => categories.find((c) => c.slug === slug)
export const partnersOf = (cat) => partners.filter((p) => p.category === cat)
export const partnerOf = (cat, slug) => partners.find((p) => p.category === cat && p.slug === slug)
export const stats = {
  categories: categories.length,
  partners: partners.length,
  maxDiscount: 55,
  maxTenure: 12,
}

export const countLabel = (n) => `${n} ${n === 1 ? 'partner' : 'partners'}`
