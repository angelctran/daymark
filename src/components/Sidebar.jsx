Where it goes matters. The combined block has to sit at the very bottom of the file, after the timer section. If you leave it where the big tablet block is now, the add-task and timer base rules further down would override it and break the layout on larger screens. The 901px desktop block also has to come after it, or the desktop sidebar and padding stop working.

Steps

Cut all four @media (min-width: 681px) { … } blocks out of the file: the weekly summary one, the big tablet one, the add-task one and the timer one.
Cut the @media (min-width: 901px) { … } desktop block too.
At the end of the file, paste one block with these sub-comments, then the 901px block after it:
/* #########################################################
   5. Larger screens
   ######################################################### */
@media (min-width: 681px) {
  /* Layout and sidebar */
  .app { … }
  .sidebar { … }
  /* paste everything from the big tablet block here,
     from .app down to .summary-stats, unchanged
     (minus .dashboard-grid, which you're deleting) */

  /* Weekly summary */
  .wins-groups {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .day-mood-label {
    font-size: 9px;
  }

  /* Add task */
  .add-task-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .add-task-grid .wide {
    grid-column: 1 / -1;
  }

  /* Timer */
  .timer-box { padding: 28px; }
  .timer-mode-button { padding: 18px 12px; font-size: 1.4rem; }
  .timer-display { margin: 2rem 0; font-size: clamp(3rem, 7vw, 6rem); }
  .timer-button { font-size: 1.75rem; }
  .timer-button-start { font-size: 2rem; }
  .timer-secondary-controls { gap: 40px; }
  .timer-box .material-symbols-outlined { font-size: 2.5rem; }
}

/* Desktop */
@media (min-width: 901px) {
  /* your existing 901px rules, unchanged */
}

Inside the block, keep the rules exactly as they are now and only move them. Leave the 701px login block and the reduced-motion block where they are. Afterwards, check the overview, tasks and timer pages at a wide window size to confirm nothing shifted.

so then for the app.css what do i do for the .app selecotr where do i put that and what is it for

Sorry, the .app { … } in my example was just a placeholder for a rule you already have. You don't need to write anything new.

.app is the outer wrapper around the sidebar and the main content. There are two .app rules, and they do different jobs:

At the top, under "App shell and sidebar": .app { display: flex; flex-direction: column; … }. This is the phone layout, with the sidebar stacked above the content. Leave it where it is.
Inside the big tablet 681px block: this one moves into the new combined block, unchanged:
.app {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
}

It puts the sidebar on the left once the screen is 681px or wider.

So the combined block starts with that .app, then .sidebar, .brand and the rest of the tablet block in the same order you have them now.

This part looks good. Here's what to do with it:

1. Delete the .dashboard-grid { … } rule that's still inside the 681px block (the 4 lines after h1 { … }).

2. Cut the whole @media (min-width: 681px) { … } block and the @media (min-width: 901px) { … } block below it. Paste them at the very end of the file, after the timer section, with the 681px block first and the 901px block after it. Then move the weekly summary, add-task and timer 681px rules into that one 681px block under the sub-comments, like I showed before.

3. Leave the reduced-motion block where it is.

4. Clean-up: you now have two .add-task-hint rules in a row. Merge them into one:

.add-task-hint {
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 12px;
}

5. Change the old "Larger screens" comment above where the block used to be, or move it to the end along with the block, so it stays next to the media queries.

/* =========================================================
   styles.css — single stylesheet for the whole site

   Sections, in cascade order (each keeps its original file name):
     1. app.css     base, layout, dashboard, tasks table, check-in, summary
     2. tasks.css   add-task form and task timestamps (merged into app)
     3. auth.css    login page
     4. timer.css   timer page (file name assumed)

   Load this one file on every page. Mobile-first throughout:
   base rules are the phone layout, media queries add larger screens.
   ========================================================= */

@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap");


/* #########################################################
   1. FROM app.css
   ######################################################### */

/* ---------- [app.css] Tokens and resets ---------- */
:root {
  color-scheme: light;
  --ink: #293b36;
  --muted: #78847d;
  --paper: #fbfbf7;
  --white: #fff;
  --line: #e8ebe3;
  --green: #587b69;
  --green-dark: #3e6152;
  --green-pale: #eaf1e9;
  --coral: #dc806c;
  --coral-pale: #fbede7;
  --yellow: #eabf5a;
  --yellow-pale: #fbf4df;
  --blue: #7195a1;
  --blue-pale: #eaf1f2;
  --shadow: 0 16px 42px rgba(55, 72, 61, 0.07);
}

{
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 24px;
}
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  line-height: 1.55;
}
a {
  color: inherit;
  text-decoration: none;
}
button,
input,
textarea {
  font: inherit;
}
button,
a {
  -webkit-tap-highlight-color: transparent;
}

/* ---------- [app.css] App shell and sidebar ---------- */
.app {
  display: flex;
  flex-direction: column;
  width: min(1440px, 100%);
  height: 100vh;
  margin: auto;
}
.sidebar {
  display: flex;
  flex: none;
  flex-direction: column;
  width: 100%;
  padding: 10px 13px;
  border-bottom: 1px solid var(--line);
  background: #f7f8f2;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  margin: 0 0 9px 2px;
  font:
    800 19px "Manrope",
    sans-serif;
  letter-spacing: -0.5px;
}
.brand-mark {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 9px;
  background: var(--green);
  color: white;
  font-size: 16px;
}
.brand-mark::before {
  content: "✳";
}
.nav-label,
.eyebrow {
  margin: 0 0 11px;
  color: #929b92;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.1px;
}
.nav-label {
  display: none;
  padding-left: 10px;
}
.nav-list {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}
.nav-list::-webkit-scrollbar {
  display: none;
}
.nav-link {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 6px;
  min-height: 34px;
  padding: 0 9px;
  border-radius: 7px;
  color: #68756e;
  font-size: 10px;
  font-weight: 600;
  transition:
    background 0.2s,
    color 0.2s;
}
.nav-link:hover,
.nav-link:focus-visible,
.nav-link.active {
  background: var(--green-pale);
  color: var(--green-dark);
  outline: none;
}
.nav-icon {
  width: auto;
  text-align: center;
  font-size: 13px;
}
.nav-number {
  display: none;
  margin-left: auto;
  color: #8c968f;
  font-size: 11px;
}
.sidebar-bottom {
  display: none;
  margin-top: auto;
}
.brand img {
  display: block;
  height: 60px;
  width: auto;
}
.greeting-bunny {
  display: inline-block;
  width: 60px;
  height: auto;
  margin-left: 8px;
  vertical-align: middle;
}
.streak {
  display: flex;
  gap: 11px;
  align-items: center;
  margin: 0 2px 18px;
  padding: 13px 11px;
  border: 1px solid #e8ebdf;
  border-radius: 8px;
  background: #fffdf6;
}
.streak-icon {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 50%;
  background: var(--yellow-pale);
  color: #bb8e30;
}
.streak strong,
.streak small,
.profile-copy strong,
.profile-copy small {
  display: block;
}
.streak strong {
  font-size: 12px;
}
.streak small,
.profile-copy small {
  color: var(--muted);
  font-size: 10px;
}
.profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 5px 0;
  border-top: 1px solid var(--line);
}
.avatar {
  display: grid;
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: #e7d9c7;
  color: #765e45;
  font-size: 11px;
  font-weight: 700;
}
.profile-copy strong {
  font-size: 12px;
}

/* ---------- [app.css] Main area and top bar ---------- */
.main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 0 16px 40px;
  overflow-y: auto;
  scroll-behavior: smooth;
  scroll-padding-top: 24px;
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 53px;
  border-bottom: 1px solid var(--line);
}
.topbar-date {
  color: #7b867f;
  font-size: 10px;
}
.topbar-date strong {
  color: var(--ink);
  font-weight: 600;
}
.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.topbar-right .avatar {
  width: 29px;
  height: 29px;
}
.icon-button {
  display: grid;
  grid-template-columns: 1fr 0;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--white);
  color: #65736b;
  font-size: 15px;
}

/* ---------- [app.css] Headings and greeting ---------- */
.today {
  padding: 22px 0 18px;
}
.greeting-row {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 18px;
}
h1,
h2,
h3,
p {
  margin-top: 0;
}
h1,
h2,
h3 {
  font-family: "Manrope", sans-serif;
}
h1 {
  margin-bottom: 5px;
  font-size: 24px;
  line-height: 1.2;
  letter-spacing: -0.6px;
}
h2 {
  margin-bottom: 5px;
  font-size: 23px;
  letter-spacing: -0.4px;
}
h3 {
  margin-bottom: 5px;
  font-size: 15px;
}
.primary-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 39px;
  padding: 0 15px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
}
.greeting-row .primary-link {
  min-height: 34px;
  padding: 0 10px;
  font-size: 10px;
  white-space: nowrap;
}
.primary-link {
  background: var(--green);
  color: white;
}
.primary-link:hover,
.primary-link:focus-visible {
  background: var(--green-dark);
  outline: 2px solid #a6c5b3;
  outline-offset: 2px;
}

/* ---------- [app.css] Dashboard panels ---------- */
.panel {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  box-shadow: 0 2px 7px rgba(50, 65, 54, 0.025);
}
.panel-pad {
  padding: 16px;
}
.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 15px;
}
.panel-heading h2,
.panel-heading h3 {
  margin: 0;
}
.text-link {
  color: var(--green-dark);
  font-size: 11px;
  font-weight: 700;
}
.text-link:hover {
  text-decoration: underline;
}

