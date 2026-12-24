# Subarna Ghosh: mathematics tutor site (version 6.6)

A small static web app: practice by topic, timed mock tests, progress by topic and subtopic, and a teacher view of every student.

Files
- `index.html`: page and styles
- `app.js`: the app. Version 4.4 adds the art layer: a living flow-field canvas in the hero (a constellation at night), figures that draw themselves stroke by stroke when a problem opens, hand-drawn ink marks and rubber stamps on checked answers and test results, a star sky on Home with one star per solved problem, a circular light/dark reveal and cross-fades between pages, a figure gallery on the landing page and a Pascal-triangle ornament in the footer. All of it respects the system's reduced-motion setting.
- `contests.js`: all the text of the Olympiad, school and college pages: dates for the countdowns, syllabuses, moving formulas and sample problems. Change a contest date here.
- `front.js`, `front.css`: the front page (animated Julia set, three paths, contest calendar) and the layout of the contest pages
- `julia-16k.jpg`: the 15360 x 8640 picture of the Julia set; `julia-small.jpg` is shown when a browser has no WebGL
- `banks/`: one file of practice problems per section (MATHCOUNTS, Math Kangaroo, UKMT, AMC 10, AMC 12, CEMC, AIME, USAJMO, USAMO, IMO, other olympiads, Putnam, school math, SAT Math, AP Calculus, college math, calculus, linear algebra). `ans` is the index of the right choice, or the number itself when `kind` is 'number'; `kind: 'proof'` has a hint and a full solution. Text between dollar signs is LaTeX
- `writer.js`: Admin > All problems (search, edit, hide or restore every problem; an edit of a built-in problem is a row in the same table and replaces the original) and Admin > Write problems. Teachers type a problem in LaTeX, add a picture and choose the section and where it is used. It is saved in the Supabase table `problems` (run `supabase/problems-5.2.sql` once) and appears without uploading files
- `katex.js`, `katex.css`, `math.js`: typeset the formulas (KaTeX 0.16.11, MIT licence, fonts included)
- Sections: each account opens one section, the one it signed up in (`profiles.track`). Teachers see all of them and can move a student in Admin. The problem files themselves are ordinary files of the site, so do not put secret material there
- `problems.js`: the AMC 8 question bank (691 original AMC 8 style problems across 56 subtopics; 114 come with a drawn figure in the optional `fig` field, an inline SVG that uses currentColor, and a few have picture answer choices in `cfig`, five SVG strings). Add problems by copying an entry. `ans` is 0 for A through 4 for E.
- `config.js`: Supabase keys (empty = progress stays in one browser)
- `adaptive.js`: the AMC 8 subtopic list (TAXONOMY: add subtopics here), the style of every other section (STYLE), the adaptive engine (picks the weakest subtopic, levels 1 to 5) and the AI prompts
- `api/generate.js`: server function that asks Claude for a new problem, checks it with a second independent solve, and saves it
- `classroom.js`, `classroom.css`: the private classroom of each student and Admin > Classrooms
- `calendar.js`: the class calendar, the time zone in My profile, the plan at the top of Home and the list of whiteboards
- `board.js`: the whiteboard; `board-pdf.js` makes the PDF of a board, on the website and on the server
- `api/boards.js`: server function that emails a saved board as a PDF. The database calls it by itself
- `api/notify.js`: server function that emails a student's classroom message to the teacher
- `request.js`: the form for a question or special request (`#ask`) and Admin > Requests; `api/request.js` emails each message to the teacher
- `api/schedule.js`: server function that emails a student when a class is scheduled, moved or cancelled, and when the teacher writes in the classroom chat. The database calls it by itself
- `account.js`: "Forgot your password?" and the page to choose a new password
- `package.json`, `vercel.json`: settings for the server function
- `supabase/schema.sql`: database tables and security rules

