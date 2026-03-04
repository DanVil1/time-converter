export interface TimezoneOption {
  label: string;
  value: string;       // IANA timezone identifier
  abbr: string;        // Short abbreviation (PST, ET, etc.)
  group: string;       // Grouping category
}

export interface ConversionResult {
  sourceTime: Date;
  targetTime: Date;
  sourceZone: string;
  targetZone: string;
  offset: string;
}
