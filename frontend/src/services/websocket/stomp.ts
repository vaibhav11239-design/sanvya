import { Client, StompSubscription } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const SOCKET_URL = process.env.NEXT_PUBLIC_WS_URL!;

type SubscriptionEntry = {
  callback: (body: any) => void;
  subscription?: StompSubscription;
};

class StompManager {
  private client: Client;

  private subscriptions = new Map<
    string,
    SubscriptionEntry
  >();

  private connected = false;

  
  constructor() {
    this.client = new Client({
      webSocketFactory: () => new SockJS(SOCKET_URL),

      reconnectDelay: 5000,

      heartbeatIncoming: 10000,

      heartbeatOutgoing: 10000,

      debug: (message) => {
        console.log("[STOMP]", message);
      },

      onConnect: () => {
        console.log("✅ STOMP Connected");

        this.connected = true;

        this.resubscribeAll();
      },

      onDisconnect: () => {
        console.log("🔴 STOMP Disconnected");

        this.connected = false;
      },

      onWebSocketClose: () => {
        console.log("⚠ WebSocket Closed");

        this.connected = false;
      },

      onWebSocketError: (event) => {
        console.error(
          "❌ WebSocket Error",
          event
        );
      },

      onStompError: (frame) => {
        console.error(
          "[STOMP ERROR]",
          frame.headers["message"]
        );

        console.error(frame.body);
      },
    });
  }

  connect(onConnected?: () => void) {

  if (this.connected) {
    onConnected?.();
    return;
  }

  if (this.client.active) {

    const interval = window.setInterval(() => {

      if (this.connected) {

        clearInterval(interval);

        onConnected?.();

      }

    }, 100);

    return;
  }

  const callback = onConnected;

  this.client.onConnect = () => {

    console.log("✅ STOMP Connected");

    this.connected = true;

    this.resubscribeAll();

    callback?.();

  };

  this.client.activate();

}

  disconnect() {

    this.unsubscribeAll();

    this.connected = false;

    if (this.client.active) {
      this.client.deactivate();
    }

  }

  publish(
    destination: string,
    body: unknown
  ) {

    if (!this.connected) {
      console.warn(
        "⚠ Publish ignored. STOMP not connected."
      );
      return;
    }

    this.client.publish({
      destination,
      body: JSON.stringify(body),
    });

  }

  subscribe(
    destination: string,
    callback: (body: any) => void
  ) {

    const existing =
      this.subscriptions.get(destination);

    if (existing) {

    existing.callback = callback;

    return existing.subscription;

}

    const entry: SubscriptionEntry = {
      callback,
    };

    this.subscriptions.set(
      destination,
      entry
    );

    if (this.connected) {
      this.subscribeInternal(
        destination,
        entry
      );
    }

    return entry.subscription;

  }

  unsubscribe(
    destination: string
  ) {

    const entry =
      this.subscriptions.get(destination);

    if (!entry) {
      return;
    }

    console.log(
      "🟡 Unsubscribed:",
      destination
    );

    entry.subscription?.unsubscribe();

    this.subscriptions.delete(
      destination
    );

  }

  unsubscribeAll() {

    this.subscriptions.forEach(
      (entry) => {
        entry.subscription?.unsubscribe();
      }
    );

    this.subscriptions.clear();

  }

  private subscribeInternal(
    destination: string,
    entry: SubscriptionEntry
  ) {

    console.log(
      "🟢 Subscribed:",
      destination
    );

    if (entry.subscription) {
  entry.subscription.unsubscribe();
}

entry.subscription = this.client.subscribe(
  destination,
  (message) => {

            console.log("📩 RAW MESSAGE received");
            console.log("Destination:", destination);
            console.log("Body:", message.body);

            try {

              const parsed = JSON.parse(message.body);

              console.log("✅ Parsed message:", parsed);

              entry.callback(parsed);

            } catch (error) {

              console.error(
                "❌ Invalid STOMP message",
                error
              );

            }

          }
        );

  }

  private resubscribeAll() {

    this.subscriptions.forEach(
      (entry, destination) => {

        this.subscribeInternal(
          destination,
          entry
        );

      }
    );

  }

  isSubscribed(
    destination: string
  ) {

    return this.subscriptions.has(
      destination
    );

  }

  isConnected() {
    return this.connected;
  }

  reconnect() {

    if (
      this.connected ||
      this.client.active
    ) {
      return;
    }

    console.log("♻ Reconnecting...");

    this.client.activate();

  }

  getClient() {
    return this.client;
  }
}

export const stompManager =
  new StompManager();