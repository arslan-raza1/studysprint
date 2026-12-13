# 03: Study mode with Leitner boxes

**What to build:** Users can study a deck using the Leitner box system. Cards are shown front-first, then revealed. Marking correct moves the card up a box (max 5); marking wrong sends it back to box 1. Cards in lower boxes appear first.

**Blocked by:** 02 (Add cards with validation)

**Status:** ready-for-agent

- [ ] "Study" button on deck view navigates to `/deck/[id]/study`
- [ ] `lib/leitner.ts` contains pure functions:
  - `getNextCard(cards)`: returns card with lowest box number, or null if empty
  - `moveCard(card, correct)`: returns new card with updated box
- [ ] Study page shows the front of the current card
- [ ] "Show Answer" button reveals the back
- [ ] "Correct" button moves card up one box (max 5) and shows next card
- [ ] "Wrong" button moves card to box 1 and shows next card
- [ ] Box changes are saved to Supabase
- [ ] When no cards remain, show "Study session complete" and link back to deck
- [ ] If deck has no cards, show "No cards to study" message
- [ ] Test: A card in box 2 answered correctly moves to box 3
- [ ] Test: A card in box 5 answered correctly stays in box 5
- [ ] Test: A card in box 4 answered wrong goes to box 1
- [ ] Test: Given cards in boxes 3, 1, 2, the next card is the box-1 card
