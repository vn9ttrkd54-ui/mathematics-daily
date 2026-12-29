"use client";

import { createClient } from "@/lib/supabase/client";

export interface MultiplayerRoomEvent {
  roomId: string;
  stateVersion: number;
  kind: string;
  questionNumber: number;
  intermissionEndsAt: number | null;
}

export function subscribeToMultiplayerRoom(roomId: string, onRoomChange: (event?: MultiplayerRoomEvent) => void) {
  const supabase = createClient();
  let refreshTimer: ReturnType<typeof setTimeout> | null = null;
  let batchTimer: ReturnType<typeof setTimeout> | null = null;
  let batchVersion = -1;
  let trailing: { event: MultiplayerRoomEvent; due: number } | null = null;

  // The first answer opens a 200 ms window on the server. Read just after
  // it closes, spreading clients out a little. If a second window overlaps
  // the timer, keep its trailing read without postponing the first one.
  function scheduleBatch(event: MultiplayerRoomEvent, due: number) {
    if (batchTimer !== null) {
      trailing = { event, due };
      return;
    }
    batchTimer = setTimeout(() => {
      batchTimer = null;
      if (trailing) {
        scheduleBatch(trailing.event, trailing.due);
        trailing = null;
      }
      onRoomChange(event);
    }, Math.max(0, due - performance.now()));
  }

  const scheduleRefresh = (message: { payload?: unknown }) => {
    const event = message.payload as MultiplayerRoomEvent | undefined;
    if (event?.roomId === roomId && Number.isSafeInteger(event.stateVersion)) {
      if (event.kind === "submissions_changed") {
        if (batchTimer !== null && event.stateVersion <= batchVersion) return;
        batchVersion = event.stateVersion;
        scheduleBatch(event, performance.now() + 220 + Math.random() * 30);
        return;
      }
      // A newer transition covers all earlier answers and ends the window.
      if (batchTimer !== null && event.stateVersion > batchVersion) {
        clearTimeout(batchTimer);
        batchTimer = null;
        trailing = null;
      }
      onRoomChange(event);
      return;
    }
    if (refreshTimer) return;
    refreshTimer = setTimeout(() => { refreshTimer = null; onRoomChange(); }, 100);
  };

  const channel = supabase
    .channel(`multiplayer-room:${roomId}`)
    .on(
      "broadcast",
      { event: "room_changed" },
      scheduleRefresh,
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") onRoomChange();
    });

  return () => {
    if (refreshTimer) clearTimeout(refreshTimer);
    if (batchTimer !== null) clearTimeout(batchTimer);
    void supabase.removeChannel(channel);
  };
}
