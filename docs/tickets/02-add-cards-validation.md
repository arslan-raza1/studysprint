# 02: Add cards with validation

**What to build:** Users can add flashcards to a deck. Each card has a front (question) and back (answer). Validation ensures both fields are required and limited to 200 characters. All validation logic lives in a pure function that is fully tested.

**Blocked by:** 01 (App skeleton + create & list decks)

**Status:** ready-for-agent

- [ ] Deck view page (`/deck/[id]`) shows the deck name and lists all cards
- [ ] "Add Card" form with front and back text inputs
- [ ] `lib/validation.ts` contains `validateCard(front, back)` returning `{ valid, errors }`
- [ ] Validation rejects empty front with error "Front is required"
- [ ] Validation rejects empty back with error "Back is required"
- [ ] Validation rejects front over 200 characters
- [ ] Validation rejects back over 200 characters
- [ ] Server action validates before inserting into Supabase
- [ ] New cards are created with `box = 1`
- [ ] Test: A card with an empty front is rejected with "Front is required"
- [ ] Test: A card with a 201-character back is rejected
