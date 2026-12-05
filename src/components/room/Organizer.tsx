import { useRef, useState, type ReactNode } from "react";
import {
  FileText,
  Download,
  Trash2,
  Upload,
  X,
  Plus,
  ImagePlus,
  Play,
  Pause,
  Music2,
  SkipBack,
  SkipForward,
  Volume2,
  ListMusic,
  ExternalLink,
} from "lucide-react";
import {
  fmtSize,
  MAX_FILE_BYTES,
  PIN_COLORS,
  uid,
  type OrganizerData,
  type PinColor,
  type Track,
} from "@/lib/organizer";
import { fileToResizedDataUrl } from "@/lib/image";
import { Launcher } from "@/components/room/Launcher";
import { isList, usePlayer } from "@/components/room/player";
import { SoundIndicator } from "@/components/room/SoundIndicator";
import { Button } from "@/components/ui/button";
import { formatPlaybackTime } from "@/lib/youtube-player";
import { CalendarPanel } from "@/components/room/CalendarPanel";

export type Panel = "shelf" | "corkboard" | "inbox" | "music" | "monitor" | "calendar";
type Props = {
  panel: Panel;
  data: OrganizerData;
  save: (d: OrganizerData) => boolean;
  onClose: () => void;
};

const TITLES: Record<Panel, [string, string]> = {
  shelf: ["File shelf", "Keep small files tucked away on your bookshelf."],
  corkboard: [
    "Corkboard",
    "Pin notes, reminders, and photos to your board. Drag an image onto the board to pin it.",
  ],
  inbox: ["Task inbox", "Drop tasks in the tray and tick them off."],
  monitor: ["Desktop", "Search the web and launch your favourite sites in your browser."],
  calendar: ["Calendar", "Browse the months and keep notes or reminders on any date."],
  music: [
    "Vintage speaker",
    "Build a cozy playlist. Paste a YouTube or YouTube Music link to add a track.",
  ],
};

