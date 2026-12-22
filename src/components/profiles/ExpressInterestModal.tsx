"use client";

import * as React from "react";
import { Send, Users, ShieldCheck } from "lucide-react";
import type { Profile } from "@/lib/types";
import { Button, Modal, Textarea } from "@/components/ui";

const NOTE_TEMPLATES = [
  "Warm greetings! Both I and my family admired your thoughtful profile and would be delighted to connect.",
  "Hello! We seem to share very similar values and outlook on life. I would love to start a polite conversation.",
];

export function ExpressInterestModal({
  open,
  onClose,
  profile,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  onSubmit: (note: string, involveFamily: boolean) => void;
}) {
  const [note, setNote] = React.useState(NOTE_TEMPLATES[0]);
  const [involveFamily, setInvolveFamily] = React.useState(true);
  const [error, setError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (note.trim().length < 15) {
      setError("Please write a brief, polite introduction (at least 15 characters).");
      return;
    }
    setError("");
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 450));
    onSubmit(note.trim(), involveFamily);
    setSubmitting(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Express Interest in ${profile.name.split(" ")[0]}`}
      description="Send a thoughtful personal note to begin a respectful introduction."
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
            Suggested Starters
          </p>
          <div className="flex flex-wrap gap-2">
            {NOTE_TEMPLATES.map((tpl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setNote(tpl);
                  setError("");
                }}
                className="rounded-lg border border-border bg-beige/60 px-3 py-1.5 text-xs font-medium text-charcoal hover:border-gold hover:bg-gold-soft/50 transition-colors cursor-pointer"
              >
                {idx === 0 ? "Family Introduction" : "Personal Greeting"}
              </button>
            ))}
          </div>
        </div>

        <Textarea
          label="Your Introductory Note"
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            if (error) setError("");
          }}
          error={error}
          helperText="Keep it warm, courteous, and sincere. Contact details stay masked until accepted."
          rows={4}
        />

        <label className="flex items-start gap-3 rounded-xl border border-border bg-beige/50 p-3.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={involveFamily}
            onChange={(e) => setInvolveFamily(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border-strong accent-burgundy cursor-pointer"
          />
          <div className="space-y-0.5">
            <span className="flex items-center gap-1.5 text-sm font-medium text-charcoal">
              <Users className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
              Open to family-assisted introduction
            </span>
            <p className="text-xs text-muted leading-snug">
              Let {profile.name.split(" ")[0]}&apos;s family know your parents or
              elders are welcome to join the dialogue once accepted.
            </p>
          </div>
        </label>

        <div className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="h-4 w-4 text-gold-dark shrink-0" strokeWidth={1.6} />
          <span>Delivered privately through Aurelia&apos;s secure channel.</span>
        </div>

        <div className="flex justify-end gap-2.5 pt-2 border-t border-border">
          <Button variant="ghost" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={submitting}>
            <Send className="h-4 w-4" strokeWidth={1.7} />
            Deliver Express Interest
          </Button>
        </div>
      </form>
    </Modal>
  );
}
