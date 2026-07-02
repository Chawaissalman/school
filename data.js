/* ════════════════════════════════════════════════════════════════════════
   ★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★
   ★                                                                      ★
   ★        RISING STAR SCHOOL — WEBSITE CONTENT FILE (data.js)           ★
   ★                                                                      ★
   ★   👋 HELLO! This is the ONLY file you need to edit to update the     ★
   ★   website's News, Top Students, and Teachers.                        ★
   ★                                                                      ★
   ★   You do NOT need to know programming. Just follow the patterns     ★
   ★   you see below and obey these 4 GOLDEN RULES:                       ★
   ★                                                                      ★
   ★   RULE 1: Always keep the quotes " " around the text.                ★
   ★           ✅ name: "Ali Hassan",                                     ★
   ★           ❌ name: Ali Hassan,        <-- BROKEN! No quotes!         ★
   ★                                                                      ★
   ★   RULE 2: Do NOT delete the comma , at the end of each line.         ★
   ★                                                                      ★
   ★   RULE 3: Each item lives inside curly braces { ... },               ★
   ★           Never delete a { or } — they come in pairs.                ★
   ★                                                                      ★
   ★   RULE 4: After saving, refresh the website in your browser to       ★
   ★           see your changes. If the page looks broken or empty,       ★
   ★           you probably broke Rule 1, 2 or 3 — undo your last edit    ★
   ★           (Ctrl + Z) and try again carefully.                        ★
   ★                                                                      ★
   ★   📷 ABOUT PHOTOS:                                                   ★
   ★   Put your photos inside the folder:  public/assets/images/          ★
   ★   Then write the path like this:                                     ★
   ★        image: "./public/assets/images/ali.jpg",                      ★
   ★   The file name must match EXACTLY (small/capital letters matter!).  ★
   ★   Right now we are using temporary internet photos (unsplash.com)    ★
   ★   so the site works before you add your own pictures.                ★
   ★                                                                      ★
   ★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★
   ════════════════════════════════════════════════════════════════════════ */


/* ╔══════════════════════════════════════════════════════════════════════╗
   ║  SECTION 1: NOTICE BOARD (News & Updates)                             ║
   ║                                                                       ║
   ║  These appear as cards in the "Notice Board" section of the website.  ║
   ║  The FIRST item in the list appears FIRST on the website — so always  ║
   ║  add your NEWEST notice at the TOP of the list.                       ║
   ╚══════════════════════════════════════════════════════════════════════╝

   ── HOW TO ADD A NEW NOTICE ─────────────────────────────────────────────
   1. Copy the template below (everything from { to }, including both).
   2. Paste it just BELOW the line that says "const NOTICES = [".
   3. Fill in your own text between the quotes.
   4. Make sure there is a comma after the closing }.

   ── BLANK TEMPLATE (copy this!) ─────────────────────────────────────────
   {
     date: "1 January 2026",
     tag: "Announcement",          // Short label: "Admissions", "Event", "Holiday", "Result"...
     title: "Write the headline here",
     text: "Write the full details of the notice here.",
   },
   ─────────────────────────────────────────────────────────────────────── */

const NOTICES = [
  {
    date: "8 June 2026",
    tag: "Admissions",
    title: "Admissions Open for New Session 2026–27",
    text: "Admission forms are now available at the school office for Nursery to Class 10. Early applicants receive priority in seat allocation. Office hours: 8 AM – 3 PM.",
  },
  {
    date: "25 May 2026",
    tag: "Result",
    title: "Outstanding Matric Results — 98% Pass Rate",
    text: "Alhamdulillah! Our Class 10 students have achieved a 98% pass rate in the board examinations, with 12 students scoring above 1000 marks.",
  },
  {
    date: "10 May 2026",
    tag: "Event",
    title: "Annual Prize Distribution Ceremony",
    text: "Parents are warmly invited to the Annual Prize Distribution on 20 June at 10 AM in the school grounds. Top achievers of every class will be honoured.",
  },
  {
    date: "1 May 2026",
    tag: "Holiday",
    title: "Summer Vacation Schedule",
    text: "The school will remain closed for summer vacation from 1 July to 14 August. Holiday homework will be distributed in the last week of June.",
  },
];


