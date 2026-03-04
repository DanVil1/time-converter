import { TimezoneOption } from "../types/timezone";

export const TIMEZONES: TimezoneOption[] = [
  // Americas
  { label: "Bogotá (Colombia)", value: "America/Bogota", abbr: "COT", group: "Americas" },
  { label: "Eastern Time (US)", value: "America/New_York", abbr: "ET", group: "Americas" },
  { label: "Central Time (US)", value: "America/Chicago", abbr: "CT", group: "Americas" },
  { label: "Mountain Time (US)", value: "America/Denver", abbr: "MT", group: "Americas" },
  { label: "Pacific Time (US)", value: "America/Los_Angeles", abbr: "PT", group: "Americas" },
  { label: "Alaska Time", value: "America/Anchorage", abbr: "AKT", group: "Americas" },
  { label: "Hawaii Time", value: "Pacific/Honolulu", abbr: "HT", group: "Americas" },
  { label: "Argentina", value: "America/Argentina/Buenos_Aires", abbr: "ART", group: "Americas" },
  { label: "São Paulo (Brazil)", value: "America/Sao_Paulo", abbr: "BRT", group: "Americas" },
  { label: "Mexico City", value: "America/Mexico_City", abbr: "CST", group: "Americas" },
  { label: "Lima (Peru)", value: "America/Lima", abbr: "PET", group: "Americas" },
  { label: "Santiago (Chile)", value: "America/Santiago", abbr: "CLT", group: "Americas" },
  { label: "Caracas (Venezuela)", value: "America/Caracas", abbr: "VET", group: "Americas" },
  { label: "Toronto (Canada)", value: "America/Toronto", abbr: "ET", group: "Americas" },
  { label: "Vancouver (Canada)", value: "America/Vancouver", abbr: "PT", group: "Americas" },

  // Europe
  { label: "London (UK)", value: "Europe/London", abbr: "GMT", group: "Europe" },
  { label: "Paris (France)", value: "Europe/Paris", abbr: "CET", group: "Europe" },
  { label: "Berlin (Germany)", value: "Europe/Berlin", abbr: "CET", group: "Europe" },
  { label: "Madrid (Spain)", value: "Europe/Madrid", abbr: "CET", group: "Europe" },
  { label: "Rome (Italy)", value: "Europe/Rome", abbr: "CET", group: "Europe" },
  { label: "Amsterdam", value: "Europe/Amsterdam", abbr: "CET", group: "Europe" },
  { label: "Moscow (Russia)", value: "Europe/Moscow", abbr: "MSK", group: "Europe" },
  { label: "Istanbul (Turkey)", value: "Europe/Istanbul", abbr: "TRT", group: "Europe" },

  // Asia & Pacific
  { label: "Tokyo (Japan)", value: "Asia/Tokyo", abbr: "JST", group: "Asia & Pacific" },
  { label: "Shanghai (China)", value: "Asia/Shanghai", abbr: "CST", group: "Asia & Pacific" },
  { label: "Singapore", value: "Asia/Singapore", abbr: "SGT", group: "Asia & Pacific" },
  { label: "Mumbai (India)", value: "Asia/Kolkata", abbr: "IST", group: "Asia & Pacific" },
  { label: "Dubai (UAE)", value: "Asia/Dubai", abbr: "GST", group: "Asia & Pacific" },
  { label: "Seoul (South Korea)", value: "Asia/Seoul", abbr: "KST", group: "Asia & Pacific" },
  { label: "Hong Kong", value: "Asia/Hong_Kong", abbr: "HKT", group: "Asia & Pacific" },
  { label: "Bangkok (Thailand)", value: "Asia/Bangkok", abbr: "ICT", group: "Asia & Pacific" },
  { label: "Sydney (Australia)", value: "Australia/Sydney", abbr: "AEST", group: "Asia & Pacific" },
  { label: "Auckland (NZ)", value: "Pacific/Auckland", abbr: "NZST", group: "Asia & Pacific" },

  // Africa
  { label: "Cairo (Egypt)", value: "Africa/Cairo", abbr: "EET", group: "Africa" },
  { label: "Lagos (Nigeria)", value: "Africa/Lagos", abbr: "WAT", group: "Africa" },
  { label: "Johannesburg (SA)", value: "Africa/Johannesburg", abbr: "SAST", group: "Africa" },
  { label: "Nairobi (Kenya)", value: "Africa/Nairobi", abbr: "EAT", group: "Africa" },
];

export const QUICK_ZONES = [
  { label: "PT", value: "America/Los_Angeles" },
  { label: "MT", value: "America/Denver" },
  { label: "CT", value: "America/Chicago" },
  { label: "ET", value: "America/New_York" },
  { label: "GMT", value: "Europe/London" },
  { label: "CET", value: "Europe/Paris" },
  { label: "JST", value: "Asia/Tokyo" },
];

export const DEFAULT_SOURCE_ZONE = "America/New_York";
export const DEFAULT_TARGET_ZONE = "America/Bogota";

export function getTimezoneByValue(value: string): TimezoneOption | undefined {
  return TIMEZONES.find((tz) => tz.value === value);
}

export function getGroupedTimezones(): Record<string, TimezoneOption[]> {
  return TIMEZONES.reduce(
    (groups, tz) => {
      if (!groups[tz.group]) groups[tz.group] = [];
      groups[tz.group].push(tz);
      return groups;
    },
    {} as Record<string, TimezoneOption[]>
  );
}
