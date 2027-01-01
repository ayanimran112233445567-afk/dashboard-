import { FbGroup, FleetVehicle, Platform, PostingRound, SocialPost } from '@/types/dashboard';

export const DAILY_ROUNDS: {
  round: PostingRound;
  name: string;
  timeWindow: string;
  shortLabel: string;
}[] = [
  { round: 1, name: 'Round 1 — Morning', timeWindow: '08:00 – 12:00', shortLabel: 'Morning' },
  { round: 2, name: 'Round 2 — Midday', timeWindow: '12:00 – 16:00', shortLabel: 'Midday' },
  { round: 3, name: 'Round 3 — Night', timeWindow: '20:00 – 23:00', shortLabel: 'Night' },
  { round: 4, name: 'Round 4 — Late Night', timeWindow: '23:00 – 02:00', shortLabel: 'Late Night' },
];

export const FOUR_CHANNELS: {
  platform: Platform;
  shortName: string;
  fullName: string;
  subtitle: string;
}[] = [
  {
    platform: 'X',
    shortName: 'X (Twitter)',
    fullName: 'X (@CWTravels93)',
    subtitle: '@CWTravels93',
  },
  {
    platform: 'TikTok',
    shortName: 'TikTok',
    fullName: 'TikTok',
    subtitle: 'Short video / photo',
  },
  {
    platform: 'Meta',
    shortName: 'Meta (FB + IG)',
    fullName: 'Meta (Facebook & Instagram)',
    subtitle: 'FB Page + Instagram',
  },
  {
    platform: 'Facebook Group',
    shortName: 'FB Groups',
    fullName: 'Facebook Groups',
    subtitle: '3–6 Community Groups',
  },
];

export const DAILY_SLOT_TARGET = 16; // 4 Rounds x 4 Channels = 16 slots/day

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'toyota-corolla',
    name: 'Toyota Corolla',
    category: 'Saloon',
    passengers: 4,
    suitcases: 2,
    handLuggage: 2,
    tagline: 'Efficient Hybrid Airport Saloon',
    idealFor: 'Solo business travellers, couples & Manchester City Centre runs',
    sampleCaption:
      "Late-night vibes with Citywide Travels! Enjoying a smooth hybrid drive towards Manchester Airport for another passenger pickup. Day or night, we're always on the move to make sure your journey is smooth, comfortable and hassle-free.",
    sampleHashtags:
      '#CitywideTravels #ManchesterAirport #AirportTransfersUK #ToyotaCorolla #ManchesterTaxi #CWTravels93',
    aliases: ['corolla', 'toyota corolla', 'toyota', 'hybrid saloon'],
  },
  {
    id: 'vw-passat',
    name: 'VW Passat',
    category: 'Saloon',
    passengers: 4,
    suitcases: 3,
    handLuggage: 2,
    tagline: 'Executive Comfort Saloon',
    idealFor: 'Corporate airport pickups, Cheshire & inter-city executive travel',
    sampleCaption:
      'Executive legroom and punctual meet-and-greet service at Manchester Airport. Our VW Passat saloons keep every corporate journey effortless across the UK.',
    sampleHashtags:
      '#CitywideTravels #VWPassat #ExecutiveTransfers #ManchesterAirportTransfer #BusinessTravelUK #CheshireTransfers',
    aliases: ['vw passat', 'passat', 'volkswagen passat', 'passat saloon'],
  },
  {
    id: 'skoda-octavia',
    name: 'Skoda Octavia',
    category: 'Saloon',
    passengers: 4,
    suitcases: 3,
    handLuggage: 2,
    tagline: 'Spacious Everyday Airport Saloon',
    idealFor: 'Holidaymakers, university transfers & nationwide long-distance bookings',
    sampleCaption:
      'Generous boot space meets 24/7 flight monitoring. Travel stress-free from Manchester Airport to Leeds, Liverpool, or Sheffield in our immaculate Skoda Octavia.',
    sampleHashtags:
      '#CitywideTravels #SkodaOctavia #ManchesterAirport #UKAirportTransfers #ReliableTransfers #NorthWestUK',
    aliases: ['octavia', 'skoda octavia'],
  },
  {
    id: 'vw-passat-estate',
    name: 'VW Passat Estate',
    category: 'Estate',
    passengers: 4,
    suitcases: 4,
    handLuggage: 3,
    tagline: 'Extra-Luggage Executive Estate',
    idealFor: 'Families with extra suitcases, golf bags & international arrivals',
    sampleCaption:
      'Extra luggage? No problem. Our VW Passat Estate offers generous boot capacity for international families arriving at Manchester Airport Terminal 1, 2 & 3.',
    sampleHashtags:
      '#CitywideTravels #VWPassatEstate #EstateCar #ManchesterAirport #FamilyAirportTransfer #UKTravel',
    aliases: ['passat estate', 'vw passat estate', 'volkswagen passat estate'],
  },
  {
    id: 'skoda-superb-estate',
    name: 'Skoda Superb Estate',
    category: 'Estate',
    passengers: 4,
    suitcases: 4,
    handLuggage: 4,
    tagline: 'Flagship Long-Distance Estate',
    idealFor: 'Long-haul luggage, Heathrow/Gatwick links & executive legroom',
    sampleCaption:
      'Unmatched rear legroom and massive luggage space for long-distance UK transfers. Reserve our flagship Skoda Superb Estate for your next Manchester Airport pickup.',
    sampleHashtags:
      '#CitywideTravels #SkodaSuperbEstate #SkodaSuperb #AirportTransfer #ManchesterToLondon #ChauffeurServiceUK',
    aliases: ['superb', 'skoda superb', 'superb estate', 'skoda superb estate'],
  },
  {
    id: 'ford-tourneo-custom',
    name: 'Ford Tourneo Custom',
    category: 'Van',
    passengers: 8,
    suitcases: 8,
    handLuggage: 8,
    tagline: '8-Seater Group & Family MPV',
    idealFor: 'Large families, group holidays, cruise port runs & stadium transfers',
    sampleCaption:
      'Travelling as a group of up to 8 with full holiday luggage? Keep everyone together in our spacious Ford Tourneo Custom — fixed transparent prices from Manchester Airport.',
    sampleHashtags:
      '#CitywideTravels #FordTourneoCustom #8SeaterTransfer #GroupAirportTransfer #ManchesterAirport #UKMinibus',
    aliases: ['tourneo', 'ford tourneo', 'tourneo custom', 'ford tourneo custom', '8 seater', 'minibus'],
  },
  {
    id: 'mercedes-vito',
    name: 'Mercedes Vito',
    category: 'Van',
    passengers: 8,
    suitcases: 8,
    handLuggage: 8,
    tagline: 'Executive VIP 8-Seater Van',
    idealFor: 'VIP airport meet & greet, corporate teams & luxury UK group transfers',
    sampleCaption:
      'Arrive in executive style with our Mercedes Vito 8-seater fleet. Dedicated flight tracking, professional uniformed drivers, and seamless Manchester Airport & nationwide UK transfers.',
    sampleHashtags:
      '#CitywideTravels #MercedesVito #VIPTransfer #ManchesterAirport #ExecutiveMPV #UKChauffeur #CWTravels93',
    aliases: ['vito', 'mercedes vito', 'merc vito', 'mercedes', 'vip van'],
  },
];