/* ---------- [app.css] Progress card ---------- */
.progress-card {
  padding: 18px 20px;
  border: 1px solid #e6eade;
  border-radius: 8px;
  background: #f0f4eb;
}
.progress-top {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: start;
}
.progress-title {
  margin: 0 0 3px;
  font:
    700 15px "Manrope",
    sans-serif;
}
.progress-copy {
  margin: 0;
  color: #748177;
  font-size: 11px;
}
.progress-count {
  color: var(--green-dark);
  font:
    800 21px "Manrope",
    sans-serif;
  white-space: nowrap;
}
.progress-denominator {
  font-size: 11px;
  font-weight: 600;
}
.progress-track {
  height: 7px;
  margin-top: 15px;
  overflow: hidden;
  border-radius: 8px;
  background: #dce5d8;
}
.progress-fill {
  width: 58%;
  height: 100%;
  border-radius: inherit;
  background: #709478;
}

/* ---------- [app.css] Task list (dashboard) ---------- */
.task-list {
  display: grid;
  margin-top: 10px;
}
.task-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) auto;
  align-items: center;
  gap: 11px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f1ec;
}
.task-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
.task-check {
  width: 15px;
  height: 15px;
  border: 1.5px solid #bdc9bd;
  border-radius: 4px;
}
.task-check.done {
  display: grid;
  place-items: center;
  border-color: var(--green);
  background: var(--green);
  color: white;
  font-size: 10px;
}
.task-name {
  margin: 0;
  font-size: 12px;
  font-weight: 700;
}
.task-meta {
  margin: 3px 0 0;
  color: var(--muted);
  font-size: 10px;
}
.task-due {
  padding: 4px 7px;
  border-radius: 4px;
  background: var(--coral-pale);
  color: #b66d5a;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}
.task-due.soon {
  background: var(--yellow-pale);
  color: #a27c2f;
}
.pin {
  color: #d49d42;
  font-size: 15px;
}

/* ---------- [app.css] Week strip ---------- */
.week-days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
}
.day {
  min-height: 74px;
  padding: 7px 2px;
  border: 1px solid #eef0e9;
  border-radius: 6px;
  text-align: center;
}
.day.today-day {
  border-color: #86a58b;
  background: #f0f5ef;
}
.day-name,
.day-date {
  display: block;
}
.day-name {
  color: #859087;
  font-size: 8px;
  font-weight: 700;
  text-transform: uppercase;
}
.day-date {
  margin-top: 3px;
  font-size: 11px;
  font-weight: 700;
}
.day-dot {
  display: block;
  width: 5px;
  height: 5px;
  margin: 7px auto 0;
  border-radius: 50%;
  background: var(--coral);
}
.day-dot.green {
  background: #7a9b7e;
}
.day-dot.yellow {
  background: var(--yellow);
}

/* ---------- [app.css] reminder ---------- */
.reminder {
  display: flex;
  gap: 11px;
  align-items: start;
  padding: 13px 15px;
  border: 1px solid #f1ddd6;
  border-radius: 7px;
  background: #fff8f5;
}
.reminder.task-reminder {
  margin-bottom: 14px;
}
.reminder-icon {
  color: #cb7764;
  font-size: 16px;
}
.reminder strong {
  display: block;
  margin-bottom: 2px;
  font-size: 11px;
}
.reminder p {
  margin: 0;
  color: #837872;
  font-size: 10px;
}

/* ---------- [app.css] Page sections ---------- */
.page-section {
  padding-top: 40px;
  scroll-margin-top: 10px;
}
.page-section + .page-section {
  margin-top: 40px;
  border-top: 1px solid var(--line);
}
.page-intro {
  margin-bottom: 20px;
}
.page-intro .eyebrow {
  margin-bottom: 7px;
}
.page-intro p {
  max-width: 560px;
  margin-bottom: 0;
  color: var(--muted);
  font-size: 12px;
}

/* ---------- [app.css] Filters and tasks table ---------- */
.filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-bottom: 15px;
}
.filter {
  padding: 6px 11px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: white;
  color: #758078;
  font-size: 10px;
}
.filter.selected {
  border-color: #d5e3d6;
  background: #eef4eb;
  color: var(--green-dark);
  font-weight: 700;
}
.table {
  overflow: visible;
}
.table-head,
.table-task {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px 8px;
  padding: 13px 12px;
}
.table-head {
  display: none;
  background: #f8f9f5;
  color: #929b92;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
}
.table-task {
  min-height: 62px;
  border-top: 1px solid #f0f1ec;
}
.table-title {
  display: flex;
  align-items: center;
  grid-column: 1 / -1;
  gap: 10px;
  min-width: 0;
}
.table-title-copy {
  min-width: 0;
}
.table-title-copy strong {
  display: block;
  overflow: hidden;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.table-title-copy small {
  display: block;
  color: var(--muted);
  font-size: 9px;
}
.table-cell {
  color: #68756d;
  font-size: 10px;
}
.table-cell::before {
  content: attr(data-label) ": ";
  color: #969e97;
  font-size: 9px;
}
.status {
  width: fit-content;
  padding: 4px 7px;
  border-radius: 4px;
  background: #f8f0dc;
  color: #9e7b35;
  font-size: 9px;
  font-weight: 700;
}
.status.done-status {
  background: #e9f2e9;
  color: #5c8062;
}
.edit-label {
  justify-self: end;
  color: #77847a;
  font-size: 10px;
  font-weight: 600;
}
.task-note {
  margin: 11px 0 0;
  color: var(--muted);
  font-size: 10px;
}

/* ---------- [app.css] Check-in page ---------- */
.checkin-panel {
  max-width: 680px;
}
.mood-fieldset {
  padding: 0;
  margin: 0;
  border: 0;
}
.mood-fieldset legend {
  margin-bottom: 12px;
  font-size: 11px;
  font-weight: 700;
}
.mood-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 9px;
  margin: 17px 0 20px;
}
.mood-option {
  display: grid;
  min-height: 83px;
  align-content: center;
  justify-items: center;
  gap: 7px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: white;
  color: #627067;
  font-size: 10px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
}
.mood-option:nth-child(1) {
  background: #f3f7ee;
}
.mood-option:nth-child(2) {
  background: #f2f6f5;
}
.mood-option:nth-child(3) {
  background: #fbf6e9;
}
.mood-option:nth-child(4) {
  background: #fbf0ec;
}
.mood-face {
  font-size: 25px;
}

.checkin-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}
.reflection-card {
  max-width: 680px;
  padding: 20px;
}

.reflection-prompt {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-top: 18px;
  padding: 12px;
  border-radius: 6px;
  background: #f7f8f2;
  color: #718078;
  font-size: 11px;
}
.reflection-field {
  display: block;
  margin-bottom: 8px;
  font-size: 11px;
  font-weight: 700;
}
.reflection-box {
  display: block;
  width: 100%;
  min-height: 90px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: #fdfdfa;
  color: var(--ink);
  font-size: 11px;
  resize: vertical;
}
.reflection-box::placeholder {
  color: #96a098;
}
.reflection-box:focus {
  outline: 2px solid var(--green);
  outline-offset: 1px;
}
.footer-note {
  padding: 32px 0 10px;
  color: #96a098;
  font-size: 10px;
  text-align: center;
}

/* ---------- [app.css] Reminder pop-up ---------- */
/* Hidden until the bell links to #reminders. */
.reminder-badge {
  justify-self: end;
  align-self: start;
  margin: -4px -4px 0 0;
  display: grid;
  width: 16px;
  height: 16px;
  place-items: center;
  border-radius: 50%;
  background: var(--coral);
  color: white;
  font-size: 9px;
  font-weight: 700;
}
.reminder-popup {
  display: none;
  position: fixed;
  top: 70px;
  right: 24px;
  z-index: 10;
  width: min(330px, calc(100% - 32px));
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  box-shadow: var(--shadow);
}
.reminder-popup:target {
  display: grid;
  gap: 8px;
}
.reminder-popup .panel-heading {
  margin-bottom: 4px;
}
.reminder-popup h2 {
  font-size: 15px;
}

/* ---------- [app.css] Check-in summary (calendar above the textbox) ---------- */
.checkin-summary {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}
.day-count {
  display: block;
  margin-top: 7px;
  color: var(--green-dark);
  font-size: 9px;
  font-weight: 700;
}
.done-title {
  margin: 14px 0 4px;
  font-size: 11px;
  font-weight: 700;
}
.done-list {
  margin: 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 11px;
}

/* Mood choices are real radio buttons now */
.mood-option input {
  margin: 0;
  accent-color: var(--green);
}
.mood-option:has(input:checked) {
  border-color: var(--green);
  outline: 1px solid var(--green);
}

/* "Saved" message, only shown after clicking Save (links to #checkin-saved) */
.saved-note {
  display: none;
  max-width: 680px;
  margin-bottom: 14px;
  padding: 12px;
  border-radius: 6px;
  background: var(--green-pale);
  color: var(--green-dark);
  font-size: 11px;
  font-weight: 700;
}
.saved-note:target,
.saved-note.show {
  display: block;
}
button.primary-link {
  border: none;
  cursor: pointer;
}
.checkin-actions + .saved-note {
  margin: 14px 0 0;
}

/* ---------- [app.css] Weekly summary ---------- */
.summary-stats {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  max-width: 680px;
  margin-bottom: 12px;
}
.stat-number {
  display: block;
  color: var(--green-dark);
  font:
    800 21px "Manrope",
    sans-serif;
}
.stat-label {
  color: var(--muted);
  font-size: 11px;
}
.summary-list {
  margin: 0;
  padding-left: 18px;
  font-size: 12px;
}
.summary-list li + li {
  margin-top: 6px;
}

