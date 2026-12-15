import { ESEAL_DESK } from '@/lib/company';

/**
 * COPY FOR /eseals — Sprint 17.
 *
 * Source: docs/brief/Nebsam eSeal Page RECTS & ECTS Content Brief.pdf
 * (Kelvin, 9 Dec 2026). Headlines, the subheading, the FAQs and the brief's
 * "suggested page copy" lines are its wording. Body text is the brief's,
 * shortened in places for a phone screen; nothing is added to it.
 *
 * NOT CARRIED OVER, on purpose: the brief's internal sections ("Page purpose
 * and structure", "Facts to confirm before publishing", "Sources"), every
 * [CONFIRM] tag, and the labels "Suggested page copy:" and "Closing call to
 * action:". The seal models table is all placeholders and is left out (see
 * components/eseals/why-nebsam.tsx).
 *
 * Phone numbers come from ESEAL_DESK in lib/company.ts, never typed here, so
 * the page, its FAQ schema and the meta description cannot disagree.
 */

const [desk1, desk2] = ESEAL_DESK;
/** "0759 000 111 or 0702 444 666" — how the brief writes the desk. */
export const DESK_NUMBERS = `${desk1.display} or ${desk2.display}`;

export const HERO = {
  eyebrow: "ECTS eSeal services under KRA's Multi-Vendor Framework",
  title: 'Sealed. Tracked. Cleared.',
  subheading:
    'Your cargo moves under customs control on a Nebsam eSeal, from arming at departure to hand-over at the border.',
  trust: [
    'KRA-approved vendor under the Multi-Vendor User-Owned eSeals Framework',
    'Integrated with EAC RECTS',
    'Pay by M-Pesa or bank',
  ],
} as const;

export const META = {
  title: 'eSeals for Cargo Tracking in Kenya | RECTS Vendor | Nebsam',
  description: `KRA-approved eSeals and e-fuel seals for transit and export cargo. Fitting, 24/7 support and border hand-over. Call or WhatsApp ${desk1.display}.`,
} as const;

const NOTICE_CHANGE =
  'Since 26 October 2026, KRA-owned eSeals for dry cargo and motor vehicles are no longer in use.';

export const NOTICE = `${NOTICE_CHANGE} Cargo under customs control must now move on a seal from a KRA-approved vendor.`;

/**
 * The Home hero's eSeals line (Kelvin, 15 Dec 2026): the notice's first
 * sentence, then a link whose words are the hero's first trust fact. Both are
 * the brief's, so Home says nothing about eSeals that /eseals does not.
 */
export const HOME_NOTICE = {
  text: NOTICE_CHANGE,
  link: 'Nebsam is a KRA-approved eSeal vendor',
} as const;

// ── What changed in 2026 ────────────────────────────────────────────────────

export const FRAMEWORK = {
  intro:
    'Since 26 October 2026, KRA no longer supplies eSeals for dry cargo and motor vehicles. Goods under customs control are tracked only on devices from one of 15 KRA-approved vendors, under a private commercial agreement between the vendor and the user. KRA keeps control of customs compliance; the vendor owns and maintains the seal.',
  standard:
    "KRA sets the technical standard, so every approved vendor's seal is built to the same specification.",
  why: 'To end seal shortages and ageing devices under the single-vendor model, make seals available on demand at tagging points, cut queues, and reduce false alerts that stop trucks unnecessarily.',
  who: 'Importers, exporters, clearing and forwarding agents, transporters and bonded warehouse operators moving goods under customs control, including transit and export cargo on the Northern Corridor.',
  forTransporter: [
    "Choose any vendor on KRA's approved list. KRA officers may not steer you to one, and vendors may not tout inside a customs station.",
    'Agree the price and service terms directly with the vendor. KRA does not set the price.',
    'Customs still decides when a seal is armed and when it is disarmed.',
    'Get in writing from your vendor: the replacement time, where the nearest technician is based, and who pays if a seal fails.',
  ],
  vendors:
    'A self-financing model: the vendor owns and maintains the seals and answers to KRA for their performance and integrity. Pre-qualification asked for regional workshops and maintenance facilities within the EAC and a minimum stock of 1,000 fully working eSeals at all times. Every seal must integrate with EAC RECTS.',
  wetCargo:
    'KRA-owned e-fuel seals on fuel tankers are being phased out gradually, with no fixed end date announced yet. Nebsam supplies e-fuel seals for tankers as well as eSeals for dry cargo.',
  documents:
    'The KRA Multi-Vendor User-Owned eSeals Framework SOPs (October 2026, including SOP 7 on arming, disarming and hand-over) and the RECTS SOPs of March 2017.',
  closing: [
    'KRA no longer issues eSeals. You now choose your own approved vendor and agree terms directly.',
    'As a KRA-approved vendor, Nebsam is ready to seal your cargo today.',
  ],
} as const;