export const INITIAL_FB_GROUPS: FbGroup[] = [
  {
    id: 'grp-mcr-airport-tips',
    name: 'Manchester Airport Travel & Transfer Community',
    url: 'https://facebook.com/groups/manchester-airport-travel-community',
    region: 'Manchester Airport',
    membersLabel: '42.5K members',
    isActive: true,
    priority: 'Core Daily',
    notes: 'High-engagement holidaymakers seeking Terminal 1/2/3 transfers',
  },
  {
    id: 'grp-greater-mcr-biz',
    name: 'Greater Manchester Business & Local Services',
    url: 'https://facebook.com/groups/greater-manchester-business-services',
    region: 'Greater Manchester',
    membersLabel: '28.1K members',
    isActive: true,
    priority: 'Core Daily',
    notes: 'Ideal for executive saloon & corporate travel promotions',
  },
  {
    id: 'grp-cheshire-expats',
    name: 'Cheshire, Altrincham & Wilmslow Recommendations',
    url: 'https://facebook.com/groups/cheshire-local-recommendations',
    region: 'Cheshire & South Manchester',
    membersLabel: '35.8K members',
    isActive: true,
    priority: 'Core Daily',
    notes: 'Strong conversion for Mercedes Vito & Estate airport pickups',
  },
  {
    id: 'grp-uk-airport-runs',
    name: 'UK Airport Runs & Long Distance Transfers',
    url: 'https://facebook.com/groups/uk-airport-runs-transfers',
    region: 'Nationwide UK',
    membersLabel: '19.4K members',
    isActive: true,
    priority: 'Core Daily',
    notes: 'Great for inter-city routes: Heathrow, Liverpool, Leeds, Birmingham',
  },
  {
    id: 'grp-mcr-students-intl',
    name: 'Manchester International Students & Arrivals Hub',
    url: 'https://facebook.com/groups/manchester-international-arrivals',
    region: 'Manchester City & Universities',
    membersLabel: '24.0K members',
    isActive: true,
    priority: 'Core Daily',
    notes: 'High demand for Saloon & Estate airport pickups',
  },
  {
    id: 'grp-mcr-hotels-nightlife',
    name: 'Manchester City Centre Hotels & Airport Rides',
    url: 'https://facebook.com/groups/manchester-hotels-airport-rides',
    region: 'Manchester City Centre',
    membersLabel: '18.2K members',
    isActive: true,
    priority: 'Secondary',
    notes: 'Great for Dakota Hotel & City Centre late-night pickups',
  },
];

export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOffsetDateISO(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return formatDateISO(d);
}

/**
 * Computes how many of the 16 daily slots (4 Rounds x 4 Channels) are completed for a date.
 * - For each channel (X, TikTok, Meta, FB Groups): counts up to 4 completed rounds per day.
 * - For FB Groups: multiple groups posted in the same round count as 1 round slot (while still
 *   preserving the exact individual FB Group posts count for reporting).
 */
export function computeDailyRoundProgress(dayPosts: SocialPost[]) {
  const posted = dayPosts.filter((p) => p.status === 'Posted');

  // Build 4x4 completion grid
  const matrix: Record<PostingRound, Record<Platform, SocialPost[]>> = {
    1: { X: [], TikTok: [], Meta: [], 'Facebook Group': [] },
    2: { X: [], TikTok: [], Meta: [], 'Facebook Group': [] },
    3: { X: [], TikTok: [], Meta: [], 'Facebook Group': [] },
    4: { X: [], TikTok: [], Meta: [], 'Facebook Group': [] },
  };

  // Track un-rounded posts and assign them sequentially to rounds 1..4 per channel
  const fallbackRoundCounter: Record<Platform, number> = {
    X: 1,
    TikTok: 1,
    Meta: 1,
    'Facebook Group': 1,
  };

  for (const post of posted) {
    let r = post.round;
    if (!r) {
      r = Math.min(4, fallbackRoundCounter[post.platform]) as PostingRound;
      if (post.platform !== 'Facebook Group') {
        fallbackRoundCounter[post.platform] = Math.min(4, r + 1);
      }
    }
    matrix[r][post.platform].push(post);
  }

  let completedSlots = 0;
  let completedRounds = 0;
  const channelCounts: Record<Platform, number> = {
    X: 0,
    TikTok: 0,
    Meta: 0,
    'Facebook Group': 0,
  };

  for (const r of [1, 2, 3, 4] as PostingRound[]) {
    let roundDoneCount = 0;
    for (const ch of ['X', 'TikTok', 'Meta', 'Facebook Group'] as Platform[]) {
      if (matrix[r][ch].length > 0) {
        completedSlots += 1;
        channelCounts[ch] += 1;
        roundDoneCount += 1;
      }
    }
    if (roundDoneCount === 4) completedRounds += 1;
  }

  const totalIndividualPosts = posted.length;
  const totalFbGroupsPosted = posted.filter((p) => p.platform === 'Facebook Group').length;
  const nextRound = ([1, 2, 3, 4] as PostingRound[]).find(
    (r) =>
      matrix[r].X.length === 0 ||
      matrix[r].TikTok.length === 0 ||
      matrix[r].Meta.length === 0 ||
      matrix[r]['Facebook Group'].length === 0
  ) || 4;

  return {
    matrix,
    completedSlots,
    targetSlots: DAILY_SLOT_TARGET,
    remainingSlots: Math.max(0, DAILY_SLOT_TARGET - completedSlots),
    completionPct: Math.min(100, Math.round((completedSlots / DAILY_SLOT_TARGET) * 100)),
    completedRounds,
    nextRound,
    channelCounts,
    totalIndividualPosts,
    totalFbGroupsPosted,
  };
}

