import { DefenceItem } from '../types';

export const DEFENCE_KNOWLEDGE_ITEMS: DefenceItem[] = [
  {
    id: 'def-1',
    category: 'Aircraft Fleet',
    title: 'Dassault Rafale (Omnirole Fighter)',
    subtitle: '4.5 Generation French Multirole Combat Aircraft',
    imageOrIcon: 'Plane',
    keyFacts: [
      'Inducted into IAF No. 17 Squadron "Golden Arrows" (Ambala) & No. 101 Squadron "Falcons" (Hasimara).',
      'Equipped with Meteor Beyond Visual Range (BVR) Air-to-Air Missile & SCALP Ground-Attack Cruise Missile.',
      'Max Speed: Mach 1.8; Combat Radius: 1,850 km.'
    ],
    importance: 'Guaranteed question in AFCAT General Awareness!'
  },
  {
    id: 'def-2',
    category: 'Aircraft Fleet',
    title: 'Sukhoi Su-30MKI (Air Superiority)',
    subtitle: 'Twin-seater Multirole Air Superiority Fighter',
    imageOrIcon: 'PlaneTakeoff',
    keyFacts: [
      'Built by Russia\'s Sukhoi and license-manufactured in India by HAL (Hindustan Aeronautics Limited).',
      'Capable of carrying the air-launched BrahMos supersonic cruise missile.',
      'Features Thrust Vectoring Control (TVC) for high super-maneuverability.'
    ],
    importance: 'The backbone of the Indian Air Force fighter fleet.'
  },
  {
    id: 'def-3',
    category: 'Aircraft Fleet',
    title: 'HAL Tejas LCA (Light Combat Aircraft)',
    subtitle: 'India\'s Indigenous Single-engine Supersonic Fighter',
    imageOrIcon: 'Zap',
    keyFacts: [
      'Designed by Aeronautical Development Agency (ADA) and built by HAL.',
      'No. 45 Squadron "Flying Daggers" was the first Tejas squadron.',
      'Tejas Mk-1A features AESA Radar and Air-to-Air Refueling (AAR) probe.'
    ],
    importance: 'High-yield for indigenous defence current affairs.'
  },
  {
    id: 'def-4',
    category: 'Air Commands',
    title: 'IAF 7 Commands & Headquarters',
    subtitle: '5 Operational + 1 Training + 1 Maintenance Command',
    imageOrIcon: 'MapPin',
    keyFacts: [
      'Western Air Command -> New Delhi',
      'Eastern Air Command -> Shillong (Meghalaya)',
      'Central Air Command -> Prayagraj (Uttar Pradesh)',
      'Southern Air Command -> Thiruvananthapuram (Kerala)',
      'South Western Air Command (SWAC) -> Gandhinagar (Gujarat)',
      'Training Command -> Bengaluru (Karnataka)',
      'Maintenance Command -> Nagpur (Maharashtra)'
    ],
    importance: 'Extremely frequently asked AFCAT static GK topic!'
  },
  {
    id: 'def-5',
    category: 'Missiles & Air Defence',
    title: 'S-400 Triumf & BrahMos Missile',
    subtitle: 'Strategic Air Defence & Supersonic Cruise Missile Systems',
    imageOrIcon: 'Crosshair',
    keyFacts: [
      'S-400 Triumf (Sudarshan): Long-range surface-to-air missile system acquired from Russia (range up to 400 km).',
      'BrahMos: World\'s fastest supersonic cruise missile (Mach 2.8 - 3.0), joint venture between India (DRDO) and Russia (NPO Mashinostroyeniya). Name derived from Brahmaputra and Moskva rivers.',
      'Astra Mk-1: India\'s indigenous BVR Air-to-Air missile.'
    ],
    importance: 'Crucial for military aptitude and weapons knowledge.'
  },
  {
    id: 'def-6',
    category: 'Military Exercises',
    title: 'Major IAF Bilateral & Multilateral Exercises',
    subtitle: 'International Air Force Drills',
    imageOrIcon: 'Flag',
    keyFacts: [
      'Garuda: Bilateral air exercise with France.',
      'Pitch Black: Multilateral air combat exercise hosted by Royal Australian Air Force (RAAF).',
      'Desert Knight: Air exercise with France & UAE in the Gulf region.',
      'Cope India: Joint air exercise with US Air Force (USAF).',
      'Indradhanush: Bilateral air exercise with Royal Air Force (UK).'
    ],
    importance: 'Always asked in AFCAT current affairs & GK.'
  },
  {
    id: 'def-7',
    category: 'IAF Ranks & Structure',
    title: 'Tri-Service Equivalent Rank Matrix',
    subtitle: 'Air Force vs Army vs Navy Ranks',
    imageOrIcon: 'Award',
    keyFacts: [
      'Flying Officer = Lieutenant (Army) = Sub Lieutenant (Navy)',
      'Flight Lieutenant = Captain (Army) = Lieutenant (Navy)',
      'Squadron Leader = Major (Army) = Lieutenant Commander (Navy)',
      'Wing Commander = Lieutenant Colonel (Army) = Commander (Navy)',
      'Group Captain = Colonel (Army) = Captain (Navy)',
      'Air Commodore = Brigadier (Army) = Commodore (Navy)'
    ],
    importance: 'Direct 3-mark rank comparison question every AFCAT exam!'
  }
];
