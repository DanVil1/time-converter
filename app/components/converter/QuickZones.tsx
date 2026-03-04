"use client";

import { QUICK_ZONES } from "../../lib/timezones";
import { cn } from "../../lib/utils";

interface QuickZonesProps {
  currentZone: string;
  onSelect: (zone: string) => void;
  label?: string;
}

export function QuickZones({ currentZone, onSelect, label = "Quick select" }: QuickZonesProps) {
  return (
    <div>
      <span className="mb-2 block text-xs font-medium text-neutral-500">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {QUICK_ZONES.map((zone) => (
          <button
            key={zone.value}
            onClick={() => onSelect(zone.value)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer",
              currentZone === zone.value
                ? "bg-white text-neutral-900"
                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white border border-neutral-700"
            )}
          >
            {zone.label}
          </button>
        ))}
      </div>
    </div>
  );
}