const REAL_TODAY_CAPTION =
  "Late-night vibes with Citywide Travels! Enjoying some relaxing Arabic music while heading towards Manchester Airport for another late-night passenger pickup. ✈️🌙 Day or night, we're always on the move to make sure your journey is smooth, comfortable and hassle-free.";

const REAL_TODAY_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #CWTravels93 #DakotaHotelManchester #AirportTransfersUK #ToyotaCorolla';

const REAL_TODAY_IMAGE = '/posts/dakota-corolla-night.jpg';

const REAL_R2_CAPTION =
  'Bradford ➡️ Manchester Airport – Terminal 2. Another passenger safely delivered to the airport, right on their way to their next destination. 🚗💙 Thank you for choosing Citywide Travels. We appreciate every booking and every customer! Citywide Travels – Your Airport Journey Sorted!';

const REAL_R2_HASHTAGS =
  '#CitywideTravels #Bradford #ManchesterAirport #Terminal2 #AirportTransfers #SafeJourney #PreBookedTravel';

const REAL_R2_IMAGE = '/posts/bradford-terminal2-corolla.jpg';

export function createRound2BradfordPosts(date = '2026-12-28'): SocialPost[] {
  return [
    {
      id: 'real-r2-tiktok',
      date,
      round: 2,
      platform: 'TikTok',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:40:00.000Z`,
      updatedAt: `${date}T12:40:00.000Z`,
    },
    {
      id: 'real-r2-x',
      date,
      round: 2,
      platform: 'X',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:42:00.000Z`,
      updatedAt: `${date}T12:42:00.000Z`,
    },
    {
      id: 'real-r2-meta',
      date,
      round: 2,
      platform: 'Meta',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:45:00.000Z`,
      updatedAt: `${date}T12:45:00.000Z`,
    },
    {
      id: 'real-r2-fbg-1',
      date,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:46:00.000Z`,
      updatedAt: `${date}T12:46:00.000Z`,
    },
    {
      id: 'real-r2-fbg-2',
      date,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:47:00.000Z`,
      updatedAt: `${date}T12:47:00.000Z`,
    },
    {
      id: 'real-r2-fbg-3',
      date,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:48:00.000Z`,
      updatedAt: `${date}T12:48:00.000Z`,
    },
    {
      id: 'real-r2-fbg-4',
      date,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:49:00.000Z`,
      updatedAt: `${date}T12:49:00.000Z`,
    },
    {
      id: 'real-r2-fbg-5',
      date,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Bradford → Manchester Airport – Terminal 2',
      caption: REAL_R2_CAPTION,
      hashtags: REAL_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      imageUrl: REAL_R2_IMAGE,
      status: 'Posted',
      createdAt: `${date}T12:50:00.000Z`,
      updatedAt: `${date}T12:50:00.000Z`,
    },
  ];
}

const REAL_R3_CAPTION =
  'Night-shift airport transfers in full swing! Our executive Mercedes Vito is ready at Manchester Airport Terminal 2 for smooth, fixed-fare VIP pickups across Manchester, Cheshire & the UK. Book 24/7 at CitywideTravels.co.uk ✈️🌙';

const REAL_R3_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #MercedesVito #CWTravels93 #NightTransfers #VIPAirportTransfer #UKTransfers';

export function createRound3NightPosts(date = '2026-12-28'): SocialPost[] {
  return [
    {
      id: 'real-r3-x',
      date,
      round: 3,
      platform: 'X',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${date}T20:05:00.000Z`,
      updatedAt: `${date}T20:05:00.000Z`,
    },
    {
      id: 'real-r3-tiktok',
      date,
      round: 3,
      platform: 'TikTok',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${date}T20:06:00.000Z`,
      updatedAt: `${date}T20:06:00.000Z`,
    },
    {
      id: 'real-r3-meta',
      date,
      round: 3,
      platform: 'Meta',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${date}T20:07:00.000Z`,
      updatedAt: `${date}T20:07:00.000Z`,
    },
    {
      id: 'real-r3-fbg-1',
      date,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${date}T20:08:00.000Z`,
      updatedAt: `${date}T20:08:00.000Z`,
    },
    {
      id: 'real-r3-fbg-2',
      date,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${date}T20:09:00.000Z`,
      updatedAt: `${date}T20:09:00.000Z`,
    },
    {
      id: 'real-r3-fbg-3',
      date,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${date}T20:10:00.000Z`,
      updatedAt: `${date}T20:10:00.000Z`,
    },
    {
      id: 'real-r3-fbg-4',
      date,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${date}T20:11:00.000Z`,
      updatedAt: `${date}T20:11:00.000Z`,
    },
    {
      id: 'real-r3-fbg-5',
      date,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Manchester City Centre Hotels & Airport Rides',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Cheshire & City Centre',
      caption: REAL_R3_CAPTION,
      hashtags: REAL_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-hotels-airport-rides',
      status: 'Posted',
      createdAt: `${date}T20:12:00.000Z`,
      updatedAt: `${date}T20:12:00.000Z`,
    },
  ];
}

