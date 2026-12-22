# Satvik — Supabase backend

Project: `satvik-website` (ref `pawvsmmuajgtrfjtbwes`, region ap-south-1), built in the developer's account
and to be moved to the client's own Supabase account at launch.

The schema was applied as migrations through the Supabase dashboard / MCP:

1. `satvik_core_schema` — tables, enums, row-level security on every table
2. `satvik_public_functions` — submit_enquiry, get_availability, compute_estimate, portals, corporate headcount
3. `satvik_harden_grants` — fixed search paths, removed default PUBLIC execute
4. `satvik_admin_storage` — gallery storage bucket and admin policies (see below)

To move projects: create a new project, run the files in `migrations/` in order, then change `URL_BASE`
and `KEY` in `assets/js/backend.js`.
