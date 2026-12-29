// Keep the real subscription and timers in browser tests. Stub only transport.
export function createClient() {
  return {
    channel(topic: string) {
      if (topic !== "multiplayer-room:test") throw new Error("Unexpected room");
      const channel = {
        on(type: string, filter: { event: string }, handler: (message: { payload: unknown }) => void) {
          if (type !== "broadcast" || filter.event !== "room_changed") throw new Error("Unexpected filter");
          const listener = (e: Event) => handler({ payload: (e as CustomEvent).detail });
          window.addEventListener("test-room-event", listener);
          channel.remove = () => window.removeEventListener("test-room-event", listener);
          return channel;
        },
        subscribe: () => channel,
        remove: (): void => {},
      };
      return channel;
    },
    removeChannel: (channel: { remove: () => void }) => channel.remove(),
  };
}