const REAL_R4_CAPTION =
  'Landing late at Manchester Airport tonight? ✈️🌙 Travel straight home in executive comfort with Citywide Travels. Our immaculate saloon fleet operates 24/7 with live flight tracking, fixed transparent UK fares, and professional drivers. Book now: CitywideTravels.co.uk 📞 07958 445690';

const REAL_R4_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #AirportTransfersUK #ExecutiveSaloon #UKTransfers #LateNightTravel #CWTravels93';

export function createRound4LateNightPosts(date = '2026-12-28'): SocialPost[] {
  return [
    {
      id: 'real-r4-x',
      date,
      round: 4,
      platform: 'X',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${date}T22:10:00.000Z`,
      updatedAt: `${date}T22:10:00.000Z`,
    },
    {
      id: 'real-r4-tiktok',
      date,
      round: 4,
      platform: 'TikTok',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${date}T22:11:00.000Z`,
      updatedAt: `${date}T22:11:00.000Z`,
    },
    {
      id: 'real-r4-meta',
      date,
      round: 4,
      platform: 'Meta',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${date}T22:12:00.000Z`,
      updatedAt: `${date}T22:12:00.000Z`,
    },
    {
      id: 'real-r4-fbg-1',
      date,
      round: 4,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${date}T22:13:00.000Z`,
      updatedAt: `${date}T22:13:00.000Z`,
    },
    {
      id: 'real-r4-fbg-2',
      date,
      round: 4,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${date}T22:14:00.000Z`,
      updatedAt: `${date}T22:14:00.000Z`,
    },
    {
      id: 'real-r4-fbg-3',
      date,
      round: 4,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${date}T22:15:00.000Z`,
      updatedAt: `${date}T22:15:00.000Z`,
    },
    {
      id: 'real-r4-fbg-4',
      date,
      round: 4,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${date}T22:16:00.000Z`,
      updatedAt: `${date}T22:16:00.000Z`,
    },
    {
      id: 'real-r4-fbg-5',
      date,
      round: 4,
      platform: 'Facebook Group',
      groupName: 'Manchester City Centre Hotels & Airport Rides',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester Airport → Manchester City Centre & UK',
      caption: REAL_R4_CAPTION,
      hashtags: REAL_R4_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-hotels-airport-rides',
      status: 'Posted',
      createdAt: `${date}T22:17:00.000Z`,
      updatedAt: `${date}T22:17:00.000Z`,
    },
  ];
}

const DEC29_R1_CAPTION =
  'Fresh morning airport runs across Manchester & the UK! Travel stress-free with Citywide Travels — 24/7 flight monitoring, punctual uniformed drivers, and fixed transparent fares to Manchester Airport. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️';

const DEC29_R1_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #CWTravels93 #AirportTransfersUK #MorningTransfers #UKTransfers';

export function createDec29Round1Posts(): SocialPost[] {
  const dec29 = '2026-12-29';
  return [
    {
      id: 'real-2026-12-29-r1-x',
      date: dec29,
      round: 1,
      platform: 'X',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec29}T11:10:00.000Z`,
      updatedAt: `${dec29}T11:10:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-meta',
      date: dec29,
      round: 1,
      platform: 'Meta',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec29}T11:12:00.000Z`,
      updatedAt: `${dec29}T11:12:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-tiktok',
      date: dec29,
      round: 1,
      platform: 'TikTok',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec29}T11:14:00.000Z`,
      updatedAt: `${dec29}T11:14:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-fbg-1',
      date: dec29,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec29}T11:15:00.000Z`,
      updatedAt: `${dec29}T11:15:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-fbg-2',
      date: dec29,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec29}T11:16:00.000Z`,
      updatedAt: `${dec29}T11:16:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-fbg-3',
      date: dec29,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec29}T11:17:00.000Z`,
      updatedAt: `${dec29}T11:17:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-fbg-4',
      date: dec29,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec29}T11:18:00.000Z`,
      updatedAt: `${dec29}T11:18:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r1-fbg-5',
      date: dec29,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC29_R1_CAPTION,
      hashtags: DEC29_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${dec29}T11:19:00.000Z`,
      updatedAt: `${dec29}T11:19:00.000Z`,
    },
  ];
}

const DEC29_R2_CAPTION =
  'Midday airport transfers rolling smoothly across Manchester & the UK! Whether you are heading to Manchester Airport Terminal 1, 2 or 3, our executive Mercedes Vito & saloon fleet delivers punctual, fixed-fare comfort 24/7. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️🚐';

const DEC29_R2_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #MercedesVito #CWTravels93 #MiddayTransfers #AirportTransfersUK #UKTransfers';

