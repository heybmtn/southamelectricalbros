// Service pages. Each entry builds /services/<slug>/ and a card on the homepage + area pages.
// `html` fields are trusted, hand-written markup (rendered with set:html).

export type PhotoKey = 'photo-1' | 'photo-2' | 'photo-3' | 'photo-4' | 'team';
export type IconName =
  | 'home' | 'office' | 'bulb' | 'ev' | 'check' | 'heat' | 'sun' | 'battery' | 'alert' | 'cable' | 'board';

export interface Faq { q: string; a: string }
export interface Section { id: string; heading: string; html: string }

export interface Service {
  slug: string;
  name: string;              // short name used in links, nav, schema
  cardTitle: string;         // homepage card title (kept from the original site)
  cardDesc: string;          // homepage card copy (kept from the original site)
  icon: IconName;
  emergency?: boolean;
  homepage: boolean;         // show as a card on the homepage
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;                // may contain <em>
  lede: string;
  quickAnswer: string;       // featured-snippet style answer (HTML)
  photo: PhotoKey;
  photoAlt: string;
  trust: string[];
  sections: Section[];
  faqs: Faq[];
  related: string[];         // service slugs
  posts: string[];           // blog slugs
  guideLink?: { slug: string; label: string }; // homepage card guide link (kept from original)
  serviceType: string;       // schema.org Service.serviceType
}

