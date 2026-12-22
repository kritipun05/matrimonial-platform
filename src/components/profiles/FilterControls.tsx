"use client";

import * as React from "react";
import { RotateCcw, ShieldCheck } from "lucide-react";
import {
  DIET_OPTIONS,
  EDUCATION_OPTIONS,
  LOCATION_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  PROFESSION_OPTIONS,
  RELIGION_OPTIONS,
  SMOKING_DRINKING_OPTIONS,
} from "@/lib/config";
import type { ProfileFilters } from "@/lib/types";
import { formatHeight } from "@/lib/utils";
import { Button, Select } from "@/components/ui";

const AGE_VALUES = Array.from({ length: 35 }, (_, i) => 18 + i);
const HEIGHT_VALUES = Array.from({ length: 11 }, (_, i) => 150 + i * 5);

export function FilterControls({
  filters,
  onChange,
  onReset,
  activeCount,
}: {
  filters: ProfileFilters;
  onChange: (patch: Partial<ProfileFilters>) => void;
  onReset: () => void;
  activeCount: number;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h2 className="font-serif text-lg font-semibold text-charcoal">
            Refine Matches
          </h2>
          <p className="text-xs text-muted">
            {activeCount > 0
              ? `${activeCount} active filter${activeCount === 1 ? "" : "s"}`
              : "Showing all verified profiles"}
          </p>
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:text-burgundy-dark cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.7} />
            Reset
          </button>
        )}
      </div>

      {/* Looking For */}
      <Select
        label="I'm looking for"
        value={filters.lookingFor}
        onChange={(e) =>
          onChange({ lookingFor: e.target.value as ProfileFilters["lookingFor"] })
        }
        options={[
          { label: "All Profiles", value: "any" },
          { label: "Bride", value: "bride" },
          { label: "Groom", value: "groom" },
        ]}
      />

      {/* Age Range */}
      <div className="space-y-1.5">
        <span className="block text-[13px] font-medium text-charcoal">
          Age Range{" "}
          <span className="font-normal text-gold-dark tabular-nums">
            ({filters.minAge}–{filters.maxAge} yrs)
          </span>
        </span>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <Select
            aria-label="Minimum age"
            value={String(filters.minAge)}
            onChange={(e) => {
              const next = Number(e.target.value);
              onChange({
                minAge: next,
                maxAge: Math.max(next, filters.maxAge),
              });
            }}
            options={AGE_VALUES.map((a) => ({ label: String(a), value: String(a) }))}
          />
          <span className="text-xs text-muted">to</span>
          <Select
            aria-label="Maximum age"
            value={String(filters.maxAge)}
            onChange={(e) => {
              const next = Number(e.target.value);
              onChange({
                maxAge: next,
                minAge: Math.min(next, filters.minAge),
              });
            }}
            options={AGE_VALUES.map((a) => ({ label: String(a), value: String(a) }))}
          />
        </div>
      </div>

      {/* Height Range */}
      <div className="space-y-1.5">
        <span className="block text-[13px] font-medium text-charcoal">
          Height{" "}
          <span className="font-normal text-gold-dark tabular-nums">
            ({formatHeight(filters.minHeightCm)}–{formatHeight(filters.maxHeightCm)})
          </span>
        </span>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <Select
            aria-label="Minimum height"
            value={String(filters.minHeightCm)}
            onChange={(e) => {
              const next = Number(e.target.value);
              onChange({
                minHeightCm: next,
                maxHeightCm: Math.max(next, filters.maxHeightCm),
              });
            }}
            options={HEIGHT_VALUES.map((cm) => ({
              label: `${formatHeight(cm)}`,
              value: String(cm),
            }))}
          />
          <span className="text-xs text-muted">to</span>
          <Select
            aria-label="Maximum height"
            value={String(filters.maxHeightCm)}
            onChange={(e) => {
              const next = Number(e.target.value);
              onChange({
                maxHeightCm: next,
                minHeightCm: Math.min(next, filters.minHeightCm),
              });
            }}
            options={HEIGHT_VALUES.map((cm) => ({
              label: `${formatHeight(cm)}`,
              value: String(cm),
            }))}
          />
        </div>
      </div>

      {/* Core Background Filters */}
      <div className="space-y-4 pt-2 border-t border-border">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
          Background &amp; Location
        </p>

        <Select
          label="Religion / Community"
          value={filters.religion}
          onChange={(e) => onChange({ religion: e.target.value })}
          options={RELIGION_OPTIONS}
        />

        <Select
          label="Location"
          value={filters.location}
          onChange={(e) => onChange({ location: e.target.value })}
          options={LOCATION_OPTIONS}
        />

        <Select
          label="Education"
          value={filters.education}
          onChange={(e) => onChange({ education: e.target.value })}
          options={EDUCATION_OPTIONS}
        />

        <Select
          label="Profession"
          value={filters.profession}
          onChange={(e) => onChange({ profession: e.target.value })}
          options={PROFESSION_OPTIONS}
        />

        <Select
          label="Marital Status"
          value={filters.maritalStatus}
          onChange={(e) => onChange({ maritalStatus: e.target.value })}
          options={MARITAL_STATUS_OPTIONS}
        />
      </div>

      {/* Lifestyle Preferences */}
      <div className="space-y-4 pt-2 border-t border-border">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
          Lifestyle Preferences
        </p>

        <Select
          label="Diet"
          value={filters.diet}
          onChange={(e) => onChange({ diet: e.target.value })}
          options={DIET_OPTIONS}
        />

        <div className="grid grid-cols-2 gap-2.5">
          <Select
            label="Smoking"
            value={filters.smoking}
            onChange={(e) => onChange({ smoking: e.target.value })}
            options={SMOKING_DRINKING_OPTIONS}
          />
          <Select
            label="Drinking"
            value={filters.drinking}
            onChange={(e) => onChange({ drinking: e.target.value })}
            options={SMOKING_DRINKING_OPTIONS}
          />
        </div>
      </div>

      {/* Verified Only Toggle */}
      <label className="flex items-center justify-between gap-3 rounded-xl border border-border bg-beige/55 px-3.5 py-3 cursor-pointer select-none hover:border-gold/60 transition-colors">
        <span className="flex items-center gap-2 text-sm font-medium text-charcoal">
          <ShieldCheck className="h-4 w-4 text-gold-dark" strokeWidth={1.7} />
          Verified profiles only
        </span>
        <input
          type="checkbox"
          checked={filters.verifiedOnly}
          onChange={(e) => onChange({ verifiedOnly: e.target.checked })}
          className="h-4 w-4 rounded border-border-strong accent-burgundy cursor-pointer"
        />
      </label>

      {activeCount > 0 && (
        <Button variant="secondary" size="sm" fullWidth onClick={onReset}>
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
          Clear All Filters
        </Button>
      )}
    </div>
  );
}