export function createDec29Round2Posts(): SocialPost[] {
  const dec29 = '2026-12-29';
  return [
    {
      id: 'real-2026-12-29-r2-x',
      date: dec29,
      round: 2,
      platform: 'X',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec29}T14:50:00.000Z`,
      updatedAt: `${dec29}T14:50:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-tiktok',
      date: dec29,
      round: 2,
      platform: 'TikTok',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec29}T14:51:00.000Z`,
      updatedAt: `${dec29}T14:51:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-meta',
      date: dec29,
      round: 2,
      platform: 'Meta',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec29}T14:52:00.000Z`,
      updatedAt: `${dec29}T14:52:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-fbg-1',
      date: dec29,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec29}T14:53:00.000Z`,
      updatedAt: `${dec29}T14:53:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-fbg-2',
      date: dec29,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec29}T14:54:00.000Z`,
      updatedAt: `${dec29}T14:54:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-fbg-3',
      date: dec29,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec29}T14:55:00.000Z`,
      updatedAt: `${dec29}T14:55:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-fbg-4',
      date: dec29,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec29}T14:56:00.000Z`,
      updatedAt: `${dec29}T14:56:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r2-fbg-5',
      date: dec29,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester & Cheshire',
      caption: DEC29_R2_CAPTION,
      hashtags: DEC29_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${dec29}T14:57:00.000Z`,
      updatedAt: `${dec29}T14:57:00.000Z`,
    },
  ];
}

const DEC29_R3_CAPTION =
  'Night-shift airport transfers live across Manchester & the UK! Our spacious Skoda Superb Estate is on the road tonight for smooth, fixed-fare Manchester Airport pickups & long-distance runs with extra luggage room. Book 24/7: CitywideTravels.co.uk 📞 07958 445690 ✈️🌙';

const DEC29_R3_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #SkodaSuperbEstate #CWTravels93 #NightTransfers #AirportTransfersUK #UKTransfers';

export function createDec29Round3Posts(): SocialPost[] {
  const dec29 = '2026-12-29';
  return [
    {
      id: 'real-2026-12-29-r3-x',
      date: dec29,
      round: 3,
      platform: 'X',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec29}T21:25:00.000Z`,
      updatedAt: `${dec29}T21:25:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-tiktok',
      date: dec29,
      round: 3,
      platform: 'TikTok',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec29}T21:26:00.000Z`,
      updatedAt: `${dec29}T21:26:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-meta',
      date: dec29,
      round: 3,
      platform: 'Meta',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec29}T21:27:00.000Z`,
      updatedAt: `${dec29}T21:27:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-fbg-1',
      date: dec29,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec29}T21:28:00.000Z`,
      updatedAt: `${dec29}T21:28:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-fbg-2',
      date: dec29,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec29}T21:29:00.000Z`,
      updatedAt: `${dec29}T21:29:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-fbg-3',
      date: dec29,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec29}T21:30:00.000Z`,
      updatedAt: `${dec29}T21:30:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-fbg-4',
      date: dec29,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec29}T21:31:00.000Z`,
      updatedAt: `${dec29}T21:31:00.000Z`,
    },
    {
      id: 'real-2026-12-29-r3-fbg-5',
      date: dec29,
      round: 3,
      platform: 'Facebook Group',
      groupName: 'Manchester City Centre Hotels & Airport Rides',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Leeds & UK',
      caption: DEC29_R3_CAPTION,
      hashtags: DEC29_R3_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-hotels-airport-rides',
      status: 'Posted',
      createdAt: `${dec29}T21:32:00.000Z`,
      updatedAt: `${dec29}T21:32:00.000Z`,
    },
  ];
}

const DEC30_R1_CAPTION =
  'Good morning Manchester! Starting the day with punctual, executive airport transfers in our VW Passat saloon. Live flight tracking, fixed UK fares & 24/7 door-to-door reliability to Manchester Airport. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️🚗';

const DEC30_R1_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #VWPassat #CWTravels93 #MorningTransfers #AirportTransfersUK #ExecutiveTravel';

export function createDec30Round1Posts(): SocialPost[] {
  const dec30 = '2026-12-30';
  return [
    {
      id: 'real-2026-12-30-r1-x',
      date: dec30,
      round: 1,
      platform: 'X',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec30}T11:00:00.000Z`,
      updatedAt: `${dec30}T11:00:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-tiktok',
      date: dec30,
      round: 1,
      platform: 'TikTok',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec30}T11:01:00.000Z`,
      updatedAt: `${dec30}T11:01:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-meta',
      date: dec30,
      round: 1,
      platform: 'Meta',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec30}T11:02:00.000Z`,
      updatedAt: `${dec30}T11:02:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-fbg-1',
      date: dec30,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec30}T11:03:00.000Z`,
      updatedAt: `${dec30}T11:03:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-fbg-2',
      date: dec30,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec30}T11:04:00.000Z`,
      updatedAt: `${dec30}T11:04:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-fbg-3',
      date: dec30,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec30}T11:05:00.000Z`,
      updatedAt: `${dec30}T11:05:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-fbg-4',
      date: dec30,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec30}T11:06:00.000Z`,
      updatedAt: `${dec30}T11:06:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r1-fbg-5',
      date: dec30,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: DEC30_R1_CAPTION,
      hashtags: DEC30_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${dec30}T11:07:00.000Z`,
      updatedAt: `${dec30}T11:07:00.000Z`,
    },
  ];
}

const DEC30_R2_CAPTION =
  'Midday group & family airport runs in full swing! Travelling with up to 8 passengers & full holiday luggage? Our spacious Ford Tourneo Custom keeps everyone together with fixed transparent UK fares from Manchester Airport. Book 24/7: CitywideTravels.co.uk 📞 07958 445690 ✈️🚐';

const DEC30_R2_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #FordTourneoCustom #8SeaterTransfer #CWTravels93 #MiddayTransfers #UKAirportTransfers';

export function createDec30Round2Posts(): SocialPost[] {
  const dec30 = '2026-12-30';
  return [
    {
      id: 'real-2026-12-30-r2-x',
      date: dec30,
      round: 2,
      platform: 'X',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec30}T14:45:00.000Z`,
      updatedAt: `${dec30}T14:45:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-tiktok',
      date: dec30,
      round: 2,
      platform: 'TikTok',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec30}T14:46:00.000Z`,
      updatedAt: `${dec30}T14:46:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-meta',
      date: dec30,
      round: 2,
      platform: 'Meta',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec30}T14:47:00.000Z`,
      updatedAt: `${dec30}T14:47:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-fbg-1',
      date: dec30,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec30}T14:48:00.000Z`,
      updatedAt: `${dec30}T14:48:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-fbg-2',
      date: dec30,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec30}T14:49:00.000Z`,
      updatedAt: `${dec30}T14:49:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-fbg-3',
      date: dec30,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec30}T14:50:00.000Z`,
      updatedAt: `${dec30}T14:50:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-fbg-4',
      date: dec30,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec30}T14:51:00.000Z`,
      updatedAt: `${dec30}T14:51:00.000Z`,
    },
    {
      id: 'real-2026-12-30-r2-fbg-5',
      date: dec30,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Liverpool & UK',
      caption: DEC30_R2_CAPTION,
      hashtags: DEC30_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${dec30}T14:52:00.000Z`,
      updatedAt: `${dec30}T14:52:00.000Z`,
    },
  ];
}

const DEC31_R1_CAPTION =
  'New Year’s Eve airport transfers underway 24/7 with Citywide Travels! Travel smoothly to and from Manchester Airport in our immaculate Skoda Octavia saloon — live flight tracking, fixed transparent UK fares, and punctual drivers day & night. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️🚗';

const DEC31_R1_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #SkodaOctavia #CWTravels93 #AirportTransfersUK #UKTransfers #247Transfers';

export function createDec31Round1Posts(): SocialPost[] {
  const dec31 = '2026-12-31';
  return [
    {
      id: 'real-2026-12-31-r1-x',
      date: dec31,
      round: 1,
      platform: 'X',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec31}T03:30:00.000Z`,
      updatedAt: `${dec31}T03:30:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-tiktok',
      date: dec31,
      round: 1,
      platform: 'TikTok',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec31}T03:31:00.000Z`,
      updatedAt: `${dec31}T03:31:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-meta',
      date: dec31,
      round: 1,
      platform: 'Meta',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec31}T03:32:00.000Z`,
      updatedAt: `${dec31}T03:32:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-fbg-1',
      date: dec31,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec31}T03:33:00.000Z`,
      updatedAt: `${dec31}T03:33:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-fbg-2',
      date: dec31,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec31}T03:34:00.000Z`,
      updatedAt: `${dec31}T03:34:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-fbg-3',
      date: dec31,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec31}T03:35:00.000Z`,
      updatedAt: `${dec31}T03:35:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-fbg-4',
      date: dec31,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec31}T03:36:00.000Z`,
      updatedAt: `${dec31}T03:36:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r1-fbg-5',
      date: dec31,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Sheffield & UK',
      caption: DEC31_R1_CAPTION,
      hashtags: DEC31_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${dec31}T03:37:00.000Z`,
      updatedAt: `${dec31}T03:37:00.000Z`,
    },
  ];
}

