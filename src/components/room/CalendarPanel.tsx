import { useState, type FormEvent } from "react";
import { CalendarDays, Plus, Trash2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { dateKey, parseDateKey } from "@/lib/calendar";
import { uid, type OrganizerData } from "@/lib/organizer";

type Props = {
  data: OrganizerData;
  save: (data: OrganizerData) => boolean;
};

export function CalendarPanel({ data, save }: Props) {
  const [selectedTab, setSelectedTab] = useState("calendar");
  const [selected, setSelected] = useState(() => new Date());
  const [month, setMonth] = useState(() => new Date());
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const selectedKey = dateKey(selected);
  const notes = data.events
    .filter((event) => event.date === selectedKey)
    .sort((a, b) => b.added - a.added);
  const noteDates = data.events
    .map((event) => parseDateKey(event.date))
    .filter((date): date is Date => date !== undefined);

  const addNote = (event: FormEvent) => {
    event.preventDefault();
    const note = text.trim();
    if (!note) return;
    const saved = save({
      ...data,
      events: [
        ...data.events,
        { id: uid(), date: selectedKey, text: note, added: Date.now() },
      ],
    });
    if (saved) {
      setText("");
      setError("");
    } else {
      setError("Your calendar is full — remove a note first.");
    }
  };

  const showToday = () => {
    const today = new Date();
    setSelected(today);
    setMonth(today);
  };

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(280px,1fr)_minmax(220px,.85fr)]">
      <section aria-label="Monthly calendar" className="rounded-2xl border border-border bg-background p-2 shadow-sm">
        <Calendar
          mode="single"
          required
          selected={selected}
          onSelect={(date) => {
            if (!date) return;
            setSelected(date);
            setMonth(date);
          }}
          month={month}
          onMonthChange={setMonth}
          modifiers={{ hasNote: noteDates }}
          modifiersClassNames={{
            hasNote: "relative after:absolute after:bottom-1 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-primary data-[selected=true]:after:bg-primary-foreground",
          }}
          className="mx-auto w-fit bg-transparent p-1 [--cell-size:2.25rem]"
        />
        <div className="mt-1 flex items-center justify-between border-t border-border px-2 pb-1 pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Dated note</span>
          <button onClick={showToday} className="rounded-md px-2 py-1 font-semibold text-primary hover:bg-secondary">Today</button>
        </div>
      </section>

      <section aria-label="Notes for selected date" className="flex min-h-[290px] flex-col rounded-2xl bg-secondary/60 p-4">
        <div className="mb-3 flex items-start gap-2.5">
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <h3 className="font-display text-lg leading-tight">
              {selected.toLocaleDateString("en", { month: "long", day: "numeric" })}
            </h3>
            <p className="text-xs text-muted-foreground">
              {selected.toLocaleDateString("en", { weekday: "long", year: "numeric" })}
            </p>
          </div>
        </div>

        <form onSubmit={addNote} className="space-y-2">
          <label htmlFor="calendar-note" className="sr-only">Add a note for the selected date</label>
          <textarea
            id="calendar-note"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={120}
            rows={2}
            placeholder="Add a reminder or plan…"
            className="w-full resize-none rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" /> Add note
          </button>
        </form>
        {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}

        <div className="mt-4 min-h-0 flex-1">
          {notes.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
              No notes for this day.
            </p>
          ) : (
            <ul className="max-h-44 space-y-2 overflow-y-auto pr-1">
              {notes.map((note) => (
                <li key={note.id} className="flex items-start gap-2 rounded-xl bg-background p-3 text-sm shadow-sm">
                  <span className="min-w-0 flex-1 whitespace-pre-wrap break-words">{note.text}</span>
                  <button
                    aria-label={`Delete note: ${note.text}`}
                    title="Delete note"
                    onClick={() => save({ ...data, events: data.events.filter((event) => event.id !== note.id) })}
                    className="shrink-0 rounded-md p-1 text-destructive hover:bg-secondary"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Notes are saved on this device.</p>
      </section>
    </div>
  );
}