/* ╔══════════════════════════════════════════════════════════════════════╗
   ║  SECTION 2: HALL OF FAME (Top Students)                               ║
   ║                                                                       ║
   ║  These appear as cards with a photo, name, class, and marks.          ║
   ╚══════════════════════════════════════════════════════════════════════╝

   ── HOW TO ADD A NEW STUDENT ────────────────────────────────────────────
   1. Copy the template below.
   2. Paste it BELOW the line "const TOP_STUDENTS = [".
   3. Put the student's photo in public/assets/images/ and write its name
      in the image line. Example: "./public/assets/images/fatima.jpg"

   ── BLANK TEMPLATE (copy this!) ─────────────────────────────────────────
   {
     name: "Student Name Here",
     studentClass: "Class 10",          // ⚠ Keep the word studentClass exactly as written!
     marks: "1050 / 1100",
     achievement: "1st Position — Board Examination",
     image: "./public/assets/images/photo-name.jpg",
   },
   ─────────────────────────────────────────────────────────────────────── */

const TOP_STUDENTS = [
  {
    name: "Fatima Noor",
    studentClass: "Class 10",
    marks: "1068 / 1100",
    achievement: "1st Position — Matric Board Examination",
    // ⬇ TEMPORARY internet photo. Replace with: "./public/assets/images/fatima.jpg"
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Ali Hassan",
    studentClass: "Class 10",
    marks: "1042 / 1100",
    achievement: "2nd Position — Matric Board Examination",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Ayesha Siddiqua",
    studentClass: "Class 8",
    marks: "742 / 800",
    achievement: "1st Position — Middle Standard Examination",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Muhammad Usman",
    studentClass: "Class 5",
    marks: "478 / 500",
    achievement: "1st Position — Primary Examination",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&q=70",
  },
];


/* ╔══════════════════════════════════════════════════════════════════════╗
   ║  SECTION 3: FACULTY & TEACHERS                                        ║
   ║                                                                       ║
   ║  These appear as cards with a photo, full name, designation            ║
   ║  (job title), and qualifications (degrees).                           ║
   ╚══════════════════════════════════════════════════════════════════════╝

   ── HOW TO ADD A NEW TEACHER ────────────────────────────────────────────
   1. Copy the template below.
   2. Paste it BELOW the line "const TEACHERS = [".
   3. Add the teacher's photo to public/assets/images/ and update the path.

   ── BLANK TEMPLATE (copy this!) ─────────────────────────────────────────
   {
     name: "Teacher Full Name",
     designation: "Subject Teacher",        // Their job title
     qualifications: "M.A., B.Ed.",         // Their degrees
     image: "./public/assets/images/photo-name.jpg",
   },
   ─────────────────────────────────────────────────────────────────────── */

const TEACHERS = [
  {
    name: "Mr. Tariq Mahmood",
    designation: "Principal",
    qualifications: "M.A. English, M.Ed.",
    // ⬇ TEMPORARY internet photo. Replace with: "./public/assets/images/tariq.jpg"
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Mrs. Saima Akhtar",
    designation: "Vice Principal · Science Coordinator",
    qualifications: "M.Sc. Chemistry, B.Ed.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Mr. Imran Shah",
    designation: "Senior Mathematics Teacher",
    qualifications: "M.Sc. Mathematics",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Mrs. Rabia Khalid",
    designation: "English Language Teacher",
    qualifications: "M.A. English, TEFL Certified",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Mr. Waqas Ahmed",
    designation: "Computer Science Teacher",
    qualifications: "BS Computer Science",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=70",
  },
  {
    name: "Miss Hina Aslam",
    designation: "Primary Section In-charge",
    qualifications: "B.A., B.Ed. (Early Childhood)",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=70",
  },
];


/* ════════════════════════════════════════════════════════════════════════
   ⛔ STOP! DO NOT EDIT BELOW THIS LINE. ⛔
   These lines connect your content to the website. Changing them will
   break the site.
   ════════════════════════════════════════════════════════════════════════ */
window.SITE_DATA = {
  notices: NOTICES,
  topStudents: TOP_STUDENTS,
  teachers: TEACHERS,
};
