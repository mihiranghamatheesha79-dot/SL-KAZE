"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminGames } from "@/components/admin/AdminGames";
import { AdminAssets } from "@/components/admin/AdminAssets";
import { StatCard } from "@/components/admin/AdminUI";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import type { ChannelVideoDTO, GameDTO, MediaDTO, MessageDTO } from "@/lib/serializers";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "games", label: "Games", icon: "gamepad" },
  { key: "media", label: "Media", icon: "image" },
  { key: "videos", label: "Videos", icon: "video" },
  { key: "messages", label: "Messages", icon: "mail" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export function AdminApp({
  isAdmin,
  initialGames = [],
  initialMedia = [],
  initialVideos = [],
  initialMessages = [],
}: {
  isAdmin: boolean;
  initialGames?: GameDTO[];
  initialMedia?: MediaDTO[];
  initialVideos?: ChannelVideoDTO[];
  initialMessages?: MessageDTO[];
}) {
  const [tab, setTab] = useState<TabKey>("games");
  const [games, setGames] = useState<GameDTO[]>(initialGames);
  const [media, setMedia] = useState<MediaDTO[]>(initialMedia);
  const [videos, setVideos] = useState<ChannelVideoDTO[]>(initialVideos);
  const [messages, setMessages] = useState<MessageDTO[]>(initialMessages);

  if (!isAdmin) return <AdminLogin />;

  const unread = messages.filter((message) => !message.read).length;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-[#04060e]/92 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link href="/" aria-label="Back to the gaming hub">
                <Logo size={36} />
              </Link>
              <span className="ui-font hidden rounded-full border border-violet-400/30 bg-violet-400/10 px-2.5 py-1 text-[0.55rem] tracking-[0.2em] text-violet-300 sm:inline">
                OWNER CONSOLE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/" className="btn btn-ghost px-3 py-2 text-[0.62rem]">
                <Icon name="external" size={13} />
                View site
              </Link>
              <button type="button" onClick={logout} className="btn btn-ghost px-3 py-2 text-[0.62rem]">
                <Icon name="logout" size={13} />
                Sign out
              </button>
            </div>
          </div>

          <nav className="mt-3 flex gap-1.5 overflow-x-auto pb-1" aria-label="Dashboard sections">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={cn("admin-tab whitespace-nowrap", tab === item.key && "admin-tab-active")}
              >
                <Icon name={item.icon} size={15} />
                {item.label}
                {item.key === "messages" && unread > 0 && (
                  <span className="ml-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[0.55rem] text-white">
                    {unread}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="GAMES LIVE" value={games.length} icon="gamepad" accent="cyan" />
          <StatCard label="MEDIA FILES" value={media.length} icon="image" accent="blue" />
          <StatCard label="CHANNEL VIDEOS" value={videos.length} icon="video" accent="violet" />
          <StatCard label="UNREAD MESSAGES" value={unread} icon="mail" accent="amber" />
        </div>

        <div className="mt-6">
          {tab === "games" && <AdminGames games={games} onChange={setGames} />}
          {tab !== "games" && (
            <AdminAssets
              tab={tab}
              media={media}
              videos={videos}
              messages={messages}
              onMediaChange={setMedia}
              onVideosChange={setVideos}
              onMessagesChange={setMessages}
            />
          )}
        </div>
      </main>
    </div>
  );
}
