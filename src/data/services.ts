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
    cardDesc: 'Full rewires, fuse board upgrades, new circuits, socket and lighting installations. We keep your home safe, compliant, and working exactly as it should.',
    icon: 'home',
    homepage: true,
    seoTitle: 'Domestic Electrician in Carterton & Witney | Southam Bros',
    metaDescription: 'NICEIC-approved domestic electricians in Carterton, Witney & West Oxfordshire. New sockets, circuits, fault finding, extensions and kitchens. Free quotes – 07920 043082.',
    eyebrow: 'Domestic electrician · West Oxfordshire',
    h1: 'Domestic <em>Electricians</em> in Carterton &amp; West Oxfordshire',
    lede: 'From an extra double socket to wiring a whole extension – family-run, NICEIC-approved electricians who turn up when we say and leave your home clean.',
    quickAnswer: 'We handle <strong>all domestic electrical work</strong> within about 15 miles of Carterton: new sockets and circuits, fault finding, kitchen and bathroom electrics, extensions and loft conversions, outdoor power, <a href="/services/consumer-unit-replacement/">fuse board upgrades</a> and <a href="/services/house-rewiring/">full rewires</a>. Notifiable work is self-certified through NICEIC, so you get the Building Regulations certificate without a separate Building Control visit.',
    photo: 'photo-2',
    photoAlt: 'New-build electrical wiring by Southam Bros Electrical, Witney',
    trust: ['NICEIC Approved', 'Part P Certified', '17+ Years Experience', 'Family-run in Carterton'],
    serviceType: 'Domestic electrical installation and repair',
    sections: [
      {
        id: 'what-we-do',
        heading: 'Household electrical work we do every week',
        html: `<ul class="checklist">
<li><strong>Extra sockets and USB sockets</strong> – including outdoor sockets for the garden, shed or hot tub.</li>
<li><strong>New circuits</strong> for cookers, electric showers, hot tubs, garden rooms and workshops.</li>
<li><strong>Kitchen and bathroom electrics</strong> – planned around your fitter's timetable, with bathroom zones and RCD protection done properly.</li>
<li><strong>Extensions, loft conversions and garage conversions</strong> – first fix, second fix and the certification Building Control needs.</li>
<li><strong>Fault finding</strong> – tripping RCDs, dead sockets, flickering lights, burning smells. We trace the cause rather than just resetting the switch.</li>
<li><strong>Smoke and heat alarms</strong> – mains-wired, interlinked alarms for homes and rentals.</li>
<li><strong>Lighting</strong> – see our <a href="/services/lighting-installation/">lighting design and installation</a> page.</li>
</ul>`,
      },
      {
        id: 'bigger-jobs',
        heading: 'When a small job turns out to be a bigger one',
        html: `<p>Plenty of homes around Carterton were built or extended in stages – original bungalows, post-war semis, 1990s estates and RAF-era housing. We often find older wiring, a plastic consumer unit or missing earthing when we go to add a socket. When that happens we'll show you, explain the options in plain English and give you a fixed price. No pressure, no scare tactics.</p>
<p>If your fuse board is the weak link, see <a href="/services/consumer-unit-replacement/">consumer unit replacement</a>. If the wiring itself is past its best, see <a href="/services/house-rewiring/">house rewiring</a>. Not sure? An <a href="/services/eicr-electrical-testing/">EICR</a> gives you a clear picture before you spend anything.</p>`,
      },
      {
        id: 'certificates',
        heading: 'Certificates and Part P',
        html: `<p>New circuits, consumer unit changes and work in special locations are <strong>notifiable under Part P</strong> of the Building Regulations. As an NICEIC Approved Contractor we register the work for you. You'll receive an Electrical Installation Certificate (or Minor Works Certificate for smaller jobs) and your Building Regulations compliance certificate – useful when you come to sell.</p>`,
      },
      {
        id: 'how-it-works',
        heading: 'How it works',
        html: `<ol>
<li><strong>Tell us about the job</strong> – call, text a photo, or use the quote form.</li>
<li><strong>Fixed quote</strong> – for small jobs we can often price from photos; bigger jobs get a quick visit.</li>
<li><strong>Booked in</strong> – we turn up when we say, with dust sheets and a hoover.</li>
<li><strong>Tested and certified</strong> – everything is tested before we leave and certificates follow by email.</li>
</ol>`,
      },
    ],
    faqs: [
      { q: 'Do you do small electrical jobs?', a: 'Yes. A lot of our work is single sockets, light fittings, outdoor sockets and fault finding. If we\'re nearby we can often fit small jobs in quickly.' },
      { q: 'Are you Part P registered?', a: 'Yes. We are an NICEIC Approved Contractor, so notifiable work is self-certified and registered with Building Control for you.' },
      { q: 'Which areas do you cover?', a: 'We\'re based in Carterton and cover roughly a 15-mile radius, including Witney, Burford, Bampton, Faringdon, Lechlade, Eynsham, Charlbury, Woodstock, Chipping Norton and west Oxford.' },
      { q: 'Can you work around my kitchen or bathroom fitter?', a: 'Yes. We regularly work alongside kitchen fitters, builders and plumbers and will plan first and second fix around their programme.' },
    ],
    related: ['house-rewiring', 'consumer-unit-replacement', 'eicr-electrical-testing', 'lighting-installation'],
    posts: ['signs-you-need-a-new-fuse-box', 'how-long-does-a-house-rewire-take'],
  },
  {
    slug: 'house-rewiring',
    name: 'House rewiring',
    cardTitle: 'House Rewiring',
    cardDesc: 'Full and partial rewires for older homes, renovations and new layouts – planned to cause as little disruption as possible.',
    icon: 'cable',
    homepage: false,
    seoTitle: 'House Rewiring in Carterton, Witney & Oxfordshire',
    metaDescription: 'Full and partial house rewires across Carterton, Witney and West Oxfordshire. NICEIC-approved, fixed quotes, tidy work and full certification. Call 07920 043082.',
    eyebrow: 'House rewiring · Oxfordshire',
    h1: 'House <em>Rewiring</em> in Carterton, Witney &amp; Oxfordshire',
    lede: 'A rewire is the biggest electrical job most homes ever have. We plan it carefully, keep you informed and leave you with a safe, modern installation that will last decades.',
    quickAnswer: 'Most homes need a rewire when the wiring is <strong>25–30+ years old</strong>, has <strong>rubber or fabric-insulated cable</strong>, lacks earthing, or an <a href="/services/eicr-electrical-testing/">EICR</a> finds widespread faults. A full rewire of a typical 3-bed house usually takes <strong>around 5–10 working days</strong>, followed by plastering and decorating. We give a fixed price after a survey and you get a full Electrical Installation Certificate at the end.',
    photo: 'photo-1',
    photoAlt: 'Full house rewire completed by Southam Bros Electrical, Carterton',
    trust: ['NICEIC Approved', 'Fixed Quotes', '17+ Years Experience', 'Fully Insured'],
    serviceType: 'House rewiring',
    sections: [
      {
        id: 'signs',
        heading: 'Signs your home may need rewiring',
        html: `<ul class="checklist warn">
<li>Black rubber, lead-sheathed or fabric-covered cables in the loft or under floors</li>
<li>An old fuse box with rewireable fuses, or a wooden-backed board</li>
<li>Round-pin sockets, sockets in skirting boards, or very few sockets per room</li>
<li>Scorch marks, warm switches or a burning smell</li>
<li>No earth to lighting circuits (common in older homes – metal fittings can't be fitted safely)</li>
<li>An EICR with multiple C1 or C2 codes across several circuits</li>
</ul>
<p>Not every older home needs a full rewire. Sometimes a <a href="/services/consumer-unit-replacement/">new consumer unit</a> plus a few replacement circuits is enough. We'll tell you honestly which camp you're in.</p>`,
      },
      {
        id: 'full-or-partial',
        heading: 'Full rewire or partial rewire?',
        html: `<p>A <strong>full rewire</strong> replaces every circuit, the consumer unit, earthing and bonding. It's the right choice if you're renovating, the house is empty, or the wiring is uniformly old. A <strong>partial rewire</strong> replaces the worst circuits – often the lighting – and makes sense when the rest tests well. Both finish with full testing and certification.</p>`,
      },
      {
        id: 'process',
        heading: 'What a rewire involves',
        html: `<ol>
<li><strong>Survey and plan</strong> – we walk the house with you, agree socket and light positions, and think ahead: EV charger, solar, garden room, smart heating.</li>
<li><strong>First fix</strong> – floorboards lifted, cables chased into walls and run through the loft and floors. This is the messy part; we protect floors and furniture and clean up daily.</li>
<li><strong>Plastering</strong> – your plasterer (or one we recommend) makes good the chases.</li>
<li><strong>Second fix</strong> – sockets, switches, lights and the new consumer unit go in.</li>
<li><strong>Testing and certification</strong> – every circuit is tested; you get an Electrical Installation Certificate and Building Regulations notification.</li>
</ol>
<p>Living in during a rewire is possible – we can keep a room or two powered each night – but it's easier if the house is empty, for example between buying and moving in. More detail in our guide: <a href="/blog/how-long-does-a-house-rewire-take/">how long does a house rewire take?</a></p>`,
      },
      {
        id: 'local',
        heading: 'Rewiring older homes around West Oxfordshire',
        html: `<p>We rewire everything from 1950s semis in Carterton and Witney to stone cottages in Burford, Bampton and the Wychwoods. Older stone properties need extra care: thick walls, lime plaster and listed-building rules can mean surface-mounted or concealed routes rather than chasing. We plan this with you (and your conservation officer where needed) before work starts.</p>`,
      },
    ],
    faqs: [
      { q: 'How long does a house rewire take?', a: 'A typical 3-bed house takes around 5–10 working days for the electrical work, depending on size, access and whether the house is occupied. Plastering and decorating follow.' },
      { q: 'Can I stay in the house during a rewire?', a: 'Usually yes, though it is dusty and disruptive. We plan the work so you have power in key rooms each evening. An empty house is quicker and usually cheaper.' },
      { q: 'How do I know if I need a rewire?', a: 'Old rubber or fabric cable, a fuse box with rewireable fuses, no earthing on lighting circuits, or an EICR showing widespread faults are the common signs. An EICR is the best way to find out for certain.' },
      { q: 'Will you make good the walls?', a: 'We fill and protect cable routes. Final plastering and decorating are usually done by a plasterer – we can recommend local trades we work with.' },
    ],
    related: ['consumer-unit-replacement', 'eicr-electrical-testing', 'domestic-electrician', 'lighting-installation'],
    posts: ['how-long-does-a-house-rewire-take', 'signs-you-need-a-new-fuse-box'],
  },
  {
    slug: 'consumer-unit-replacement',
    name: 'Consumer unit (fuse board) replacement',
    cardTitle: 'Fuse Board Upgrades',
    cardDesc: 'Old fuse box swapped for a modern consumer unit with RCBO protection and surge protection, tested and certified.',
    icon: 'board',
    homepage: false,
    seoTitle: 'Fuse Board & Consumer Unit Replacement | Carterton & Witney',
    metaDescription: 'Fuse box upgrades and consumer unit replacements in Carterton, Witney and West Oxfordshire. RCBO & surge protection, NICEIC certified. Fixed quotes – 07920 043082.',
    eyebrow: 'Fuse board upgrades · West Oxfordshire',
    h1: 'Fuse Board &amp; <em>Consumer Unit</em> Replacement',
    lede: 'A modern consumer unit is the single biggest safety upgrade most homes can make. We fit, test and certify it in a day for most houses.',
    quickAnswer: 'If you still have <strong>rewireable fuses</strong>, a <strong>plastic consumer unit</strong>, or <strong>no RCD protection</strong>, an upgrade is worth doing. A new board is fitted to the current edition of BS 7671 with RCD/RCBO protection and surge protection where required. Most swaps take <strong>one working day</strong>, including testing every circuit. Consumer unit replacement is notifiable work – as NICEIC Approved Contractors, we register it for you.',
    photo: 'photo-1',
    photoAlt: 'Electrical installation completed by Southam Bros Electrical, Carterton',
    trust: ['NICEIC Approved', 'Part P Certified', 'Usually done in a day', 'Fully Insured'],
    serviceType: 'Consumer unit replacement',
    sections: [
      {
        id: 'why-upgrade',
        heading: 'Why upgrade your fuse board?',
        html: `<ul class="checklist">
<li><strong>RCD protection</strong> cuts the power in milliseconds if someone touches a live part – the most important shock protection in a home.</li>
<li><strong>RCBOs</strong> give each circuit its own protection, so one fault doesn't plunge the whole house into darkness.</li>
<li><strong>Surge protection</strong> helps protect electronics, boilers and alarms from voltage spikes.</li>
<li><strong>Metal (non-combustible) enclosures</strong> have been required in homes since 2016 to reduce fire risk.</li>
<li><strong>Ready for EV chargers, solar and batteries</strong> – spare ways and the right protection make future upgrades simpler.</li>
</ul>`,
      },
      {
        id: 'what-to-expect',
        heading: 'What to expect on the day',
        html: `<p>We test the existing circuits first. This matters: old wiring faults that were hidden by an old fuse box can cause a new RCD to trip. If we find faults, we'll explain them and fix them before handover, with your agreement on price.</p>
<p>The power is off for most of the day. We label every circuit clearly, check main earthing and bonding to gas and water, and give you an Electrical Installation Certificate plus Building Regulations notification.</p>`,
      },
      {
        id: 'evs-solar',
        heading: 'Planning an EV charger, solar or battery?',
        html: `<p>Tell us now. It's often cheaper to size the new board for an <a href="/services/ev-charger-installation/">EV charger</a>, <a href="/services/solar-panel-installation/">solar panels</a> or <a href="/services/battery-storage/">battery storage</a> at the same time than to modify it later.</p>`,
      },
    ],
    faqs: [
      { q: 'How long does a consumer unit replacement take?', a: 'Most homes take one working day, including testing. If testing reveals faults on existing circuits they need fixing before the new RCD protection will stay on.' },
      { q: 'Do I need a new consumer unit?', a: 'If you have a fuse box with rewireable fuses, a plastic consumer unit without RCD protection, or a board that keeps tripping, an upgrade is usually recommended. An EICR will tell you for certain.' },
      { q: 'Is a fuse board change notifiable?', a: 'Yes. Replacing a consumer unit is notifiable under Part P. As NICEIC Approved Contractors we self-certify and register the work for you.' },
      { q: 'Why does my new RCD keep tripping?', a: 'Usually because of an existing fault – often moisture in an outdoor circuit, a damaged cable or a faulty appliance. We test first to find these before handover.' },
    ],
    related: ['house-rewiring', 'eicr-electrical-testing', 'ev-charger-installation', 'domestic-electrician'],
    posts: ['signs-you-need-a-new-fuse-box'],
  },
  {
    slug: 'commercial-electrician',
    name: 'Commercial electrical work',
    cardTitle: 'Commercial Electrical',
    cardDesc: 'Office fit-outs, warehouse wiring, retail units and more. We work closely with building contractors and business owners to get the job done right, first time.',
    icon: 'office',
    homepage: true,
    seoTitle: 'Commercial Electrician in Witney & Carterton | Southam Bros',
    metaDescription: 'Commercial electrical contractors for offices, warehouses, shops and workshops in Witney, Carterton & West Oxfordshire. Fit-outs, three-phase, EICRs. Call 07920 043082.',
    eyebrow: 'Commercial electrician · West Oxfordshire',
    h1: 'Commercial <em>Electricians</em> in Witney, Carterton &amp; Oxfordshire',
    lede: 'Office fit-outs, warehouse wiring, retail units and workshops – planned around your business so you keep trading while we work.',
    quickAnswer: 'We carry out <strong>commercial electrical installation, maintenance and testing</strong> for businesses within about 15 miles of Carterton – including Witney\'s industrial estates, Carterton, Faringdon and west Oxford. That covers fit-outs and refurbishments, three-phase supplies, lighting upgrades, emergency lighting, <a href="/services/eicr-electrical-testing/">commercial EICRs</a> and <a href="/services/ev-charger-installation/">workplace EV charging</a>.',
    photo: 'photo-4',
    photoAlt: 'Commercial warehouse electrical work by Southam Bros Electrical, Witney',
    trust: ['NICEIC Approved', 'Fully Insured', 'Out-of-hours work available', '17+ Years Experience'],
    serviceType: 'Commercial electrical installation',
    sections: [
      {
        id: 'what-we-do',
        heading: 'Commercial electrical services',
        html: `<ul class="checklist">
<li><strong>Office, shop and unit fit-outs</strong> – power, data containment, lighting and controls.</li>
<li><strong>Warehouse and industrial wiring</strong> – three-phase distribution, machinery supplies, high-bay LED lighting.</li>
<li><strong>Emergency lighting</strong> installation and testing.</li>
<li><strong>Commercial EICRs</strong> (periodic inspection) for insurers, landlords and fire risk assessments.</li>
<li><strong>Workplace EV charging</strong> for staff and fleet vehicles.</li>
<li><strong>Solar PV and batteries</strong> to cut daytime energy costs – see <a href="/services/solar-panel-installation/">solar panel installation</a>.</li>
<li><strong>Planned maintenance and reactive repairs.</strong></li>
</ul>`,
      },
      {
        id: 'working-with-you',
        heading: 'Working with business owners and main contractors',
        html: `<p>We've worked with building contractors, landlords and owner-occupiers on warehouses, carpet showrooms, offices and workshops around Witney and Carterton. We'll agree a programme that keeps your business running – phased work, early starts or evenings where needed – and keep the site tidy and safe for staff and customers.</p>`,
      },
    ],
    faqs: [
      { q: 'Can you work outside business hours?', a: 'Yes. For shops, offices and busy units we can phase work or arrange early starts and evenings to minimise disruption.' },
      { q: 'Do you do commercial EICRs?', a: 'Yes. We carry out periodic inspection and testing of commercial installations and provide a full Electrical Installation Condition Report with clear recommendations.' },
      { q: 'Do you work with building contractors?', a: 'Yes. We regularly work as the electrical contractor on fit-outs, extensions and new builds for local builders.' },
    ],
    related: ['eicr-electrical-testing', 'lighting-installation', 'ev-charger-installation', 'solar-panel-installation'],
    posts: ['best-ev-charger-oxfordshire'],
  },
  {
    slug: 'lighting-installation',
    name: 'Lighting design & installation',
    cardTitle: 'Lighting Design & Installation',
    cardDesc: 'Downlights, feature lighting, outdoor lighting and LED upgrades. We\'ll help you get the right look and feel for every room in your home or business.',
    icon: 'bulb',
    homepage: true,
    seoTitle: 'Lighting Installation & LED Downlights | Carterton & Witney',
    metaDescription: 'Lighting design and installation in Carterton, Witney and West Oxfordshire: LED downlights, kitchen and garden lighting, smart controls. NICEIC approved – 07920 043082.',
    eyebrow: 'Lighting · West Oxfordshire',
    h1: 'Lighting <em>Design &amp; Installation</em> in Carterton &amp; Oxfordshire',
    lede: 'Good lighting changes how a room feels. We help you plan it properly – layers, positions and controls – then install it neatly.',
    quickAnswer: 'We design and fit <strong>LED downlights, pendant and feature lighting, under-cabinet and plinth lights, outdoor and garden lighting, security lighting and smart controls</strong> for homes and businesses around Carterton and Witney. Most homes benefit from <strong>layered lighting</strong>: general light, task light where you work, and accent light for mood – each on its own switch or dimmer.',
    photo: 'photo-3',
    photoAlt: 'Conservatory lighting and wiring installation by Southam Bros Electrical',
    trust: ['NICEIC Approved', '17+ Years Experience', 'Fully Insured', 'Family-run in Carterton'],
    serviceType: 'Lighting installation',
    sections: [
      {
        id: 'ideas',
        heading: 'Popular lighting jobs',
        html: `<ul class="checklist">
<li><strong>LED downlights</strong> – fire-rated where needed, positioned to avoid "runway" rows and dark corners.</li>
<li><strong>Kitchens</strong> – under-cabinet task lighting, plinth lights and pendants over islands.</li>
<li><strong>Bathrooms</strong> – IP-rated fittings in the right zones, mirror lights and shaver sockets.</li>
<li><strong>Outdoor and garden lighting</strong> – path lights, wall lights, festoon circuits and PIR security lights.</li>
<li><strong>Smart lighting and dimming</strong> – scenes and app control without unreliable bulbs.</li>
<li><strong>Commercial LED upgrades</strong> – offices, shops and warehouses, often with quick payback.</li>
</ul>`,
      },
      {
        id: 'planning',
        heading: 'Planning lighting during a renovation',
        html: `<p>The best time to sort lighting is at first fix, before plastering – cable routes for wall lights, pendants and switches are easy then and awkward later. If you're doing a kitchen, extension or <a href="/services/house-rewiring/">rewire</a>, talk to us early and we'll mark up a plan with you.</p>`,
      },
    ],
    faqs: [
      { q: 'Do LED downlights need to be fire rated?', a: 'Where a downlight penetrates a ceiling that forms a fire barrier – for example between floors in a house – fire-rated fittings are normally used to maintain the ceiling\'s fire resistance. We specify the right fittings for each location.' },
      { q: 'Can you add lights without damaging my ceilings?', a: 'Often, yes, using loft access or existing routes. Where we do need to cut in, we keep it as tidy as possible and can recommend a decorator.' },
      { q: 'Do you install outdoor lighting?', a: 'Yes – garden, path, wall and security lighting, with weatherproof fittings and RCD-protected circuits.' },
    ],
    related: ['domestic-electrician', 'house-rewiring', 'commercial-electrician', 'electric-heating'],
    posts: [],
  },
  {
    slug: 'ev-charger-installation',
    name: 'EV charger installation',
    cardTitle: 'EV Charger Installation',
    cardDesc: 'OZEV-approved home and workplace EV charger installation. We\'ll advise on the best charger for your vehicle and install it quickly and safely.',
    icon: 'ev',
    homepage: true,
    guideLink: { slug: 'best-ev-charger-oxfordshire', label: 'Guide: picking the best EV charger' },
    seoTitle: 'EV Charger Installation Carterton & Witney | OZEV Approved',
    metaDescription: 'OZEV-approved home and workplace EV charger installers in Carterton, Witney & West Oxfordshire. 7kW smart chargers, load management, grant help. Call 07920 043082.',
    eyebrow: 'EV charger installation · Oxfordshire',
    h1: '<em>EV Charger</em> Installation in Carterton, Witney &amp; Oxfordshire',
    lede: 'The right charger for your car, tariff and driveway – fitted neatly, set up on your app and certified. Home and workplace installs across West Oxfordshire.',
    quickAnswer: 'For most homes the right choice is a <strong>7kW smart charger</strong> paired with a cheap overnight EV tariff. A typical driveway install takes <strong>half a day to a day</strong>. We check your main fuse, consumer unit and earthing first, fit <strong>load management</strong> where the supply is tight, and handle the notification to your network operator. Renters and flat owners may be eligible for the OZEV grant – read <a href="/blog/best-ev-charger-oxfordshire/">our EV charger guide</a> for the details.',
    photo: 'photo-2',
    photoAlt: 'Electrical installation work by Southam Bros Electrical in Witney',
    trust: ['OZEV-Approved Installers', 'NICEIC Approved', '17+ Years Experience', 'Family-run in Carterton'],
    serviceType: 'Electric vehicle charging station installation',
    sections: [
      {
        id: 'what-we-install',
        heading: 'What we install',
        html: `<ul class="checklist">
<li><strong>Home chargers</strong> – tethered or untethered 7kW smart chargers, wall or post mounted.</li>
<li><strong>Solar-matching chargers</strong> that top up your car from surplus solar power.</li>
<li><strong>Two-car households</strong> – two chargers with shared load balancing.</li>
<li><strong>Workplace and fleet charging</strong> – multiple 7kW or 22kW units on three-phase supplies.</li>
<li><strong>Long runs to garages and outbuildings</strong> – armoured cable, correctly sized and earthed.</li>
</ul>`,
      },
      {
        id: 'survey',
        heading: 'Why we survey before we quote',
        html: `<p>A 7kW charger draws around 32 amps – a big continuous load. Before quoting we check your main fuse size, consumer unit and earthing arrangement, plus the cable route and where your car's charging port sits. Many quotes go wrong because nobody checked these. Send us photos of your parking spot and fuse board and we can often price from those.</p>`,
      },
      {
        id: 'local',
        heading: 'EV charging around Carterton and West Oxfordshire',
        html: `<p>Newer estates around Carterton, Witney and Eynsham are usually straightforward short runs. Rural properties around Burford, Bampton and Charlbury often mean longer underground runs to garages. Rented homes near RAF Brize Norton may qualify for the OZEV renters' grant with the landlord's permission. No driveway? Oxfordshire County Council runs a cable channel scheme – our <a href="/blog/best-ev-charger-oxfordshire/">EV charger guide</a> explains how it works.</p>`,
      },
    ],
    faqs: [
      { q: 'How long does a home EV charger installation take?', a: 'Most driveway installs take half a day to a day. Long cable runs to a detached garage or a consumer unit upgrade can add time.' },
      { q: 'Should I get a 7kW or 22kW charger?', a: '7kW for almost every home. 22kW needs a three-phase supply and a car that can accept it, so it is usually only worthwhile for businesses.' },
      { q: 'Will my fuse board cope with an EV charger?', a: 'Often, but not always. We check your main fuse, consumer unit and earthing, and fit load management where needed so the house and car never overload the supply.' },
      { q: 'Is there a grant for EV chargers?', a: 'Renters and flat owners may be eligible for the OZEV chargepoint grant. You must get a quote from an OZEV-authorised installer and wait for OZEV approval before installation. Our EV charger guide covers the current rules.' },
    ],
    related: ['solar-panel-installation', 'battery-storage', 'consumer-unit-replacement', 'commercial-electrician'],
    posts: ['best-ev-charger-oxfordshire', 'solar-battery-storage-oxfordshire'],
  },
  {
    slug: 'eicr-electrical-testing',
    name: 'EICR & electrical testing',
    cardTitle: 'Testing & Inspection',
    cardDesc: 'EICR condition reports, landlord certificates, and pre-purchase inspections. Same-day reports available — as one happy customer found out within 48 hours.',
    icon: 'check',
    homepage: true,
    seoTitle: 'EICR & Landlord Electrical Certificates | Carterton & Witney',
    metaDescription: 'EICR electrical safety inspections for landlords, homeowners and buyers in Carterton, Witney & West Oxfordshire. Fast booking, same-day reports. Call 07920 043082.',
    eyebrow: 'EICR & testing · West Oxfordshire',
    h1: '<em>EICR</em> &amp; Landlord Electrical Certificates',
    lede: 'Electrical Installation Condition Reports for landlords, homeowners, buyers and businesses – booked quickly, reported clearly, with fixed-price remedial work if anything needs attention.',
    quickAnswer: 'An <strong>EICR (Electrical Installation Condition Report)</strong> is a detailed inspection and test of your fixed wiring. In England, <strong>private landlords must have one at least every 5 years</strong> and give a copy to tenants. Homeowners are usually advised to have one every 10 years or when buying a property. We can often inspect within 48 hours and issue the report the same day.',
    photo: 'photo-1',
    photoAlt: 'Electrical inspection and testing by Southam Bros Electrical',
    trust: ['NICEIC Approved', 'Same-day reports available', '17+ Years Experience', 'Fully Insured'],
    serviceType: 'Electrical Installation Condition Report (EICR)',
    sections: [
      {
        id: 'who-needs',
        heading: 'Who needs an EICR?',
        html: `<ul class="checklist">
<li><strong>Private landlords</strong> – at least every 5 years under the Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020.</li>
<li><strong>Home buyers</strong> – a pre-purchase inspection tells you what you're taking on before you exchange.</li>
<li><strong>Homeowners</strong> – generally every 10 years, or sooner if the installation is old or has been altered.</li>
<li><strong>Businesses</strong> – for insurers, leases and fire risk assessments.</li>
<li><strong>HMOs and holiday lets</strong> – often required by licensing or insurers.</li>
</ul>`,
      },
      {
        id: 'codes',
        heading: 'Understanding the codes on your report',
        html: `<div class="table-wrap"><table>
<thead><tr><th>Code</th><th>Meaning</th><th>What happens</th></tr></thead>
<tbody>
<tr><td><strong>C1</strong></td><td>Danger present</td><td>Made safe immediately</td></tr>
<tr><td><strong>C2</strong></td><td>Potentially dangerous</td><td>Must be fixed – report is "unsatisfactory" until it is</td></tr>
<tr><td><strong>FI</strong></td><td>Further investigation needed</td><td>Must be investigated without delay</td></tr>
<tr><td><strong>C3</strong></td><td>Improvement recommended</td><td>Not a fail – worth considering</td></tr>
</tbody></table></div>
<p>If remedial work is needed we'll give you a fixed price. Landlords must complete it within 28 days (or sooner if the report says so) and keep written confirmation – we provide that too.</p>`,
      },
      {
        id: 'landlords',
        heading: 'For landlords and letting agents',
        html: `<p>We work with landlords and agents across Carterton, Witney and the surrounding villages – including the many rented homes around RAF Brize Norton. We coordinate access with tenants, send reports promptly and keep things simple. Our blog has a plain-English guide: <a href="/blog/eicr-landlords-west-oxfordshire/">EICRs for landlords in West Oxfordshire</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'How often does a rental property need an EICR?', a: 'In England, private landlords must have the electrical installation inspected and tested at least every 5 years, or more often if the previous report says so.' },
      { q: 'How long does an EICR take?', a: 'A typical house takes around 3–4 hours, depending on its size and the number of circuits. The power is off for parts of the inspection.' },
      { q: 'What happens if my EICR is unsatisfactory?', a: 'Any C1, C2 or FI items must be put right. We give you a fixed price for the remedial work and issue confirmation once it is complete.' },
      { q: 'How quickly can you do an EICR?', a: 'We can often book an inspection within 48 hours and issue the report the same day.' },
    ],
    related: ['consumer-unit-replacement', 'house-rewiring', 'domestic-electrician', 'commercial-electrician'],
    posts: ['eicr-landlords-west-oxfordshire', 'signs-you-need-a-new-fuse-box'],
  },
  {
    slug: 'electric-heating',
    name: 'Electric heating & underfloor heating',
    cardTitle: 'Electrical Heating',
    cardDesc: 'Underfloor heating, electric radiators and heating controls. Warm, efficient solutions installed neatly and reliably — no mess, no fuss.',
    icon: 'heat',
    homepage: true,
    seoTitle: 'Electric Underfloor Heating & Radiators | Carterton & Witney',
    metaDescription: 'Electric underfloor heating, electric radiators and smart heating controls installed in Carterton, Witney & West Oxfordshire. NICEIC approved – 07920 043082.',
    eyebrow: 'Electric heating · West Oxfordshire',
    h1: 'Electric <em>Underfloor Heating</em> &amp; Radiators',
    lede: 'Warm floors in bathrooms, kitchens and conservatories, efficient electric radiators and smart controls – installed neatly and wired properly.',
    quickAnswer: 'We install <strong>electric underfloor heating</strong> (mats and cable systems) under tiles, wood and vinyl, <strong>electric radiators</strong> and <strong>storage heater replacements</strong>, all with programmable or smart thermostats. Electric underfloor heating is popular in <strong>bathrooms, kitchens and conservatories</strong> where there\'s no room for a radiator – and it pairs well with <a href="/services/solar-panel-installation/">solar panels</a> and <a href="/services/battery-storage/">battery storage</a>.',
    photo: 'photo-3',
    photoAlt: 'Conservatory wiring and underfloor heating installation by Southam Bros Electrical',
    trust: ['NICEIC Approved', '17+ Years Experience', 'Fully Insured', 'Family-run in Carterton'],
    serviceType: 'Electric heating installation',
    sections: [
      {
        id: 'options',
        heading: 'Electric heating options',
        html: `<ul class="checklist">
<li><strong>Underfloor heating mats</strong> – thin and quick to lay under tiles; ideal for bathrooms and kitchens.</li>
<li><strong>Loose-cable systems</strong> – for awkward room shapes.</li>
<li><strong>Foil systems</strong> – under laminate and engineered wood.</li>
<li><strong>Electric radiators</strong> – for extensions, garden rooms and homes off the gas grid.</li>
<li><strong>Heating controls</strong> – smart thermostats and timers so you only heat what you use.</li>
</ul>`,
      },
      {
        id: 'with-your-fitter',
        heading: 'Working alongside your tiler or floor fitter',
        html: `<p>Underfloor heating has to be planned with the floor. We test the heating element before, during and after it's laid, place the floor sensor correctly, and run a dedicated, RCD-protected circuit from the consumer unit. Rural homes around Burford, Bampton and the Wychwoods that are off the gas grid often use electric heating more – good controls make a real difference to running costs there.</p>`,
      },
    ],
    faqs: [
      { q: 'Is electric underfloor heating expensive to run?', a: 'In a single bathroom or kitchen with a good thermostat and timer it is usually modest. Running costs depend on floor area, insulation and your tariff – pairing with a time-of-use tariff, solar or a battery helps.' },
      { q: 'Can underfloor heating go under wood or laminate?', a: 'Yes, with the right system – usually a foil or low-output mat – and the flooring manufacturer\'s temperature limits respected.' },
      { q: 'Do you install heat pumps?', a: 'We don\'t install the heat pump itself, but we provide the dedicated electrical supply and any consumer unit upgrade your heat pump installer needs.' },
    ],
    related: ['consumer-unit-replacement', 'solar-panel-installation', 'battery-storage', 'domestic-electrician'],
    posts: ['solar-battery-storage-oxfordshire'],
  },
  {
    slug: 'solar-panel-installation',
    name: 'Solar PV installation',
    cardTitle: 'Solar PV Installation',
    cardDesc: 'Generate your own clean energy and reduce your electricity bills. We design and install solar panel systems for homes and businesses across Oxfordshire, handling everything from survey to sign-off.',
    icon: 'sun',
    homepage: true,
    guideLink: { slug: 'solar-roof-suitability-oxfordshire', label: 'Guide: is your roof suitable for solar?' },
    seoTitle: 'Solar Panel Installers Carterton & Witney | MCS Certified',
    metaDescription: 'MCS-certified solar panel installation for homes and businesses in Carterton, Witney, Burford & West Oxfordshire. Survey to sign-off, 0% VAT. Call 07920 043082.',
    eyebrow: 'Solar PV · Oxfordshire',
    h1: '<em>Solar Panel</em> Installation in Carterton, Witney &amp; Oxfordshire',
    lede: 'Solar installed by electricians, not salespeople. We design around your roof and your usage, handle the paperwork and connect it properly.',
    quickAnswer: 'Most homes around Carterton and Witney can take solar. The best roofs face <strong>south, east or west</strong> with roughly <strong>15–20m² of unshaded space</strong>. We\'re <strong>MCS certified</strong>, so your system qualifies for the <strong>Smart Export Guarantee</strong>, and home solar is <strong>zero-rated for VAT until 31 March 2027</strong>. Most installs take one to two days once scaffolding is up. Start with our <a href="/blog/solar-roof-suitability-oxfordshire/">7-point roof check</a>.',
    photo: 'photo-3',
    photoAlt: 'Renewable energy and electrical installation by Southam Bros Electrical',
    trust: ['MCS Certified', 'RECC Member', 'NICEIC Approved', '0% VAT until March 2027'],
    serviceType: 'Solar panel installation',
    sections: [
      {
        id: 'process',
        heading: 'From survey to sign-off',
        html: `<ol>
<li><strong>Roof and usage check</strong> – orientation, shading, roof condition and your annual electricity use.</li>
<li><strong>Planning check</strong> – listed buildings, conservation areas and Article 4 directions (common in Burford, Woodstock and Chipping Norton).</li>
<li><strong>Design and fixed quote</strong> – system size, expected generation and whether a <a href="/services/battery-storage/">battery</a> makes sense.</li>
<li><strong>Installation</strong> – usually one to two days once scaffolding is up.</li>
<li><strong>Grid notification, MCS certificate and handover</strong> – so you can apply for the Smart Export Guarantee.</li>
</ol>`,
      },
      {
        id: 'electrician-advantage',
        heading: 'Why use electricians for solar?',
        html: `<p>The part of a solar install most often done badly is the electrical side: isolation, cable sizing, earthing and the connection to your consumer unit. That's our trade. If your fuse board needs upgrading we'll tell you up front (see <a href="/services/consumer-unit-replacement/">consumer unit replacement</a>), and we can add an <a href="/services/ev-charger-installation/">EV charger</a> that soaks up surplus solar.</p>`,
      },
      {
        id: 'roofs',
        heading: 'Cotswold stone, slate and new-build roofs',
        html: `<p>Concrete tiles on newer homes in Carterton, Witney and Faringdon are quick and straightforward. Slate and clay tiles need careful handling. Natural Cotswold stone roofs in Burford, Bampton and Charlbury are assessed case by case – rear slopes, outbuildings and ground-mounts are often better options. Our <a href="/blog/solar-roof-suitability-oxfordshire/">roof suitability guide</a> covers this in detail.</p>`,
      },
    ],
    faqs: [
      { q: 'Do I need planning permission for solar panels?', a: 'Most houses don\'t – roof-mounted solar is usually permitted development. Listed buildings always need consent and some conservation areas have extra restrictions, so we check your address with the council before quoting.' },
      { q: 'Is there VAT on solar panels?', a: 'Home solar panels and batteries are zero-rated for VAT until 31 March 2027. From 1 April 2027 the rate is due to return to 5%.' },
      { q: 'Are you MCS certified?', a: 'Yes. MCS certification is needed for your system to qualify for the Smart Export Guarantee, which pays you for electricity you export.' },
      { q: 'How long does a solar installation take?', a: 'Most homes take one to two days once scaffolding is up. Survey, design and planning checks happen beforehand.' },
    ],
    related: ['battery-storage', 'ev-charger-installation', 'consumer-unit-replacement', 'commercial-electrician'],
    posts: ['solar-roof-suitability-oxfordshire', 'solar-battery-storage-oxfordshire'],
  },
  {
    slug: 'battery-storage',
    name: 'Home battery storage',
    cardTitle: 'Battery Storage',
    cardDesc: 'Make the most of your solar energy by storing what you don\'t use. We supply and install home battery systems that keep your lights on and your bills down — day and night.',
    icon: 'battery',
    homepage: true,
    guideLink: { slug: 'solar-battery-storage-oxfordshire', label: 'Guide: why battery storage matters now' },
    seoTitle: 'Home Battery Storage Installers | Carterton & Witney',
    metaDescription: 'Home battery storage installed with or without solar in Carterton, Witney and West Oxfordshire. Honest sizing, 0% VAT until March 2027. Call 07920 043082.',
    eyebrow: 'Battery storage · Oxfordshire',
    h1: 'Home <em>Battery Storage</em> Installation in Oxfordshire',
    lede: 'Store cheap overnight electricity or your spare solar and use it when prices are high. Sized from your real usage, not a sales script.',
    quickAnswer: 'A home battery lets you <strong>buy electricity cheaply overnight and use it at peak times</strong>, and stores your spare solar instead of exporting it for less. You <strong>don\'t need solar panels</strong> to benefit. Batteries are <strong>zero-rated for VAT until 31 March 2027</strong>. Most family homes suit roughly 8–10kWh – we size from your bills. Read <a href="/blog/solar-battery-storage-oxfordshire/">why battery storage matters now</a>.',
    photo: 'photo-4',
    photoAlt: 'Electrical installation by Southam Bros Electrical, Witney',
    trust: ['MCS Certified', 'RECC Member', 'NICEIC Approved', '0% VAT until March 2027'],
    serviceType: 'Home battery storage installation',
    sections: [
      {
        id: 'setups',
        heading: 'Three ways a battery saves you money',
        html: `<ul>
<li><strong>Solar + battery</strong> – store midday surplus and use it in the evening.</li>
<li><strong>Battery only</strong> – charge overnight on a cheap tariff, run the house through the expensive peak. Great if your roof isn't suitable for solar.</li>
<li><strong>Battery + EV</strong> – the car charges overnight; the battery covers the house during the day and evening.</li>
</ul>`,
      },
      {
        id: 'backup',
        heading: 'Backup power for rural homes',
        html: `<p>Not every battery keeps the lights on in a power cut – some switch off for safety. If backup matters to you (common in villages around Burford, Bampton and the Wychwoods), tell us at survey and we'll specify a system with essential-circuit or whole-home backup.</p>`,
      },
      {
        id: 'install',
        heading: 'Where batteries go',
        html: `<p>Usually a garage, utility room or external wall, following the manufacturer's guidance, wired neatly back to your consumer unit. We'll check your existing solar inverter – an AC-coupled battery works with most systems, while a hybrid inverter can make sense if yours is ageing.</p>`,
      },
    ],
    faqs: [
      { q: 'Do I need solar panels to have a battery?', a: 'No. A battery can charge overnight on a cheap tariff and power your home at peak times. Standalone batteries are also zero-rated for VAT until 31 March 2027.' },
      { q: 'Can I add a battery to my existing solar panels?', a: 'Yes. An AC-coupled battery works alongside most existing solar systems. A hybrid inverter can be better if your current inverter is near the end of its life.' },
      { q: 'Will a battery keep my lights on in a power cut?', a: 'Only if it is designed for backup. Tell us at survey if this matters and we will specify the right system.' },
      { q: 'What size battery do I need?', a: 'Couples with modest usage often suit about 5kWh, family homes 8–10kWh, and homes with an EV or heat pump 10–15kWh or more. We size from your actual usage.' },
    ],
    related: ['solar-panel-installation', 'ev-charger-installation', 'electric-heating', 'consumer-unit-replacement'],
    posts: ['solar-battery-storage-oxfordshire', 'solar-roof-suitability-oxfordshire'],
  },
  {
    slug: 'emergency-electrician',
    name: 'Urgent & emergency electrician',
    cardTitle: 'Urgent & Emergency Callouts',
    cardDesc: 'Got a power outage, tripped board, or a job that can\'t wait? Call us directly and we\'ll do our best to get to you fast. No unnecessary waiting around.',
    icon: 'alert',
    emergency: true,
    homepage: true,
    seoTitle: 'Emergency Electrician Carterton & Witney | Urgent Callouts',
    metaDescription: 'Urgent electrician in Carterton, Witney & West Oxfordshire for power loss, tripping RCDs, burning smells and storm damage. Call 07920 043082 – we\'ll get to you fast.',
    eyebrow: 'Urgent callouts · West Oxfordshire',
    h1: 'Urgent &amp; <em>Emergency Electrician</em> in Carterton &amp; Witney',
    lede: 'Lost power, a board that won\'t reset, or a burning smell? Call us directly – we\'re local, and we\'ll do our best to get to you fast.',
    quickAnswer: '<strong>Call 07920 043082</strong> – don\'t use the form for emergencies. If <strong>your whole street is out</strong>, it\'s a network power cut: call <strong>105</strong>. If it\'s <strong>just your home</strong>, check whether your trip switch or RCD has tripped, unplug appliances and try resetting once. If it won\'t reset, you smell burning, or see scorch marks or sparks, <strong>switch off at the main switch if it\'s safe to</strong> and call us.',
    photo: 'photo-4',
    photoAlt: 'Electrical repair and installation work by Southam Bros Electrical',
    trust: ['Local to Carterton', 'NICEIC Approved', 'Fully Insured', '17+ Years Experience'],
    serviceType: 'Emergency electrical repair',
    sections: [
      {
        id: 'urgent-jobs',
        heading: 'Urgent jobs we attend',
        html: `<ul class="checklist warn">
<li>Total or partial loss of power that isn't a network outage</li>
<li>RCDs or breakers that trip repeatedly or won't reset</li>
<li>Burning smells, hot sockets, scorch marks or buzzing</li>
<li>Water leaks onto electrics</li>
<li>Storm or accident damage to outdoor cables and supplies</li>
<li>Landlord and agent urgent repairs</li>
</ul>`,
      },
      {
        id: 'what-to-do',
        heading: 'What to do while you wait',
        html: `<ol>
<li><strong>Stay safe</strong> – don't touch damaged cables or anything wet.</li>
<li><strong>Switch off at the main switch</strong> on your consumer unit if it's safe to reach.</li>
<li><strong>Unplug appliances</strong> on the affected circuit.</li>
<li><strong>Note what happened</strong> – what was switched on, any smells or noises. It helps us find the fault faster.</li>
</ol>
<p>After the immediate fault is fixed, we'll explain what caused it. Repeated tripping often points to an ageing installation – an <a href="/services/eicr-electrical-testing/">EICR</a> or <a href="/services/consumer-unit-replacement/">consumer unit upgrade</a> may prevent it happening again.</p>`,
      },
    ],
    faqs: [
      { q: 'Who do I call in a power cut?', a: 'If neighbours have lost power too, call 105 – the free national power cut number for your network operator. If only your property is affected, call us on 07920 043082.' },
      { q: 'How fast can you get to me?', a: 'It depends on where we are working that day, but we are based in Carterton and cover roughly 15 miles around it, so we are rarely far away. Call and we will give you an honest time.' },
      { q: 'My RCD keeps tripping – what should I do?', a: 'Unplug everything on the affected circuit and try resetting once. If it holds, plug appliances back in one at a time to find the culprit. If it still trips, call us – there may be a wiring fault.' },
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
