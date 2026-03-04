"use client";

import { useState, useCallback, useEffect } from "react";
import { toZonedTime, fromZonedTime } from "date-fns-tz";
import { format } from "date-fns";
import { DEFAULT_SOURCE_ZONE, DEFAULT_TARGET_ZONE } from "../lib/timezones";

const STORAGE_KEY = "temporis-preferences";

interface Preferences {
  sourceZone: string;
  targetZone: string;
}

function loadPreferences(): Preferences {
  if (typeof window === "undefined") {
    return { sourceZone: DEFAULT_SOURCE_ZONE, targetZone: DEFAULT_TARGET_ZONE };
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { sourceZone: DEFAULT_SOURCE_ZONE, targetZone: DEFAULT_TARGET_ZONE };
}

function savePreferences(prefs: Preferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
}

export function useConverter() {
  const [sourceZone, setSourceZone] = useState(DEFAULT_SOURCE_ZONE);
  const [targetZone, setTargetZone] = useState(DEFAULT_TARGET_ZONE);
  const [sourceTime, setSourceTime] = useState("");
  const [sourceDate, setSourceDate] = useState("");
  const [convertedTime, setConvertedTime] = useState("");
  const [convertedDate, setConvertedDate] = useState("");
  const [convertedDay, setConvertedDay] = useState("");
  const [sourceDay, setSourceDay] = useState("");
  const [offsetLabel, setOffsetLabel] = useState("");
  const [mounted, setMounted] = useState(false);

  // Load preferences on mount
  useEffect(() => {
    const prefs = loadPreferences();
    setSourceZone(prefs.sourceZone);
    setTargetZone(prefs.targetZone);
    setMounted(true);
  }, []);

  // Set current time in the source zone on mount
  useEffect(() => {
    if (!mounted) return;
    const now = new Date();
    const zonedNow = toZonedTime(now, sourceZone);
    setSourceTime(format(zonedNow, "HH:mm"));
    setSourceDate(format(zonedNow, "yyyy-MM-dd"));
  }, [mounted, sourceZone]);

  // Perform conversion whenever inputs change
  const convert = useCallback(() => {
    if (!sourceTime || !sourceDate) return;

    try {
      // Build a date string as if it's in the source zone
      const dateTimeStr = `${sourceDate}T${sourceTime}:00`;
      // Convert from source zone to UTC
      const utcDate = fromZonedTime(dateTimeStr, sourceZone);
      // Convert from UTC to target zone
      const targetDate = toZonedTime(utcDate, targetZone);

      setConvertedTime(format(targetDate, "HH:mm"));
      setConvertedDate(format(targetDate, "MMM dd, yyyy"));
      setConvertedDay(format(targetDate, "EEEE"));

      // Source day
      const srcZoned = toZonedTime(utcDate, sourceZone);
      setSourceDay(format(srcZoned, "EEEE"));

      // Calculate offset difference
      const srcOffset = utcDate.getTime() - new Date(dateTimeStr).getTime();
      const tgtZoned = toZonedTime(utcDate, targetZone);
      const diffMs = tgtZoned.getTime() - srcZoned.getTime();
      const diffHours = diffMs / (1000 * 60 * 60);
      const sign = diffHours >= 0 ? "+" : "";
      const wholeHours = Math.trunc(diffHours);
      const minutes = Math.abs(Math.round((diffHours - wholeHours) * 60));
      const offsetStr = minutes > 0
        ? `${sign}${wholeHours}h ${minutes}m`
        : `${sign}${wholeHours}h`;
      setOffsetLabel(offsetStr);
    } catch {
      setConvertedTime("--:--");
      setConvertedDate("");
      setConvertedDay("");
      setOffsetLabel("");
    }
  }, [sourceTime, sourceDate, sourceZone, targetZone]);

  useEffect(() => {
    convert();
  }, [convert]);

  // Persist preferences
  useEffect(() => {
    if (!mounted) return;
    savePreferences({ sourceZone, targetZone });
  }, [sourceZone, targetZone, mounted]);

  const handleSwap = useCallback(() => {
    setSourceZone((prev) => {
      setTargetZone(sourceZone);
      return targetZone;
    });
  }, [sourceZone, targetZone]);

  const handleSetNow = useCallback(() => {
    const now = new Date();
    const zonedNow = toZonedTime(now, sourceZone);
    setSourceTime(format(zonedNow, "HH:mm"));
    setSourceDate(format(zonedNow, "yyyy-MM-dd"));
  }, [sourceZone]);

  return {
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
  };
}
