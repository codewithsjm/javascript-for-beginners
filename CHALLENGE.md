# Challenge: remember one more thing

1. Save the chosen category filter (all, food, transport, fun) so it survives a reload.
2. Add `lastVisit` to the state (an ISO date string) and show "Last visit: ..." under the heading.
3. Open DevTools > Application > Local Storage and edit the saved JSON by hand. Break it on purpose.
   Does the `catch` in `loadState` save you?