const DEC31_R2_CAPTION =
  'Extra luggage for New Year’s Eve flights? No problem! Our spacious VW Passat Estate delivers smooth, fixed-fare transfers across Manchester Airport Terminals 1, 2 & 3, Cheshire & the UK — 24/7 with live flight monitoring. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️🧳';

const DEC31_R2_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #VWPassatEstate #CWTravels93 #AirportTransfersUK #CheshireTransfers #FamilyAirportTransfer';

export function createDec31Round2Posts(): SocialPost[] {
  const dec31 = '2026-12-31';
  return [
    {
      id: 'real-2026-12-31-r2-x',
      date: dec31,
      round: 2,
      platform: 'X',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec31}T19:05:00.000Z`,
      updatedAt: `${dec31}T19:05:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-tiktok',
      date: dec31,
      round: 2,
      platform: 'TikTok',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec31}T19:06:00.000Z`,
      updatedAt: `${dec31}T19:06:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-meta',
      date: dec31,
      round: 2,
      platform: 'Meta',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec31}T19:07:00.000Z`,
      updatedAt: `${dec31}T19:07:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-fbg-1',
      date: dec31,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec31}T19:08:00.000Z`,
      updatedAt: `${dec31}T19:08:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-fbg-2',
      date: dec31,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${dec31}T19:09:00.000Z`,
      updatedAt: `${dec31}T19:09:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-fbg-3',
      date: dec31,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${dec31}T19:10:00.000Z`,
      updatedAt: `${dec31}T19:10:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-fbg-4',
      date: dec31,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${dec31}T19:11:00.000Z`,
      updatedAt: `${dec31}T19:11:00.000Z`,
    },
    {
      id: 'real-2026-12-31-r2-fbg-5',
      date: dec31,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Manchester Airport – Terminal 1 & 2 → Cheshire & Greater Manchester',
      caption: DEC31_R2_CAPTION,
      hashtags: DEC31_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${dec31}T19:12:00.000Z`,
      updatedAt: `${dec31}T19:12:00.000Z`,
    },
  ];
}

const JAN01_R1_CAPTION =
  'Happy New Year 2027 from Citywide Travels! Starting the year strong with 24/7 VIP & family airport transfers to Manchester Airport in our executive Mercedes Vito 8-seater fleet. Fixed transparent UK fares & live flight monitoring. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️🎉';

const JAN01_R1_HASHTAGS =
  '#CitywideTravels #HappyNewYear2027 #ManchesterAirport #MercedesVito #CWTravels93 #AirportTransfersUK #VIPTransfer';

export function createJan01Round1Posts(): SocialPost[] {
  const jan01 = '2027-01-01';
  return [
    {
      id: 'real-2027-01-01-r1-x',
      date: jan01,
      round: 1,
      platform: 'X',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${jan01}T14:25:00.000Z`,
      updatedAt: `${jan01}T14:25:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-tiktok',
      date: jan01,
      round: 1,
      platform: 'TikTok',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${jan01}T14:26:00.000Z`,
      updatedAt: `${jan01}T14:26:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-meta',
      date: jan01,
      round: 1,
      platform: 'Meta',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${jan01}T14:27:00.000Z`,
      updatedAt: `${jan01}T14:27:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-fbg-1',
      date: jan01,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${jan01}T14:28:00.000Z`,
      updatedAt: `${jan01}T14:28:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-fbg-2',
      date: jan01,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${jan01}T14:29:00.000Z`,
      updatedAt: `${jan01}T14:29:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-fbg-3',
      date: jan01,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${jan01}T14:30:00.000Z`,
      updatedAt: `${jan01}T14:30:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-fbg-4',
      date: jan01,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${jan01}T14:31:00.000Z`,
      updatedAt: `${jan01}T14:31:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r1-fbg-5',
      date: jan01,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport → Manchester City Centre, Cheshire & UK',
      caption: JAN01_R1_CAPTION,
      hashtags: JAN01_R1_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      status: 'Posted',
      createdAt: `${jan01}T14:32:00.000Z`,
      updatedAt: `${jan01}T14:32:00.000Z`,
    },
  ];
}

