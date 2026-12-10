"use client";

import { useState } from "react";
import { Lock, MessageSquare, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import { DEMO_CONVERSATIONS, DEMO_TEAM } from "@/lib/demo/demoData";

function timeAgo(minutes: number): string {
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.round(minutes / 60)}h ago`;
  return `${Math.round(minutes / 1440)}d ago`;
}

export function DemoMessages() {
  const [activeId, setActiveId] = useState(DEMO_CONVERSATIONS[0].id);
  const active = DEMO_CONVERSATIONS.find((c) => c.id === activeId) ?? DEMO_CONVERSATIONS[0];

  return (
    <section
      aria-labelledby="demo-messages-heading"
      className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-xl border bg-card md:grid-cols-[260px_minmax(0,1fr)]"
    >
      <div className="min-w-0 border-b md:border-b-0 md:border-r">
        <h2 id="demo-messages-heading" className="border-b px-4 py-3 font-semibold">
          Messages
        </h2>
        <ul className="flex gap-2 overflow-x-auto p-2 md:flex-col md:gap-0 md:overflow-visible md:p-0">
          {DEMO_CONVERSATIONS.map((conversation) => {
            const last = conversation.messages[conversation.messages.length - 1];
            const isActive = conversation.id === activeId;
            const Icon = conversation.kind === "team" ? Users : MessageSquare;
            return (
              <li key={conversation.id} className="shrink-0 md:shrink">
                <button
                  type="button"
                  onClick={() => setActiveId(conversation.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2 rounded-full border px-3 py-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:rounded-none md:border-0 md:px-4 md:py-3",
                    isActive ? "border-primary bg-accent" : "hover:bg-accent"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block whitespace-nowrap font-medium md:truncate">{conversation.title}</span>
                    <span className="hidden truncate text-xs text-muted-foreground md:block">{last.body}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex min-h-[360px] flex-col">
        <ol className="flex-1 space-y-3 p-4" aria-label={`Messages in ${active.title}`}>
          {active.messages.map((message) => {
            const isMine = message.author === DEMO_TEAM.coach;
            return (
              <li key={message.id} className={cn("flex flex-col", isMine ? "items-end" : "items-start")}>
                <span className="mb-1 text-xs text-muted-foreground">
                  {isMine ? "You" : message.author} · {timeAgo(message.minutesAgo)}
                </span>
                <p
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                    isMine ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-secondary"
                  )}
                >
                  {message.body}
                </p>
              </li>
            );
          })}
        </ol>
        <div className="flex items-center gap-2 border-t p-3 text-sm text-muted-foreground">
          <Lock className="h-4 w-4 shrink-0" aria-hidden />
          The demo is read-only. Sign up to message your own team.
        </div>
      </div>
    </section>
  );
}