/* Mood across the week */
.weekly-panel {
  max-width: 680px;
  margin-bottom: 12px;
}
.day-mood-face {
  display: block;
  margin-top: 6px;
  font-size: 20px;
  line-height: 1;
}
.day-mood-label {
  display: block;
  margin-top: 5px;
  color: var(--green-dark);
  font-size: 8px;
  font-weight: 700;
  line-height: 1.2;
}
.day.mood-good {
  background: #f3f7ee;
}
.day.mood-steady {
  background: #f2f6f5;
}
.day.mood-tired {
  background: #fbf6e9;
}
.day.mood-a-lot {
  background: #fbf0ec;
}
.day.mood-none {
  border-style: dashed;
}
.day.mood-none .day-mood-face,
.day.mood-none .day-mood-label {
  color: var(--muted);
}
button.day {
  width: 100%;
  background: var(--white);
  color: inherit;
  cursor: pointer;
}
button.day:hover {
  border-color: #b9cbbd;
}
button.day:focus-visible {
  outline: 2px solid #a6c5b3;
  outline-offset: 2px;
}
.day.selected {
  border-color: var(--green);
  outline: 1px solid var(--green);
}

/* Reflection for the selected day */
.day-reflection {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.day-reflection .done-title {
  margin-top: 0;
}
.day-reflection-mood {
  margin: 0 0 6px;
  color: var(--green-dark);
  font-size: 11px;
  font-weight: 700;
}
.day-reflection-note {
  margin: 0;
  padding: 10px 12px;
  border-left: 3px solid var(--green);
  border-radius: 4px;
  background: var(--green-pale);
  font-size: 12px;
}
.day-reflection-empty {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}

/* Wins this week */
.wins-groups {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px 20px;
}
.wins-group .done-title {
  margin-top: 0;
}
.wins-group .done-list li + li {
  margin-top: 3px;
}
.wins-count {
  color: var(--muted);
  font-weight: 400;
}

/* ---------- [app.css] Utilities ---------- */
.sr-only {
  display: block;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.image-credits {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  color: #5f6b64;
  font-size: 10px;
}
.image-credits a {
  text-decoration: underline;
}

/* Respect the "reduce motion" setting (applies to every page) */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}


/* #########################################################
   2. FROM tasks.css  (add-task form and task timestamps)
   Reuses .field, .primary-link and .panel.
   ######################################################### */

/* ---------- [tasks.css] 1. Add-task form ---------- */
.add-task {
  margin-bottom: 18px;
}
.add-task h3 {
  margin-bottom: 2px;
}
.add-task-hint {
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 12px;
}
/* One column on phones */
.add-task-grid {
  display: grid;
  grid-template-columns: 1fr;
  column-gap: 14px;
}

.add-task-submit {
  border: 0;
  cursor: pointer;
}

/* ---------- [tasks.css] 2. Timestamp line under each task title ---------- */
.table-title-copy .task-stamp {
  margin-top: 1px;
  color: #8a948c;
}
.task-stamp time {
  white-space: nowrap;
}

/* #########################################################
   3. FROM auth.css  (login page)
   Reuses colors from section 1, like var(--green), var(--line).
   ######################################################### */

/* ---------- [auth.css] 1. Page background ---------- */
/* Centers one card in the middle of the screen. */
.auth-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 16px;
}

/* ---------- [auth.css] 2. Login card ---------- */
/* One column on phones: welcome panel on top, form below. */
.auth-card {
  display: grid;
  grid-template-columns: 1fr;
  width: min(880px, 100%);
  margin-block: auto;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--white);
  box-shadow: var(--shadow);
}

.auth-welcome {
  padding: 26px 22px;
  background: var(--green-pale);
}
.auth-welcome h1 {
  margin-bottom: 12px;
  font-size: 22px;
}
.auth-welcome p {
  margin-bottom: 0;
  color: #5f6b64;
  font-size: 14px;
}

.auth-form {
  padding: 26px 22px;
  align-self: center;
}
.auth-form h2 {
  font-size: 22px;
}
.auth-form .lede {
  margin-bottom: 22px;
  color: #5f6b64;
  font-size: 14px;
}

/* ---------- [auth.css] 3. Form fields ---------- */
.field {
  margin-bottom: 14px;
}
.field label {
  display: block;
  margin-bottom: 5px;
  font-size: 13px;
  font-weight: 700;
}
.field input,
.field select {
  width: 100%;
  height: 44px;
  padding: 0 13px;
  border: 1px solid #b9c2bb;
  border-radius: 7px;
  background: var(--white);
  color: var(--ink);
  font-size: 15px;
}
/* Highlight the box the user is typing in */
.field input:focus,
.field select:focus {
  outline: 2px solid var(--green);
  outline-offset: 1px;
}

/* ---------- [auth.css] 4. Buttons and links ---------- */
.button {
  display: block;
  width: 100%;
  padding: 13px;
  border: 0;
  border-radius: 7px;
  background: var(--green-dark);
  color: var(--white);
  font-size: 15px;
  font-weight: 700;
  text-align: center;
}
.button:hover,
.button:focus-visible {
  background: var(--green);
}
/* A smaller button that is not full width */
.button.small {
  display: inline-block;
  width: auto;
  padding: 12px 22px;
}

/* ---------- [auth.css] 5. Desktop size ---------- */
/* On larger screens, put the welcome panel and form side by side. */
@media (min-width: 701px) {
  .auth-body {
    padding: 24px 20px;
  }
  .auth-card {
    grid-template-columns: 1fr 1fr;
  }
  .auth-welcome {
    padding: 34px 32px;
  }
  .auth-welcome h1 {
    font-size: 26px;
  }
  .auth-form {
    padding: 36px 38px;
  }
}

