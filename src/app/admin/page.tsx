import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";
import { getAdminSession } from "@/lib/auth";
import { listChannelVideos, listGames, listMedia, listMessages } from "@/lib/games";
import { toGameDTO, toMediaDTO, toMessageDTO, toVideoDTO } from "@/lib/serializers";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  description: "SL KAZE Gaming Hub owner console — manage games, media, videos and messages.",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminApp isAdmin={false} />;
  }

  const [gameRows, mediaRows, videoRows, messageRows] = await Promise.all([
    listGames({ limit: 60 }),
    listMedia(),
    listChannelVideos(),
    listMessages(),
  ]);

  return (
    <AdminApp
      isAdmin
      initialGames={gameRows.map(toGameDTO)}
      initialMedia={mediaRows.map(toMediaDTO)}
      initialVideos={videoRows.map(toVideoDTO)}
      initialMessages={messageRows.map(toMessageDTO)}
    />
  );
}
