## 2025-02-12 - Incorrect String Accumulation in Loop
**Learning:** Found a bug where `subTotal` was initialized as a number but `subTotal = parseFloat(subTotal + ...).toFixed(2)` turned it into a string after the first iteration. Subsequent iterations performed string concatenation instead of numeric addition (e.g., "10.00" + 20 -> "10.0020"). This resulted in incorrect totals for invoices with more than one item.
**Action:** When accumulating values in a loop, always ensure the accumulator remains a number. Apply `.toFixed()` only at the very end when displaying or storing the final result. Also, use `parseFloat` consistently to treat inputs as numbers.

## 2025-02-12 - Nested setState Calls vs Single Update
**Learning:** The `handleCalculateTotal` method was chaining 4 `setState` calls using callbacks. This forces multiple render cycles and is inefficient.
**Action:** Calculate all derived values first, then update the state in a single `setState` call. This batches the update and triggers only one re-render.
## 2025-05-20 - ItemRow Re-render Optimization
**Learning:** In a list where items are edited individually, passing non-memoized handlers (even if they depend on state) forces the entire list to re-render. By using `useCallback` with functional state updates (removing the state dependency) and `React.memo`, we can prevent all unrelated rows from re-rendering.
**Action:** Always prefer functional state updates in handlers passed to list items, and wrap list items in `React.memo`.
