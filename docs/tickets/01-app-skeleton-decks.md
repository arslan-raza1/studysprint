# 01: App skeleton + create & list decks

**What to build:** A working Next.js application connected to Supabase where users can create a new deck by entering a name and see all existing decks listed on the home page.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Next.js App Router project initialized with TypeScript and Tailwind
- [ ] Supabase client configured in `lib/supabase.ts` using `SUPABASE_SECRET_KEY` (server-only)
- [ ] Home page (`/`) displays a list of all decks
- [ ] "Create Deck" form on home page accepts a deck name (1-80 characters)
- [ ] Submitting the form creates a deck in Supabase and shows it in the list
- [ ] Empty deck name is rejected with an error message
- [ ] Clicking a deck navigates to `/deck/[id]` (page can be a placeholder for now)
