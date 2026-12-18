import { experienceRoles } from '@/data/experience';
import { profile } from '@/lib/site';
import { skillGroups } from '@/data/skills';

/** Career-wide facts, derived from the data so they stay correct when a role is added. */
const first = experienceRoles[experienceRoles.length - 1];
const [fy, fm] = first.start.split('-').map(Number);
const now = new Date();
const months = (now.getFullYear() - fy) * 12 + (now.getMonth() + 1 - fm) + 1;

export const career = {
  years: Math.floor(months / 12),
  months,
  since: first.start,
  companies: experienceRoles.length,
  clouds: profile.cloudPlatforms.length,
  cloudNames: 'AWS, Azure, Google Cloud, DigitalOcean and Hetzner',
  tools: skillGroups.reduce((n, g) => n + g.items.length, 0),
  current: experienceRoles.find((r) => r.end === null),
};
