# Money pages

Two single-file web apps, hosted with GitHub Pages.

- `office.html` – Office Expense Book (Cash Office Expense and Online Expenses tabs, plus a Bills & reminders page)
- `personal.html` – Personal Expenses (expenses and income)
- `index.html` – links to both
- `ukg-expenses-webpage/` – Official Expenses, a separate Android-ready cash book for someone else (own data, works offline, CSV export with Debit / Credit)
- `*-icon.png` – Home Screen icons

Entries are stored in the browser on each device only (localStorage). Use the Backup everything button now and then.

## Edit
1. Edit the HTML file and save.
2. Commit and push to `main`.
3. GitHub Pages updates in 1–2 minutes. Pull down on the page to refresh.

When you change the app, change `const BUILD='...'` near the bottom of the script so open Home Screen apps pick up the update automatically.
