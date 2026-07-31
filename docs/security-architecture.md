# Security Architecture

Security is enforced in layers: Supabase verified sessions, PostgreSQL Row Level Security, service-layer role checks, Zod input validation, bcrypt-protected share passwords, cryptographically secure share tokens, HMAC Razorpay signature verification, soft deletes, and audit/activity tables. Secrets are read only from environment variables and are never exposed to client code.