/** Where to find the approved list. KRA's own published contacts. */
export const KRA_LIST = {
  site: { label: 'kra.go.ke', href: 'https://www.kra.go.ke' },
  email: 'cmu@kra.go.ke',
  office: 'the Cargo Monitoring Unit, 13th Floor, Times Tower, Nairobi',
} as const;

/** Oldest first — the brief lists it newest first. */
export const TIMELINE: { date: string; step: string }[] = [
  {
    date: '30 Jan 2026',
    step: 'KRA announces the move to multi-vendor, user-owned seals and opens public engagement',
  },
  { date: 'Mar 2026', step: 'KRA invites vendors to pre-qualify' },
  { date: '11 Sep 2026', step: 'KRA publishes 15 approved vendors' },
  { date: '16 Oct 2026', step: 'KRA notice confirms full roll-out from 26 October' },
  { date: '26 Oct 2026', step: 'KRA-owned seals for dry cargo and motor vehicles stop operating' },
  { date: '27 Oct 2026', step: "KRA press release announces the framework's roll-out" },
];

// ── RECTS and ECTS ──────────────────────────────────────────────────────────

export const RECTS = {
  definition:
    'RECTS, the Regional Electronic Cargo Tracking System, is the web-based platform customs authorities use to watch export and transit cargo in real time. It is linked to the customs management systems of East African Community partner states, and the EAC Secretariat adopted it as EAC RECTS in 2022.',
  facts: [
    {
      label: 'Who uses it',
      text: 'Kenya, Uganda and Rwanda along the Northern Corridor, from the Port of Mombasa inland. Revenue authorities in all three countries watch the same sealed container on one system, with no hand-over at each border.',
    },
    {
      label: 'What it sees',
      text: 'A Central Monitoring Centre sees each seal, its position, its route and its alerts.',
    },
    {
      label: 'How it ties to customs',
      text: "When a seal is armed, its number is linked to the customs entry in iCMS, KRA's Integrated Customs Management System. Seal events then reconcile with the declaration automatically. A failed match becomes a manual exception that can take days to clear.",
    },
    {
      label: 'Where it came from',
      text: 'Kenya moved from physical customs escorts to tamper-proof customs seals, and then to electronic seals on RECTS. KRA ran RECTS on a single seal vendor from 2017 until October 2026.',
    },
    {
      label: 'Rules that still apply',
      text: 'The RECTS Standard Operating Procedures of March 2017 still govern the customs steps, including offence management when a seal is tampered with.',
    },
  ],
  summary:
    'RECTS is the regional platform KRA and its partner states use to watch cargo under customs control. One system, one view, from Mombasa to the border and beyond.',
} as const;

export const ECTS = {
  definition:
    "ECTS, the Electronic Cargo Tracking System, is the vendor's service that sits under RECTS. It covers the eSeal device on the container, fitting and removing it, responding to alerts, and the live data feed into RECTS. In short, RECTS is the platform and ECTS is the service. Nebsam provides ECTS.",
  device:
    "A battery-powered electronic lock fixed to the container door. A steel cable runs through the door's lock bars and plugs into the seal at both ends. The seal reports its position and raises an alert if the cable is cut, unplugged or tampered with.",
  summary:
    'RECTS is the platform customs watches. ECTS is the service that puts a working seal on your truck and keeps it working until the border. That is what Nebsam does.',
} as const;

export const COMPARISON: { row: string; rects: string; ects: string }[] = [
  {
    row: 'Full name',
    rects: 'Regional Electronic Cargo Tracking System',
    ects: 'Electronic Cargo Tracking System',
  },
  { row: 'What it is', rects: 'The monitoring platform', ects: "The vendor's service and device" },
  {
    row: 'Who runs it',
    rects: 'KRA, with EAC partner states',
    ects: 'A KRA-approved eSeal vendor, such as Nebsam',
  },
  {
    row: 'What it does',
    rects: 'Shows each seal, route and alert to customs; links seals to customs entries',
    ects: 'Supplies, checks, fits, removes and maintains the seal; responds to alerts and failures',
  },
  {
    row: 'Who the transporter deals with',
    rects: 'Customs officers at the station',
    ects: "The vendor's station officer and duty desk",
  },
  {
    row: 'Who pays',
    rects: 'KRA does not set the seal price',
    ects: 'The transporter or agent, under a commercial agreement with the vendor',
  },
];

