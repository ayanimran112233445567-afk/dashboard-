import { FbGroup, Platform, PostStatus, SocialPostInput } from '@/types/dashboard';
import { FLEET_VEHICLES } from './mock-data';

export interface ParsedCommandResult {
  posts: SocialPostInput[];
  detectedPlatforms: Platform[];
  detectedVehicle: string;
  detectedRoute: string;
  detectedUrl: string;
  detectedStatus: PostStatus;
  detectedHashtags: string;
  fbGroupCount: number;
  confidence: 'high' | 'medium';
}

const KNOWN_LOCATIONS = [
  'Manchester Airport Terminal 1',
  'Manchester Airport Terminal 2',
  'Manchester Airport Terminal 3',
  'Manchester Airport',
  'London Heathrow',
  'Heathrow Airport',
  'Gatwick Airport',
  'Liverpool Airport',
  'Liverpool Cruise Terminal',
  'Liverpool',
  'Manchester City Centre',
  'Manchester Piccadilly',
  'MediaCityUK',
  'Birmingham NEC',
  'Birmingham Airport',
  'Birmingham',
  'Leeds',
  'Sheffield',
  'Cheshire',
  'Wilmslow',
  'Altrincham',
  'Knutsford',
  'Lake District',
  'York',
  'Old Trafford',
  'Etihad Stadium',
  'Edinburgh',
  'London',
  'UK Transfers',
];

