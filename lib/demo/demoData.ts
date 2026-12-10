/**
 * Static sample data for the public read-only demo. Everything here is made up
 * and never touches the Convex database, so the demo can't mix with real teams.
 */

export interface DemoPlayer {
  id: string;
  name: string;
  number: number;
  position: "GK" | "DEF" | "MID" | "FWD";
  age: number;
}

export type DemoEventType = "practice" | "game" | "meeting";

export interface DemoEvent {
  id: string;
  type: DemoEventType;
  title: string;
  dayOffset: number;
  start: string;
  end: string;
  location: string;
  notes?: string;
}

export interface DemoMessage {
  id: string;
  author: string;
  role: "coach" | "parent" | "player";
  body: string;
  minutesAgo: number;
}

export interface DemoConversation {
  id: string;
  title: string;
  kind: "team" | "direct";
  messages: DemoMessage[];
}

export const DEMO_TEAM = {
  name: "Harbor City FC",
  ageGroup: "U12 Girls",
  season: "Fall 2026",
  coach: "Coach Dana Reyes",
};

export const DEMO_PLAYERS: DemoPlayer[] = [
  { id: "p1", name: "Ava Lindqvist", number: 1, position: "GK", age: 11 },
  { id: "p2", name: "Mira Castellano", number: 4, position: "DEF", age: 12 },
  { id: "p3", name: "Jordyn Pike", number: 5, position: "DEF", age: 11 },
  { id: "p4", name: "Noor Haddad", number: 3, position: "DEF", age: 12 },
  { id: "p5", name: "Tessa Whitlock", number: 2, position: "DEF", age: 11 },
  { id: "p6", name: "Imani Brooks", number: 8, position: "MID", age: 12 },
  { id: "p7", name: "Sofia Marchetti", number: 6, position: "MID", age: 11 },
  { id: "p8", name: "Rowan Achebe", number: 10, position: "MID", age: 12 },
  { id: "p9", name: "Lucy Tran", number: 14, position: "MID", age: 11 },
  { id: "p10", name: "Kaia Fernsby", number: 9, position: "FWD", age: 12 },
  { id: "p11", name: "Elena Vukovic", number: 11, position: "FWD", age: 11 },
  { id: "p12", name: "Harper Quill", number: 7, position: "FWD", age: 12 },
];

export const DEMO_EVENTS: DemoEvent[] = [
  {
    id: "e1",
    type: "practice",
    title: "Practice: passing patterns",
    dayOffset: 1,
    start: "5:30 PM",
    end: "7:00 PM",
    location: "Bayview Park, Field 3",
    notes: "Bring both a light and a dark shirt.",
  },
  {
    id: "e2",
    type: "game",
    title: "vs. Lakeside United",
    dayOffset: 3,
    start: "9:00 AM",
    end: "10:30 AM",
    location: "Northgate Sports Complex, Field B",
    notes: "Arrive 45 minutes early for warm-up. Home kit.",
  },
  {
    id: "e3",
    type: "practice",
    title: "Practice: finishing and set pieces",
    dayOffset: 6,
    start: "5:30 PM",
    end: "7:00 PM",
    location: "Bayview Park, Field 3",
  },
  {
    id: "e4",
    type: "meeting",
    title: "Parent meeting: spring season",
    dayOffset: 8,
    start: "7:15 PM",
    end: "8:00 PM",
    location: "Bayview Rec Center, Room 2",
  },
  {
    id: "e5",
    type: "game",
    title: "@ Westbrook Rovers",
    dayOffset: 10,
    start: "11:00 AM",
    end: "12:30 PM",
    location: "Westbrook High School Stadium",
    notes: "Away kit. Carpool sign-up in the team chat.",
  },
];

export const DEMO_CONVERSATIONS: DemoConversation[] = [
  {
    id: "c1",
    title: "Team announcements",
    kind: "team",
    messages: [
      {
        id: "m1",
        author: "Coach Dana Reyes",
        role: "coach",
        body: "Great effort Saturday, everyone. Our passing out of the back was the best it has been all season.",
        minutesAgo: 1460,
      },
      {
        id: "m2",
        author: "Priya (Lucy's mom)",
        role: "parent",
        body: "Is Thursday practice still on if it rains?",
        minutesAgo: 190,
      },
      {
        id: "m3",
        author: "Coach Dana Reyes",
        role: "coach",
        body: "Yes, unless there is lightning. I'll post here by 4 PM if we cancel.",
        minutesAgo: 175,
      },
      {
        id: "m4",
        author: "Marcus (Kaia's dad)",
        role: "parent",
        body: "I can drive four players to the Westbrook game. Reply here if you need a seat.",
        minutesAgo: 42,
      },
    ],
  },
  {
    id: "c2",
    title: "Coaching staff",
    kind: "team",
    messages: [
      {
        id: "m5",
        author: "Assistant Coach Theo Park",
        role: "coach",
        body: "Rowan's weak foot is coming along. I'd bump her to a 3 on the next assessment.",
        minutesAgo: 600,
      },
      {
        id: "m6",
        author: "Coach Dana Reyes",
        role: "coach",
        body: "Agreed. Let's run the 1v1 finishing drill again Thursday and re-rate after.",
        minutesAgo: 540,
      },
    ],
  },
  {
    id: "c3",
    title: "Jordan (Tessa's parent)",
    kind: "direct",
    messages: [
      {
        id: "m7",
        author: "Jordan (Tessa's parent)",
        role: "parent",
        body: "Tessa will miss Thursday for a dentist appointment. Sorry!",
        minutesAgo: 300,
      },
      {
        id: "m8",
        author: "Coach Dana Reyes",
        role: "coach",
        body: "No problem, thanks for the heads-up. See you Saturday.",
        minutesAgo: 280,
      },
    ],
  },
];