// ── How it works ────────────────────────────────────────────────────────────

export const PROCESS_INTRO =
  'A seal goes through five stages: release, arming, transit monitoring, response to alerts, and disarming with hand-over. Customs gives the instruction at every step where the seal is armed, removed or replaced.';

export type Step = { title: string; text: string };

export const STAGES: Step[] = [
  {
    title: 'Release',
    text: 'The cargo is cleared for transit and a seal is requested against the customs entry.',
  },
  {
    title: 'Arm',
    text: 'The seal is fitted at the port, a CFS or a bonded warehouse and activated against the entry.',
  },
  {
    title: 'Monitor',
    text: 'The seal reports its position along the route. Tampering, unplanned stops and route deviations raise alerts.',
  },
  {
    title: 'Respond',
    text: 'The Central Monitoring Centre contacts the driver and, where needed, enforcement. Most alerts are a rest stop in an unplanned place or a low battery, not theft.',
  },
  {
    title: 'Disarm',
    text: 'The seal is removed at the exit point or final destination and the transit closes against the entry.',
  },
];

export const ARMING: Step[] = [
  {
    title: 'Choose your vendor.',
    text: 'The transporter or clearing agent picks any approved vendor.',
  },
  {
    title: 'Present the truck in the open.',
    text: 'Park with a clear view of the sky so the seal gets a valid signal.',
  },
  {
    title: 'The vendor checks the seal.',
    text: 'The vendor\'s station officer runs a 10-point check: serial number matches the platform, status "Available", battery at least 95%, last transmission within 60 minutes, and housing, cable, tamper alarm, firmware and markings all sound. A seal that fails any check is withdrawn.',
  },
  {
    title: 'Customs checks the cargo and the seal.',
    text: "The officer confirms the cargo's marks and numbers against the declaration. Customs may reject any seal; a replacement must then be presented within 30 minutes.",
  },
  {
    title: 'The seal is fitted.',
    text: "In front of the Customs officer, the vendor's officer fixes the seal flat on the container door, upright and as high as possible above the locking handles, with the cable wound twice round each lock bar and both ends plugged in.",
  },
  {
    title: 'Customs activates the seal in RECTS.',
    text: 'The seal number appears on the customs declaration. The truck is flagged off only when the platform shows "Activated" and the entry number is recorded against the seal.',
  },
];

export const ARMING_NOTE =
  'A seal armed away from the designated check point, or not verified by Customs, triggers an illegal activation alert. If no vendor has a working seal at the station, the cargo is not released unarmed; the Station Head escalates and vendors arrange an emergency transfer.';

export const DISARMING: Step[] = [
  {
    title: 'Arrive and present the truck.',
    text: 'Drive to the designated area with the seal fitted and the cable plugged in.',
  },
  {
    title: 'Customs checks the cargo.',
    text: 'The Proper Officer matches the marks and numbers to the documents and confirms the seal is intact.',
  },
  {
    title: 'Customs deactivates the seal in RECTS.',
    text: 'Nobody touches the seal until the officer gives the go-ahead.',
  },
  {
    title: 'The seal is detached.',
    text: "As directed by and in front of the officer, the vendor's officer unplugs the cable, unwinds it from the lock bars and removes the seal.",
  },
  {
    title: 'The vendor takes custody.',
    text: 'The hand-over is recorded in the station register, using a Seal Handover Note where required, and signed by both sides.',
  },
  {
    title: 'The cargo is released.',
    text: 'Normal clearance continues and the vendor takes the seal back to its maintenance centre.',
  },
];

export const DISARMING_NOTE =
  'If the officer finds a problem with the cargo or the seal, Customs starts offence management under the 2017 SOPs. The seal stays in place until that is resolved.';

// ── Transporter obligations ─────────────────────────────────────────────────

export const RULES_INTRO =
  "The transporter's job is to arrive correctly, leave the seal alone and let the vendor take it back. Three rules cover most of it.";

