"use client";

import { useRef, useState } from "react";
import { EmptyState, Panel } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import type { ChannelVideoDTO, MediaDTO, MessageDTO } from "@/lib/serializers";
import { formatBytes, formatDate } from "@/lib/utils";

const MAX_SIZE = 30 * 1024 * 1024;

type Props = {
  tab: "media" | "videos" | "messages";
  media: MediaDTO[];
  videos: ChannelVideoDTO[];
  messages: MessageDTO[];
  onMediaChange: (media: MediaDTO[]) => void;
  onVideosChange: (videos: ChannelVideoDTO[]) => void;
  onMessagesChange: (messages: MessageDTO[]) => void;
};

export function AdminAssets({
  tab,
  media,
  videos,
  messages,
  onMediaChange,
  onVideosChange,
  onMessagesChange,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [videoForm, setVideoForm] = useState({ videoId: "", title: "", description: "" });

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  async function upload(file: File) {
    setError("");
    if (file.size > MAX_SIZE) {
      setError("Files must be smaller than 30 MB.");
      return;
    }
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("kind", file.type.startsWith("video/") ? "video" : "image");
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = (await response.json()) as { media?: MediaDTO; error?: string };
      if (!response.ok || !result.media) throw new Error(result.error || "Upload failed.");
      onMediaChange([result.media, ...media]);
      flash("File uploaded successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function removeMedia(item: MediaDTO) {
    if (!window.confirm(`Delete “${item.name}”?`)) return;
    const response = await fetch(`/api/admin/media/${item.id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Unable to delete this file.");
      return;
    }
    onMediaChange(media.filter((entry) => entry.id !== item.id));
    flash("File deleted");
  }

  async function copyUrl(item: MediaDTO) {
    const absolute = item.url.startsWith("http") ? item.url : `${window.location.origin}${item.url}`;
    try {
      await navigator.clipboard.writeText(absolute);
      flash("URL copied to clipboard");
    } catch {
      setError("Clipboard is unavailable. Copy the URL manually.");
    }
  }

  async function addVideo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/admin/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(videoForm),
      });
      const result = (await response.json()) as { video?: ChannelVideoDTO; error?: string };
      if (!response.ok || !result.video) throw new Error(result.error || "Unable to add this video.");
      onVideosChange([...videos, result.video]);
      setVideoForm({ videoId: "", title: "", description: "" });
      flash("Video added to the channel section");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add this video.");
    }
  }

  async function removeVideo(video: ChannelVideoDTO) {
    if (!window.confirm("Remove this video from the channel section?")) return;
    await fetch(`/api/admin/videos/${video.id}`, { method: "DELETE" });
    onVideosChange(videos.filter((entry) => entry.id !== video.id));
  }

  async function toggleRead(message: MessageDTO) {
    const response = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: message.id, read: !message.read }),
    });
    if (!response.ok) return;
    onMessagesChange(
      messages.map((entry) => (entry.id === message.id ? { ...entry, read: !entry.read } : entry)),
    );
  }

  async function removeMessage(message: MessageDTO) {
    if (!window.confirm("Delete this message?")) return;
    await fetch(`/api/admin/messages?id=${message.id}`, { method: "DELETE" });
    onMessagesChange(messages.filter((entry) => entry.id !== message.id));
  }

  return (
    <div className="space-y-4">
      {toast && (
        <p className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-cyan-400/30 bg-[#06121f]/95 px-4 py-2 text-xs text-cyan-200 shadow-lg">
          {toast}
        </p>
      )}
      {error && (
        <p className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs text-rose-300">
          <Icon name="alert" size={14} />
          {error}
        </p>
      )}

      {tab === "media" && (
        <Panel
          title="Media library"
          description="Uploads are stored in Supabase Storage when configured, otherwise on the server disk."
        >
          <div
            className="rounded-xl border border-dashed border-cyan-400/30 bg-cyan-400/5 p-6 text-center"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const file = event.dataTransfer.files?.[0];
              if (file) upload(file);
            }}
          >
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) upload(file);
                event.target.value = "";
              }}
            />
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <Icon name={uploading ? "refresh" : "upload"} size={22} className={uploading ? "animate-spin" : ""} />
            </span>
            <p className="mt-3 text-sm text-slate-200">
              {uploading ? "Uploading file…" : "Drag & drop a file here, or browse"}
            </p>
            <p className="ui-font mt-1 text-[0.58rem] tracking-[0.18em] text-slate-500">
              IMAGES · VIDEO · ZIP · PDF · MAX 30 MB
            </p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="btn btn-ghost mt-4 px-3.5 py-2 text-[0.65rem]"
            >
              <Icon name="image" size={14} />
              Choose file
            </button>
          </div>

          <div className="mt-5">
            {media.length === 0 ? (
              <EmptyState
                icon="image"
                title="No uploads yet"
                description="Upload game covers, trailers or build files to use them anywhere in the hub."
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {media.map((item) => (
                  <div key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                    {item.mime.startsWith("image/") ? (
                      <img src={item.url} alt={item.name} className="aspect-[16/9] w-full object-cover" />
                    ) : (
                      <div className="grid aspect-[16/9] w-full place-items-center bg-white/[0.03] text-slate-500">
                        <Icon name={item.kind === "video" ? "video" : "layers"} size={26} />
                      </div>
                    )}
                    <div className="p-3">
                      <p className="truncate text-xs text-slate-200" title={item.name}>
                        {item.name}
                      </p>
                      <p className="ui-font mt-1 text-[0.55rem] tracking-[0.14em] text-slate-500">
                        {formatBytes(item.size)} · {item.kind.toUpperCase()}
                      </p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyUrl(item)}
                          className="btn-icon h-7 w-7"
                          title="Copy URL"
                        >
                          <Icon name="external" size={13} />
                        </button>
                        <a href={item.url} target="_blank" rel="noreferrer" className="btn-icon h-7 w-7" title="Open file">
                          <Icon name="eye" size={13} />
                        </a>
                        <button
                          type="button"
                          onClick={() => removeMedia(item)}
                          className="btn-icon ml-auto h-7 w-7 hover:border-rose-400/60 hover:text-rose-300"
                          title="Delete file"
                        >
                          <Icon name="trash" size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Panel>
      )}

      {tab === "videos" && (
        <>
          <Panel
            title="Add a YouTube video"
            description="Paste the 11 character video ID from the YouTube URL. It is embedded on the channel page."
          >
            <form onSubmit={addVideo} className="grid gap-3 sm:grid-cols-[1fr_1.4fr]">
              <input
                className="field"
                value={videoForm.videoId}
                onChange={(event) => setVideoForm({ ...videoForm, videoId: event.target.value.trim() })}
                placeholder="Video ID (e.g. lk_A_6L_uCI)"
                required
                pattern="[a-zA-Z0-9_-]{11}"
                aria-label="YouTube video ID"
              />
              <input
                className="field"
                value={videoForm.title}
                onChange={(event) => setVideoForm({ ...videoForm, title: event.target.value })}
                placeholder="Video title"
                required
                aria-label="Video title"
              />
              <input
                className="field sm:col-span-2"
                value={videoForm.description}
                onChange={(event) => setVideoForm({ ...videoForm, description: event.target.value })}
                placeholder="Short description (optional)"
                aria-label="Video description"
              />
              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-primary px-3.5 py-2 text-[0.65rem]">
                  <Icon name="plus" size={14} />
                  Add video
                </button>
              </div>
            </form>
          </Panel>

          <Panel title="Channel videos" description={`${videos.length} video(s) embedded on the hub.`}>
            {videos.length === 0 ? (
              <EmptyState icon="video" title="No videos yet" description="Add a YouTube video to start the channel section." />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {videos.map((video) => (
                  <div key={video.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                    <img
                      src={`https://i.ytimg.com/vi/${video.videoId}/mqdefault.jpg`}
                      alt=""
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <div className="p-3">
                      <p className="line-clamp-2 text-xs leading-relaxed text-slate-200">{video.title}</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="ui-font text-[0.55rem] tracking-[0.16em] text-slate-500">
                          {video.videoId}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeVideo(video)}
                          className="btn-icon h-7 w-7 hover:border-rose-400/60 hover:text-rose-300"
                          title="Remove video"
                        >
                          <Icon name="trash" size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </>
      )}

      {tab === "messages" && (
        <Panel
          title="Contact messages"
          description={`${messages.length} message(s) · ${messages.filter((message) => !message.read).length} unread`}
        >
          {messages.length === 0 ? (
            <EmptyState
              icon="mail"
              title="Inbox zero"
              description="Messages sent through the contact page will appear here."
            />
          ) : (
            <div className="space-y-3">
              {messages.map((message) => (
                <article
                  key={message.id}
                  className={cnCard(message.read)}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {!message.read && <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.7)]" />}
                      <p className="text-sm font-semibold text-white">{message.name}</p>
                      <a href={`mailto:${message.email}`} className="text-xs text-cyan-300/80 hover:text-cyan-200">
                        {message.email}
                      </a>
                    </div>
                    <span className="ui-font text-[0.55rem] tracking-[0.14em] text-slate-500">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                    {message.message}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(message)}
                      className="btn btn-ghost px-3 py-1.5 text-[0.6rem]"
                    >
                      <Icon name={message.read ? "eye" : "check"} size={12} />
                      {message.read ? "Mark unread" : "Mark read"}
                    </button>
                    <a href={`mailto:${message.email}`} className="btn btn-ghost px-3 py-1.5 text-[0.6rem]">
                      <Icon name="mail" size={12} />
                      Reply
                    </a>
                    <button
                      type="button"
                      onClick={() => removeMessage(message)}
                      className="btn-icon ml-auto h-8 w-8 hover:border-rose-400/60 hover:text-rose-300"
                      title="Delete message"
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Panel>
      )}
    </div>
  );
}

function cnCard(read: boolean) {
  return read
    ? "rounded-xl border border-white/8 bg-white/[0.02] p-4"
    : "rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] p-4";
}
