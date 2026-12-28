import { SocialPost } from '@/types/dashboard';
import { computeDailyRoundProgress } from './mock-data';

export const MANAGER_NAME = 'Muhammad Mudassar Tabussam';
export const COMPANY_NAME = 'Citywide Travels';
export const X_HANDLE = '@CWTravels93';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatReadableDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return `${WEEKDAYS[dateObj.getDay()]}, ${day} ${MONTHS[month - 1]} ${year}`;
}

export function generateWhatsAppReport(posts: SocialPost[], date: string): string {
  const dayPosts = posts.filter((p) => p.date === date);
  const posted = dayPosts.filter((p) => p.status === 'Posted');
  const pending = dayPosts.filter((p) => p.status !== 'Posted');
  const prog = computeDailyRoundProgress(dayPosts);

  const xPosts = posted.filter((p) => p.platform === 'X');
  const tiktokPosts = posted.filter((p) => p.platform === 'TikTok');
  const metaPosts = posted.filter((p) => p.platform === 'Meta');
  const fbGroupPosts = posted.filter((p) => p.platform === 'Facebook Group');

  const vehiclesUsed = Array.from(new Set(posted.map((p) => p.vehicle).filter(Boolean)));
  const routesCovered = Array.from(new Set(posted.map((p) => p.routeOrLocation).filter(Boolean)));

  const lines: string[] = [
    `*${COMPANY_NAME.toUpperCase()} — DAILY SOCIAL MEDIA REPORT*`,
    `📅 *Date:* ${formatReadableDate(date)}`,
    `👤 *Prepared For:* ${MANAGER_NAME}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `📊 *Daily 4×4 Target Progress:*`,
    `• Daily Slots Completed: *${prog.completedSlots} / 16* (${prog.completionPct}%)`,
    `• Full Rounds Done: *${prog.completedRounds} / 4* (Morning, Midday, Night, Late Night)`,
    `• Total Individual Posts Live: *${posted.length}*`,
    `• X (${X_HANDLE}): *${xPosts.length}* | TikTok: *${tiktokPosts.length}* | Meta (FB & IG): *${metaPosts.length}*`,
    `• Facebook Groups Posted: *${fbGroupPosts.length} groups*`,
    `• Pending / Scheduled: *${pending.length}*`,
    ``,
    `🚘 *Fleet Showcased:* ${vehiclesUsed.length > 0 ? vehiclesUsed.join(', ') : 'None logged yet'}`,
    `📍 *Routes Highlighted:* ${routesCovered.length > 0 ? routesCovered.join(' | ') : 'N/A'}`,
    ``,
    `🔗 *LIVE POST LINKS:*`,
  ];

  const mainChannelPosts = [...xPosts, ...tiktokPosts, ...metaPosts];
  if (mainChannelPosts.length === 0) {
    lines.push(`• _No main platform posts marked as Posted yet._`);
  } else {
    mainChannelPosts.forEach((p) => {
      const label = p.platform === 'X' ? `X (${X_HANDLE})` : p.platform === 'Meta' ? 'Meta (FB & IG)' : p.platform;
      lines.push(`• *${label}* — ${p.vehicle} (${p.routeOrLocation})`);
      lines.push(`  ${p.postUrl ? p.postUrl : '_Link pending_'}`);
    });
  }

  lines.push(``);
  lines.push(`👥 *FACEBOOK COMMUNITY GROUPS (${fbGroupPosts.length}):*`);
  if (fbGroupPosts.length === 0) {
    lines.push(`• _No Facebook Group posts marked as Posted yet._`);
  } else {
    fbGroupPosts.forEach((p, idx) => {
      lines.push(`${idx + 1}. *${p.groupName || 'Facebook Community Group'}* — ${p.vehicle}`);
      lines.push(`   ${p.postUrl ? p.postUrl : '_Link pending_'}`);
    });
  }

  if (pending.length > 0) {
    lines.push(``);
    lines.push(`⏳ *IN PROGRESS / SCHEDULED (${pending.length}):*`);
    pending.forEach((p) => {
      lines.push(`• [${p.status}] ${p.platform}${p.groupName ? ` (${p.groupName})` : ''} — ${p.vehicle}`);
    });
  }

  lines.push(``);
  lines.push(`_Generated via Citywide Travels Social Media Operations Dashboard_`);

  return lines.join('\n');
}

export function generateEmailReport(posts: SocialPost[], date: string): { subject: string; body: string } {
  const dayPosts = posts.filter((p) => p.date === date);
  const posted = dayPosts.filter((p) => p.status === 'Posted');
  const pending = dayPosts.filter((p) => p.status !== 'Posted');
  const vehiclesUsed = Array.from(new Set(posted.map((p) => p.vehicle).filter(Boolean)));
  const fbGroups = posted.filter((p) => p.platform === 'Facebook Group');
  const mainChannels = posted.filter((p) => p.platform !== 'Facebook Group');

  const subject = `Citywide Travels — Daily Social Media Report (${formatReadableDate(date)})`;

  const lines: string[] = [
    `Dear ${MANAGER_NAME},`,
    ``,
    `Please find below the daily social media operations summary for ${COMPANY_NAME} (Manchester Airport & UK Transfers) for ${formatReadableDate(date)}.`,
    ``,
    `EXECUTIVE OVERVIEW`,
    `--------------------------------------------------`,
    `Total Published Posts: ${posted.length}`,
    `Core Platforms Published: ${mainChannels.length}`,
    `Facebook Community Groups: ${fbGroups.length} (Daily Target: 3)`,
    `Scheduled / Draft Items: ${pending.length}`,
    `Fleet Vehicles Featured: ${vehiclesUsed.length > 0 ? vehiclesUsed.join(', ') : 'None logged'}`,
    ``,
    `PUBLISHED PLATFORM LINKS`,
    `--------------------------------------------------`,
  ];

  if (mainChannels.length === 0) {
    lines.push(`No main channel posts published yet for this date.`);
  } else {
    mainChannels.forEach((p, i) => {
      const label = p.platform === 'X' ? `X (${X_HANDLE})` : p.platform === 'Meta' ? 'Meta (Facebook & Instagram)' : p.platform;
      lines.push(`${i + 1}. ${label} | Vehicle: ${p.vehicle} | Route: ${p.routeOrLocation}`);
      lines.push(`   Live URL: ${p.postUrl || 'Pending URL'}`);
    });
  }

  lines.push(``);
  lines.push(`FACEBOOK COMMUNITY GROUPS`);
  lines.push(`--------------------------------------------------`);
  if (fbGroups.length === 0) {
    lines.push(`No Facebook Group posts published yet for this date.`);
  } else {
    fbGroups.forEach((p, i) => {
      lines.push(`${i + 1}. ${p.groupName || 'Community Group'} | Vehicle: ${p.vehicle} | Route: ${p.routeOrLocation}`);
      lines.push(`   Live URL: ${p.postUrl || 'Pending URL'}`);
    });
  }

  if (pending.length > 0) {
    lines.push(``);
    lines.push(`UPCOMING / PENDING ITEMS`);
    lines.push(`--------------------------------------------------`);
    pending.forEach((p) => {
      lines.push(`- [${p.status}] ${p.platform}${p.groupName ? ` - ${p.groupName}` : ''} (${p.vehicle})`);
    });
  }

  lines.push(``);
  lines.push(`Kind regards,`);
  lines.push(`Social Media Operations Team`);
  lines.push(`${COMPANY_NAME} — Manchester Airport & UK Transfers`);

  return { subject, body: lines.join('\n') };
}

export function exportPostsToCsv(posts: SocialPost[], filename = 'citywide-travels-social-posts.csv'): void {
  const headers = [
    'ID',
    'Date',
    'Platform',
    'FB Group Name',
    'Vehicle',
    'Route / Location',
    'Status',
    'Live Post URL',
    'Caption',
    'Hashtags',
    'Created At',
    'Updated At',
  ];

  const escapeCsv = (val: string | undefined) => {
    const str = (val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = posts.map((p) =>
    [
      escapeCsv(p.id),
      escapeCsv(p.date),
      escapeCsv(p.platform),
      escapeCsv(p.groupName || ''),
      escapeCsv(p.vehicle),
      escapeCsv(p.routeOrLocation),
      escapeCsv(p.status),
      escapeCsv(p.postUrl),
      escapeCsv(p.caption),
      escapeCsv(p.hashtags),
      escapeCsv(p.createdAt),
      escapeCsv(p.updatedAt),
    ].join(',')
  );

  // Add UTF-8 BOM so Microsoft Excel opens emojis & arrows cleanly
  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