export const RULES: Step[] = [
  {
    title: 'Deactivate first, detach second.',
    text: 'Customs deactivates the seal in RECTS, and only then is it removed. Removing it earlier raises tamper alerts at the Central Monitoring Centre.',
  },
  {
    title: 'Only Customs gives the instruction.',
    text: 'No driver, transporter, agent or vendor arms, disarms or removes a seal unless the Customs officer says so.',
  },
  {
    title: 'The seal goes back to its own vendor.',
    text: "The vendor's station officer takes custody of the detached seal and its cable. Never keep, hold, swap or repair a seal.",
  },
];

export const DO_DONT: { do: string; dont: string }[] = [
  {
    do: 'Drive to the declared destination along the gazetted route',
    dont: 'Remove, shield, cover or tamper with the seal or cable in transit',
  },
  {
    do: 'Park in the designated area and wait for the Customs officer',
    dont: 'Unplug or detach the seal before Customs has deactivated it',
  },
  {
    do: 'Report a damaged or faulty seal at once to the vendor and KRA',
    dont: 'Deactivate or disarm outside the designated area',
  },
  {
    do: "Let the vendor's officer take back the seal and cable",
    dont: 'Keep, swap or hand a seal to anyone other than its own vendor',
  },
  {
    do: "Keep the driver's phone on and answer calls from the monitoring centre",
    dont: 'Replace a failed seal yourself; only Customs can authorise a replacement',
  },
];

export const INCIDENTS: { situation: string; happens: string; time: string }[] = [
  {
    situation: 'Seal removed too early, or deactivated in the wrong place',
    happens:
      'The monitoring centre receives Seal Tampered, Seal Broken or illegal deactivation alerts. The seal is quarantined and the incident handled under the 2017 SOPs. Nobody may clean, open or repair it.',
    time: 'Immediate',
  },
  {
    situation: 'Seal fails in transit',
    happens:
      'Tell the vendor and KRA at once. KRA alerts the vendor, who fixes or replaces the seal with Customs authorisation. If it cannot be replaced, Customs may direct the truck to the nearest station. Failure costs fall on the vendor.',
    time: 'Vendor responds within 30 minutes; fixed or replaced within 2 hours',
  },
  {
    situation: 'Seal not collected or accounted for after disarming',
    happens: 'The vendor declares it missing and it is treated as compromised.',
    time: 'After 7 days',
  },
];

export const CONTACTS: { situation: string; contact: string }[] = [
  {
    situation: 'Arrival and disarming',
    contact: "Customs Station Head and the vendor's station officer",
  },
  {
    situation: 'Seal alert or failure in transit',
    contact: "The vendor's 24/7 duty officer and the Central Monitoring Centre",
  },
  {
    situation: 'Seal needs replacing',
    contact: 'The Customs officer authorises; the vendor attends',
  },
  { situation: 'Seal not collected after disarming', contact: "The seal's own vendor" },
];

// ── Nebsam as an ECTS vendor ────────────────────────────────────────────────

export const NEBSAM_INTRO =
  "Nebsam Digital Solutions (K) Ltd supplies, fits, monitors and recovers eSeals for cargo under customs control. It is one of the 15 vendors KRA approved under the Multi-Vendor User-Owned eSeals Framework, and its devices are registered on KRA's RECTS platform.";

export const WHY_NEBSAM: Step[] = [
  {
    title: 'One call books it.',
    text: `Call or WhatsApp the eSeal desk on ${DESK_NUMBERS} before the truck arrives, and pay by M-Pesa or bank.`,
  },
  {
    title: 'Containers and tankers.',
    text: 'eSeals for dry cargo and e-fuel seals for fuel tankers, from one vendor.',
  },
  {
    title: "Checked before it's fitted.",
    text: 'Every seal passes the full pre-departure check, which means fewer rejections at the Customs desk.',
  },
  {
    title: 'We answer when it matters.',
    text: "Our 24/7 desk follows the framework's response times: 30 minutes to respond, 2 hours to fix or replace.",
  },
  {
    // Softened from the brief's "at the main exit points" [CONFIRM station
    // list] — Kelvin, 9 Dec 2026. The Kenyan exit points are not yet confirmed
    // (register V105), so the claim covers only the stations the page lists.
    title: "We're at the border.",
    text: 'Nebsam officers at the stations listed below take the seal back and sign the hand-over.',
  },
  {
    title: 'One account for regular movers.',
    text: 'Clearing agents and fleet owners can be billed on account.',
  },
  {
    title: 'Tracking people, not just seals.',
    text: 'Nebsam already runs GPS tracking for fleets across Kenya, so we understand drivers, routes and alerts.',
  },
];

