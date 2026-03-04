"use client";

import { TIMEZONES } from "../../lib/timezones";
import { Select } from "../ui/Select";

interface ZoneSelectorProps {
  value: string;
  onChange: (zone: string) => void;
  label: string;
}

export function ZoneSelector({ value, onChange, label }: ZoneSelectorProps) {
  const options = TIMEZONES.map((tz) => ({
    label: `${tz.abbr} — ${tz.label}`,
    value: tz.value,
    group: tz.group,
  }));

  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-neutral-500">
        {label}
      </label>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        options={options}
      />
    </div>
  );
}
