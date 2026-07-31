# DocBit Phase 1 Backend Architecture

DocBit Phase 1 implements a production backend foundation around Supabase Auth, PostgreSQL with RLS, Supabase Storage metadata, service-layer authorization, subscription enforcement, Razorpay payment verification, and minimal internal developer pages. Business logic lives under `src/lib/services`; UI routes are diagnostics only.
