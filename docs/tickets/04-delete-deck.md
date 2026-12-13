# 04: Delete deck with confirmation

**What to build:** Users can delete a deck they no longer need. A confirmation dialog prevents accidental deletion. When a deck is deleted, all its cards are automatically removed (cascade delete).

**Blocked by:** 01 (App skeleton + create & list decks)

**Status:** ready-for-agent

- [ ] "Delete Deck" button on deck view page
- [ ] Clicking delete shows a confirmation dialog: "Are you sure you want to delete this deck? This cannot be undone."
- [ ] "Cancel" closes the dialog without deleting
- [ ] "Delete" confirms and removes the deck from Supabase
- [ ] Cards are automatically deleted via cascade (already configured in schema)
- [ ] After deletion, user is redirected to home page
- [ ] Deleted deck no longer appears in the deck list