export const SERVICES: { service: string; gets: string }[] = [
  {
    service: 'Booking',
    gets: `Call or WhatsApp the eSeal desk on ${DESK_NUMBERS} before the truck arrives; prices on request; pay by M-Pesa or bank`,
  },
  {
    service: 'Dry cargo eSeals',
    gets: 'Seals for containers and motor vehicle units under customs control',
  },
  { service: 'E-fuel seals', gets: 'Electronic fuel seals for tankers carrying wet cargo' },
  {
    service: 'Pre-departure check',
    gets: 'Every seal passes the 10-point check before it is presented to Customs',
  },
  {
    service: 'Fitting and arming',
    gets: 'A Nebsam station officer fits the seal in front of Customs and stays until it shows "Activated"',
  },
  {
    service: 'Transit support',
    gets: `The 24/7 eSeal desk (${desk1.display} · ${desk2.display}) answers alerts and failures; on-site repair or replacement with Customs authorisation`,
  },
  {
    service: 'Disarming and recovery',
    gets: 'A Nebsam officer at the exit point detaches the seal after deactivation and signs the hand-over',
  },
  {
    service: 'Account billing',
    gets: 'Clearing agents and fleet owners can run an account instead of paying per truck',
  },
];

// ── FAQs — rendered on the page AND emitted as FAQPage, from this one list ──

export const FAQS: { id: string; question: string; answer: string }[] = [
  {
    id: 'rects-vs-ects',
    question: 'What is the difference between RECTS and ECTS?',
    answer:
      'RECTS is the regional platform customs uses to monitor cargo. ECTS is the vendor service that supplies, fits, monitors and recovers the eSeal on your truck. Nebsam provides ECTS.',
  },
  {
    id: 'from-kra',
    question: 'Do I still get my seal from KRA?',
    answer:
      'No. Since 26 October 2026, KRA-owned seals for dry cargo and motor vehicles are no longer in use. You get your seal from a KRA-approved vendor such as Nebsam.',
  },
  {
    id: 'which-cargo',
    question: 'Which cargo needs an eSeal?',
    answer:
      'Goods moving under customs control that need tracking, such as transit and export cargo on the Northern Corridor.',
  },
  {
    id: 'choose-vendor',
    question: 'Can I choose my vendor?',
    answer:
      "Yes. You may pick any vendor on KRA's approved list. Customs officers may not steer you to one vendor.",
  },
  {
    id: 'cost',
    question: 'How much does a seal cost?',
    answer: `KRA does not set the price; it is agreed between you and the vendor. Nebsam gives prices on request: call or WhatsApp ${DESK_NUMBERS}.`,
  },
  {
    id: 'fuel-tankers',
    question: 'Do you seal fuel tankers?',
    answer:
      'Yes. Nebsam supplies e-fuel seals for wet cargo as well as eSeals for containers and dry cargo.',
  },
  {
    id: 'book-and-pay',
    question: 'How do I book and pay?',
    answer: `Call or WhatsApp Nebsam's eSeal desk on ${DESK_NUMBERS} before the truck arrives. Pay by M-Pesa or bank, then present the truck at the station. Clearing agents and fleet owners can be billed on account.`,
  },
  {
    id: 'fitted-removed',
    question: 'Where is the seal fitted and removed?',
    answer:
      'It is fitted at the departure station (the port, a CFS or a bonded warehouse) in front of a Customs officer. It is removed at the exit point or final destination after Customs deactivates it.',
  },
  {
    id: 'fails-on-road',
    question: 'What if the seal fails on the road?',
    answer: `Call Nebsam's 24/7 eSeal desk (${DESK_NUMBERS}) and KRA at once. Nebsam responds within 30 minutes and fixes or replaces the seal within 2 hours, with Customs authorisation. The cost of a seal failure falls on the vendor.`,
  },
  {
    id: 'monitoring-calls',
    question: 'What if the monitoring centre calls the driver?',
    answer:
      'Answer and explain. Most alerts are an unplanned rest stop or a low battery. Never remove or cover the seal.',
  },
  {
    id: 'after-border',
    question: 'What happens to the seal after the border?',
    answer:
      'A Nebsam officer takes it back after Customs deactivates it, and both sides sign the hand-over in the station register. Never keep or pass on a seal.',
  },
];

export const CLOSING = {
  title: 'Moving cargo under customs control?',
  text: `Call or WhatsApp Nebsam's eSeal desk on ${DESK_NUMBERS}. Prices on request.`,
} as const;