/* ---------- [timer.css] Page layout ---------- */
.timer-body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.timer-page {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.timer-main {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.timer-box {
  width: 100%;
  max-width: 1000px;
  margin: 24px auto;
  padding: 20px;
  border-radius: 10px;
  background-color: var(--green);
  box-shadow: var(--shadow);
  font-family: "Sniglet", cursive;
  text-align: center;
}

/* ---------- [timer.css] Mode buttons ---------- */
.timer-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.timer-mode-button {
  flex: 1 1 auto;
  padding: 12px 6px;
  border: 0;
  border-radius: 10px;
  background-color: var(--green-dark);
  color: var(--paper);
  font-size: 1rem;
  cursor: pointer;
}

.timer-mode-button.is-active {
  background-color: var(--paper);
  color: var(--green-dark);
}

/* ---------- [timer.css] Display and controls ---------- */
.timer-display {
  margin: 1.5rem 0;
  color: var(--yellow-pale);
  font-family: "Press Start 2P", cursive;
  font-size: 2.5rem;
  font-weight: bold;
}

.timer-controls {
  display: grid;
  gap: 12px;
}

.timer-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 24px;
  border: 0;
  border-radius: 10px;
  background: var(--green-dark);
  color: var(--paper);
  font-size: 1.25rem;
}

.timer-button-start {
  background-color: var(--paper);
  color: var(--green-dark);
  font-size: 1.5rem;
}

.timer-secondary-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.timer-box .material-symbols-outlined {
  font-size: 1.75rem;
}


@media (min-width: 681px) {
/* ---------- [app.css] Larger screens ---------- */
/* Mobile-first: everything above is the phone layout, and these
   queries only add what changes as the screen grows. */

/* Tablet and up: sidebar moves to the left */
  .app {
    display: grid;
    grid-template-columns: 190px minmax(0, 1fr);
  }
  .sidebar {
    padding: 30px 18px 20px;
    overflow-y: auto;
    border-right: 1px solid var(--line);
    border-bottom: 0;
  }
  .brand {
    margin: 0 0 42px 8px;
    font-size: 22px;
  }
  .brand-mark {
    width: 27px;
    height: 27px;
  }
  .nav-label,
  .sidebar-bottom {
    display: block;
  }
  .nav-list {
    display: grid;
    gap: 5px;
    overflow-x: visible;
    scrollbar-width: auto;
  }
  .nav-link {
    flex: 0 1 auto;
    gap: 12px;
    min-height: 42px;
    padding: 0 11px;
    font-size: 13px;
  }
  .nav-icon {
    width: 19px;
    font-size: 16px;
  }
  .nav-number {
    display: inline;
  }
  .main {
    padding: 0 25px 64px;
  }
  .topbar {
    min-height: 76px;
  }
  .topbar-date {
    font-size: 12px;
  }
  .icon-button {
    width: 36px;
    height: 36px;
  }
  .topbar-right .avatar {
    width: 34px;
    height: 34px;
  }
  .today {
    padding-top: 30px;
  }
  .greeting-row {
    align-items: end;
  }
  .greeting-row .primary-link {
    min-height: 39px;
    padding: 0 15px;
    font-size: 12px;
    white-space: normal;
  }
  h1 {
    font-size: clamp(24px, 3vw, 32px);
  }
  .panel-pad {
    padding: 20px;
  }
  .week-days {
    gap: 7px;
  }
  .day {
    min-height: 89px;
    padding: 9px 5px;
  }
  .day-name {
    font-size: 9px;
  }
  .day-date {
    font-size: 13px;
  }
  .page-section {
    padding-top: 57px;
  }
  .table {
    overflow: hidden;
  }
  .table-head,
  .table-task {
    grid-template-columns: minmax(0, 1fr) 88px 92px 57px 35px;
    gap: 8px;
    padding: 12px 11px;
  }
  .table-head {
    display: grid;
  }
  .table-title {
    grid-column: auto;
  }
  .table-cell::before {
    content: none;
  }
  .edit-label {
    justify-self: auto;
  }
  .mood-options {
    grid-template-columns: repeat(4, 1fr);
  }
  .mood-option {
    min-height: 105px;
  }
  .summary-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  /*Weekly Summary*/
  .wins-groups {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .day-mood-label {
    font-size: 9px;
  }
/* ---------- [tasks.css] 3. Larger screens ---------- */
/* Two columns, with the task name spanning the full width. */
  .add-task-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .add-task-grid .wide {
    grid-column: 1 / -1;
  }

/* ---------- [timer.css] Larger screens ---------- */
  .timer-box {
    padding: 28px;
  }

  .timer-mode-button {
    padding: 18px 12px;
    font-size: 1.4rem;
  }

  .timer-display {
    margin: 2rem 0;
    font-size: clamp(3rem, 7vw, 6rem);
  }

  .timer-button {
    font-size: 1.75rem;
  }

  .timer-button-start {
    font-size: 2rem;
  }

  .timer-secondary-controls {
    gap: 40px;
  }
  .timer-box .material-symbols-outlined {
    font-size: 2.5rem;
  }
}

/* Desktop: wider sidebar, roomier content */
@media (min-width: 901px) {
  .app {
    grid-template-columns: 232px minmax(0, 1fr);
  }
  .main {
    padding: 0 42px 64px;
  }
  .table-head,
  .table-task {
    grid-template-columns: minmax(0, 1fr) 115px 115px 65px 45px;
    gap: 12px;
    padding: 12px 16px;
  }
} how is it now

This looks right now. There's one 681px block at the end with the 901px block after it, all the unused rules from the list are gone, and .add-task-hint is merged. Three small things are left:

Delete the leftover .timer-body rule under "[timer.css] Page layout" (display: flex; flex-direction: column; min-height: 100vh;). Nothing uses that class anymore.
Put a section header back above the timer rules, since the old one is gone:
/* #########################################################
   4. Timer page
   Needs the Sniglet and Press Start 2P fonts and Material
   Symbols Outlined loaded in index.html.
   ######################################################### */
Tidy the comments in the 681px block so they're consistent. Move the "Larger screens" comment above @media (min-width: 681px) {, then use short sub-comments inside, like /* Layout and sidebar */, /* Weekly summary */, /* Add task */ and /* Timer */, in place of the [tasks.css] 3. Larger screens and [timer.css] Larger screens lines. Optionally, add 5. Larger screens to the list of sections at the top of the file.

After that, the media query feedback item is done.

Yes, the .map() issue is fixed. MODES.map(renderModeButton) now runs above the return, and the JSX only uses {modeButtons}.

One bug will still break the mode buttons, though. handleModeClick calls resetTimer(newMode), but the function you wrote is named resetTime. Clicking Focus, Break or Long Break will crash with "resetTimer is not defined". To fix it, change this line:

function resetTime(timerMode){

to

function resetTimer(timerMode){

Optional cleanup: handleReset repeats the same three lines, so it could just be resetTimer(mode);.

The error means main.jsx imports Firebase, but the Firebase package isn't installed in your project yet, so Vite can't find firebase/app.

To fix it, stop the dev server and run this in the project folder:

npm install firebase

Then start it again with npm run dev. This also adds firebase to package.json, so commit that change. Your teammates will need to run npm install after they pull it.

are u able to access every file in the code team

I can see the copy of the project you uploaded here: src (all the pages and components), public, package.json, the configs, draft-1, the requirements and the Draft 2 feedback. That copy looks older than what you're running now. For example, its main.jsx doesn't have the Firebase import yet.

To review the current code, I can work directly in your local project folder instead. Want me to go through the whole thing against the requirements and tell you exactly what to change, without editing anything?

I am in charge of doing hte overview.html, I created multiple jsx files such as reminders, todayFocus, Week, and overviewPage.jsx. Let me know if im missing anything because I want the profile to popup like the reminders where the user can change their info. telle me what ot add

You should make the code and tell me the filies i need so i can create it myself

That's the plan. I'll write all the code and tell you which files to create and what to paste where, and I won't touch your files. Press Allow on the folder card above so I can read your current code first.

read my overview.jsx and html tell me what i need to add or fix. All hardcoded data such as the reutrn for greeting needs to be different for each user. If i need to create another jsx file for greeting tell me.

I'll add that to the overview review. The code I send back will make the greeting and all other user data depend on who's logged in, and I'll tell you if you need a separate Greeting file.

the date should change to be up to date as well, in the calender should update every week.

I'll include that too. The date will show today's real date, and the week calendar will always show the current week.

Your overview code is ready to paste in. Nothing in your folder was changed, and none of it has been tested. Yes, you need a new Greeting.jsx (it greets each user by name and shows today's day) and a ProfilePopup.jsx for editing the profile. TodayFocus, Week, Reminders and OverviewPage each get replaced, so the date, progress and week calendar now update on their own. App, Header and Sidebar get small changes, so give your team a heads-up. Before you try it, make sure your Firebase database rules allow writes to profile, or saving will fail.

const TOPBAR = {
dayName: 'Wednesday',
dateText: 'October 21',
reminderCount: 3,
initials: 'AT',
fullName: 'Angel Tran',
};

const REMINDERS = [
{ id: 1, icon: '♧', title: 'Research summary · Due tomorrow', text: 'INFO 340.' },
{ id: 2, icon: '♧', title: 'Lab worksheet · Due Friday', text: 'CHEM 142. Questions 1-8, about 30 minutes.' },
{ id: 3, icon: '♡', title: 'Daily check-in', text: "You haven't checked in today.", linkText: 'Check in now →', linkTo: '/check-in' },
];
do i add this to the json emample file or leav eit in app

I'll check it against your merged App.jsx and the example JSON file, then tell you where TOPBAR and REMINDERS should live. Most of TOPBAR should go away completely, since the date and name now come from today's date and the logged-in user.

Delete TOPBAR completely, because the new App.jsx builds the date, initials and name on its own. Keep REMINDERS in App.jsx. The example JSON is just sample data for loading into Firebase, and the app never reads it. Your teammate also rewrote the Sidebar, so I updated the guide to say skip my Sidebar edit and make just the one-line change in section 6.

isnt reminders the data that is in daymark?? bc its the redmienrs base don what the user added

You're right, reminders shouldn't be hardcoded if they come from what the user added. I'll write code that builds them from each user's own tasks in Firebase, plus the daily check-in reminder.

Reminders are now built from real data in the updated guide, so you can delete both REMINDERS and TOPBAR. The popup lists unfinished tasks that are overdue or due within 7 days, plus the check-in reminder if there's no check-in yet today. The bell's count is the real number. Use the new App.jsx, Header.jsx and Reminders.jsx (section 3b). One catch: your team saves all tasks in one shared list, so for now every user sees the same reminders. Only the profile is separate for each user.

do not test the code just write it

Okay, no testing. I'm finishing the write-up with every file to add or change now.

Read your overview files and the requirements/feedback

Check overview against Draft 2 requirements and feedback

Write the exact code (profile popup, greeting, live dates, weekly calendar)

All the code is written and ready to paste in overview-changes.md. I didn't change anything in your folder, and I didn't test any of it.

New files to create:

src/components/Greeting.jsx: yes, you should make a separate greeting file. It shows "Good morning/afternoon/evening, {first name}" plus today's day name, and it brings back the "Add a task" button.
src/components/ProfilePopup.jsx: the profile form (first name, last name, account type). It saves to Firebase, so the name stays after a refresh.

Your files to replace: OverviewPage, TodayFocus, Week and Reminders.

TodayFocus had "3 / 5" typed in and never used the progress numbers you passed it. It now counts your real tasks.
Week had "OCTOBER" typed in and never highlighted today. It now shows the current week and moves to the next one every Monday.

Shared files your team should know about:

App.jsx: holds the profile, takes the date from today instead of "Wednesday, October 21", and makes sure only one popup is open at a time.
Header.jsx: the bell and the avatar are now buttons, and the "Log out" link the grader asked for is back.
Sidebar.jsx and styles.css: small before/after edits.

Before you test it, check one thing in the Firebase console: your database rules have to let the app write to profile. If they don't, saving will fail.

am i supposed to have a spearate line for export default OverviewPage; or can i do export default function OverviewPage(props)

Either way works, and they do exactly the same thing. If you write export default function OverviewPage(props) {, delete the export default OverviewPage; line at the bottom. Keeping both gives you an error because the file would have two default exports.

Your other components (Week, TodayFocus, Reminders, Header) already use the one-line export default function style, so you could switch OverviewPage to match them. Just pick one style per file.

did you add the sign out button?

Yes. It's in the new Header.jsx in overview-changes.md. It's a "Log out" link in the top bar, right before the reminders bell. It's a react-router Link with className="text-link" and to="/login".

Header.jsx also needs import { Link } from 'react-router'; at the top, and the version I wrote already has it. For now the link only takes the user back to the login page. Your app doesn't have Firebase sign-in yet, so there's no real account to sign out of.

it shows sign out in all pages not just pfp. did u add this

No, that Sign out button isn't from my code. A teammate added Firebase sign-in to App.jsx today, and that's where it comes from. I'm now writing a version of App.jsx that keeps their sign-in.

I wrote a new version that moves Sign out into the profile popup, so it only shows when someone clicks their avatar. It's in app-with-signin.md.

The big green button came from Christina's commit at 6:51 PM, which added Firebase sign-in to App.jsx. Don't paste the App.jsx from my first file. It would erase her sign-in code. The new App.jsx keeps her sign-in and:

puts Sign out inside the profile popup
saves each person's name to their own account, so everyone who logs in sees their own greeting
uses today's date in the top bar
passes profile to your OverviewPage. Your current OverviewPage expects it, so the overview page crashes until App.jsx is updated.

Since App.jsx is Christina's file, let her know before you paste it. You'll also need to replace ProfilePopup.jsx, delete the Log out link from Header.jsx, and add a few lines to styles.css. All of it is in the file, along with the Firebase rules each account needs to save its profile.

what is the log out link from draft 1?

In Draft 1, draft-1/index.html line 77 has a small "Log out" text link in the top bar, right before the reminders bell. It went to login.html. The React version dropped it, and your Draft 2 feedback asked for it back: "Some Draft 1 features from your old html files are missing in React: the 'Log out' link (draft 1 index.html line 77)…"

Christina's sign-in work has a real Sign out button now, so that covers it. In my new version, Sign out is inside the profile popup instead of the top bar, so you don't need the old Log out link as well.

i dont need a log out bar in the top?

You don't strictly need it in the top bar. The feedback says to add the missing Draft 1 features back "or make sure the simplified version is intentional." Moving Sign out into the profile popup is an intentional change, and the feedback also suggested the profile button should open a profile or settings popup.

If you want to be completely safe with the grader, you can keep both. Leave the "Log out" link from overview-changes.md in Header.jsx, and wire it to Christina's sign-out instead of just linking to /login. Otherwise, add one line to the README saying Sign out is in the profile popup, so the grader knows where to find it.

no i dont want it

Okay, then keep Sign out only in the profile popup. Follow app-with-signin.md as written, including section 3, which removes the Log out link and its import from Header.jsx. To be safe, add one line to your README, something like "Sign out is in the profile popup (click your avatar)," so the grader knows where it moved.

if my teammate pushed somehting do i git add then pull then push my changes

Almost. Commit before you pull, otherwise git won't let you pull over your changes. The order is:

git add .
git commit -m "Add profile popup, greeting, live dates"
git pull (merges your teammate's work with yours)
If git says there's a conflict, open the files it lists, pick which lines to keep, delete the <<<<<<<, ======= and >>>>>>> markers, then git add . and git commit
git push

App.jsx is the one most likely to conflict, since Christina changed it too. If it does, paste in the App.jsx from app-with-signin.md, because that version already has her sign-in code in it.

The commit never happened, so the pull stopped to protect your changes. Your message went onto a second line by itself, so git got -m with nothing after it, and zsh tried to run your message as a command. Nothing is lost.

Type it all on one line:

git add .
git commit -m "fix reminder, overview, today focus, and added pfp and greeting"
git pull

Heads up: your teammate pushed another change to App.jsx just now, so the pull will probably say there's a merge conflict in App.jsx. If it does, don't push yet. Tell me, and I'll read the merged App.jsx and give you the exact version to keep, so their new changes aren't lost.

You're in Vim, the text editor git opens for the merge message. The default message is fine. Press Esc, type :wq, then press Enter. That saves and finishes the merge.

The merge didn't have any conflicts. Don't push yet: tell me once you've done :wq, and I'll check that the merged App.jsx still works before you push.

Delete TOPBAR completely. The new App.jsx builds the date, initials and name itself, so you don't need it anywhere. Keep REMINDERS in App.jsx. The example JSON file is only sample data for loading into Firebase, and the app never reads it.

Your merge went through, so you can push whenever you're ready. Right now App.jsx is still the old version (it has TOPBAR and the green Sign out button), plus your ProfilePopup import.

One more thing: Christina also rewrote Sidebar.jsx in that pull. I updated app-with-signin.md so that:

Skip my Sidebar edit. Her version stays, and my App.jsx now passes it data in the shape it already expects. The only change left is one line, section 6.
No more "?" avatar. Until someone saves their profile, the avatar and name use the start of their email address.

isnt reminders the data that is in daymark?? bc its the redmienrs base don what the user added

You're right, reminders should come from each user's real tasks. I'm checking how tasks and check-ins are saved first.

Reminders now come from real data. I updated app-with-signin.md so REMINDERS and TOPBAR are both deleted from App.jsx.

The new App.jsx builds the reminders from what's saved in Firebase:

Tasks: every unfinished task that's overdue or due in the next 7 days, soonest first. Each one is labeled "Overdue", "Due today", "Due tomorrow" or "Due Friday", and has a "View task →" link.
Daily check-in: shows only if there's no check-in saved for today.
Badge: the red number on the bell is the real count and hides when it's 0. The popup says "You're all caught up" when it's empty.

Use the new App.jsx, Header.jsx and Reminders.jsx from that file. Section 3b is the new Reminders.jsx.

One thing to know: your team saves tasks and check-ins in one shared list, not per account. So every user sees the same tasks and reminders until someone moves tasks under each user. Only the profile is per user right now.

Right, and my last update fixes exactly that. Delete the REMINDERS array from App.jsx completely.

In the new App.jsx (section 1 of app-with-signin.md), there's a buildReminders(tasks, checkins) function above AppLayout. It builds that same list from Firebase each time the page renders:

"Research summary · Due tomorrow" now comes from your real tasks (title, due date and course)
"Daily check-in" only shows if nobody has checked in today

App.jsx then passes the result down as reminders={reminders}.

The Reminders.jsx you pasted is almost right. Swap in the version in section 3b. The only difference is that it says "You're all caught up" when the list is empty.

is buildReminders supposed ot be in app or in its own remidners .jsx bc i have that

Put it in App.jsx, exactly where the file has it: above function AppLayout, after const DAY_MS. Don't move it into Reminders.jsx. App.jsx imports it from there, and your lint setup warns when a component file also exports a plain function, so it would show a warning in the console. The feedback asks for no warnings.

So the split is:

App.jsx builds the list with buildReminders and passes reminders={reminders} down.
Reminders.jsx only displays the list it's given (section 3b).

why

Two components need the reminders list, not just one:

Header needs the number for the red badge on the bell.
Reminders needs the list to show in the popup.

Reminders.jsx only renders while the popup is open. If the list were built inside it, the Header would have no way to know the count while the popup is closed. The tasks and check-ins are also loaded from Firebase in App.jsx. So the list is built in App.jsx, the closest parent of both, and passed down as props. That's the "lift state up" pattern from class: shared data lives in the common parent, and children get it through props.

Reminders.jsx then has one job, showing the list it's given, which is how your Week and TodayFocus components already work.

is it so that all the pages have remidners

Yes, that's part of it too. The bell and the Reminders popup are rendered in AppLayout, which wraps every page (Overview, Tasks, Check-in, Weekly summary, Timer), so reminders work on all of them. Your Draft 2 feedback flagged exactly this: reminders used to work only on the overview page because they were rendered in OverviewPage.jsx. Building the list in App.jsx keeps one copy for every page, and the badge count stays right on every page.

why did u cahgne the appLayout?

AppLayout is the part that wraps every page with the sidebar, header and popups, so everything you asked for had to be wired through it. Here's what changed and why. Christina's sign-in code in it stays the same.

Profile popup: added openPopup state so clicking the avatar opens your profile popup and clicking the bell opens reminders. Only one can be open at a time, which stops them overlapping.
Sign out: the green button that showed on every page was removed from AppLayout. handleSignOut is now passed into the profile popup, so Sign out only shows there.
No more hardcoded top bar: TOPBAR ("Wednesday, October 21", "AT", "Angel Tran") was replaced with today's date and the user's saved name and initials.
Real reminders: it takes reminders as a prop from App instead of the hardcoded REMINDERS array, and passes the count to the Header badge.
Sidebar: it passes Christina's Sidebar the profile name, so the sidebar, header and greeting all show the same name.

Comment on app-with-signin.md (lines 497–499):

4. ADD to `src/styles.css` Put this right after the `.close-button:focus-visible` rule from overview-changes.md (the pop-ups section

where do i add this

You haven't made the pop-up CSS changes from the first file yet, so here's everything in one block instead. In src/styles.css, select lines 823 to 861. That's from /* ---------- [app.css] Reminder pop-up ---------- */ down to the closing } of .reminder-popup h2, right before the "Check-in summary" comment. Replace them with this:

/* ---------- [app.css] Reminder and profile pop-ups ---------- */
/* Only rendered while open (React state in App.jsx). */
.reminder-badge {
  justify-self: end;
  align-self: start;
  margin: -4px -4px 0 0;
  display: grid;
  width: 16px;
  height: 16px;
  place-items: center;
  border-radius: 50%;
  background: var(--coral);
  color: white;
  font-size: 9px;
  font-weight: 700;
}
.reminder-popup,
.profile-popup {
  display: grid;
  gap: 8px;
  position: fixed;
  top: 70px;
  right: 24px;
  z-index: 10;
  width: min(330px, calc(100% - 32px));
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  box-shadow: var(--shadow);
}
.reminder-popup .panel-heading,
.profile-popup .panel-heading {
  margin-bottom: 4px;
}
.reminder-popup h2,
.profile-popup h2 {
  font-size: 15px;
}
.profile-email {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
/* The bell, avatar, close and sign out are buttons, so remove the default button look */
button.icon-button,
button.avatar,
.close-button,
.sign-out-button {
  padding: 0;
  cursor: pointer;
}
button.avatar,
.close-button,
.sign-out-button {
  border: 0;
}
.close-button,
.sign-out-button {
  background: none;
}
.sign-out-button {
  justify-self: center;
  padding: 6px;
}
button.icon-button:focus-visible,
button.avatar:focus-visible,
.close-button:focus-visible,
.sign-out-button:focus-visible {
  outline: 2px solid var(--green);
  outline-offset: 2px;
}

This covers both pop-up sections, so you can skip section 4 of app-with-signin.md.

The progress bar CSS change from overview-changes.md is separate and still needed. It replaces .progress-track and .progress-fill around lines 410 to 421.

/* =========================================================
   styles.css — single stylesheet for the whole site

   Sections, in cascade order (each keeps its original file name):
     1. app.css     base, layout, dashboard, tasks table, check-in, summary
     2. tasks.css   add-task form and task timestamps (merged into app)
     3. auth.css    login page
     4. timer.css   timer page (file name assumed)

   Load this one file on every page. Mobile-first throughout:
   base rules are the phone layout, media queries add larger screens.
   ========================================================= */

@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap");


/* #########################################################
   1. FROM app.css
   ######################################################### */

/* ---------- [app.css] Tokens and resets ---------- */
:root {
  color-scheme: light;
  --ink: #293b36;
  --muted: #78847d;
  --paper: #fbfbf7;
  --white: #fff;
  --line: #e8ebe3;
  --green: #587b69;
  --green-dark: #3e6152;
  --green-pale: #eaf1e9;
  --coral: #dc806c;
  --coral-pale: #fbede7;
  --yellow: #eabf5a;
  --yellow-pale: #fbf4df;
  --blue: #7195a1;
  --blue-pale: #eaf1f2;
  --shadow: 0 16px 42px rgba(55, 72, 61, 0.07);
}

{
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 24px;
}
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  line-height: 1.55;
}
a {
  color: inherit;
  text-decoration: none;
}
button,
input,
textarea {
  font: inherit;
}
button,
a {
  -webkit-tap-highlight-color: transparent;
}

/* ---------- [app.css] App shell and sidebar ---------- */
.app {
  display: flex;
  flex-direction: column;
  width: min(1440px, 100%);
  height: 100vh;
  margin: auto;
}
.sidebar {
  display: flex;
  flex: none;
  flex-direction: column;
  width: 100%;
  padding: 10px 13px;
  border-bottom: 1px solid var(--line);
  background: #f7f8f2;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  margin: 0 0 9px 2px;
  font:
    800 19px "Manrope",
    sans-serif;
  letter-spacing: -0.5px;
}
.brand-mark {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 9px;
  background: var(--green);
  color: white;
  font-size: 16px;
}
.brand-mark::before {
  content: "✳";
}
.nav-label,
.eyebrow {
  margin: 0 0 11px;
  color: #5f6b64;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.1px;
}
.nav-label {
  display: none;
  padding-left: 10px;
}
.nav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.nav-link {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 6px;
  min-height: 34px;
  padding: 0 9px;
  border-radius: 7px;
  color: #68756e;
  font-size: 10px;
  font-weight: 600;
  transition:
    background 0.2s,
    color 0.2s;
}
.nav-link:hover,
.nav-link:focus-visible,
.nav-link.active {
  background: var(--green-pale);
  color: var(--green-dark);
  outline: none;
}
.nav-icon {
  width: auto;
  text-align: center;
  font-size: 13px;
}
.nav-number {
  display: none;
  margin-left: auto;
  color: #8c968f;
  font-size: 11px;
}
.sidebar-bottom {
  display: none;
  margin-top: auto;
}
.brand img {
  display: block;
  height: 60px;
  width: auto;
}
.greeting-bunny {
  display: inline-block;
  width: 60px;
  height: auto;
  margin-left: 8px;
  vertical-align: middle;
}
.streak {
  display: flex;
  gap: 11px;
  align-items: center;
  margin: 0 2px 18px;
  padding: 13px 11px;
  border: 1px solid #e8ebdf;
  border-radius: 8px;
  background: #fffdf6;
}
.streak-icon {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 50%;
  background: var(--yellow-pale);
  color: #bb8e30;
}
.streak strong,
.streak small,
.profile-copy strong,
.profile-copy small {
  display: block;
}
.streak strong {
  font-size: 12px;
}
.streak small,
.profile-copy small {
  color: var(--muted);
  font-size: 10px;
}
.profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 5px 0;
  border-top: 1px solid var(--line);
}
.avatar {
  display: grid;
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: #e7d9c7;
  color: #765e45;
  font-size: 11px;
  font-weight: 700;
}
.profile-copy strong {
  font-size: 12px;
}

/* ---------- [app.css] Main area and top bar ---------- */
.main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 0 16px 40px;
  overflow-y: auto;
  scroll-behavior: smooth;
  scroll-padding-top: 24px;
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 53px;
  border-bottom: 1px solid var(--line);
}
.topbar-date {
  color: #7b867f;
  font-size: 10px;
}
.topbar-date strong {
  color: var(--ink);
  font-weight: 600;
}
.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.topbar-right .avatar {
  width: 29px;
  height: 29px;
}
.icon-button {
  display: grid;
  grid-template-columns: 1fr 0;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--white);
  color: #65736b;
  font-size: 15px;
}

/* ---------- [app.css] Headings and greeting ---------- */
.today {
  padding: 22px 0 18px;
}
.greeting-row {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 18px;
}
h1,
h2,
h3,
p {
  margin-top: 0;
}
h1,
h2,
h3 {
  font-family: "Manrope", sans-serif;
}
h1 {
  margin-bottom: 5px;
  font-size: 24px;
  line-height: 1.2;
  letter-spacing: -0.6px;
}
h2 {
  margin-bottom: 5px;
  font-size: 23px;
  letter-spacing: -0.4px;
}
h3 {
  margin-bottom: 5px;
  font-size: 15px;
}
.primary-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 39px;
  padding: 0 15px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
}
.greeting-row .primary-link {
  min-height: 34px;
  padding: 0 10px;
  font-size: 10px;
  white-space: nowrap;
}
.primary-link {
  background: var(--green);
  color: white;
}
.primary-link:hover,
.primary-link:focus-visible {
  background: var(--green-dark);
  outline: 2px solid #a6c5b3;
  outline-offset: 2px;
}

/* ---------- [app.css] Dashboard panels ---------- */
.panel {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  box-shadow: 0 2px 7px rgba(50, 65, 54, 0.025);
}
.panel-pad {
  padding: 16px;
}
.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 15px;
}
.panel-heading h2,
.panel-heading h3 {
  margin: 0;
}
.text-link {
  color: var(--green-dark);
  font-size: 11px;
  font-weight: 700;
}
.text-link:hover {
  text-decoration: underline;
}

/* ---------- [app.css] Progress card ---------- */
.progress-card {
  padding: 18px 20px;
  border: 1px solid #e6eade;
  border-radius: 8px;
  background: #f0f4eb;
}
.progress-top {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: start;
}
.progress-title {
  margin: 0 0 3px;
  font:
    700 15px "Manrope",
    sans-serif;
}
.progress-copy {
  margin: 0;
  color: #748177;
  font-size: 11px;
}
.progress-count {
  color: var(--green-dark);
  font:
    800 21px "Manrope",
    sans-serif;
  white-space: nowrap;
}
.progress-denominator {
  font-size: 11px;
  font-weight: 600;
}
.progress-track {
  height: 7px;
  margin-top: 15px;
  overflow: hidden;
  border-radius: 8px;
  background: #dce5d8;
}
.progress-fill {
  width: 58%;
  height: 100%;
  border-radius: inherit;
  background: #709478;
}

/* ---------- [app.css] Task list (dashboard) ---------- */
.task-list {
  display: grid;
  margin-top: 10px;
}
.task-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) auto;
  align-items: center;
  gap: 11px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f1ec;
}
.task-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
.task-check {
  width: 15px;
  height: 15px;
  border: 1.5px solid #bdc9bd;
  border-radius: 4px;
}
.task-check.done {
  display: grid;
  place-items: center;
  border-color: var(--green);
  background: var(--green);
  color: white;
  font-size: 10px;
}
.task-name {
  margin: 0;
  font-size: 12px;
  font-weight: 700;
}
.task-meta {
  margin: 3px 0 0;
  color: var(--muted);
  font-size: 10px;
}
.task-due {
  padding: 4px 7px;
  border-radius: 4px;
  background: var(--coral-pale);
  color: #b66d5a;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}
.task-due.soon {
  background: var(--yellow-pale);
  color: #a27c2f;
}
.pin {
  color: #d49d42;
  font-size: 15px;
}

/* Tasks page: buttons and states (moved out of inline styles) */
.task-check {
  padding: 0;
  background: transparent;
  cursor: pointer;
}
.task-check.done {
  background: var(--green);
}
.task-name.done {
  text-decoration: line-through;
}
.task-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pin-button {
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.pin-button.unpinned {
  color: #c4cbc5;
}
.filter {
  cursor: pointer;
}
.task-list.no-top-margin {
  margin-top: 0;
}
.empty-note {
  margin: 0;
}

/* ---------- [app.css] Week strip ---------- */
.week-days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
}
.day {
  min-height: 74px;
  padding: 7px 2px;
  border: 1px solid #eef0e9;
  border-radius: 6px;
  text-align: center;
}
.day.today-day {
  border-color: #86a58b;
  background: #f0f5ef;
}
.day-name,
.day-date {
  display: block;
}
.day-name {
  color: #859087;
  font-size: 8px;
  font-weight: 700;
  text-transform: uppercase;
}
.day-date {
  margin-top: 3px;
  font-size: 11px;
  font-weight: 700;
}
.day-dot {
  display: block;
  width: 5px;
  height: 5px;
  margin: 7px auto 0;
  border-radius: 50%;
  background: var(--coral);
}
.day-dot.green {
  background: #7a9b7e;
}
.day-dot.yellow {
  background: var(--yellow);
}

/* ---------- [app.css] reminder ---------- */
.reminder {
  display: flex;
  gap: 11px;
  align-items: start;
  padding: 13px 15px;
  border: 1px solid #f1ddd6;
  border-radius: 7px;
  background: #fff8f5;
}
.reminder.task-reminder {
  margin-bottom: 14px;
}
.reminder-icon {
  color: #cb7764;
  font-size: 16px;
}
.reminder strong {
  display: block;
  margin-bottom: 2px;
  font-size: 11px;
}
.reminder p {
  margin: 0;
  color: #837872;
  font-size: 10px;
}

/* ---------- [app.css] Page sections ---------- */
.page-section {
  padding-top: 40px;
  scroll-margin-top: 10px;
}
.page-section + .page-section {
  margin-top: 40px;
  border-top: 1px solid var(--line);
}
.page-intro {
  margin-bottom: 20px;
}
.page-intro .eyebrow {
  margin-bottom: 7px;
}
.page-intro p {
  max-width: 560px;
  margin-bottom: 0;
  color: var(--muted);
  font-size: 12px;
}

/* ---------- [app.css] Filters and tasks table ---------- */
.filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-bottom: 15px;
}
.filter {
  padding: 6px 11px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: white;
  color: #758078;
  font-size: 10px;
}
.filter.selected {
  border-color: #d5e3d6;
  background: #eef4eb;
  color: var(--green-dark);
  font-weight: 700;
}
.table {
  overflow: visible;
}
.table-head,
.table-task {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px 8px;
  padding: 13px 12px;
}
.table-head {
  display: none;
  background: #f8f9f5;
  color: #929b92;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
}
.table-task {
  min-height: 62px;
  border-top: 1px solid #f0f1ec;
}
.table-title {
  display: flex;
  align-items: center;
  grid-column: 1 / -1;
  gap: 10px;
  min-width: 0;
}
.table-title-copy {
  min-width: 0;
}
.table-title-copy strong {
  display: block;
  overflow: hidden;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.table-title-copy small {
  display: block;
  color: var(--muted);
  font-size: 9px;
}
.table-cell {
  color: #68756d;
  font-size: 10px;
}
.table-cell::before {
  content: attr(data-label) ": ";
  color: #969e97;
  font-size: 9px;
}
.status {
  width: fit-content;
  padding: 4px 7px;
  border-radius: 4px;
  background: #f8f0dc;
  color: #9e7b35;
  font-size: 9px;
  font-weight: 700;
}
.status.done-status {
  background: #e9f2e9;
  color: #5c8062;
}
.edit-label {
  justify-self: end;
  color: #77847a;
  font-size: 10px;
  font-weight: 600;
}
.task-note {
  margin: 11px 0 0;
  color: var(--muted);
  font-size: 10px;
}

/* ---------- [app.css] Check-in page ---------- */
.checkin-panel {
  max-width: 680px;
}
.mood-fieldset {
  padding: 0;
  margin: 0;
  border: 0;
}
.mood-fieldset legend {
  margin-bottom: 12px;
  font-size: 11px;
  font-weight: 700;
}
.mood-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 9px;
  margin: 17px 0 20px;
}
.mood-option {
  display: grid;
  min-height: 83px;
  align-content: center;
  justify-items: center;
  gap: 7px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: white;
  color: #627067;
  font-size: 10px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
}
.mood-option:nth-child(1) {
  background: #f3f7ee;
}
.mood-option:nth-child(2) {
  background: #f2f6f5;
}
.mood-option:nth-child(3) {
  background: #fbf6e9;
}
.mood-option:nth-child(4) {
  background: #fbf0ec;
}
.mood-face {
  font-size: 25px;
}

.checkin-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}
.reflection-card {
  max-width: 680px;
  padding: 20px;
}

