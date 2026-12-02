"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import styles from "./challenge.module.css";
import { Trophy } from "lucide-react";
import type { ChallengeLeaderboardEntry } from "@/types/challenge";

export default function ChallengeLeaderboard({
  entries,
}: {
  entries: ChallengeLeaderboardEntry[];
}) {
  const [live, setLive] = useState<ChallengeLeaderboardEntry[] | null>(null);

  useEffect(() => {
    const client = createClient();
    let channel: ReturnType<typeof client.channel> | undefined;
    let revision = 0;

    function syncVisibility() {
      if (document.hidden) {
        const previous = channel;
        channel = undefined;
        if (previous) void client.removeChannel(previous);
        return;
      }
      if (channel) return;
      const current = client.channel("challenge-top-streaks");
      channel = current;
      current.on("postgres_changes", {
        event: "UPDATE", schema: "public", table: "challenge_board_snapshot",
      }, ({ new: row }) => {
        if (channel !== current) return;
        revision++;
        setLive(row.entries);
      }).subscribe(async (status) => {
        if (status !== "SUBSCRIBED" || channel !== current) return;
        const before = revision;
        // After joining, close the gap since the page rendered or disconnected.
        const { data } = await client.rpc("get_challenge_leaderboard");
        if (channel !== current || revision !== before || !data) return;
        setLive(data.map((row: { user_id: string; username: string; current_streak: number; longest_streak: number; rank: number }) => ({
          userId: row.user_id, username: row.username, currentStreak: row.current_streak,
          longestStreak: row.longest_streak, rank: Number(row.rank),
        })));
      });
    }

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      const previous = channel;
      channel = undefined;
      if (previous) void client.removeChannel(previous);
    };
  }, []);

  const rankings = live ?? entries;
  return (
    <section className={`${styles.panel} ${styles.leaderboard}`}>
      <div className="flex items-end justify-between gap-4 border-b border-slate-300 pb-4">
        <div>
          <p className={styles.eyebrow}>
            Community
          </p>
          <h2 className={styles.leaderTitle}>Top Challenge Streaks</h2>
        </div>
        <Trophy size={20} className={styles.trophy} aria-hidden="true" />
      </div>

      {rankings.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-600">
          No saved Challenge streaks yet. Be the first to begin one.
        </p>
      ) : (
        <ol className="max-h-72 divide-y divide-slate-300 overflow-y-auto pr-1">
          {rankings.map((entry) => (
            <li
              key={entry.userId}
              className="items-center py-3"
              style={{ display: "grid", gridTemplateColumns: "40px minmax(0, 1fr) auto", columnGap: "10px" }}
            >
              <span className="font-bold text-slate-500">#{entry.rank}</span>
              <span className="truncate font-semibold">{entry.username}</span>
              <span className="text-right font-bold">
                {entry.currentStreak} 🔥
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
