"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Clock, ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

interface TimePickerProps {
  value: string; // "HH:mm"
  onChange: (value: string) => void;
}

export function TimePicker({ value, onChange }: TimePickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hours, minutes] = value ? value.split(":").map(Number) : [0, 0];

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  const setHour = useCallback(
    (h: number) => {
      const clamped = ((h % 24) + 24) % 24;
      onChange(`${String(clamped).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`);
    },
    [minutes, onChange]
  );

  const setMinute = useCallback(
    (m: number) => {
      const clamped = ((m % 60) + 60) % 60;
      onChange(`${String(hours).padStart(2, "0")}:${String(clamped).padStart(2, "0")}`);
    },
    [hours, onChange]
  );

  const displayValue = value
    ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
    : "--:--";

  return (
    <div ref={containerRef} className="relative flex-1">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center justify-between rounded-lg border bg-neutral-950 px-3 py-2.5 text-sm text-white transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-neutral-600 cursor-pointer",
          open ? "border-neutral-600" : "border-neutral-800 hover:border-neutral-700"
        )}
      >
        <span className="tabular-nums">{displayValue}</span>
        <Clock className="h-3.5 w-3.5 text-neutral-500" />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 rounded-lg border border-neutral-800 bg-neutral-900 p-3 shadow-lg">
          <div className="flex items-center gap-3">
            {/* Hour Column */}
            <Column
              value={hours}
              max={23}
              onChange={setHour}
              label="Hr"
            />

            <span className="text-lg font-bold text-neutral-500 select-none pb-5">:</span>

            {/* Minute Column */}
            <Column
              value={minutes}
              max={59}
              onChange={setMinute}
              label="Min"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Scrollable Column ────────────────────────────────────────────────

interface ColumnProps {
  value: number;
  max: number;
  onChange: (val: number) => void;
  label: string;
}

function Column({ value, max, onChange, label }: ColumnProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const isUserScrolling = useRef(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Scroll the selected value into view on mount and when value changes
  useEffect(() => {
    if (isUserScrolling.current) return;
    const el = itemRefs.current.get(value);
    if (el && listRef.current) {
      // Center the selected item in the scroll container
      const container = listRef.current;
      const scrollTop = el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2;
      container.scrollTo({ top: scrollTop, behavior: "smooth" });
    }
  }, [value]);

  // Handle scroll-to-select: when user scrolls, pick the centered item
  const handleScroll = useCallback(() => {
    isUserScrolling.current = true;
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      isUserScrolling.current = false;
      if (!listRef.current) return;

      const container = listRef.current;
      const centerY = container.scrollTop + container.clientHeight / 2;

      let closestVal = value;
      let closestDist = Infinity;

      itemRefs.current.forEach((el, val) => {
        const itemCenter = el.offsetTop + el.clientHeight / 2;
        const dist = Math.abs(centerY - itemCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestVal = val;
        }
      });

      if (closestVal !== value) {
        onChange(closestVal);
      }
    }, 150);
  }, [value, onChange]);

  const increment = () => onChange(value >= max ? 0 : value + 1);
  const decrement = () => onChange(value <= 0 ? max : value - 1);

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[10px] font-medium text-neutral-600 uppercase tracking-wider">
        {label}
      </span>

      {/* Up Arrow */}
      <button
        type="button"
        onClick={decrement}
        className="flex h-6 w-10 items-center justify-center rounded text-neutral-500 hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer"
      >
        <ChevronUp className="h-3.5 w-3.5" />
      </button>

      {/* Scroll List */}
      <div
        ref={listRef}
        onScroll={handleScroll}
        className="h-[140px] w-14 overflow-y-auto rounded-lg scrollbar-thin"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#404040 transparent",
        }}
      >
        <div className="flex flex-col">
          {Array.from({ length: max + 1 }, (_, i) => (
            <button
              key={i}
              type="button"
              ref={(el) => {
                if (el) itemRefs.current.set(i, el);
                else itemRefs.current.delete(i);
              }}
              onClick={() => onChange(i)}
              className={cn(
                "flex h-9 w-full shrink-0 items-center justify-center rounded-md text-sm font-medium tabular-nums transition-colors duration-100 cursor-pointer",
                value === i
                  ? "bg-white text-neutral-900"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              )}
            >
              {String(i).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>

      {/* Down Arrow */}
      <button
        type="button"
        onClick={increment}
        className="flex h-6 w-10 items-center justify-center rounded text-neutral-500 hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer"
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