.reflection-prompt {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-top: 18px;
  padding: 12px;
  border-radius: 6px;
  background: #f7f8f2;
  color: #718078;
  font-size: 11px;
}
.reflection-field {
  display: block;
  margin-bottom: 8px;
  font-size: 11px;
  font-weight: 700;
}
.reflection-box {
  display: block;
  width: 100%;
  min-height: 90px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: #fdfdfa;
  color: var(--ink);
  font-size: 11px;
  resize: vertical;
}
.reflection-box::placeholder {
  color: #96a098;
}
.reflection-box:focus {
  outline: 2px solid var(--green);
  outline-offset: 1px;
}
.footer-note {
  padding: 32px 0 10px;
  color: #96a098;
  font-size: 10px;
  text-align: center;
}

/* ---------- [app.css] Reminder pop-up ---------- */
/* Hidden until the bell links to #reminders. */
.reminder-badge {
  justify-self: end;
  align-self: start;
  margin: -4px -4px 0 0;
  display: grid;
  width: 16px;
  height: 16px;
  place-items: center;
  border-radius: 50%;
  background: var(--coral);
  color: white;
  font-size: 9px;
  font-weight: 700;
}
.reminder-popup {
  display: none;
  position: fixed;
  top: 70px;
  right: 24px;
  z-index: 10;
  width: min(330px, calc(100% - 32px));
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  box-shadow: var(--shadow);
}
.reminder-popup:target {
  display: grid;
  gap: 8px;
}
.reminder-popup .panel-heading {
  margin-bottom: 4px;
}
.reminder-popup h2 {
  font-size: 15px;
}