export function OrganizerPanel({ panel, data, save, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="organizer-title"
        className={`max-h-[85vh] w-full overflow-y-auto rounded-3xl bg-card p-6 shadow-[var(--shadow-room)] ${panel === "calendar" ? "max-w-3xl" : "max-w-lg"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 id="organizer-title" className="font-display text-2xl">{TITLES[panel][0]}</h2>
            <p className="text-sm text-muted-foreground">{TITLES[panel][1]}</p>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="rounded-full p-1.5 hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {panel === "shelf" && <Shelf data={data} save={save} />}
        {panel === "corkboard" && <Board data={data} save={save} />}
        {panel === "inbox" && <Inbox data={data} save={save} />}
        {panel === "music" && <Music data={data} save={save} />}
        {panel === "monitor" && <Launcher />}
        {panel === "calendar" && <CalendarPanel data={data} save={save} />}
      </div>
    </div>
  );
}

type Sub = { data: OrganizerData; save: Props["save"] };
const Empty = ({ children }: { children: ReactNode }) => (
  <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
    {children}
  </p>
);

function Shelf({ data, save }: Sub) {
  const ref = useRef<HTMLInputElement>(null);
  const [err, setErr] = useState("");
  const onFiles = async (list: FileList | null) => {
    if (!list) return;
    setErr("");
    let next = data;
    for (const f of Array.from(list)) {
      if (f.size > MAX_FILE_BYTES) {
        setErr(`"${f.name}" is over 1 MB.`);
        continue;
      }
      const dataUrl = await new Promise<string>((r) => {
        const fr = new FileReader();
        fr.onload = () => r(fr.result as string);
        fr.readAsDataURL(f);
      });
      next = {
        ...next,
        files: [
          { id: uid(), name: f.name, size: f.size, type: f.type, data: dataUrl, added: Date.now() },
          ...next.files,
        ],
      };
    }
    if (!save(next)) setErr("Your shelf is full — remove some files first.");
  };
  return (
    <div className="space-y-3">
      <button
        onClick={() => ref.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
      >
        <Upload className="h-4 w-4" /> Add files
      </button>
      <input
        ref={ref}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          onFiles(e.target.files);
          e.target.value = "";
        }}
      />
      {err && <p className="text-sm text-destructive">{err}</p>}
      {data.files.length === 0 ? (
        <Empty>No files yet. Files up to 1 MB each.</Empty>
      ) : (
        <ul className="space-y-2">
          {data.files.map((f) => (
            <li key={f.id} className="flex items-center gap-3 rounded-xl bg-secondary p-2.5">
              {f.type.startsWith("image/") ? (
                <img src={f.data} alt="" className="h-10 w-10 rounded-md object-cover" />
              ) : (
                <FileText className="h-10 w-10 p-2 text-primary" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{f.name}</p>
                <p className="text-xs text-muted-foreground">{fmtSize(f.size)}</p>
              </div>
              <a
                href={f.data}
                download={f.name}
                aria-label="Download"
                className="rounded-lg p-2 hover:bg-background"
              >
                <Download className="h-4 w-4" />
              </a>
              <button
                aria-label="Remove"
                onClick={() => save({ ...data, files: data.files.filter((x) => x.id !== f.id) })}
                className="rounded-lg p-2 text-destructive hover:bg-background"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Board({ data, save }: Sub) {
  const [text, setText] = useState("");
  const [color, setColor] = useState<PinColor>("yellow");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const add = () => {
    if (!text.trim()) return;
    if (
      save({
        ...data,
        pins: [{ id: uid(), text: text.trim(), color, added: Date.now() }, ...data.pins],
      })
    ) {
      setText("");
      setErr("");
    } else {
      setErr("Your board is full — remove a note first.");
    }
  };
  const onImage = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErr("Please choose a picture (JPG, PNG, or WebP).");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const img = await fileToResizedDataUrl(file, 320);
      if (
        !save({
          ...data,
          pins: [{ id: uid(), text: "", color, added: Date.now(), image: img }, ...data.pins],
        })
      )
        setErr("Your board is full — remove a pin first.");
    } catch {
      setErr("That picture couldn't be opened. Try a JPG, PNG, or WebP image.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={120}
          rows={2}
          placeholder="Write a note…"
          className="w-full resize-none rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="flex items-center gap-2">
          {PIN_COLORS.map((c) => (
            <button
              key={c}
              aria-label={c}
              onClick={() => setColor(c)}
              className={`note-${c} h-7 w-7 rounded-full border-2 ${color === c ? "border-foreground" : "border-transparent"}`}
            />
          ))}
          <button
            onClick={add}
            className="ml-auto flex items-center gap-1 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" /> Pin it
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="flex items-center gap-1 rounded-xl bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground hover:bg-secondary/80 disabled:opacity-60"
          >
            <ImagePlus className="h-3.5 w-3.5" /> {busy ? "Pinning…" : "Pin a photo"}
          </button>
          <span className="text-xs text-muted-foreground">
            Or drag an image straight onto the board in the room.
          </span>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              void onImage(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>
      {err && <p className="text-sm text-destructive">{err}</p>}
      {data.pins.length === 0 ? (
        <Empty>Your board is empty.</Empty>
      ) : (
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[oklch(0.72_0.08_65)] p-3">
          {data.pins.map((p, i) =>
            p.image ? (
              <div
                key={p.id}
                className="group relative overflow-hidden rounded-md bg-[oklch(0.75_0.08_65)] shadow-md"
                style={{ transform: `rotate(${(i % 3) - 1}deg)` }}
              >
                <img src={p.image} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-1/2 top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-destructive" />
                <button
                  aria-label="Unpin"
                  onClick={() => save({ ...data, pins: data.pins.filter((x) => x.id !== p.id) })}
                  className="absolute right-1 top-1 rounded bg-background/80 p-0.5 opacity-0 group-hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div
                key={p.id}
                className={`note-${p.color} group relative min-h-20 p-3 pt-4 font-hand text-lg leading-tight shadow-md`}
                style={{ transform: `rotate(${(i % 3) - 1}deg)` }}
              >
                <span className="absolute left-1/2 top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-destructive" />
                {p.text}
                <button
                  aria-label="Unpin"
                  onClick={() => save({ ...data, pins: data.pins.filter((x) => x.id !== p.id) })}
                  className="absolute right-1 top-1 rounded p-0.5 opacity-0 group-hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}

function Music({ data, save }: Sub) {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");
  const player = usePlayer();
  const { current, playing, volume } = player;

  const extractId = (raw: string): string | null => {
    const u = raw.trim();
    if (!u) return null;
    const list = u.match(/[?&]list=([A-Za-z0-9_-]+)/);
    const v = u.match(
      /(?:youtu\.be\/|[?&]v=|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
    );
    if (v) return v[1] ?? null;
    return list ? `list:${list[1]}` : null;
  };
  const openHref = (k: string) =>
    isList(k)
      ? `https://music.youtube.com/playlist?list=${k.slice(5)}`
      : `https://music.youtube.com/watch?v=${k}`;

  const addTrack = () => {
    const id = extractId(url);
    if (!id) {
      setErr("That doesn't look like a YouTube link. Paste a YouTube or YouTube Music URL.");
      return;
    }
    const t = title.trim() || `Track ${data.tracks.length + 1}`;
    if (
      save({
        ...data,
        tracks: [...data.tracks, { id: uid(), title: t, url: id, added: Date.now() }],
      })
    ) {
      setUrl("");
      setTitle("");
      setErr("");
    } else {
      setErr("Your playlist is full — remove a track first.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a YouTube or YouTube Music link…"
          className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="flex gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (optional)"
            className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            onClick={addTrack}
            className="flex items-center gap-1 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </div>
      {err && <p className="text-sm text-destructive">{err}</p>}
      {current && (
        <section aria-label="Now playing" className="space-y-3 border-y border-border py-4">
          <div className="flex items-start gap-3">
            <SoundIndicator playing={playing} />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {({ idle: "Ready", loading: "Connecting…", playing: "Now playing", paused: "Paused", ended: "Finished", buffering: "Buffering…", error: "Playback unavailable" })[player.status]}
              </p>
              <p className="mt-1 break-words font-display text-xl leading-snug">{player.title}</p>
              {player.artist && <p className="mt-1 break-words text-sm text-muted-foreground">{player.artist}</p>}
            </div>
            <a href={openHref(current)} target="_blank" rel="noopener noreferrer" aria-label="Open current track in YouTube Music" title="Open in YouTube Music" className="shrink-0 rounded-md p-2 hover:bg-secondary">
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          {player.error && <p role="alert" className="text-sm text-destructive">{player.error}</p>}
          <div>
            <input type="range" aria-label="Playback position" min={0} max={player.duration || 1} step={1} value={Math.min(player.elapsed, player.duration || 1)} disabled={!player.duration} onChange={(e) => player.seek(Number(e.target.value))} className="block w-full accent-[var(--primary)] disabled:opacity-40" />
            <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground">
              <span>{formatPlaybackTime(player.elapsed)}</span>
              <span>{player.duration ? formatPlaybackTime(player.duration) : "—:—"}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
          {isList(current) && (
            <Button size="icon" variant="ghost" aria-label="Previous" title="Previous" onClick={player.prev}>
              <SkipBack className="h-4 w-4" />
            </Button>
          )}
          <Button size="icon"
            aria-label={playing ? "Pause" : "Play"}
            title={playing ? "Pause" : "Play"}
            onClick={() => player.status === "error" ? player.play(current, player.title) : player.toggle()}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </Button>
          {isList(current) && (
            <Button size="icon" variant="ghost" aria-label="Next" title="Next" onClick={player.next}>
              <SkipForward className="h-4 w-4" />
            </Button>
          )}
          <Volume2 className="ml-auto h-4 w-4 text-muted-foreground" />
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            aria-label="Volume"
            onChange={(e) => player.setVolume(Number(e.target.value))}
            className="w-24 accent-[var(--primary)]"
          />
          <span className="w-8 text-right text-xs tabular-nums text-muted-foreground">{volume}%</span>
          </div>
        </section>
      )}
      {data.tracks.length === 0 ? (
        <Empty>
          <span className="flex items-center justify-center gap-1.5">
            <ListMusic className="h-4 w-4" /> No tracks yet. Add a YouTube link to start your
            playlist.
          </span>
        </Empty>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <ListMusic className="h-3.5 w-3.5" /> Playlist · {data.tracks.length}
          </div>
          <ul className="space-y-1.5">
            {data.tracks.map((t) => {
              const active = current === t.url;
              return (
                <li
                  key={t.id}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2 ${active ? "bg-primary/10 ring-1 ring-primary/30" : "bg-secondary"}`}
                >
                  <button
                    aria-label={active && playing ? "Pause" : "Play"}
                    onClick={() => player.play(t.url, t.title)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {active && playing ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-0.5" />
                    )}
                  </button>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">{t.title}</span>
                  {active && <SoundIndicator playing={playing} />}
                  <a
                    href={openHref(t.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in YouTube Music"
                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-background hover:text-foreground"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    aria-label="Remove track"
                    onClick={() =>
                      save({ ...data, tracks: data.tracks.filter((x) => x.id !== t.id) })
                    }
                    className="rounded-lg p-1.5 text-destructive opacity-0 hover:bg-background group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Music2 className="h-3.5 w-3.5" /> Music keeps playing after you close this. Hover the
        speaker to play or pause.
      </p>
    </div>
  );
}

function Inbox({ data, save }: Sub) {
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const add = () => {
    if (!text.trim()) return;
    if (
      save({
        ...data,
        tasks: [...data.tasks, { id: uid(), text: text.trim(), done: false, added: Date.now() }],
      })
    ) {
      setText("");
      setErr("");
    } else {
      setErr("Your inbox is full — clear some tasks first.");
    }
  };
  const open = data.tasks.filter((t) => !t.done),
    done = data.tasks.filter((t) => t.done);
  const row = (t: OrganizerData["tasks"][number]) => (
    <li key={t.id} className="group flex items-center gap-3 rounded-xl bg-secondary px-3 py-2">
      <input
        type="checkbox"
        checked={t.done}
        onChange={() =>
          save({
            ...data,
            tasks: data.tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)),
          })
        }
        className="h-4 w-4 accent-primary"
      />
      <span className={`flex-1 text-sm ${t.done ? "text-muted-foreground line-through" : ""}`}>
        {t.text}
      </span>
      <button
        aria-label="Delete task"
        onClick={() => save({ ...data, tasks: data.tasks.filter((x) => x.id !== t.id) })}
        className="text-destructive opacity-0 group-hover:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
        className="flex gap-2"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <button className="rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Add
        </button>
      </form>
      {err && <p className="text-sm text-destructive">{err}</p>}
      {data.tasks.length === 0 ? (
        <Empty>Inbox zero ✨</Empty>
      ) : (
        <>
          <ul className="space-y-2">{open.map(row)}</ul>
          {done.length > 0 && (
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Done · {done.length}</span>
                <button
                  onClick={() => save({ ...data, tasks: open })}
                  className="hover:text-foreground"
                >
                  Clear done
                </button>
              </div>
              <ul className="space-y-2">{done.map(row)}</ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
