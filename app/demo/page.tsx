import type { Metadata } from "next";

import { DemoApp } from "@/components/demo";

export const metadata: Metadata = {
  title: "Demo team",
  description:
    "Explore a sample youth soccer team in FormUp: roster, player assessments, schedule and team messages. No sign-up needed.",
};

export default function DemoPage() {
  return <DemoApp />;
}