Go live on subarnaghosh.com
1. Create a free project at supabase.com. In SQL Editor, run `supabase/schema.sql`.
2. In Project settings > API, copy the Project URL and anon public key into `config.js`.
3. Put this folder in a GitHub repository and import it at vercel.com (no build step; it is a static site).
4. In Vercel > Domains, add subarnaghosh.com and set the DNS records Vercel shows at Spaceship.
5. In Supabase > Authentication > URL configuration, set the Site URL to https://subarnaghosh.com.
6. Sign up on the site, then run the teacher line in schema.sql with your email to become the teacher.
7. For the Adaptive tab (every section), run `supabase/adaptive-5.5.sql` once, add these in Vercel > Settings > Environment Variables, then redeploy:
   - `ANTHROPIC_API_KEY`: create one at platform.claude.com (Claude Console > API keys). Usage is billed there.
   - `SUPABASE_URL`: same as in config.js
   - `SUPABASE_SERVICE_ROLE_KEY`: the secret key from Supabase > Settings > API Keys. Keep it secret; never put it in config.js.
   - optional `AI_REQUIRE_PREMIUM`: `true` by default, so only premium students (and you) get AI problems. Set `false` to open it to everyone.
   - optional `AI_DAILY_LIMIT`: AI problems per student per day, default 30.