/* ---------- [app.css] Check-in summary (calendar above the textbox) ---------- */
.checkin-summary {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}
.day-count {
  display: block;
  margin-top: 7px;
  color: var(--green-dark);
  font-size: 9px;
  font-weight: 700;
}
.done-title {
  margin: 14px 0 4px;
  font-size: 11px;
  font-weight: 700;
}
.done-list {
  margin: 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 11px;
}

/* Mood choices are real radio buttons now */
.mood-option input {
  margin: 0;
  accent-color: var(--green);
}
.mood-option:has(input:checked) {
  border-color: var(--green);
  outline: 1px solid var(--green);
}

/* "Saved" message, only shown after clicking Save (links to #checkin-saved) */
.saved-note {
  display: none;
  max-width: 680px;
  margin-bottom: 14px;
  padding: 12px;
  border-radius: 6px;
  background: var(--green-pale);
  color: var(--green-dark);
  font-size: 11px;
  font-weight: 700;
}
.saved-note:target,
.saved-note.show {
  display: block;
}
button.primary-link {
  border: none;
  cursor: pointer;
}
.checkin-actions + .saved-note {
  margin: 14px 0 0;
}

/* ---------- [app.css] Weekly summary ---------- */
.summary-stats {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  max-width: 680px;
  margin-bottom: 12px;
}
.stat-number {
  display: block;
  color: var(--green-dark);
  font:
    800 21px "Manrope",
    sans-serif;
}
.stat-label {
  color: var(--muted);
  font-size: 11px;
}
.summary-list {
  margin: 0;
  padding-left: 18px;
  font-size: 12px;
}
.summary-list li + li {
  margin-top: 6px;
}

