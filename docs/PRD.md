# StudySprint MVP

**Status**: open
**Priority**: high
**Label**: ready-for-agent

## Problem Statement

Students need a simple way to memorize information using flashcards. Existing apps are bloated with features, require accounts, or cost money. Users want to quickly create decks, add cards, and study them using a proven spaced-repetition method — without friction.

## Solution

A minimal flashcard web app where users can:
- Create decks of cards
- Add cards with a question (front) and answer (back)
- Study a deck using the Leitner box system, which surfaces weaker cards more often
- Delete decks they no longer need

No login required. Data persists in Supabase. Deployed on Vercel.

## User Stories

1. As a student, I want to create a new deck with a name, so that I can organize my flashcards by subject
2. As a student, I want to see a list of all my decks, so that I can choose which one to study or add cards to
3. As a student, I want to delete a deck I no longer need, so that my deck list stays clean
4. As a student, I want a confirmation prompt before deleting a deck, so that I don't accidentally lose my cards
5. As a student, I want to add a card to a deck with a front (question) and back (answer), so that I can build my study material
6. As a student, I want validation to prevent empty fronts or backs, so that I don't create useless cards
7. As a student, I want validation to limit front and back to 200 characters, so that cards stay concise and readable
8. As a student, I want to see all cards in a deck, so that I can review what I've added
9. As a student, I want to start a study session for a deck, so that I can practice and memorize the cards
10. As a student, I want to see the front of a card first, so that I can try to recall the answer
11. As a student, I want to reveal the back of the card, so that I can check if I was right
12. As a student, I want to mark my answer as "Correct" or "Wrong", so that the system tracks my progress
13. As a student, I want correct answers to move a card up one box (max box 5), so that I see it less often
14. As a student, I want wrong answers to send a card back to box 1, so that I practice it more
15. As a student, I want cards in lower boxes to appear first during study, so that I focus on what I struggle with
16. As a student, I want new cards to start in box 1, so that I see them frequently until I learn them
17. As a student, I want the study session to end when all cards have been reviewed, so that I know I'm done
18. As a student, I want a message when a deck has no cards, so that I know to add some before studying
19. As a student, I want the app to work on my phone, so that I can study anywhere

## Implementation Decisions

### Data Model

Two tables in Supabase with Row Level Security enabled (server-only access):

**decks**
- `id`: uuid, primary key, auto-generated
- `name`: text, 1-80 characters, required
- `created_at`: timestamptz, default now()

**cards**
- `id`: uuid, primary key, auto-generated
- `deck_id`: uuid, foreign key to decks, cascade delete
- `front`: text, 1-200 characters, required
- `back`: text, 1-200 characters, required
- `box`: integer, 1-5, default 1
- `created_at`: timestamptz, default now()

### Leitner Algorithm

- 5 boxes total (1 through 5)
- New cards start in box 1
- Correct answer: move to box + 1 (maximum box 5)
- Wrong answer: move to box 1
- Study order: show all box 1 cards first, then box 2, then 3, 4, 5
- No date-based scheduling (simplified for 2-hour MVP)

### Architecture

- **Next.js App Router** with TypeScript
- **Server Actions** for all database operations (keeps SUPABASE_SECRET_KEY server-side)
- **Tailwind CSS** for styling
- Pure logic functions in `lib/leitner.ts` and `lib/validation.ts`
- Supabase client in `lib/supabase.ts` (server-only)

### Pages

1. `/` — Home: list of decks, "Create Deck" form
2. `/deck/[id]` — Deck view: deck name, list of cards, "Add Card" form, "Study" and "Delete" buttons
3. `/deck/[id]/study` — Study mode: card display, reveal button, correct/wrong buttons

### Key Interactions

- Create deck: form submission → server action → insert into `decks` → redirect to deck view
- Add card: form submission → server action → validate → insert into `cards` → show updated list
- Delete deck: button click → confirmation modal → server action → delete from `decks` (cascade deletes cards) → redirect to home
- Study session: load cards sorted by box → show front → user clicks reveal → show back → user clicks correct/wrong → server action updates box → next card or end

## Testing Decisions

### What Makes a Good Test

- Test external behavior, not implementation details
- Test through the public interface of pure functions
- No mocking of database or React components for logic tests
- Each test should verify one specific behavior

### Test Seams

Two pure-function modules that all logic flows through:

**`lib/leitner.ts`**
- `getNextCard(cards)`: returns card with lowest box, or null
- `moveCard(card, correct)`: returns new card with updated box

**`lib/validation.ts`**
- `validateCard(front, back)`: returns `{ valid, errors }`

### Required Tests (from assignment)

1. A card in box 2 answered correctly moves to box 3
2. A card in box 5 answered correctly stays in box 5
3. A card in box 4 answered wrong goes to box 1
4. Given cards in boxes 3, 1, 2, the next card is the box-1 card
5. A card with an empty front is rejected with "Front is required"
6. A card with a 201-character back is rejected

### Test Framework

- Vitest (as specified in CLAUDE.md)
- Tests live in `__tests__/` or alongside source files as `*.test.ts`

## Out of Scope

- User authentication / login
- Anonymous user IDs or multi-tenancy
- Edit deck name
- Edit or delete individual cards
- Date-based spaced repetition intervals
- Images, rich text, or markdown in cards
- Import/export decks
- Statistics, charts, streaks, or reminders
- Sharing decks between users
- Any paid services or external APIs beyond Supabase

## Further Notes

- This is a 2-hour assignment; scope is intentionally minimal
- Delete deck with confirmation is a stretch goal but included per user request
- The app should be responsive and work on mobile screens
- All database access uses `SUPABASE_SECRET_KEY` from server-side code only
- Validation happens both client-side (for UX) and server-side (for security)