export const SERVICES: Service[] = [
  {
    slug: 'domestic-electrician',
    name: 'Domestic electrical work',
    cardTitle: 'Domestic Electrical',
    cardDesc: 'Full rewires, fuse board upgrades, new circuits, sockets and lights. We keep your home safe, legal and working as it should.',
    icon: 'home',
    homepage: true,
    seoTitle: 'Domestic Electrician in Carterton & Witney | Southam Bros',
    metaDescription: 'NICEIC-approved home electricians in Carterton, Witney & West Oxfordshire. New sockets, circuits, fault finding, extensions and kitchens. Free quotes – 07920 043082.',
    eyebrow: 'Domestic electrician · West Oxfordshire',
    h1: 'Domestic <em>Electricians</em> in Carterton &amp; West Oxfordshire',
    lede: 'From one extra socket to wiring a whole extension. We are a family firm of NICEIC-approved electricians. We turn up when we say, and we leave your home clean.',
    quickAnswer: 'We do <strong>all kinds of home electrical work</strong> within about 15 miles of Carterton. That includes new sockets and circuits, fault finding, kitchen and bathroom electrics, extensions, outdoor power, <a href="/services/consumer-unit-replacement/">fuse board upgrades</a> and <a href="/services/house-rewiring/">full rewires</a>. We are NICEIC approved, so we sign off our own work under the Building Regulations. You don\'t need a separate visit from Building Control.',
    photo: 'photo-2',
    photoAlt: 'New-build electrical wiring by Southam Bros Electrical, Witney',
    trust: ['NICEIC Approved', 'Part P Certified', '17+ Years Experience', 'Family-run in Carterton'],
    serviceType: 'Domestic electrical installation and repair',
    sections: [
      {
        id: 'what-we-do',
        heading: 'Home electrical jobs we do every week',
        html: `<ul class="checklist">
<li><strong>Extra sockets and USB sockets.</strong> This includes outdoor sockets for the garden, shed or hot tub.</li>
<li><strong>New circuits</strong> for cookers, electric showers, hot tubs, garden rooms and workshops.</li>
<li><strong>Kitchen and bathroom electrics.</strong> We plan around your fitter. We follow the bathroom safety zones and fit RCD protection.</li>
<li><strong>Extensions, loft and garage conversions.</strong> We do the wiring in two stages and give you the certificates Building Control needs.</li>
<li><strong>Fault finding.</strong> Tripping switches, dead sockets, flickering lights or a burning smell. We find the cause, not just reset the switch.</li>
<li><strong>Smoke and heat alarms.</strong> Mains-wired alarms that are linked together, for homes and rentals.</li>
<li><strong>Lighting.</strong> See our <a href="/services/lighting-installation/">lighting page</a>.</li>
</ul>`,
      },
      {
        id: 'bigger-jobs',
        heading: 'When a small job turns out bigger',
        html: `<p>Many homes around Carterton were built or extended in stages. There are old bungalows, post-war semis, 1990s estates and former RAF homes. When we go to add a socket, we sometimes find old wiring, a plastic fuse board or missing earthing.</p>
<p>If that happens, we will show you. We explain your choices in plain English and give you a fixed price. There is no pressure and no scare stories.</p>
<p>If your fuse board is the weak spot, see <a href="/services/consumer-unit-replacement/">fuse board replacement</a>. If the wiring is past its best, see <a href="/services/house-rewiring/">house rewiring</a>. Not sure? An <a href="/services/eicr-electrical-testing/">EICR</a> gives you a clear picture before you spend anything.</p>`,
      },
      {
        id: 'certificates',
        heading: 'Certificates and Part P',
        html: `<p>Some jobs must be reported under <strong>Part P</strong> of the Building Regulations. These are new circuits, new fuse boards, and changes near a bath or shower. As NICEIC Approved Contractors, we report the work for you.</p>
<p>You get an electrical certificate for the job. For notifiable work you also get a Building Regulations certificate. Keep it safe, as you will need it when you sell your home.</p>`,
      },
      {
        id: 'how-it-works',
        heading: 'How it works',
        html: `<ol>
<li><strong>Tell us about the job.</strong> Call, text a photo or use the quote form.</li>
<li><strong>Get a fixed quote.</strong> We can often price small jobs from photos. Bigger jobs get a quick visit.</li>
<li><strong>We book you in.</strong> We turn up when we say, with dust sheets and a hoover.</li>
<li><strong>We test and certify.</strong> We test everything before we leave. Certificates follow by email.</li>
</ol>`,
      },
    ],
    faqs: [
      { q: 'Do you do small electrical jobs?', a: 'Yes. Much of our work is single sockets, light fittings, outdoor sockets and fault finding. If we are nearby, we can often fit small jobs in quickly.' },
      { q: 'Are you Part P registered?', a: 'Yes. We are an NICEIC Approved Contractor. That means we can sign off notifiable work ourselves and report it to Building Control for you.' },
      { q: 'Which areas do you cover?', a: 'We are based in Carterton and cover about 15 miles around it. That includes Witney, Burford, Bampton, Faringdon, Lechlade, Eynsham, Charlbury, Woodstock, Chipping Norton and west Oxford.' },
      { q: 'Can you work around my kitchen or bathroom fitter?', a: 'Yes. We often work with kitchen fitters, builders and plumbers. We plan our work around theirs.' },
    ],
    related: ['house-rewiring', 'consumer-unit-replacement', 'eicr-electrical-testing', 'lighting-installation'],
    posts: ['signs-you-need-a-new-fuse-box', 'how-long-does-a-house-rewire-take'],
  },
  {
    slug: 'house-rewiring',
    name: 'House rewiring',
    cardTitle: 'House Rewiring',
    cardDesc: 'Full and partial rewires for older homes, makeovers and new layouts. We plan them to cause as little upheaval as we can.',
    icon: 'cable',
    homepage: false,
    seoTitle: 'House Rewiring in Carterton, Witney & Oxfordshire',
    metaDescription: 'Full and partial house rewires across Carterton, Witney and West Oxfordshire. NICEIC approved, fixed quotes, tidy work and full certificates. Call 07920 043082.',
    eyebrow: 'House rewiring · Oxfordshire',
    h1: 'House <em>Rewiring</em> in Carterton, Witney &amp; Oxfordshire',
    lede: 'A rewire is the biggest electrical job most homes ever have. We plan it with care and keep you in the loop. You are left with safe, modern wiring that will last for decades.',
    quickAnswer: 'Most homes need a rewire when the wiring is <strong>25 to 30 years old or more</strong>. Other signs are <strong>rubber or cloth-covered cable</strong>, no earthing, or an <a href="/services/eicr-electrical-testing/">EICR</a> that finds lots of faults. A full rewire of a typical 3-bed house takes <strong>about 5 to 10 working days</strong>. Plastering and decorating come after. We give you a fixed price after a survey. You get a full electrical certificate at the end.',
    photo: 'photo-1',
    photoAlt: 'Full house rewire completed by Southam Bros Electrical, Carterton',
    trust: ['NICEIC Approved', 'Fixed Quotes', '17+ Years Experience', 'Fully Insured'],
    serviceType: 'House rewiring',
    sections: [
      {
        id: 'signs',
        heading: 'Signs your home may need a rewire',
        html: `<ul class="checklist warn">
<li>Black rubber, lead-covered or cloth-covered cables in the loft or under the floor</li>
<li>An old fuse box with fuse wire, or a board with a wooden back</li>
<li>Round-pin sockets, sockets in skirting boards, or very few sockets in each room</li>
<li>Scorch marks, warm switches or a burning smell</li>
<li>No earth wire on the lighting. This is common in older homes. It means metal light fittings can't be fitted safely.</li>
<li>An EICR with lots of C1 or C2 codes across several circuits</li>
</ul>
<p>Not every older home needs a full rewire. Sometimes a <a href="/services/consumer-unit-replacement/">new fuse board</a> and a few new circuits are enough. We will tell you honestly which you need.</p>`,
      },
      {
        id: 'full-or-partial',
        heading: 'Full rewire or partial rewire?',
        html: `<p>A <strong>full rewire</strong> replaces every circuit, the fuse board and the earthing. It is the right choice if you are doing up the house, it is empty, or all the wiring is old.</p>
<p>A <strong>partial rewire</strong> replaces only the worst circuits. Often that is just the lighting. It makes sense when the rest of the wiring tests well. Both end with full testing and a certificate.</p>`,
      },
      {
        id: 'process',
        heading: 'What a rewire involves',
        html: `<ol>
<li><strong>Survey and plan.</strong> We walk round the house with you. We agree where every socket and light goes. We also plan ahead for things like an EV charger, solar or a garden room.</li>
<li><strong>First fix.</strong> We lift floorboards and run new cables through the loft, floors and walls. This is the messy part. We cover floors and furniture and clean up every day.</li>
<li><strong>Plastering.</strong> Your plasterer fills in the cable channels. We can suggest one if you need it.</li>
<li><strong>Second fix.</strong> We fit sockets, switches, lights and the new fuse board.</li>
<li><strong>Testing and certificates.</strong> We test every circuit. You get an electrical certificate, and we tell Building Control.</li>
</ol>
<p>You can live in your home during a rewire. We can keep power on in a room or two each night. But it is easier if the house is empty, such as between buying and moving in. Our guide has more detail: <a href="/blog/how-long-does-a-house-rewire-take/">how long does a house rewire take?</a></p>`,
      },
      {
        id: 'local',
        heading: 'Rewiring older homes in West Oxfordshire',
        html: `<p>We rewire all sorts of homes. That ranges from 1950s semis in Carterton and Witney to stone cottages in Burford, Bampton and the Wychwoods.</p>
<p>Old stone homes need extra care. Thick walls, old lime plaster and listed building rules can rule out cutting into walls. Instead we may use hidden routes or neat surface trunking. We plan this with you before we start, and with the conservation officer if needed.</p>`,
      },
    ],
    faqs: [
      { q: 'How long does a house rewire take?', a: 'A typical 3-bed house takes about 5 to 10 working days for the electrical work. It depends on the size of the house, access, and whether you are living there. Plastering and decorating come after.' },
      { q: 'Can I stay in the house during a rewire?', a: 'Usually, yes, but it is dusty and messy. We plan the work so you have power in key rooms each evening. An empty house is quicker and usually costs less.' },
      { q: 'How do I know if I need a rewire?', a: 'Common signs are old rubber or cloth cable, a fuse box with fuse wire, and no earth on the lights. An EICR that finds lots of faults is another sign. An EICR is the best way to know for sure.' },
      { q: 'Will you make good the walls?', a: 'We fill and protect the cable routes. A plasterer usually does the final plastering, and then you decorate. We can suggest local trades we trust.' },
    ],
    related: ['consumer-unit-replacement', 'eicr-electrical-testing', 'domestic-electrician', 'lighting-installation'],
    posts: ['how-long-does-a-house-rewire-take', 'signs-you-need-a-new-fuse-box'],
  },
  {
    slug: 'consumer-unit-replacement',
    name: 'Consumer unit (fuse board) replacement',
    cardTitle: 'Fuse Board Upgrades',
    cardDesc: 'We swap your old fuse box for a modern one with full safety switches and surge protection. Tested and certified.',
    icon: 'board',
    homepage: false,
    seoTitle: 'Fuse Board & Consumer Unit Replacement | Carterton & Witney',
    metaDescription: 'Fuse box upgrades and consumer unit replacements in Carterton, Witney and West Oxfordshire. Safety switches and surge protection, NICEIC certified. Fixed quotes – 07920 043082.',
    eyebrow: 'Fuse board upgrades · West Oxfordshire',
    h1: 'Fuse Board &amp; <em>Consumer Unit</em> Replacement',
    lede: 'A new fuse board is the biggest safety upgrade most homes can get. For most houses, we fit it, test it and certify it in one day.',
    quickAnswer: 'It is worth upgrading if you have <strong>fuse wire</strong>, a <strong>plastic fuse board</strong> or <strong>no RCD safety switch</strong>. We fit new boards to the latest wiring rules (BS 7671). That means RCD protection and surge protection where needed. Most swaps take <strong>one working day</strong>, and we test every circuit. A new fuse board must be reported under Part P. As NICEIC Approved Contractors, we do that for you.',
    photo: 'photo-1',
    photoAlt: 'Electrical installation completed by Southam Bros Electrical, Carterton',
    trust: ['NICEIC Approved', 'Part P Certified', 'Usually done in a day', 'Fully Insured'],
    serviceType: 'Consumer unit replacement',
    sections: [
      {
        id: 'why-upgrade',
        heading: 'Why upgrade your fuse board?',
        html: `<ul class="checklist">
<li><strong>RCD protection.</strong> An RCD cuts the power in a split second if someone touches a live part. It is the most important shock protection in a home.</li>
<li><strong>RCBOs.</strong> These give each circuit its own safety switch. So one fault won't plunge the whole house into darkness.</li>
<li><strong>Surge protection.</strong> This helps protect TVs, boilers and alarms from power spikes.</li>
<li><strong>Metal cases.</strong> Since 2016, new fuse boards in homes must be made of a material that won't burn, such as steel. This lowers the fire risk.</li>
<li><strong>Ready for EV chargers, solar and batteries.</strong> Spare space and the right protection make later upgrades easier.</li>
</ul>`,
      },
      {
        id: 'what-to-expect',
        heading: 'What to expect on the day',
        html: `<p>We test your old circuits first. This matters. An old fuse box can hide faults that will make a new safety switch trip. If we find faults, we explain them. With your OK on price, we fix them before we finish.</p>
<p>The power is off for most of the day. We label every circuit clearly. We check the earthing and the bonding to your gas and water pipes. You get an electrical certificate, and we tell Building Control.</p>`,
      },
      {
        id: 'evs-solar',
        heading: 'Planning an EV charger, solar or a battery?',
        html: `<p>Tell us now. It is often cheaper to size the new board for an <a href="/services/ev-charger-installation/">EV charger</a>, <a href="/services/solar-panel-installation/">solar panels</a> or a <a href="/services/battery-storage/">home battery</a> at the same time. Changing it later costs more.</p>`,
      },
    ],
    faqs: [
      { q: 'How long does a fuse board replacement take?', a: 'Most homes take one working day, including testing. If testing finds faults on your old circuits, we need to fix them first. Otherwise the new safety switch will keep tripping.' },
      { q: 'Do I need a new fuse board?', a: 'An upgrade is usually wise if you have fuse wire, a plastic board with no RCD, or a board that keeps tripping. An EICR will tell you for sure.' },
      { q: 'Does a fuse board change need to be reported?', a: 'Yes. Replacing a fuse board is notifiable under Part P. As NICEIC Approved Contractors, we sign it off and report it for you.' },
      { q: 'Why does my new RCD keep tripping?', a: 'Usually it is an old fault. Common causes are damp in an outdoor circuit, a damaged cable or a faulty appliance. We test first to find these before we finish.' },
    ],
    related: ['house-rewiring', 'eicr-electrical-testing', 'ev-charger-installation', 'domestic-electrician'],
    posts: ['signs-you-need-a-new-fuse-box'],
  },
  {
    slug: 'commercial-electrician',
    name: 'Commercial electrical work',
    cardTitle: 'Commercial Electrical',
    cardDesc: 'Office fit-outs, warehouse wiring, shops and more. We work closely with builders and business owners to get it right first time.',
    icon: 'office',
    homepage: true,
    seoTitle: 'Commercial Electrician in Witney & Carterton | Southam Bros',
    metaDescription: 'Commercial electricians for offices, warehouses, shops and workshops in Witney, Carterton & West Oxfordshire. Fit-outs, three-phase power, EICRs. Call 07920 043082.',
    eyebrow: 'Commercial electrician · West Oxfordshire',
    h1: 'Commercial <em>Electricians</em> in Witney, Carterton &amp; Oxfordshire',
    lede: 'Office fit-outs, warehouse wiring, shops and workshops. We plan the work around your business, so you can keep trading while we work.',
    quickAnswer: 'We fit, maintain and test <strong>electrics for businesses</strong> within about 15 miles of Carterton. That includes Witney\'s industrial estates, Carterton, Faringdon and west Oxford. We do fit-outs and refits, three-phase power, lighting upgrades and emergency lighting. We also do <a href="/services/eicr-electrical-testing/">business EICRs</a> and <a href="/services/ev-charger-installation/">EV charging at work</a>.',
    photo: 'photo-4',
    photoAlt: 'Commercial warehouse electrical work by Southam Bros Electrical, Witney',
    trust: ['NICEIC Approved', 'Fully Insured', 'Out-of-hours work available', '17+ Years Experience'],
    serviceType: 'Commercial electrical installation',
    sections: [
      {
        id: 'what-we-do',
        heading: 'Electrical work for businesses',
        html: `<ul class="checklist">
<li><strong>Office, shop and unit fit-outs.</strong> Power, data cable routes, lighting and controls.</li>
<li><strong>Warehouse and workshop wiring.</strong> Three-phase power, supplies for machines and bright LED lighting.</li>
<li><strong>Emergency lighting.</strong> We fit it and test it.</li>
<li><strong>Business EICRs.</strong> Safety checks for insurers, landlords and fire risk checks.</li>
<li><strong>EV charging at work.</strong> Chargers for staff and company vans and cars.</li>
<li><strong>Solar panels and batteries</strong> to cut your daytime energy bills. See <a href="/services/solar-panel-installation/">solar panel installation</a>.</li>
<li><strong>Planned maintenance and quick repairs.</strong></li>
</ul>`,
      },
      {
        id: 'working-with-you',
        heading: 'Working with business owners and builders',
        html: `<p>We have worked with builders, landlords and business owners around Witney and Carterton. Jobs include warehouses, carpet showrooms, offices and workshops.</p>
<p>We agree a plan that keeps your business running. We can work in stages, start early or work in the evening. We keep the site tidy and safe for your staff and customers.</p>`,
      },
    ],
    faqs: [
      { q: 'Can you work outside business hours?', a: 'Yes. For shops, offices and busy units, we can work in stages, start early or work evenings. This keeps disruption low.' },
      { q: 'Do you do EICRs for businesses?', a: 'Yes. We inspect and test business premises. You get a full report with clear advice.' },
      { q: 'Do you work with builders?', a: 'Yes. We often act as the electrician on fit-outs, extensions and new builds for local builders.' },
    ],
    related: ['eicr-electrical-testing', 'lighting-installation', 'ev-charger-installation', 'solar-panel-installation'],
    posts: ['best-ev-charger-oxfordshire'],
  },
  {
    slug: 'lighting-installation',
    name: 'Lighting design & installation',
    cardTitle: 'Lighting Design & Installation',
    cardDesc: 'Downlights, feature lights, outdoor lights and LED upgrades. We help you get the right look and feel for every room.',
    icon: 'bulb',
    homepage: true,
    seoTitle: 'Lighting Installation & LED Downlights | Carterton & Witney',
    metaDescription: 'Lighting design and fitting in Carterton, Witney and West Oxfordshire: LED downlights, kitchen and garden lights, smart controls. NICEIC approved – 07920 043082.',
    eyebrow: 'Lighting · West Oxfordshire',
    h1: 'Lighting <em>Design &amp; Installation</em> in Carterton &amp; Oxfordshire',
    lede: 'Good lighting changes how a room feels. We help you plan it well, from where each light goes to how you switch it. Then we fit it neatly.',
    quickAnswer: 'We fit <strong>LED downlights, pendants, feature lights, under-cupboard lights, garden lights, security lights and smart controls</strong>. We work in homes and businesses around Carterton and Witney. Most rooms look best with <strong>layers of light</strong>. That means general light, bright light where you work, and soft light for mood. Each layer gets its own switch or dimmer.',
    photo: 'photo-3',
    photoAlt: 'Conservatory lighting and wiring installation by Southam Bros Electrical',
    trust: ['NICEIC Approved', '17+ Years Experience', 'Fully Insured', 'Family-run in Carterton'],
    serviceType: 'Lighting installation',
    sections: [
      {
        id: 'ideas',
        heading: 'Popular lighting jobs',
        html: `<ul class="checklist">
<li><strong>LED downlights.</strong> Fire-rated where needed. We place them to avoid long straight rows and dark corners.</li>
<li><strong>Kitchens.</strong> Lights under cupboards and kickboards, and pendants over islands.</li>
<li><strong>Bathrooms.</strong> Waterproof fittings in the right zones, mirror lights and shaver sockets.</li>
<li><strong>Garden lights.</strong> Path lights, wall lights, festoon lights and security lights with sensors.</li>
<li><strong>Smart lights and dimmers.</strong> Scenes and app control, without fussy smart bulbs.</li>
<li><strong>LED upgrades for businesses.</strong> Offices, shops and warehouses. These often pay for themselves quickly.</li>
</ul>`,
      },
      {
        id: 'planning',
        heading: 'Plan your lighting early',
        html: `<p>The best time to sort lighting is before the walls are plastered. Running cables for wall lights, pendants and switches is easy then. Later it is harder. If you are doing a kitchen, an extension or a <a href="/services/house-rewiring/">rewire</a>, talk to us early. We will draw up a plan with you.</p>`,
      },
    ],
    faqs: [
      { q: 'Do LED downlights need to be fire rated?', a: 'Often, yes. Some ceilings help stop a fire spreading, such as the ceiling between two floors. A downlight makes a hole in it. Fire-rated fittings keep that protection. We choose the right fitting for each spot.' },
      { q: 'Can you add lights without damaging my ceilings?', a: 'Often, yes, by working from the loft or using existing routes. If we do need to cut in, we keep it as tidy as we can. We can suggest a decorator too.' },
      { q: 'Do you fit outdoor lights?', a: 'Yes. We fit garden, path, wall and security lights. We use weatherproof fittings on circuits with RCD protection.' },
    ],
    related: ['domestic-electrician', 'house-rewiring', 'commercial-electrician', 'electric-heating'],
    posts: [],
  },
  {
    slug: 'ev-charger-installation',
    name: 'EV charger installation',
    cardTitle: 'EV Charger Installation',
    cardDesc: 'Home and workplace EV chargers from OZEV-authorised installers. We help you pick the best charger for your car, then fit it quickly and safely.',
    icon: 'ev',
    homepage: true,
    guideLink: { slug: 'best-ev-charger-oxfordshire', label: 'Guide: picking the best EV charger' },
    seoTitle: 'EV Charger Installation Carterton & Witney | OZEV Authorised',
    metaDescription: 'OZEV-authorised home and workplace EV charger installers in Carterton, Witney & West Oxfordshire. 7kW smart chargers, load control, grant help. Call 07920 043082.',
    eyebrow: 'EV charger installation · Oxfordshire',
    h1: '<em>EV Charger</em> Installation in Carterton, Witney &amp; Oxfordshire',
    lede: 'The right charger for your car, your tariff and your drive. We fit it neatly, set up the app and give you a certificate. We fit chargers at homes and workplaces across West Oxfordshire.',
    quickAnswer: 'Most homes are best with a <strong>7kW smart charger</strong> and a cheap overnight EV tariff. A typical driveway job takes <strong>half a day to a day</strong>. First we check your main fuse, fuse board and earthing. If your supply is tight, we fit <strong>load control</strong>. We also tell your network operator about the charger. Renters and flat owners may get a grant of up to £500. Read <a href="/blog/best-ev-charger-oxfordshire/">our EV charger guide</a> for details.',
    photo: 'photo-2',
    photoAlt: 'Electrical installation work by Southam Bros Electrical in Witney',
    trust: ['OZEV-Authorised Installers', 'NICEIC Approved', '17+ Years Experience', 'Family-run in Carterton'],
    serviceType: 'Electric vehicle charging station installation',
    sections: [
      {
        id: 'what-we-install',
        heading: 'What we fit',
        html: `<ul class="checklist">
<li><strong>Home chargers.</strong> 7kW smart chargers, with or without a fixed cable, on a wall or a post.</li>
<li><strong>Solar chargers</strong> that top up your car with spare power from your solar panels.</li>
<li><strong>Homes with two cars.</strong> Two chargers that share the power safely.</li>
<li><strong>Work and fleet charging.</strong> Several 7kW or 22kW chargers on a three-phase supply.</li>
<li><strong>Long runs to garages and outbuildings.</strong> Armoured cable, sized and earthed correctly.</li>
</ul>`,
      },
      {
        id: 'survey',
        heading: 'Why we check before we quote',
        html: `<p>A 7kW charger draws about 32 amps for hours at a time. That is a big load. So before we quote, we check your main fuse, your fuse board and your earthing. We also look at the cable route and where your car\'s charging port is.</p>
<p>Many quotes go wrong because nobody checked these things. Send us photos of your parking spot and fuse board. We can often price from those.</p>`,
      },
      {
        id: 'local',
        heading: 'EV charging around Carterton and West Oxfordshire',
        html: `<p>Newer estates in Carterton, Witney and Eynsham usually need only a short cable run. Country homes around Burford, Bampton and Charlbury often need longer runs under the ground to a garage.</p>
<p>If you rent near RAF Brize Norton, you may get the government grant, with your landlord\'s OK. No drive? Oxfordshire County Council runs a cable channel scheme. Our <a href="/blog/best-ev-charger-oxfordshire/">EV charger guide</a> explains how it works.</p>`,
      },
    ],
    faqs: [
      { q: 'How long does it take to fit a home EV charger?', a: 'Most driveway jobs take half a day to a day. A long cable run to a separate garage, or a new fuse board, can add time.' },
      { q: 'Should I get a 7kW or 22kW charger?', a: 'A 7kW charger suits almost every home. A 22kW charger needs a three-phase supply and a car that can take 22kW. So it is usually only worth it for businesses.' },
      { q: 'Will my fuse board cope with an EV charger?', a: 'Often, but not always. We check your main fuse, fuse board and earthing. Where needed, we fit load control so the house and car never overload the supply.' },
      { q: 'Is there a grant for EV chargers?', a: 'Renters and flat owners may get up to £500 off. So may homeowners who park on the street and use an approved cable channel. You need a quote from an OZEV-authorised installer. You must wait for OZEV to approve you before we fit the charger. The grants run until 31 March 2027.' },
    ],
    related: ['solar-panel-installation', 'battery-storage', 'consumer-unit-replacement', 'commercial-electrician'],
    posts: ['best-ev-charger-oxfordshire', 'solar-battery-storage-oxfordshire'],
  },
  {
    slug: 'eicr-electrical-testing',
    name: 'EICR & electrical testing',
    cardTitle: 'Testing & Inspection',
    cardDesc: 'EICR safety checks, landlord certificates and checks before you buy. Same-day reports are possible. One happy customer got theirs within 48 hours.',
    icon: 'check',
    homepage: true,
    seoTitle: 'EICR & Landlord Electrical Certificates | Carterton & Witney',
    metaDescription: 'EICR electrical safety checks for landlords, homeowners and buyers in Carterton, Witney & West Oxfordshire. Fast booking, same-day reports. Call 07920 043082.',
    eyebrow: 'EICR & testing · West Oxfordshire',
    h1: '<em>EICR</em> &amp; Landlord Electrical Certificates',
    lede: 'Electrical safety reports for landlords, homeowners, buyers and businesses. We book quickly and write clear reports. If anything needs fixing, you get a fixed price.',
    quickAnswer: 'An <strong>EICR (Electrical Installation Condition Report)</strong> is a full check of your wiring. In England, <strong>landlords must get one at least every 5 years</strong> and give a copy to their tenants. This now covers social housing as well as private rentals. Homeowners are usually advised to get one every 10 years, or when they buy a home. We can often inspect within 48 hours and send the report the same day.',
    photo: 'photo-1',
    photoAlt: 'Electrical inspection and testing by Southam Bros Electrical',
    trust: ['NICEIC Approved', 'Same-day reports available', '17+ Years Experience', 'Fully Insured'],
    serviceType: 'Electrical Installation Condition Report (EICR)',
    sections: [
      {
        id: 'who-needs',
        heading: 'Who needs an EICR?',
        html: `<ul class="checklist">
<li><strong>Landlords.</strong> At least every 5 years, by law. This covers private and social rented homes in England.</li>
<li><strong>Home buyers.</strong> A check before you buy shows what you are taking on before you exchange.</li>
<li><strong>Homeowners.</strong> Usually every 10 years, or sooner if the wiring is old or has been changed.</li>
<li><strong>Businesses.</strong> For insurers, leases and fire risk checks.</li>
<li><strong>Shared houses (HMOs) and holiday lets.</strong> Often needed for a licence or by insurers.</li>
</ul>`,
      },
      {
        id: 'codes',
        heading: 'What the codes on your report mean',
        html: `<div class="table-wrap"><table>
<thead><tr><th>Code</th><th>Meaning</th><th>What happens</th></tr></thead>
<tbody>
<tr><td><strong>C1</strong></td><td>Danger now</td><td>Made safe straight away</td></tr>
<tr><td><strong>C2</strong></td><td>Could be dangerous</td><td>Must be fixed. The report fails until it is.</td></tr>
<tr><td><strong>FI</strong></td><td>Needs more checks</td><td>Must be looked into without delay</td></tr>
<tr><td><strong>C3</strong></td><td>Could be improved</td><td>Not a fail, but worth thinking about</td></tr>
</tbody></table></div>
<p>If repairs are needed, we give you a fixed price. Landlords must finish the repairs within 28 days, or sooner if the report says so. They must also get written proof that the work is done. We give you that too.</p>`,
      },
      {
        id: 'landlords',
        heading: 'For landlords and letting agents',
        html: `<p>We work with landlords and agents across Carterton, Witney and the villages around them. That includes many rented homes near RAF Brize Norton. We sort out access with tenants and send reports quickly.</p>
<p>Our blog has a plain-English guide: <a href="/blog/eicr-landlords-west-oxfordshire/">EICRs for landlords in West Oxfordshire</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'How often does a rented home need an EICR?', a: 'In England, landlords must have the wiring checked at least every 5 years. If the last report asks for a shorter gap, they must follow that instead.' },
      { q: 'How long does an EICR take?', a: 'A typical house takes about 3 to 4 hours. It depends on the size of the home and how many circuits it has. The power will be off for parts of the visit.' },
      { q: 'What happens if my EICR fails?', a: 'Any C1, C2 or FI items must be put right. We give you a fixed price for the repairs. When they are done, we give you written proof.' },
      { q: 'How quickly can you do an EICR?', a: 'We can often book an inspection within 48 hours and send the report the same day.' },
    ],
    related: ['consumer-unit-replacement', 'house-rewiring', 'domestic-electrician', 'commercial-electrician'],
    posts: ['eicr-landlords-west-oxfordshire', 'signs-you-need-a-new-fuse-box'],
  },
  {
    slug: 'electric-heating',
    name: 'Electric heating & underfloor heating',
    cardTitle: 'Electrical Heating',
    cardDesc: 'Underfloor heating, electric radiators and heating controls. Warm, efficient heating, fitted neatly with no mess and no fuss.',
    icon: 'heat',
    homepage: true,
    seoTitle: 'Electric Underfloor Heating & Radiators | Carterton & Witney',
    metaDescription: 'Electric underfloor heating, electric radiators and smart heating controls fitted in Carterton, Witney & West Oxfordshire. NICEIC approved – 07920 043082.',
    eyebrow: 'Electric heating · West Oxfordshire',
    h1: 'Electric <em>Underfloor Heating</em> &amp; Radiators',
    lede: 'Warm floors in bathrooms, kitchens and conservatories. Efficient electric radiators and smart controls. All fitted neatly and wired properly.',
    quickAnswer: 'We fit <strong>electric underfloor heating</strong> under tiles, wood and vinyl. We also fit <strong>electric radiators</strong> and replace <strong>old storage heaters</strong>. Every system comes with a timer or smart thermostat. Underfloor heating is popular in <strong>bathrooms, kitchens and conservatories</strong> where there is no room for a radiator. It also works well with <a href="/services/solar-panel-installation/">solar panels</a> and a <a href="/services/battery-storage/">home battery</a>.',
    photo: 'photo-3',
    photoAlt: 'Conservatory wiring and underfloor heating installation by Southam Bros Electrical',
    trust: ['NICEIC Approved', '17+ Years Experience', 'Fully Insured', 'Family-run in Carterton'],
    serviceType: 'Electric heating installation',
    sections: [
      {
        id: 'options',
        heading: 'Electric heating options',
        html: `<ul class="checklist">
<li><strong>Heating mats.</strong> Thin and quick to lay under tiles. Great for bathrooms and kitchens.</li>
<li><strong>Loose cable systems.</strong> For rooms with odd shapes.</li>
<li><strong>Foil systems.</strong> For under laminate and wood floors.</li>
<li><strong>Electric radiators.</strong> For extensions, garden rooms and homes with no mains gas.</li>
<li><strong>Heating controls.</strong> Smart thermostats and timers, so you only heat what you use.</li>
</ul>`,
      },
      {
        id: 'with-your-fitter',
        heading: 'Working with your tiler or floor fitter',
        html: `<p>Underfloor heating has to be planned with the floor. We test the heating cable before, during and after it is laid. We place the floor sensor in the right spot. We run a new circuit from your fuse board with RCD protection.</p>
<p>Country homes around Burford, Bampton and the Wychwoods often have no mains gas. So they use more electric heating. Good controls make a big difference to running costs there.</p>`,
      },
    ],
    faqs: [
      { q: 'Is electric underfloor heating expensive to run?', a: 'In one bathroom or kitchen with a good thermostat and timer, it is usually modest. The cost depends on the floor size, insulation and your tariff. A time-of-use tariff, solar or a battery all help.' },
      { q: 'Can underfloor heating go under wood or laminate?', a: 'Yes, with the right system. That is usually a foil or low-power mat. We also keep within the floor maker\'s heat limits.' },
      { q: 'Do you fit heat pumps?', a: 'We don\'t fit the heat pump itself. But we fit the new power supply and any fuse board upgrade your heat pump installer needs.' },
    ],
    related: ['consumer-unit-replacement', 'solar-panel-installation', 'battery-storage', 'domestic-electrician'],
    posts: ['solar-battery-storage-oxfordshire'],
  },
  {
    slug: 'solar-panel-installation',
    name: 'Solar PV installation',
    cardTitle: 'Solar PV Installation',
    cardDesc: 'Make your own clean power and cut your bills. We design and fit solar panels for homes and businesses across Oxfordshire, from survey to sign-off.',
    icon: 'sun',
    homepage: true,
    guideLink: { slug: 'solar-roof-suitability-oxfordshire', label: 'Guide: is your roof suitable for solar?' },
    seoTitle: 'Solar Panel Installers Carterton & Witney | MCS Certified',
    metaDescription: 'MCS-certified solar panel installers for homes and businesses in Carterton, Witney, Burford & West Oxfordshire. Survey to sign-off, 0% VAT. Call 07920 043082.',
    eyebrow: 'Solar PV · Oxfordshire',
    h1: '<em>Solar Panel</em> Installation in Carterton, Witney &amp; Oxfordshire',
    lede: 'Solar fitted by electricians, not salespeople. We design it around your roof and how you use power. We deal with the paperwork and connect it properly.',
    quickAnswer: 'Most homes around Carterton and Witney can have solar. The best roofs face <strong>south, east or west</strong> and have about <strong>15 to 20 square metres of space with no shade</strong>. We are <strong>MCS certified</strong>, so you can get paid for spare power through the <strong>Smart Export Guarantee</strong>. Home solar has <strong>0% VAT until 31 March 2027</strong>. Most jobs take one to two days once the scaffold is up. Start with our <a href="/blog/solar-roof-suitability-oxfordshire/">7-point roof check</a>.',
    photo: 'photo-3',
    photoAlt: 'Renewable energy and electrical installation by Southam Bros Electrical',
    trust: ['MCS Certified', 'RECC Member', 'NICEIC Approved', '0% VAT until March 2027'],
    serviceType: 'Solar panel installation',
    sections: [
      {
        id: 'process',
        heading: 'From survey to sign-off',
        html: `<ol>
<li><strong>Roof and usage check.</strong> We look at which way the roof faces, any shade, its condition and how much power you use in a year.</li>
<li><strong>Planning check.</strong> We check for listed buildings, conservation areas and Article 4 rules. These are common in Burford, Woodstock and Chipping Norton.</li>
<li><strong>Design and fixed quote.</strong> We work out the system size, how much power it should make, and whether a <a href="/services/battery-storage/">battery</a> makes sense.</li>
<li><strong>Fitting.</strong> Usually one to two days once the scaffold is up.</li>
<li><strong>Grid notice, MCS certificate and handover.</strong> Then you can sign up for the Smart Export Guarantee.</li>
</ol>`,
      },
      {
        id: 'electrician-advantage',
        heading: 'Why use electricians for solar?',
        html: `<p>The part of a solar job most often done badly is the electrics. That means safe isolation, cable sizes, earthing and the link to your fuse board. That is our trade.</p>
<p>If your fuse board needs an upgrade, we tell you up front. See <a href="/services/consumer-unit-replacement/">fuse board replacement</a>. We can also fit an <a href="/services/ev-charger-installation/">EV charger</a> that uses your spare solar power.</p>`,
      },
      {
        id: 'roofs',
        heading: 'Cotswold stone, slate and new-build roofs',
        html: `<p>Concrete tiles on newer homes in Carterton, Witney and Faringdon are quick and simple. Slate and clay tiles need careful handling.</p>
<p>We judge Cotswold stone roofs in Burford, Bampton and Charlbury one by one. A back roof, an outbuilding or panels on the ground are often better. Our <a href="/blog/solar-roof-suitability-oxfordshire/">roof guide</a> has more detail.</p>`,
      },
    ],
    faqs: [
      { q: 'Do I need planning permission for solar panels?', a: 'Most houses don\'t. Roof solar on a house is usually allowed without planning permission. Listed buildings need consent, and some conservation areas have extra rules. So we check your address with the council before we quote.' },
      { q: 'Is there VAT on solar panels?', a: 'Not at the moment. Home solar panels and batteries have 0% VAT until 31 March 2027. From 1 April 2027 the rate is due to go back to 5%.' },
      { q: 'Are you MCS certified?', a: 'Yes. Your system needs MCS (or an approved equal scheme) to get Smart Export Guarantee payments for the power you send to the grid.' },
      { q: 'How long does a solar job take?', a: 'Most homes take one to two days once the scaffold is up. The survey, design and planning checks happen before that.' },
    ],
    related: ['battery-storage', 'ev-charger-installation', 'consumer-unit-replacement', 'commercial-electrician'],
    posts: ['solar-roof-suitability-oxfordshire', 'solar-battery-storage-oxfordshire'],
  },
  {
    slug: 'battery-storage',
    name: 'Home battery storage',
    cardTitle: 'Battery Storage',
    cardDesc: 'Make the most of your solar by storing what you don\'t use. We supply and fit home batteries that keep your lights on and your bills down, day and night.',
    icon: 'battery',
    homepage: true,
    guideLink: { slug: 'solar-battery-storage-oxfordshire', label: 'Guide: why battery storage matters now' },
    seoTitle: 'Home Battery Storage Installers | Carterton & Witney',
    metaDescription: 'Home batteries fitted with or without solar in Carterton, Witney and West Oxfordshire. Honest sizing, 0% VAT until March 2027. Call 07920 043082.',
    eyebrow: 'Battery storage · Oxfordshire',
    h1: 'Home <em>Battery Storage</em> Installation in Oxfordshire',
    lede: 'Store cheap night-time power or your spare solar. Then use it when prices are high. We size it from what you really use, not a sales script.',
    quickAnswer: 'A home battery lets you <strong>buy power cheaply at night and use it when prices are high</strong>. It also stores your spare solar, so you don\'t sell it back for less. You <strong>don\'t need solar panels</strong> to save money. Home batteries have <strong>0% VAT until 31 March 2027</strong>. Most family homes suit a battery of about 8 to 10kWh. We size it from your bills. Read <a href="/blog/solar-battery-storage-oxfordshire/">why battery storage matters now</a>.',
    photo: 'photo-4',
    photoAlt: 'Electrical installation by Southam Bros Electrical, Witney',
    trust: ['MCS Certified', 'RECC Member', 'NICEIC Approved', '0% VAT until March 2027'],
    serviceType: 'Home battery storage installation',
    sections: [
      {
        id: 'setups',
        heading: 'Three ways a battery saves you money',
        html: `<ul>
<li><strong>Solar and a battery.</strong> Store spare power at midday and use it in the evening.</li>
<li><strong>A battery on its own.</strong> Charge it at night on a cheap tariff. Then run your home on it when power is dear. This is great if your roof is not right for solar.</li>
<li><strong>A battery and an EV.</strong> The car charges at night. The battery runs your home in the day and evening.</li>
</ul>`,
      },
      {
        id: 'backup',
        heading: 'Backup power for country homes',
        html: `<p>Not every battery keeps the lights on in a power cut. Some switch off for safety. If backup matters to you, tell us at the survey. That is common in villages around Burford, Bampton and the Wychwoods. We will choose a system that powers key circuits or the whole home.</p>`,
      },
      {
        id: 'install',
        heading: 'Where batteries go',
        html: `<p>Batteries usually go in a garage, a utility room or on an outside wall. We follow the maker\'s guidance and the latest wiring rules. These rules gained a new chapter on home batteries in April 2026 (BS 7671 Amendment 4). We wire the battery neatly back to your fuse board.</p>
<p>We also check your solar inverter. An add-on battery works with most systems. If your inverter is old, a new hybrid one may make more sense.</p>`,
      },
    ],
    faqs: [
      { q: 'Do I need solar panels to have a battery?', a: 'No. A battery can charge at night on a cheap tariff and power your home at peak times. Batteries on their own also have 0% VAT until 31 March 2027.' },
      { q: 'Can I add a battery to my solar panels?', a: 'Yes. An add-on battery works with most solar systems you already have. If your inverter is near the end of its life, a hybrid inverter can be a better choice.' },
      { q: 'Will a battery keep my lights on in a power cut?', a: 'Only if it is set up for backup. Tell us at the survey if this matters, and we will fit the right system.' },
      { q: 'What size battery do I need?', a: 'Couples who use little power often suit about 5kWh. Family homes often suit 8 to 10kWh. Homes with an EV or heat pump may need 10 to 15kWh or more. We size it from what you really use.' },
    ],
    related: ['solar-panel-installation', 'ev-charger-installation', 'electric-heating', 'consumer-unit-replacement'],
    posts: ['solar-battery-storage-oxfordshire', 'solar-roof-suitability-oxfordshire'],
  },
  {
    slug: 'emergency-electrician',
    name: 'Urgent & emergency electrician',
    cardTitle: 'Urgent & Emergency Callouts',
    cardDesc: 'Power cut, tripped board or a job that can\'t wait? Call us and we will do our best to get to you fast. No waiting around for no reason.',
    icon: 'alert',
    emergency: true,
    homepage: true,
    seoTitle: 'Emergency Electrician Carterton & Witney | Urgent Callouts',
    metaDescription: 'Urgent electrician in Carterton, Witney & West Oxfordshire for loss of power, tripping RCDs, burning smells and storm damage. Call 07920 043082 and we\'ll get to you fast.',
    eyebrow: 'Urgent callouts · West Oxfordshire',
    h1: 'Urgent &amp; <em>Emergency Electrician</em> in Carterton &amp; Witney',
    lede: 'Lost power, a switch that won\'t reset, or a burning smell? Call us. We are local, and we will do our best to get to you fast.',
    quickAnswer: '<strong>Call 07920 043082.</strong> Please don\'t use the form for emergencies. If <strong>your whole street has lost power</strong>, call <strong>105</strong>. That is the free power cut number. If it is <strong>just your home</strong>, check if a switch on your fuse board has tripped. Unplug things and try to reset it once. If it won\'t reset, or you smell burning or see sparks, <strong>turn off the main switch if it is safe</strong>. Then call us.',
    photo: 'photo-4',
    photoAlt: 'Electrical repair and installation work by Southam Bros Electrical',
    trust: ['Local to Carterton', 'NICEIC Approved', 'Fully Insured', '17+ Years Experience'],
    serviceType: 'Emergency electrical repair',
    sections: [
      {
        id: 'urgent-jobs',
        heading: 'Urgent jobs we deal with',
        html: `<ul class="checklist warn">
<li>Loss of power in all or part of your home, when it is not a street-wide cut</li>
<li>Safety switches that keep tripping or won't reset</li>
<li>Burning smells, hot sockets, scorch marks or buzzing</li>
<li>Water leaking onto electrics</li>
<li>Storm or accident damage to outdoor cables</li>
<li>Urgent repairs for landlords and letting agents</li>
</ul>`,
      },
      {
        id: 'what-to-do',
        heading: 'What to do while you wait',
        html: `<ol>
<li><strong>Stay safe.</strong> Don't touch damaged cables or anything wet.</li>
<li><strong>Turn off the main switch</strong> on your fuse board, if you can reach it safely.</li>
<li><strong>Unplug things</strong> on the circuit that has gone off.</li>
<li><strong>Note what happened.</strong> What was switched on? Any smells or noises? This helps us find the fault faster.</li>
</ol>
<p>Once the fault is fixed, we explain what caused it. Switches that trip again and again often point to old wiring. An <a href="/services/eicr-electrical-testing/">EICR</a> or a <a href="/services/consumer-unit-replacement/">new fuse board</a> may stop it happening again.</p>`,
      },
    ],
    faqs: [
      { q: 'Who do I call in a power cut?', a: 'If your neighbours have lost power too, call 105. It is the free national power cut number. If only your home is affected, call us on 07920 043082.' },
      { q: 'How fast can you get to me?', a: 'It depends on where we are working that day. But we are based in Carterton and cover about 15 miles around it, so we are rarely far away. Call us and we will give you an honest time.' },
      { q: 'My RCD keeps tripping. What should I do?', a: 'Unplug everything on that circuit and try to reset it once. If it stays on, plug things back in one at a time to find the culprit. If it still trips, call us. There may be a wiring fault.' },
    ],
    related: ['domestic-electrician', 'consumer-unit-replacement', 'eicr-electrical-testing', 'house-rewiring'],
    posts: ['signs-you-need-a-new-fuse-box'],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
// Homepage keeps the original 9 cards in their original order.
export const HOMEPAGE_ORDER = [
  'domestic-electrician', 'commercial-electrician', 'lighting-installation', 'ev-charger-installation',
  'eicr-electrical-testing', 'electric-heating', 'solar-panel-installation', 'battery-storage', 'emergency-electrician',
];