/* Mood across the week */
.weekly-panel {
  max-width: 680px;
  margin-bottom: 12px;
}
.day-mood-face {
  display: block;
  margin-top: 6px;
  font-size: 20px;
  line-height: 1;
}
.day-mood-label {
  display: block;
  margin-top: 5px;
  color: var(--green-dark);
  font-size: 8px;
  font-weight: 700;
  line-height: 1.2;
}
.day.mood-good {
  background: #f3f7ee;
}
.day.mood-steady {
  background: #f2f6f5;
}
.day.mood-tired {
  background: #fbf6e9;
}
.day.mood-a-lot {
  background: #fbf0ec;
}
.day.mood-none {
  border-style: dashed;
}
.day.mood-none .day-mood-face,
.day.mood-none .day-mood-label {
  color: var(--muted);
}
button.day {
  width: 100%;
  background: var(--white);
  color: inherit;
  cursor: pointer;
}
button.day:hover {
  border-color: #b9cbbd;
}
button.day:focus-visible {
  outline: 2px solid #a6c5b3;
  outline-offset: 2px;
}
.day.selected {
  border-color: var(--green);
  outline: 1px solid var(--green);
}

/* Reflection for the selected day */
.day-reflection {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.day-reflection .done-title {
  margin-top: 0;
}
.day-reflection-mood {
  margin: 0 0 6px;
  color: var(--green-dark);
  font-size: 11px;
  font-weight: 700;
}
.day-reflection-note {
  margin: 0;
  padding: 10px 12px;
  border-left: 3px solid var(--green);
  border-radius: 4px;
  background: var(--green-pale);
  font-size: 12px;
}
.day-reflection-empty {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}

/* Wins this week */
.wins-groups {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px 20px;
}
.wins-group .done-title {
  margin-top: 0;
}
.wins-group .done-list li + li {
  margin-top: 3px;
}
.wins-count {
  color: var(--muted);
  font-weight: 400;
}

/* ---------- [app.css] Utilities ---------- */
.sr-only {
  display: block;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.image-credits {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  color: #5f6b64;
  font-size: 10px;
}
.image-credits a {
  text-decoration: underline;
}

/* Respect the "reduce motion" setting (applies to every page) */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}


/* #########################################################
   2. FROM tasks.css  (add-task form and task timestamps)
   Reuses .field, .primary-link and .panel.
   ######################################################### */

/* ---------- [tasks.css] 1. Add-task form ---------- */
.add-task {
  margin-bottom: 18px;
}
.add-task h3 {
  margin-bottom: 2px;
}
.add-task-hint {
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 12px;
}
/* One column on phones */
.add-task-grid {
  display: grid;
  grid-template-columns: 1fr;
  column-gap: 14px;
}

.add-task-submit {
  border: 0;
  cursor: pointer;
}

/* ---------- [tasks.css] 2. Timestamp line under each task title ---------- */
.table-title-copy .task-stamp {
  margin-top: 1px;
  color: #8a948c;
}
.task-stamp time {
  white-space: nowrap;
}

/* #########################################################
   3. FROM auth.css  (login page)
   Reuses colors from section 1, like var(--green), var(--line).
   ######################################################### */

/* ---------- [auth.css] 1. Page background ---------- */
/* Centers one card in the middle of the screen. */
.auth-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 16px;
}

/* ---------- [auth.css] 2. Login card ---------- */
/* One column on phones: welcome panel on top, form below. */
.auth-card {
  display: grid;
  grid-template-columns: 1fr;
  width: min(880px, 100%);
  margin-block: auto;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--white);
  box-shadow: var(--shadow);
}

.auth-welcome {
  padding: 26px 22px;
  background: var(--green-pale);
}
.auth-welcome h1 {
  margin-bottom: 12px;
  font-size: 22px;
}
.auth-welcome p {
  margin-bottom: 0;
  color: #5f6b64;
  font-size: 14px;
}