const JAN01_R2_CAPTION =
  'New Year’s Day airport pickups & drop-offs running smoothly across Manchester & the UK! Travel comfortably in our hybrid Toyota Corolla saloon with live flight tracking, fixed transparent fares, and 24/7 punctual service. Book now: CitywideTravels.co.uk 📞 07958 445690 ✈️🚗';

const JAN01_R2_HASHTAGS =
  '#CitywideTravels #ManchesterAirport #ToyotaCorolla #CWTravels93 #AirportTransfersUK #NewYearsDay2027 #UKTransfers';

export function createJan01Round2Posts(): SocialPost[] {
  const jan01 = '2027-01-01';
  return [
    {
      id: 'real-2027-01-01-r2-x',
      date: jan01,
      round: 2,
      platform: 'X',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${jan01}T20:00:00.000Z`,
      updatedAt: `${jan01}T20:00:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-tiktok',
      date: jan01,
      round: 2,
      platform: 'TikTok',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${jan01}T20:01:00.000Z`,
      updatedAt: `${jan01}T20:01:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-meta',
      date: jan01,
      round: 2,
      platform: 'Meta',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${jan01}T20:02:00.000Z`,
      updatedAt: `${jan01}T20:02:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-fbg-1',
      date: jan01,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${jan01}T20:03:00.000Z`,
      updatedAt: `${jan01}T20:03:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-fbg-2',
      date: jan01,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      status: 'Posted',
      createdAt: `${jan01}T20:04:00.000Z`,
      updatedAt: `${jan01}T20:04:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-fbg-3',
      date: jan01,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      status: 'Posted',
      createdAt: `${jan01}T20:05:00.000Z`,
      updatedAt: `${jan01}T20:05:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-fbg-4',
      date: jan01,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      status: 'Posted',
      createdAt: `${jan01}T20:06:00.000Z`,
      updatedAt: `${jan01}T20:06:00.000Z`,
    },
    {
      id: 'real-2027-01-01-r2-fbg-5',
      date: jan01,
      round: 2,
      platform: 'Facebook Group',
      groupName: 'Manchester City Centre Hotels & Airport Rides',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Manchester Airport – Terminal 2 → Greater Manchester, Leeds & UK',
      caption: JAN01_R2_CAPTION,
      hashtags: JAN01_R2_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-hotels-airport-rides',
      status: 'Posted',
      createdAt: `${jan01}T20:07:00.000Z`,
      updatedAt: `${jan01}T20:07:00.000Z`,
    },
  ];
}

