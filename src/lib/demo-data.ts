export const DEMO_SESSION_KEY = "meridian_demo_mode";

export function isDemoMode(): boolean {
  if (typeof window === "undefined") return false;
  return document.cookie.split(";").some((c) => c.trim() === `${DEMO_SESSION_KEY}=true`);
}

export function enableDemoMode() {
  document.cookie = `${DEMO_SESSION_KEY}=true; path=/; max-age=86400; SameSite=Lax`;
}

export function disableDemoMode() {
  document.cookie = `${DEMO_SESSION_KEY}=; path=/; max-age=0`;
}

export const DEMO_PROFILE = {
  id: "demo-user-001",
  full_name: "Alex Carter",
  avatar_url: "https://api.dicebear.com/7.x/shapes/svg?seed=Alex",
  role: "owner",
};

interface DemoClient {
  id: string;
  owner_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: string;
  monthly_revenue: number;
  created_at: string;
}

export const DEMO_CLIENTS: DemoClient[] = [
  { id: "c001", owner_id: "demo-user-001", name: "Acme Corporation", email: "billing@acme.com", phone: "+1 555 0199", status: "active", monthly_revenue: 8500, created_at: daysAgo(180) },
  { id: "c002", owner_id: "demo-user-001", name: "Stark Industries", email: "pepper@stark.com", phone: "+1 555 0188", status: "active", monthly_revenue: 12500, created_at: daysAgo(150) },
  { id: "c003", owner_id: "demo-user-001", name: "Wayne Enterprises", email: "bruce@wayne.com", phone: "+1 555 0177", status: "active", monthly_revenue: 9800, created_at: daysAgo(120) },
  { id: "c004", owner_id: "demo-user-001", name: "Hooli Inc.", email: "gavin@hooli.com", phone: "+1 555 0166", status: "inactive", monthly_revenue: 0, created_at: daysAgo(90) },
  { id: "c005", owner_id: "demo-user-001", name: "Pied Piper", email: "richard@piedpiper.com", phone: "+1 555 0155", status: "active", monthly_revenue: 4500, created_at: daysAgo(60) },
  { id: "c006", owner_id: "demo-user-001", name: "Initech Corp", email: "peter@initech.com", phone: "+1 555 0144", status: "lead", monthly_revenue: 1200, created_at: daysAgo(45) },
  { id: "c007", owner_id: "demo-user-001", name: "Tyrell Nexus Group", email: "eldon@tyrell.com", phone: "+1 555 0133", status: "active", monthly_revenue: 16500, created_at: daysAgo(30) },
  { id: "c008", owner_id: "demo-user-001", name: "Umbrella Corp", email: "wesker@umbrella.com", phone: "+1 555 0122", status: "inactive", monthly_revenue: 0, created_at: daysAgo(20) },
  { id: "c009", owner_id: "demo-user-001", name: "Massive Dynamic Inc", email: "walter@massive.com", phone: "+1 555 0111", status: "lead", monthly_revenue: 3200, created_at: daysAgo(15) },
  { id: "c010", owner_id: "demo-user-001", name: "Cyberdyne Systems", email: "miles@cyberdyne.com", phone: "+1 555 0100", status: "active", monthly_revenue: 7200, created_at: daysAgo(10) },
];

const sources = ["Stripe Checkout", "Wire Transfer", "App Store Payment", "PayPal Invoice"];

export const DEMO_REVENUE: {
  id: string;
  owner_id: string;
  occurred_on: string;
  amount: number;
  source: string;
}[] = generateRevenue();

function generateRevenue() {
  const events = [];
  let d = new Date();
  d.setDate(d.getDate() - 180);
  let i = 0;
  while (d <= new Date()) {
    const iso = d.toISOString();
    events.push({
      id: `rev-${i++}`,
      owner_id: "demo-user-001",
      occurred_on: iso.substring(0, 10),
      amount: Math.round(300 + Math.random() * 900),
      source: sources[i % sources.length] as string,
    });
    d = new Date(d);
    d.setDate(d.getDate() + 2);
  }
  return events;
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