export function parseQuickLogCommand(
  rawText: string,
  activeDate: string,
  savedGroups: FbGroup[]
): ParsedCommandResult {
  const text = rawText.trim();
  const lower = text.toLowerCase();

  // 1. Extract URL(s)
  const urlMatch = text.match(/https?:\/\/[^\s,)]+/i);
  const detectedUrl = urlMatch ? urlMatch[0].replace(/[.,;]+$/, '') : '';

  // 2. Extract Hashtags
  const hashtagMatches = text.match(/#[a-zA-Z0-9_]+/g) || [];

  // 3. Detect Status
  let detectedStatus: PostStatus = 'Posted';
  if (/\b(draft|drafted|wip|pending|to review|prepare|prepared)\b/i.test(lower)) {
    detectedStatus = 'Draft';
  } else if (/\b(schedule|scheduled|queued|queue|upcoming|later|tomorrow)\b/i.test(lower)) {
    detectedStatus = 'Scheduled';
  } else if (/\b(posted|published|live|shared|uploaded|went live|done|sent)\b/i.test(lower)) {
    detectedStatus = 'Posted';
  }

  // 4. Detect Vehicle (match longest alias first so "VW Passat Estate" beats "VW Passat")
  let detectedVehicle = 'Mercedes Vito';
  let matchedVehicleObj = FLEET_VEHICLES[FLEET_VEHICLES.length - 1];
  let bestAliasLen = 0;

  for (const v of FLEET_VEHICLES) {
    for (const alias of [v.name.toLowerCase(), ...v.aliases]) {
      if (lower.includes(alias) && alias.length > bestAliasLen) {
        bestAliasLen = alias.length;
        detectedVehicle = v.name;
        matchedVehicleObj = v;
      }
    }
  }
  if (bestAliasLen === 0) {
    // Default generic fallback if no specific vehicle mentioned
    detectedVehicle = 'General Fleet';
  }

  // 5. Detect Route / Location
  const foundLocations: string[] = [];
  for (const loc of KNOWN_LOCATIONS) {
    if (lower.includes(loc.toLowerCase())) {
      // Avoid adding "Manchester Airport" if "Manchester Airport Terminal 2" is already added
      const alreadyCovered = foundLocations.some((existing) =>
        existing.toLowerCase().includes(loc.toLowerCase())
      );
      if (!alreadyCovered) {
        foundLocations.push(loc);
      }
    }
  }

  let detectedRoute = 'Manchester Airport & UK Transfers';
  if (foundLocations.length >= 2) {
    detectedRoute = `${foundLocations[0]} → ${foundLocations[1]}`;
  } else if (foundLocations.length === 1) {
    detectedRoute = foundLocations[0];
  } else {
    const routePattern = text.match(/(?:from|to|at|for)\s+([A-Z][a-zA-Z\s]{2,28})/);
    if (routePattern && routePattern[1]) {
      detectedRoute = routePattern[1].trim();
    }
  }

  // 6. Detect Platforms & FB Group count
  const detectedPlatforms: Platform[] = [];
  let fbGroupCount = 0;

  // Check X / Twitter
  if (
    /\b(x|twitter|tweet|@cwtravels93|cwtravels93)\b/i.test(lower) ||
    /https?:\/\/(x\.com|twitter\.com)/i.test(detectedUrl)
  ) {
    detectedPlatforms.push('X');
  }

  // Check TikTok
  if (/\b(tiktok|tik tok|reel video|tt)\b/i.test(lower) || /tiktok\.com/i.test(detectedUrl)) {
    detectedPlatforms.push('TikTok');
  }

  // Check Meta (Facebook Page / Instagram)
  if (
    /\b(meta|instagram|insta|ig|fb page|facebook page)\b/i.test(lower) ||
    /instagram\.com/i.test(detectedUrl)
  ) {
    detectedPlatforms.push('Meta');
  }

  // Check Facebook Groups (e.g., "3 fb groups", "2 facebook groups", "fb group")
  const fbGroupNumMatch = lower.match(/(\d+)\s*(?:fb|facebook)\s*groups?/i);
  if (fbGroupNumMatch) {
    fbGroupCount = Math.min(Math.max(parseInt(fbGroupNumMatch[1], 10), 1), 6);
    detectedPlatforms.push('Facebook Group');
  } else if (/\b(fb groups?|facebook groups?|community groups?)\b/i.test(lower)) {
    fbGroupCount = /\bgroups\b/i.test(lower) ? 3 : 1;
    detectedPlatforms.push('Facebook Group');
  } else if (/facebook\.com\/groups/i.test(detectedUrl)) {
    fbGroupCount = 1;
    detectedPlatforms.push('Facebook Group');
  }

  // If "all platforms" or nothing matched, default intelligently
  if (/\ball platforms\b/i.test(lower)) {
    for (const p of ['X', 'TikTok', 'Meta', 'Facebook Group'] as Platform[]) {
      if (!detectedPlatforms.includes(p)) detectedPlatforms.push(p);
    }
    if (fbGroupCount === 0) fbGroupCount = 3;
  } else if (detectedPlatforms.length === 0) {
    if (/\b(facebook|fb)\b/i.test(lower)) {
      detectedPlatforms.push('Meta');
    } else {
      detectedPlatforms.push('X');
    }
  }

  // Build clean caption and hashtags
  const cleanedCaption = text
    .replace(/https?:\/\/[^\s,)]+/gi, '')
    .replace(/\blink\s*:\s*/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const defaultHashtags =
    hashtagMatches.length > 0
      ? hashtagMatches.join(' ')
      : bestAliasLen > 0
      ? matchedVehicleObj.sampleHashtags
      : '#CitywideTravels #ManchesterAirport #UKTransfers #CWTravels93';

  // Generate SocialPostInput entries
  const posts: SocialPostInput[] = [];
  const activeGroups = savedGroups.filter((g) => g.isActive);

  for (const platform of detectedPlatforms) {
    if (platform === 'Facebook Group') {
      const count = Math.max(fbGroupCount, 1);
      for (let i = 0; i < count; i++) {
        const grp = activeGroups[i % Math.max(activeGroups.length, 1)];
        const groupName = grp ? grp.name : `Manchester Travel Community Group #${i + 1}`;
        posts.push({
          date: activeDate,
          platform: 'Facebook Group',
          groupName,
          vehicle: detectedVehicle,
          routeOrLocation: detectedRoute,
          caption:
            cleanedCaption ||
            `${detectedVehicle} transfer update for ${detectedRoute} shared to ${groupName}.`,
          hashtags: defaultHashtags,
          postUrl:
            detectedPlatforms.length === 1 && count === 1
              ? detectedUrl
              : detectedUrl && /facebook\.com\/groups/i.test(detectedUrl)
              ? detectedUrl
              : grp?.url || detectedUrl,
          status: detectedStatus,
        });
      }
    } else {
      const urlForPlatform =
        detectedUrl &&
        ((platform === 'X' && /x\.com|twitter\.com/i.test(detectedUrl)) ||
          (platform === 'TikTok' && /tiktok\.com/i.test(detectedUrl)) ||
          (platform === 'Meta' && /facebook\.com|instagram\.com/i.test(detectedUrl)) ||
          detectedPlatforms.length === 1)
          ? detectedUrl
          : detectedPlatforms[0] === platform
          ? detectedUrl
          : '';

      posts.push({
        date: activeDate,
        platform,
        vehicle: detectedVehicle,
        routeOrLocation: detectedRoute,
        caption:
          cleanedCaption ||
          `${detectedVehicle} showcase for ${detectedRoute} — Citywide Travels UK Transfers.`,
        hashtags: defaultHashtags,
        postUrl: urlForPlatform,
        status: detectedStatus,
      });
    }
  }

  return {
    posts,
    detectedPlatforms,
    detectedVehicle,
    detectedRoute,
    detectedUrl,
    detectedStatus,
    detectedHashtags: defaultHashtags,
    fbGroupCount,
    confidence: bestAliasLen > 0 || detectedPlatforms.length > 0 ? 'high' : 'medium',
  };
}
