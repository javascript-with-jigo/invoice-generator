## 2025-02-12 - Incorrect String Accumulation in Loop
**Learning:** Found a bug where `subTotal` was initialized as a number but `subTotal = parseFloat(subTotal + ...).toFixed(2)` turned it into a string after the first iteration. Subsequent iterations performed string concatenation instead of numeric addition (e.g., "10.00" + 20 -> "10.0020"). This resulted in incorrect totals for invoices with more than one item.
**Action:** When accumulating values in a loop, always ensure the accumulator remains a number. Apply `.toFixed()` only at the very end when displaying or storing the final result. Also, use `parseFloat` consistently to treat inputs as numbers.

## 2025-02-12 - Nested setState Calls vs Single Update
**Learning:** The `handleCalculateTotal` method was chaining 4 `setState` calls using callbacks. This forces multiple render cycles and is inefficient.
**Action:** Calculate all derived values first, then update the state in a single `setState` call. This batches the update and triggers only one re-render.

## 2026-01-23 - Derived State in Effect vs Render
**Learning:** `InvoiceForm` was using `useEffect` to calculate totals whenever items changed, causing a second render cycle (Change -> Render 1 -> Effect -> SetState -> Render 2).
**Action:** Move derived state calculations (totals) out of `state` and `useEffect`. Calculate them directly in the render body (using `useMemo` for optimization) to eliminate the second render.