export function createInitialPosts(): SocialPost[] {
  // Pin completed past operational days to their real calendar dates so every new day
  // after midnight (12:00 AM) starts cleanly at 0 / 16 while preserving all prior history.
  const dec28 = '2026-12-28';
  const dec27 = '2026-12-27';
  const dec26 = '2026-12-26';

  return [
    // ===== 2027-01-01 ROUND 2 — X, TIKTOK, META & 5 FB GROUPS (8/16) =====
    ...createJan01Round2Posts(),

    // ===== 2027-01-01 ROUND 1 — X, TIKTOK, META & 5 FB GROUPS (4/16) =====
    ...createJan01Round1Posts(),

    // ===== 2026-12-31 ROUND 2 (MIDDAY) — X, TIKTOK, META & 5 FB GROUPS (8/16) =====
    ...createDec31Round2Posts(),

    // ===== 2026-12-31 ROUND 1 (MORNING) — X, TIKTOK, META & 5 FB GROUPS (4/16) =====
    ...createDec31Round1Posts(),

    // ===== 2026-12-30 ROUND 2 (MIDDAY) — X, TIKTOK, META & 5 FB GROUPS (8/16) =====
    ...createDec30Round2Posts(),

    // ===== 2026-12-30 ROUND 1 (MORNING) — X, TIKTOK, META & 5 FB GROUPS (4/16) =====
    ...createDec30Round1Posts(),

    // ===== 2026-12-29 ROUND 3 (NIGHT) — X, TIKTOK, META & 5 FB GROUPS (12/16) =====
    ...createDec29Round3Posts(),

    // ===== 2026-12-29 ROUND 2 (MIDDAY) — X, TIKTOK, META & 5 FB GROUPS (8/16) =====
    ...createDec29Round2Posts(),

    // ===== 2026-12-29 ROUND 1 (MORNING) — X, META, TIKTOK & 5 FB GROUPS =====
    ...createDec29Round1Posts(),

    // ===== 2026-12-28 ROUND 4 (LATE NIGHT) — 16/16 TARGET COMPLETE =====
    ...createRound4LateNightPosts(dec28),

    // ===== 2026-12-28 ROUND 3 (NIGHT 20:00–23:00) — MANCHESTER AIRPORT VIP =====
    ...createRound3NightPosts(dec28),

    // ===== 2026-12-28 ROUND 2 (MIDDAY) — BRADFORD → MANCHESTER AIRPORT T2 =====
    ...createRound2BradfordPosts(dec28),

    // ===== 2026-12-28 ROUND 1 (MORNING) — DAKOTA HOTEL → MANCHESTER AIRPORT =====
    {
      id: 'real-r1-x',
      date: dec28,
      round: 1,
      platform: 'X',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://x.com/CWTravels93',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:15:00.000Z`,
      updatedAt: `${dec28}T09:15:00.000Z`,
    },
    {
      id: 'real-r1-tiktok',
      date: dec28,
      round: 1,
      platform: 'TikTok',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:20:00.000Z`,
      updatedAt: `${dec28}T09:20:00.000Z`,
    },
    {
      id: 'real-r1-meta',
      date: dec28,
      round: 1,
      platform: 'Meta',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://facebook.com/citywidetravels',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:25:00.000Z`,
      updatedAt: `${dec28}T09:25:00.000Z`,
    },
    {
      id: 'real-r1-fbg-1',
      date: dec28,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:30:00.000Z`,
      updatedAt: `${dec28}T09:30:00.000Z`,
    },
    {
      id: 'real-r1-fbg-2',
      date: dec28,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Greater Manchester Business & Local Services',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://facebook.com/groups/greater-manchester-business-services',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:32:00.000Z`,
      updatedAt: `${dec28}T09:32:00.000Z`,
    },
    {
      id: 'real-r1-fbg-3',
      date: dec28,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Cheshire, Altrincham & Wilmslow Recommendations',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://facebook.com/groups/cheshire-local-recommendations',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:34:00.000Z`,
      updatedAt: `${dec28}T09:34:00.000Z`,
    },
    {
      id: 'real-r1-fbg-4',
      date: dec28,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'UK Airport Runs & Long Distance Transfers',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://facebook.com/groups/uk-airport-runs-transfers',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:36:00.000Z`,
      updatedAt: `${dec28}T09:36:00.000Z`,
    },
    {
      id: 'real-r1-fbg-5',
      date: dec28,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester International Students & Arrivals Hub',
      vehicle: 'Toyota Corolla',
      routeOrLocation: 'Dakota Hotel Manchester → Manchester Airport',
      caption: REAL_TODAY_CAPTION,
      hashtags: REAL_TODAY_HASHTAGS,
      postUrl: 'https://facebook.com/groups/manchester-international-arrivals',
      imageUrl: REAL_TODAY_IMAGE,
      status: 'Posted',
      createdAt: `${dec28}T09:38:00.000Z`,
      updatedAt: `${dec28}T09:38:00.000Z`,
    },

    // ===== 2026-12-27 HISTORICAL POSTS =====
    {
      id: 'hist-y-r1-x',
      date: dec27,
      round: 1,
      platform: 'X',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport T2 → Cheshire',
      caption: 'Early morning VIP meet-and-greet at Manchester Airport Terminal 2 in our Mercedes Vito.',
      hashtags: '#CitywideTravels #MercedesVito #ManchesterAirport #CWTravels93',
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec27}T09:00:00.000Z`,
      updatedAt: `${dec27}T09:00:00.000Z`,
    },
    {
      id: 'hist-y-r1-tt',
      date: dec27,
      round: 1,
      platform: 'TikTok',
      vehicle: 'Mercedes Vito',
      routeOrLocation: 'Manchester Airport T2 → Cheshire',
      caption: 'Step inside our spotless Mercedes Vito 8-seater before a VIP airport pickup.',
      hashtags: '#CitywideTravels #MercedesVito #ManchesterAirport',
      postUrl: 'https://www.tiktok.com/@citywidetravels',
      status: 'Posted',
      createdAt: `${dec27}T09:10:00.000Z`,
      updatedAt: `${dec27}T09:10:00.000Z`,
    },
    {
      id: 'hist-y-r1-meta',
      date: dec27,
      round: 1,
      platform: 'Meta',
      vehicle: 'Skoda Superb Estate',
      routeOrLocation: 'Manchester Airport → London Heathrow',
      caption: 'Long-distance executive transfers with extra luggage space in our Skoda Superb Estate.',
      hashtags: '#CitywideTravels #SkodaSuperbEstate #ManchesterAirport',
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec27}T13:15:00.000Z`,
      updatedAt: `${dec27}T13:15:00.000Z`,
    },
    {
      id: 'hist-y-r1-fbg',
      date: dec27,
      round: 1,
      platform: 'Facebook Group',
      groupName: 'Manchester Airport Travel & Transfer Community',
      vehicle: 'Ford Tourneo Custom',
      routeOrLocation: 'Manchester Airport → Liverpool Cruise Terminal',
      caption: 'Family 8-seater transfers with full suitcase capacity — fixed prices 24/7.',
      hashtags: '#CitywideTravels #FordTourneoCustom #ManchesterAirport',
      postUrl: 'https://facebook.com/groups/manchester-airport-travel-community',
      status: 'Posted',
      createdAt: `${dec27}T13:30:00.000Z`,
      updatedAt: `${dec27}T13:30:00.000Z`,
    },
    {
      id: 'hist-y-r2-x',
      date: dec27,
      round: 2,
      platform: 'X',
      vehicle: 'VW Passat',
      routeOrLocation: 'Manchester City Centre → Manchester Airport',
      caption: 'Punctual corporate transfers in our VW Passat executive saloon.',
      hashtags: '#CitywideTravels #VWPassat #CWTravels93',
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec27}T15:00:00.000Z`,
      updatedAt: `${dec27}T15:00:00.000Z`,
    },
    {
      id: 'hist-y-r2-meta',
      date: dec27,
      round: 2,
      platform: 'Meta',
      vehicle: 'Skoda Octavia',
      routeOrLocation: 'Leeds → Manchester Airport',
      caption: 'Direct Leeds to Manchester Airport transfers — zero parking stress.',
      hashtags: '#CitywideTravels #SkodaOctavia #ManchesterAirport',
      postUrl: 'https://facebook.com/citywidetravels',
      status: 'Posted',
      createdAt: `${dec27}T15:10:00.000Z`,
      updatedAt: `${dec27}T15:10:00.000Z`,
    },

    // ===== 2026-12-26 HISTORICAL POST =====
    {
      id: 'hist-2d-x',
      date: dec26,
      round: 1,
      platform: 'X',
      vehicle: 'VW Passat Estate',
      routeOrLocation: 'Wilmslow → Manchester Airport',
      caption: 'Extra suitcase space for family departures from Wilmslow & Cheshire.',
      hashtags: '#CitywideTravels #VWPassatEstate #CWTravels93',
      postUrl: 'https://x.com/CWTravels93',
      status: 'Posted',
      createdAt: `${dec26}T10:00:00.000Z`,
      updatedAt: `${dec26}T10:00:00.000Z`,
    },
  ];
}