How adaptive mode works
- It looks at each subtopic's first-try accuracy (bank and AI problems together) and picks one of the two weakest. Every fourth problem it picks an untried subtopic so coverage grows.
- Each subtopic has a level from 1 (like AMC 8 #1 to #5) to 5 (like #21 to #25). It starts at 2, goes up one after a right first try and down one after a miss.
- Claude writes the problem using up to three bank problems from that subtopic as style examples, avoiding the student's last five problems there.
- A second, separate Claude call solves it without seeing the answer. If the answers differ or the problem looks invalid, it is thrown away and written again (two tries).
- Every AI problem is saved in the ai_problems table, so you can review what students were given.
- Making premium: `update public.profiles set is_premium = true where id = (select id from auth.users where email = 'STUDENT EMAIL');`

Version 6.6 in short (class and chat emails at once, and a reminder 10 minutes before)
- Run `supabase/update-6.6.sql` once in the Supabase SQL Editor (after `update-6.0.sql`). It replaces update-6.4.sql and can be run again. At the end it shows a table that says whether the emails can go out.
- When the teacher saves, moves or cancels a class, the email goes out at once from the page. The clock of the database (pg_cron, every minute) does it if the page was closed.
- 10 minutes before each class the student gets a reminder with the time and a button to the calendar. There is none when the class was planned or moved in those last 10 minutes, because that email has just gone out. A class that is moved gets a new reminder.
- Admin > Calendar shows for each class whether the student was emailed and reminded, and names what is missing (Vercel setting, clock, website address). "Email the student" sends the email for a class that was planned earlier.
- When the teacher writes in a chat, the student gets the email at once. More messages within a minute follow together in the next email. If the student is on the website at that moment, the email waits about a minute and is not sent when the message has been read.
- At most 60 emails to students a day (40 for messages alone); reminders may go up to 80. The free plan of Resend has 100 a day.

Version 6.5 in short (forgot password)
- No new SQL and no new key. The sign-in form has "Forgot your password?"; Supabase sends the email with a link, and the website asks for a new password. Signed-in people can change it in My profile.
- Supabase > Authentication > URL Configuration: the Site URL must be the address of the website (https://www.subarnaghosh.com). The link in the email goes there. Nothing has to be added under Redirect URLs.

Version 6.4 in short (chat emails in both directions)
- Its SQL is part of `supabase/update-6.6.sql`.
- When the teacher writes in a classroom chat, the student gets an email (since 6.6 at once, see above).
- The chat shows "emailed" or "read" under each message of the teacher.

Version 6.3 in short (emails to students about their classes)
- In Vercel, `RESEND_API_KEY` and `NOTIFY_FROM` must be set, for example `Classroom <classroom@subarnaghosh.com>`, with the domain verified at Resend. Without NOTIFY_FROM no student can be emailed.
- A student gets an email when a class is scheduled, moved or cancelled, with the time in their own time zone. A weekly class gives one email with all dates.
- The calendar in Admin shows for each class whether the student was emailed, and what is missing if not. Failed emails are tried again for a week. At most 60 emails to students a day.

Version 6.2 in short (a form for questions and special requests)
- Visitors open the form from Contact in the menu, from About me or from the bottom of every page. Students have "Ask a question" in their side menu.
- Every message is saved in Admin > Requests and emailed to NOTIFY_EMAIL (same Vercel settings as the classroom chat, nothing new to add). Pressing Reply answers a visitor directly; students are answered in their classroom.
- Limits: 5 messages a day for each sender, 60 a day from all visitors, 50 of these emails a day. An email that did not go out is tried again for a week.

Version 6.1 in short (only the whiteboard changed; no new SQL)
- The paper fills the breadth of the window, and there is a full-screen button (F). What does not fit below is reached by scrolling; "Show the whole page" is in the menu with the three dots.
- One small floating bar replaces the bars at the top and the bottom. The arrow at its end, or the key H, hides it; a small round button brings it back. It can sit at the top or at the bottom.
- Images: the image button, paste (Cmd+V or Ctrl+V) or drop a file on the board. The arrow tool moves, resizes, copies and deletes images, text and drawings. An image is kept inside the drawing as a JPEG of at most 180,000 letters, so no storage folder is needed. Images are in the PDF, in the email and under Board work.
- Text: Enter starts a new line, Esc or a tap elsewhere finishes. Tap a text with the text tool to change it.

Version 6.0 in short
- Home starts with the student's plan (Free or Premium, the classes they take, paid until) and the next class. The teacher fills it in at Admin > Classrooms > a student > plan and time zone.
- All options are in a menu on the left side. On a phone, and on a tablet held upright, the Menu button opens it.
- My profile asks for one thing: the time zone. A student is asked once, on the first visit. Every class time is shown in that zone.
- Calendar: the teacher schedules, changes and cancels classes, also every week. Each student sees only their own.
- Whiteboard: every class has its own board (5 pages at first, up to 30). A student can open it only from 5 minutes before the class until 5 minutes after it; the database checks the time, not the page. The teacher can open every board at any time. Accounts of future teachers can get the student's rule in the function `board_access`.
- 24 hours after the class the board is saved, emailed to NOTIFY_EMAIL as a PDF and emptied. The database does this every 5 minutes with pg_cron and calls `api/boards.js` with pg_net. Saved boards stay in Admin > Boards. "Post to classroom" puts a board under Board work.
- Run `supabase/update-6.0.sql` once in the Supabase SQL Editor. It contains every earlier step since 5.2, deletes nothing and can be run again.

Version 5.9 in short
- Every student has a private classroom in their own section, opened from the card on Home or from the menu: homework to hand in (text, photo or PDF), lesson times with a join button that opens 5 minutes before, class notes, progress notes and a chat with the teacher. Students never see each other.
- Admin > Classrooms: post to one student or to a whole section, mark homework, answer messages.
- Run `supabase/classroom-5.9.sql` once in the Supabase SQL Editor. It makes two tables and a private file folder and deletes nothing. The rules in it decide who sees what: a student only their own room, a teacher every room.
- Messages by email: make a free account at resend.com with the address that should get the messages, then add `RESEND_API_KEY` and `NOTIFY_EMAIL` (that same address) in Vercel > Settings > Environment Variables and redeploy. "Send me a test email" in Admin > Classrooms checks it. The address is never shown on the site. Without these settings the chat works, without emails. To send to another address, verify the domain at Resend and set `NOTIFY_FROM`.
- Students are not emailed when the teacher answers; they see a number beside Classroom in the menu.

Version 5.8 in short
- Admin > All problems also lists the 1,000 adaptive problems of AMC 8. The buttons "Everything", "Practice, worksheets and tests" and "Adaptive only" choose what is shown. Edit, Hide, Copy and Restore original work on them like on every other problem.
- Admin > Write problems has the choice "Adaptive only", in every section. Such a problem is saved with the use `adaptive` in the `problems` table and appears on the Adaptive page of its section and nowhere else.
- The countdown is centred in its box on every page, also when the name and date of the contest are long.
- No SQL is needed for 5.8.

Version 5.7 in short
- The Adaptive page of the AMC 8 section has its own set of 1,000 problems, `banks/adaptive-amc8.js`, with 123 pictures in `banks/adaptive-amc8-pics.js`. No other page uses these files: not Practice, mock tests or worksheets. No Claude key is needed.
- After a mistake (in Practice, a mock test or Adaptive) the next adaptive problem is on the same subtopic. A problem is never given twice.
- If a Claude key is added later, AI writes a new problem only when the student has used up a subtopic of the set. The other sections pick unsolved problems of their own bank until there is a key.
- Every solution can also be read as a flowchart (`flow.js`, `flow.css`), made from the written solution, also for problems written in Admin. Worksheets have a tick box for it.
- No SQL is needed for 5.7.

Version 5.6 in short
- Scratch paper (`scratch.js`) under every problem in Practice and Adaptive, and one sheet per question in mock tests: pen, straight line, eraser, four colours, undo, a copy of the problem's picture, full screen. Works with a finger, an Apple Pencil or other pen, and a mouse.
- Drawings stay in the browser of the device they were made on (the newest 200 sheets). They are not sent to Supabase, so teachers do not see them and another device does not have them. No SQL is needed.
- After a mock test, the paper of each question shows in the answer review, on that device.

Version 5.5 in short
- The Adaptive tab works in all 19 sections. Each section gets its own kind of answer: choices, a typed whole number (MATHCOUNTS, AIME, some CEMC and SAT) or a proof (USAJMO, USAMO, IMO, other olympiads, Putnam). Proofs are read by a second AI call as a strict marker, and the student marks their own proof.
- A student gets problems only for the section of their account. A teacher can try any section. Levels are kept per section.
- `api/generate.js` checks that every formula typesets before it saves a problem.
- Free and Premium: a free student gets 10 practice problems, 1 full mock test and 1 worksheet in their section. The problems, the paper and the worksheet are fixed, so every free account in a section sees the same ones. Premium opens the rest, with the Adaptive tab. Switch a student in Admin > Students. The numbers are in `FREE` near the top of `app.js`.
- Teachers: "See this section as a free student" on Home shows the free view.
- The server blocks free accounts from AI problems. The practice, test and worksheet limits are applied by the page itself, and the problem files can be opened directly by someone technical.

Version 5.4 in short
- 19 sections and 2,072 problems. Olympiad: AMC 8, MATHCOUNTS, Math Kangaroo, UKMT, AMC 10, AMC 12, CEMC, AIME, USAJMO, USAMO, IMO, other olympiads, Putnam. School: school math, SAT Math, AP Calculus. College: college math, calculus, linear algebra.
- In `contests.js` a section with `group: 'school'` or `group: 'college'` appears in the School or College chooser; a section with `order` appears in the Olympiad chooser. SAT Math and AP Calculus use four answer choices.
- To add a section: an entry in `contests.js`, a theme and a drawing in `front.js` (THEME and scene), a theme block in `front.css`, a line in SECT and PREFIX in `app.js`, and a file in `banks/`. No new SQL is needed after `supabase/sections-5.4.sql` has been run once.
- Run `supabase/sections-5.4.sql` once in the Supabase SQL Editor. Without it, saving a teacher-written problem or an edit in a section added after version 5.3 fails with a friendly message; everything else works.
- The look: the last block of `front.css` ("elegance pass") holds the finer lines, softer shadows and serif details. Delete that block to go back to the earlier look.

Students sign up with name, email and password. Everything they answer is saved to their account.
Problem ids (p001, p002, ...) are stored with each answer, so keep ids stable when editing the bank.
