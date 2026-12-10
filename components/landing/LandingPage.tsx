import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardCheck, MessageSquare, ShieldCheck } from "lucide-react";

import { SignInForm } from "@/components/auth/SignInForm";
import { DemoPlayerAssessment, DemoSchedule } from "@/components/demo";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: ClipboardCheck,
    title: "Skill assessments that show progress",
    body: "Rate 24 skills across technical, tactical, physical and mental play, then see what improved since the last one.",
  },
  {
    icon: CalendarDays,
    title: "One schedule for the whole team",
    body: "Practices, games and meetings with times, fields and notes, visible to every family you invite.",
  },
  {
    icon: MessageSquare,
    title: "Team chat that stays on topic",
    body: "Announcements, a staff channel and direct messages with parents, all tied to the team.",
  },
  {
    icon: ShieldCheck,
    title: "Parents see only their own player",
    body: "You link each parent or player account yourself. Co-coaches get edit or view-only access.",
  },
];

/** Signed-out home: what FormUp is, a live look at the product, and sign-up. */
export function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <span className="text-xl font-bold text-primary">FormUp</span>
        <Button asChild variant="ghost" className="h-11">
          <a href="#get-started">Sign in</a>
        </Button>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-6 md:pt-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              For youth soccer coaches
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Know how every player is developing, all season long.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              FormUp keeps your roster, player skill assessments, schedule and team messages in one
              place, on your phone at the field or on a laptop at home.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 text-base">
                <Link href="/demo">
                  View the demo team
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 text-base">
                <a href="#get-started">Create a free account</a>
              </Button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">The demo needs no sign-up and opens in one tap.</p>
          </div>

          <div className="relative" aria-label="Preview of a player assessment in FormUp">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/10 blur-2xl" aria-hidden />
            <div className="pointer-events-none select-none" inert>
              <DemoPlayerAssessment playerId="p8" isCompact />
            </div>
          </div>
        </section>

        <section className="border-y bg-card/40">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon className="mb-3 h-6 w-6 text-primary" aria-hidden />
                <h2 className="font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div className="pointer-events-none order-2 select-none lg:order-1" inert>
            <DemoSchedule />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tight">Built for the sideline</h2>
            <p className="mt-3 text-muted-foreground">
              Big tap targets, a layout that fits one hand, and everything a family needs before
              Saturday&apos;s game: where, when, and what to bring.
            </p>
            <Button asChild variant="link" className="mt-2 h-11 px-0 text-base">
              <Link href="/demo">
                Look around the demo team <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </section>

        <section id="get-started" className="scroll-mt-4 border-t bg-card/40 px-4 py-16">
          <h2 className="mb-2 text-center text-3xl font-bold tracking-tight">Get your team set up</h2>
          <p className="mb-8 text-center text-muted-foreground">Free for coaches. Sign in if you already have an account.</p>
          <SignInForm isEmbedded />
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        © 2026 FormUp · Player development tracking for youth soccer
      </footer>
    </div>
  );
}
