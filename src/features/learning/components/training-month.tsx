"use client";

import { addMonths, isSameDay, isSameMonth, startOfMonth } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatDate, formatTimeRange } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { TrainingSession } from "@/types/domain";
import { dayKey, monthGrid, sessionsByDay } from "../services/calendar";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const TONE: Record<TrainingSession["category"], string> = {
  Learning: "border-teal bg-mist text-teal-strong",
  Compliance: "border-[#e0a526] bg-amber-bg text-amber-fg",
  Performance: "border-navy bg-info-bg text-info-fg",
};

function SessionChip({ session, userId, onSelect, showDate }: { session: TrainingSession; userId?: string; onSelect: (s: TrainingSession) => void; showDate?: boolean }) {
  const registered = !!userId && session.registeredUserIds.includes(userId);
  const past = new Date(session.endsAt) < new Date();
  return (
    <button
      type="button"
      onClick={() => onSelect(session)}
      aria-label={`${session.title}, ${formatDate(session.startsAt, "d MMMM")}, ${formatTimeRange(session.startsAt, session.endsAt)}${registered ? ", registered" : ""}`}
      className={cn("lift block w-full border-l-[3px] px-2 py-1.5 text-left text-xs leading-snug", TONE[session.category], past && "opacity-60")}
    >
      <span className="flex items-center justify-between gap-1 tabular">
        {showDate ? formatDate(session.startsAt, "EEE d · HH:mm") : formatDate(session.startsAt, "HH:mm")}
        {registered ? <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" /> : null}
      </span>
      <span className="block break-words font-medium">{session.title}</span>
    </button>
  );
}

/** One month at a time. Narrow screens get the month's sessions as a list, where seven columns cannot fit. */
export function TrainingMonth({ sessions, userId, onSelect }: { sessions: TrainingSession[]; userId?: string; onSelect: (s: TrainingSession) => void }) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const today = new Date();
  const byDay = sessionsByDay(sessions);
  const days = monthGrid(month);
  const inMonth = sessions.filter((s) => isSameMonth(new Date(s.startsAt), month)).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const label = formatDate(month, "MMMM yyyy");

  return (
    <section aria-label={label} className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-2 min-w-[11rem] text-lg font-normal text-navy" aria-live="polite">{label}</h2>
        <Button variant="secondary" size="icon" aria-label="Previous month" onClick={() => setMonth((m) => addMonths(m, -1))}><ChevronLeft /></Button>
        <Button variant="secondary" size="icon" aria-label="Next month" onClick={() => setMonth((m) => addMonths(m, 1))}><ChevronRight /></Button>
        <Button variant="secondary" size="sm" onClick={() => setMonth(startOfMonth(new Date()))}>Today</Button>
      </div>

      <div key={label} className="content-arrive">
        <div className="hidden border-t border-l border-line bg-white md:grid md:grid-cols-7">
          {WEEKDAYS.map((d) => (
            <div key={d} aria-hidden className="border-r border-b border-line bg-offwhite px-2 py-2 text-xs font-medium tracking-wider text-slate uppercase">{d}</div>
          ))}
          {days.map((day) => {
            const list = byDay.get(dayKey(day)) ?? [];
            const current = isSameDay(day, today);
            const outside = !isSameMonth(day, month);
            return (
              <div key={dayKey(day)} className={cn("min-h-[112px] min-w-0 space-y-1.5 border-r border-b border-line p-1.5", outside && "bg-offwhite/60")}>
                <p className={cn("flex size-6 items-center justify-center text-xs tabular", current ? "rounded-full bg-navy font-medium text-white" : outside ? "text-steel" : "text-graphite")}>
                  <span aria-hidden>{formatDate(day, "d")}</span>
                  <span className="sr-only">{formatDate(day, "d MMMM")}{current ? ", today" : ""}</span>
                </p>
                {list.map((s) => <SessionChip key={s.id} session={s} userId={userId} onSelect={onSelect} />)}
              </div>
            );
          })}
        </div>
        <ul className="space-y-2 md:hidden">
          {inMonth.map((s) => <li key={s.id}><SessionChip session={s} userId={userId} onSelect={onSelect} showDate /></li>)}
        </ul>
        {inMonth.length === 0 ? <p className="py-4 text-sm text-slate">No sessions in {label}.</p> : null}
      </div>
    </section>
  );
}
