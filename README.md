# Interclass demo

Demo preview of the Interclass app for FUTA students, for Gidado / GradeUp.
Preview link promised around Fri 4 Dec 2026.

## What's in here

Just the 3 main features from the doc:
1. Past Questions with AI solutions - search by course code (MTH 201, STA 201,
   PHY 101, CSC 201), open a question for a step-by-step solution.
   Free shows the last 2 years, older years are Premium at ₦500/semester.
2. Find Tutor - 3 sample tutor cards, request form (course / topic / budget),
   WhatsApp button is a mock for now.
3. GPA calculator + CGPA predictor - add courses (units + grade), GPA updates
   live. The 5-point scale on the page is a sample, check it against FUTA's
   official scale before launch.

Also onboarding (university, department, level, student/tutor), blue + gold
theme, mobile-first layout.

## What's NOT in here

Study groups, notes marketplace, admin panel, payments, timetable reminders,
photo-upload solving (marked "coming in the full app"). Betting is left out
on purpose.

## Data

All sample data, in `src/data/sampleData.js`. No real FUTA questions, tutors
or results. Real data goes in after Gidado approves the demo.

## Stack

React + Vite + Tailwind v4. Frontend only for now, no backend yet.

## Run it

```
npm install
npm run dev     # http://localhost:5173
npm run build   # production build -> dist/
npm run preview # serve the production build
```

Smoke test (18 checks):

```
npm test
```

## Deploy

No account is connected here, so the link still needs doing:
1. `npx vercel login` (Raheem's Vercel account)
2. in this folder: `npx vercel --prod`, share the URL it prints

`dist/` is ready to deploy as-is.
