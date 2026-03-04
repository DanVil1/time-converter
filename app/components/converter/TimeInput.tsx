"use client";

import { TimePicker } from "../ui/TimePicker";

interface TimeInputProps {
  time: string;
  date: string;
  onTimeChange: (time: string) => void;
  onDateChange: (date: string) => void;
  label: string;
}

export function TimeInput({
  time,
  date,
  onTimeChange,
  onDateChange,
  label,
}: TimeInputProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-neutral-500">
        {label}
      </label>
      <div className="flex gap-3">
        <TimePicker value={time} onChange={onTimeChange} />
        <input
          type="date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="flex-1 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2.5 text-sm text-white transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-neutral-600 hover:border-neutral-700 [color-scheme:dark]"
        />
      </div>
    </div>
  );
}
