# Formatting and parsing dates in `date-ranges.ts`

These notes explain the helpers in `apps/web/src/date-ranges.ts` that turn dates into text and text back into dates. They are used by the reporting-period dropdown and the "Set date range" dialog on the dashboard.

Every output below came from running the real functions on a machine set to Lagos time (GMT+1).

```text
                    Date  ──formatRange──────▶  "19th Sep 2026 – 25th Sep 2026"   (dropdown button)
                    Date  ──formatDateInput──▶  "22nd December, 2026"             (dialog input)
   "22nd December, 2026"  ──parseDateInput───▶  Date | null                       (what the user typed)
```

```text
┌──────────────────────────────────────────────┐
│ 📅  19th Sep 2026 – 25th Sep 2026        ⌄   │  ← formatRange
└──────────────────────────────────────────────┘
┌────────────────────── Set date range ──────────────────── ✕ ┐
│ Start date                     End date                     │
│ ╭──────────────────────────╮   ╭──────────────────────────╮ │
│ │ 1st September, 2026      │   │ 25th September, 2026     │ │  ← formatDateInput fills these,
│ ╰──────────────────────────╯   ╰──────────────────────────╯ │    parseDateInput reads them back
└─────────────────────────────────────────────────────────────┘
```

## Pattern tokens

`format` and `parse` from date-fns both take a pattern string. Letters are tokens that stand for parts of the date. Everything else, such as spaces and commas, is copied as-is.

| Token  | Meaning                         | Example     |
| ------ | ------------------------------- | ----------- |
| `d`    | day of the month                | `1`, `25`   |
| `do`   | day with its ending (st/nd/rd/th) | `1st`, `22nd` |
| `MM`   | month number, two digits        | `09`        |
| `MMM`  | short month name                | `Sep`       |
| `MMMM` | full month name                 | `September` |
| `yyyy` | year                            | `2026`      |

Case matters. `mm` means minutes, not months. `YYYY` is a different kind of year (the week-numbering year) that can be off by one around New Year. Always use `yyyy` and `d`.

## `formatRange`

```ts
export function formatRange({ from, to }: DateRange) {
	const start = format(from, "do MMM yyyy");
	const end = format(to, "do MMM yyyy");
	return start === end ? start : `${start} – ${end}`;
}
```

This turns a `{ from, to }` range into the text on the dropdown button. It formats each end with the short pattern `"do MMM yyyy"`, then joins them with an en dash (`–`). If both ends are the same day, it shows one date.

| Input                                   | Output                            |
| --------------------------------------- | --------------------------------- |
| from 19 Sep 2026, to 25 Sep 2026        | `19th Sep 2026 – 25th Sep 2026`   |
| from 25 Sep 2026, to 25 Sep 2026        | `25th Sep 2026`                   |
| from 25 Sep 2026 09:00, to 25 Sep 2026 18:00 | `25th Sep 2026`              |
| from 29 Dec 2025, to 4 Jan 2026         | `29th Dec 2025 – 4th Jan 2026`    |

The third row shows why the function compares the formatted strings rather than the `Date` objects. The two times are different, but they fall on the same day, so the label should show one date. Comparing two `Date` objects with `===` checks whether they are the same object, not whether they are the same date, so it would say they differ.

## `inputPattern`

```ts
const inputPattern = "do MMMM, yyyy";
```

This is the pattern for the dialog's text inputs. It uses the full month name and a comma so it matches the design's placeholder, "Eg. 22nd December, 2026". `formatDateInput` and `parseDateInput` share this one constant, so text the app writes can always be read back.

## `formatDateInput`

```ts
export function formatDateInput(date: Date) {
	return format(date, inputPattern);
}
```

This fills the dialog's inputs when it opens with the current range.

| Input        | Output                 |
| ------------ | ---------------------- |
| 22 Dec 2026  | `22nd December, 2026`  |
| 1 Sep 2026   | `1st September, 2026`  |
| 2 Sep 2026   | `2nd September, 2026`  |
| 3 Sep 2026   | `3rd September, 2026`  |
| 11 Sep 2026  | `11th September, 2026` |
| 21 Sep 2026  | `21st September, 2026` |

The `o` in `do` handles English endings, including the exceptions. 11th, 12th and 13th take "th", while 21st, 22nd and 23rd do not.

## `parseDateInput`

```ts
export function parseDateInput(text: string): Date | null {
	const date = parse(text.trim(), inputPattern, startOfToday());
	return isValid(date) ? date : null;
}
```

This reads what the user typed and returns a `Date`, or `null` if the text isn't a real date in the expected format.

- **`text.trim()`** removes spaces at the start and end, so accidental spaces don't cause a rejection.
- **`parse(text, pattern, referenceDate)`** reads the text using the same tokens as `format`, in reverse. The third argument fills in any parts the pattern doesn't include. The pattern has no time, and passing `startOfToday()` means the result is at midnight rather than at the current time.
- **`isValid(date)`**: when the text doesn't match, `parse` returns an "Invalid Date" instead of throwing an error. `isValid` detects that, and the function returns `null`, which is simpler for the dialog to check.

| Typed text                  | Result                    | Why                                          |
| --------------------------- | ------------------------- | -------------------------------------------- |
| `22nd December, 2026`       | Tue 22 Dec 2026, 00:00    | Matches the pattern exactly                  |
| `  22nd December, 2026  `   | Tue 22 Dec 2026, 00:00    | `trim()` removes the extra spaces            |
| `22nd december, 2026`       | Tue 22 Dec 2026, 00:00    | Month names are matched ignoring case        |
| `22nd Dec, 2026`            | Tue 22 Dec 2026, 00:00    | `MMMM` also accepts the short name           |
| `22 December 2026`          | `null`                    | Missing "nd" and the comma                   |
| `2026-12-22`                | `null`                    | Different format                             |
| `30th February, 2026`       | `null`                    | February has no 30th                         |
| `22nd December`             | `null`                    | No year                                      |
| `hello`                     | `null`                    | Not a date                                   |
| (empty)                     | `null`                    | Nothing to read                              |

The `30th February` row matters. `new Date(2026, 1, 30)` quietly rolls over to 2 March. `parse` refuses the date instead. That is the same class of bug as BUG-001 in `BUGS.md`, where the API saved impossible dates because `Date.parse` rolled them over.

## How the dialog uses them

```text
dialog opens
  └─ formatDateInput(range.from) → "1st September, 2026"   (Start input)
  └─ formatDateInput(range.to)   → "25th September, 2026"  (End input)

user types
  └─ parseDateInput(startText) → Date | null
  └─ parseDateInput(endText)   → Date | null
       ├─ either is null     → show "Use a date like 22nd December, 2026", Apply disabled
       ├─ end before start   → show "End date must be on or after the start date", Apply disabled
       └─ both valid         → Apply enabled

Apply
  └─ formatRange({ from, to }) → "1st Sep 2026 – 25th Sep 2026" on the dropdown button
```
