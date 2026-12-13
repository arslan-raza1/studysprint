# 05: Polish UI + deploy

**What to build:** A polished, responsive design that works well on mobile. The app is deployed live on Vercel with environment variables configured. Uses the frontend-design skill for visual styling.

**Blocked by:** 03 (Study mode with Leitner boxes), 04 (Delete deck with confirmation)

**Status:** in-progress

- [x] Responsive layout works on phone screens (320px+)
- [x] Clean visual design: readable typography, clear hierarchy, adequate spacing
- [x] Study mode card is prominent and centered, easy to read
- [x] Correct/Wrong buttons are clearly distinguished (color or size)
- [x] Delete confirmation modal is styled appropriately
- [x] Loading states shown during server actions
- [x] Empty states have helpful messages (no decks yet, no cards yet)
- [ ] Deployed to Vercel with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` configured
- [ ] Live URL works: can create deck, add cards, study, delete deck
- [x] `npm run build` passes without errors

## Deployment Instructions

To deploy to Vercel:

1. **Connect repository**: Go to [vercel.com](https://vercel.com), create a new project, and import this GitHub repository.

2. **Configure environment variables** in Vercel project settings:
   - `SUPABASE_URL` - Your Supabase project URL
   - `SUPABASE_SECRET_KEY` - Your Supabase service role key (server-only)

3. **Deploy**: Vercel will automatically build and deploy. Framework preset should auto-detect as Next.js.

4. **Verify**: Test the live URL by creating a deck, adding cards, studying, and deleting.
