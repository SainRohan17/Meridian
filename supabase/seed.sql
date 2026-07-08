create extension if not exists "pgcrypto";

delete from auth.users where email = 'demo@meridian.app';

insert into auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, aud, role)
values (
  '00000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000000',
  'demo@meridian.app',
  crypt('password123', gen_salt('bf')),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"full_name": "Alex Carter", "avatar_url": "https://api.dicebear.com/7.x/shapes/svg?seed=Alex"}',
  'authenticated',
  'authenticated'
);

insert into auth.identities (id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at)
values (
  gen_random_uuid(),
  '00000000-0000-0000-0000-000000000001',
  '{"sub": "00000000-0000-0000-0000-000000000001", "email": "demo@meridian.app"}',
  'email',
  'demo@meridian.app',
  now(),
  now(),
  now()
);

insert into p3_dashboard.profiles (id, full_name, avatar_url, role)
values (
  '00000000-0000-0000-0000-000000000001',
  'Alex Carter',
  'https://api.dicebear.com/7.x/shapes/svg?seed=Alex',
  'owner'
)
on conflict (id) do update set
  full_name = excluded.full_name,
  avatar_url = excluded.avatar_url;

insert into p3_dashboard.clients (id, owner_id, name, email, phone, status, monthly_revenue, created_at)
values
  ('c0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Acme Corporation', 'billing@acme.com', '+15550199', 'active', 8500.00, now() - interval '180 days'),
  ('c0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'Stark Industries', 'pepper@stark.com', '+15550188', 'active', 12500.00, now() - interval '150 days'),
  ('c0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'Wayne Enterprises', 'bruce@wayne.com', '+15550177', 'active', 9800.00, now() - interval '120 days'),
  ('c0000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'Hooli Inc.', 'gavin@hooli.com', '+15550166', 'inactive', 0.00, now() - interval '90 days'),
  ('c0000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'Pied Piper', 'richard@piedpiper.com', '+15550155', 'active', 4500.00, now() - interval '60 days'),
  ('c0000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000001', 'Initech Corp', 'peter@initech.com', '+15550144', 'lead', 1200.00, now() - interval '45 days'),
  ('c0000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000001', 'Tyrell Nexus Group', 'eldon@tyrell.com', '+15550133', 'active', 16500.00, now() - interval '30 days'),
  ('c0000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000001', 'Umbrella Corp', 'wesker@umbrella.com', '+15550122', 'inactive', 0.00, now() - interval '20 days'),
  ('c0000000-0000-0000-0000-000000000009', '00000000-0000-0000-0000-000000000001', 'Massive Dynamic Inc', 'walter@massive.com', '+15550111', 'lead', 3200.00, now() - interval '15 days'),
  ('c0000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000001', 'Cyberdyne Systems', 'miles@cyberdyne.com', '+15550100', 'active', 7200.00, now() - interval '10 days')
on conflict (id) do nothing;

insert into p3_dashboard.revenue_events (owner_id, occurred_on, amount, source)
select
  '00000000-0000-0000-0000-000000000001'::uuid,
  d::date,
  floor(random() * (1200 - 300 + 1) + 300)::numeric(12,2),
  (array['Stripe Checkout', 'Wire Transfer', 'App Store Payment', 'PayPal Invoice'])[floor(random() * 4 + 1)]
from generate_series(
  current_date - interval '180 days',
  current_date,
  '2 days'::interval
) as d;