.auth-form {
  padding: 26px 22px;
  align-self: center;
}
.auth-form h2 {
  font-size: 22px;
}
.auth-form .lede {
  margin-bottom: 22px;
  color: #5f6b64;
  font-size: 14px;
}

/* ---------- [auth.css] 3. Form fields ---------- */
.field {
  margin-bottom: 14px;
}
.field label {
  display: block;
  margin-bottom: 5px;
  font-size: 13px;
  font-weight: 700;
}
.field input,
.field select {
  width: 100%;
  height: 44px;
  padding: 0 13px;
  border: 1px solid #b9c2bb;
  border-radius: 7px;
  background: var(--white);
  color: var(--ink);
  font-size: 15px;
}
/* Highlight the box the user is typing in */
.field input:focus,
.field select:focus {
  outline: 2px solid var(--green);
  outline-offset: 1px;
}

/* ---------- [auth.css] 4. Buttons and links ---------- */
.button {
  display: block;
  width: 100%;
  padding: 13px;
  border: 0;
  border-radius: 7px;
  background: var(--green-dark);
  color: var(--white);
  font-size: 15px;
  font-weight: 700;
  text-align: center;
}
.button:hover,
.button:focus-visible {
  background: var(--green);
}
/* A smaller button that is not full width */
.button.small {
  display: inline-block;
  width: auto;
  padding: 12px 22px;
}

/* ---------- [auth.css] 5. Desktop size ---------- */
/* On larger screens, put the welcome panel and form side by side. */
@media (min-width: 701px) {
  .auth-body {
    padding: 24px 20px;
  }
  .auth-card {
    grid-template-columns: 1fr 1fr;
  }
  .auth-welcome {
    padding: 34px 32px;
  }
  .auth-welcome h1 {
    font-size: 26px;
  }
  .auth-form {
    padding: 36px 38px;
  }
}

/* ---------- [timer.css] Page layout ---------- */

.timer-box {
  width: 100%;
  max-width: 1000px;
  margin: 24px auto;
  padding: 20px;
  border-radius: 10px;
  background-color: var(--green);
  box-shadow: var(--shadow);
  font-family: "Sniglet", cursive;
  text-align: center;
}

/* ---------- [timer.css] Mode buttons ---------- */
.timer-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.timer-mode-button {
  flex: 1 1 auto;
  padding: 12px 6px;
  border: 0;
  border-radius: 10px;
  background-color: var(--green-dark);
  color: var(--paper);
  font-size: 1rem;
  cursor: pointer;
}

.timer-mode-button.is-active {
  background-color: var(--paper);
  color: var(--green-dark);
}

/* ---------- [timer.css] Display and controls ---------- */
.timer-display {
  margin: 1.5rem 0;
  color: var(--yellow-pale);
  font-family: "Press Start 2P", cursive;
  font-size: 2.5rem;
  font-weight: bold;
}

.timer-controls {
  display: grid;
  gap: 12px;
}

.timer-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 24px;
  border: 0;
  border-radius: 10px;
  background: var(--green-dark);
  color: var(--paper);
  font-size: 1.25rem;
}

.timer-button-start {
  background-color: var(--paper);
  color: var(--green-dark);
  font-size: 1.5rem;
}

.timer-secondary-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.timer-box .material-symbols-outlined {
  font-size: 1.75rem;
}

/* ---------- [app.css] Larger screens ---------- */
/* Mobile-first: everything above is the phone layout, and these
   queries only add what changes as the screen grows. */
@media (min-width: 681px) {
/* Layout & sidebar - larger screens */
  .app {
    display: grid;
    grid-template-columns: 190px minmax(0, 1fr);
  }
  .sidebar {
    padding: 30px 18px 20px;
    overflow-y: auto;
    border-right: 1px solid var(--line);
    border-bottom: 0;
  }
  .brand {
    margin: 0 0 42px 8px;
    font-size: 22px;
  }
  .brand-mark {
    width: 27px;
    height: 27px;
  }
  .nav-label,
  .sidebar-bottom {
    display: block;
  }
  .nav-list {
    display: grid;
    gap: 5px;
  }
  .nav-link {
    flex: 0 1 auto;
    gap: 12px;
    min-height: 42px;
    padding: 0 11px;
    font-size: 13px;
  }
  .nav-icon {
    width: 19px;
    font-size: 16px;
  }
  .nav-number {
    display: inline;
  }
  .main {
    padding: 0 25px 64px;
  }
  .topbar {
    min-height: 76px;
  }
  .topbar-date {
    font-size: 12px;
  }
  .icon-button {
    width: 36px;
    height: 36px;
  }
  .topbar-right .avatar {
    width: 34px;
    height: 34px;
  }
  .today {
    padding-top: 30px;
  }
  .greeting-row {
    align-items: end;
  }
  .greeting-row .primary-link {
    min-height: 39px;
    padding: 0 15px;
    font-size: 12px;
    white-space: normal;
  }
  h1 {
    font-size: clamp(24px, 3vw, 32px);
  }
  .panel-pad {
    padding: 20px;
  }
  .week-days {
    gap: 7px;
  }
  .day {
    min-height: 89px;
    padding: 9px 5px;
  }
  .day-name {
    font-size: 9px;
  }
  .day-date {
    font-size: 13px;
  }
  .page-section {
    padding-top: 57px;
  }
  .table {
    overflow: hidden;
  }
  .table-head,
  .table-task {
    grid-template-columns: minmax(0, 1fr) 88px 92px 57px 35px;
    gap: 8px;
    padding: 12px 11px;
  }
  .table-head {
    display: grid;
  }
  .table-title {
    grid-column: auto;
  }
  .table-cell::before {
    content: none;
  }
  .edit-label {
    justify-self: auto;
  }
  .mood-options {
    grid-template-columns: repeat(4, 1fr);
  }
  .mood-option {
    min-height: 105px;
  }
  .summary-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  /*Weekly Summary - larger screens */
  .wins-groups {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .day-mood-label {
    font-size: 9px;
  }
/* Add task - Larger screens */
  .add-task-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .add-task-grid .wide {
    grid-column: 1 / -1;
  }

/* Timer - Larger screens */
  .timer-box {
    padding: 28px;
  }

  .timer-mode-button {
    padding: 18px 12px;
    font-size: 1.4rem;
  }

  .timer-display {
    margin: 2rem 0;
    font-size: clamp(3rem, 7vw, 6rem);
  }

  .timer-button {
    font-size: 1.75rem;
  }

  .timer-button-start {
    font-size: 2rem;
  }

  .timer-secondary-controls {
    gap: 40px;
  }
  .timer-box .material-symbols-outlined {
    font-size: 2.5rem;
  }
}

/* Desktop: wider sidebar, roomier content */
@media (min-width: 901px) {
  .app {
    grid-template-columns: 232px minmax(0, 1fr);
  }
  .main {
    padding: 0 42px 64px;
  }
  .table-head,
  .table-task {
    grid-template-columns: minmax(0, 1fr) 115px 115px 65px 45px;
    gap: 12px;
    padding: 12px 16px;
  }
} add the needed code to this.

Here's your full styles.css with the changes added: styles.css. Select everything in src/styles.css and paste this in. I started from the copy saved on your laptop, which matches what you pasted, and only changed two spots:

Progress card: .progress-track and .progress-fill are replaced with .progress-bar, the real progress bar TodayFocus now uses.
Pop-ups: the "Reminder pop-up" section is replaced with "Reminder and profile pop-ups". It covers the profile popup, the email line, the Sign out button and button resets for the bell, avatar and ✕. It also removes the old :target rule, since React opens the popups now.

Everything else is exactly as you had it.

Here's the new Sidebar.jsx with the streak removed. The only change is that the whole streak div is gone. The profile part and the rest of Christina's code are untouched.

With the streak gone, its CSS (.streak, .streak-icon, .streak strong, .streak small) would be unused, and your feedback marks unused selectors. I took those rules out of styles.css too, so paste that version again if you already pasted the earlier one.

Sidebar.jsx is Christina's file, so let her know about the change.

JSX
now
1 of 4
import { Link, NavLink } from 'react-router';
 
const NAV_LINKS = [
  { name: 'Overview', to: '/overview', icon: '⌂' },
  { name: 'All tasks', to: '/create-task', icon: '☷' },
  { name: 'Daily check-in', to: '/check-in', icon: '♡' },
  { name: 'Weekly summary', to: '/weekly-summary', icon: '✎' },
  { name: 'Pomodoro timer', to: '/timer', icon: '⏱' }
];
 
function Sidebar(props) {
  const { user } = props;
  const emailName = (user?.email || '').split('@')[0].split('+')[0];
  const nameFromEmail = emailName
    .split(/[._-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
 
  const fullName = user?.displayName?.trim() || nameFromEmail || 'Daymark user';
  const initials = fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
 
  const navLinkArray = NAV_LINKS.map((link) => {
    return (
      <NavLink
        key={link.name}
        to={link.to}
        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
      >
        <span className="nav-icon" aria-hidden="true">{link.icon}</span>
        {link.name}
      </NavLink>
    );
  });
 
  return (
    <aside className="sidebar">
      <Link className="brand" to="/overview">
        <img src="/img/logo.png" alt="Daymark logo, a cat holding a green leaf" />
        Daymark
      </Link>
 
      <p className="nav-label">YOUR SPACE</p>
      <nav className="nav-list">
        {navLinkArray}
      </nav>
 
      <div className="sidebar-bottom">
        <div className="profile">
          <span className="avatar" aria-hidden="true">{initials}</span>
          <span className="profile-copy">
            <strong>{fullName}</strong>
            <small>{user.accountType}</small>
          </span>
        </div>
      </div>
    </aside>
  );
}
 
export default Sidebar;