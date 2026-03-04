"use client";

import { ArrowRightLeft, Clock, ArrowRight } from "lucide-react";
import { useConverter } from "../../hooks/useConverter";
import { getTimezoneByValue } from "../../lib/timezones";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { ZoneSelector } from "./ZoneSelector";
import { TimeInput } from "./TimeInput";
import { QuickZones } from "./QuickZones";

export function ConverterPanel() {
  const {
    sourceZone,
    setSourceZone,
    targetZone,
    setTargetZone,
    sourceTime,
    setSourceTime,
    sourceDate,
    setSourceDate,
    sourceDay,
    convertedTime,
    convertedDate,
    convertedDay,
    offsetLabel,
    handleSwap,
    handleSetNow,
    mounted,
  } = useConverter();

  if (!mounted) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-700 border-t-white" />
      </div>
    );
  }

  const sourceTz = getTimezoneByValue(sourceZone);
  const targetTz = getTimezoneByValue(targetZone);

  return (
    <div className="w-full max-w-2xl space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Temporis
        </h1>
      </div>

      {/* Source Panel */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">From</h2>
            <Button variant="ghost" onClick={handleSetNow} className="text-xs gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              Now
            </Button>
          </div>

          <ZoneSelector
            value={sourceZone}
            onChange={setSourceZone}
            label="Source timezone"
          />

          <QuickZones
            currentZone={sourceZone}
            onSelect={setSourceZone}
            label="Quick select"
          />

          <TimeInput
            time={sourceTime}
            date={sourceDate}
            onTimeChange={setSourceTime}
            onDateChange={setSourceDate}
            label="Time & Date"
          />

          {sourceDay && (
            <p className="text-xs text-neutral-500">
              {sourceDay} · {sourceTz?.abbr}
            </p>
          )}
        </div>
      </Card>

      {/* Swap Button */}
      <div className="flex items-center justify-center">
        <Button
          variant="secondary"
          onClick={handleSwap}
          className="rounded-full p-2.5"
          aria-label="Swap timezones"
        >
          <ArrowRightLeft className="h-4 w-4" />
        </Button>
      </div>

      {/* Target Panel */}
      <Card className="border-neutral-700">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-white">To</h2>

          <ZoneSelector
            value={targetZone}
            onChange={setTargetZone}
            label="Target timezone"
          />

          <QuickZones
            currentZone={targetZone}
            onSelect={setTargetZone}
            label="Quick select"
          />

          {/* Result Display */}
          <div className="rounded-lg bg-neutral-950 border border-neutral-800 px-5 py-6 text-center">
            <p className="text-5xl font-bold tracking-tight text-white tabular-nums">
              {convertedTime || "--:--"}
            </p>
            {convertedDate && (
              <p className="mt-2 text-sm text-neutral-400">
                {convertedDay} · {convertedDate}
              </p>
            )}
          </div>

          {/* Offset Badge */}
          {offsetLabel && (
            <div className="flex items-center justify-center gap-2 text-xs text-neutral-500">
              <span className="rounded-md bg-neutral-800 px-2.5 py-1 font-mono text-neutral-400">
                {sourceTz?.abbr}
              </span>
              <ArrowRight className="h-3 w-3 text-neutral-600" />
              <span className="rounded-md bg-neutral-800 px-2.5 py-1 font-mono text-neutral-400">
                {targetTz?.abbr}
              </span>
              <span className="rounded-md bg-neutral-700/50 px-2.5 py-1 font-mono text-neutral-400">
                {offsetLabel}
              </span>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
