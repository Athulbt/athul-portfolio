# Athul Babu Teeyancheri: Portfolio

My developer portfolio: a bold, editorial design in orange, dark burgundy and white, built with Next.js and TypeScript as an MVC app. You can open every project to see its real code, and chat with an AI version of me.

**Live site:** [athul-babu-teeyancheri-portfolio.vercel.app](https://athul-babu-teeyancheri-portfolio.vercel.app) · **Author:** [Athul Babu Teeyancheri](https://www.linkedin.com/in/athulbabu)

---

## Features

| Feature | How it works |
| --- | --- |
| Poster-style hero | An orange panel on a dark ground with streaks of light: a cut-out portrait in front of a huge transparent word, on a visible grid. The layers drift with the cursor, and a 3D cube of my main tools spins when you drag it. |
| About | The opening statement lights up word by word as you scroll, and my photo flips to my 3D avatar. |
| Work | Projects stack like a deck of sheets. Each shows a screenshot or its own code. |
| Services | Tap what you need and the request writes itself, ready to send as an email. |
| Experience | A timeline that draws itself while a giant date rolls back through my jobs. |
| Skills | A periodic table of my stack. Pick an element to see where I used it. |
| Education | Degrees as travel tickets, certifications as passport stamps. |
| Contact | A headline whose letters swell near the cursor, above a fill-in-the-blanks letter. |
| Project deep dives | Each project opens an "Under the hood" view with real code from my repos and an explanation of it. |
| AI chatbot | Runs on Google Gemini's free tier, with daily limits per visitor and a built-in fallback. My 3D avatar waves while you chat. |
| Contact form | Writes the email from what you type, then opens it in Gmail, Outlook or your email app. |
| Hidden terminal | Press `` ` `` and type `help`. Try `sudo hire-athul`. |
| How I built this | This README is rendered inside the site, with a link to the source code. |

## Tech stack

- **Next.js 16** (App Router, Cache Components) + **React 19**
- **TypeScript** throughout
- **Tailwind CSS 4** for styling
- **Motion** (Framer Motion) for every animation, **Lucide** for icons
- **Google Gemini API** (free tier) for the chatbot
- **GitHub REST API** for live repo stats
- Deployed for free on **Vercel**

## Architecture: MVC

I organised the app as Model-View-Controller so that data, logic and UI stay separate:

```
src/
├── models/                       M: typed data, no UI
│   ├── types.ts
│   ├── profile.model.ts          profile, education, certifications
│   ├── experience.model.ts       jobs + company logos
│   ├── project.model.ts          projects + real code highlights
│   ├── skill.model.ts            tech stack
│   ├── service.model.ts          services I offer
│   ├── chat.model.ts             chatbot persona, jokes, limits
│   ├── contact.model.ts          email templates and compose links
│   └── media.model.ts            layers of the animated avatar
├── services/                     talk to the outside world
│   ├── github.service.ts         GitHub API ("use cache", refreshed hourly)
│   ├── gemini.service.ts         Gemini API (server-only, key never reaches the browser)
│   └── guide-bot.ts              free built-in chatbot brain (fallback)
├── controllers/                  C: business logic
│   ├── portfolio.controller.ts   merges models + live GitHub data into one view model
│   └── chat.controller.ts        validation, rate limits, AI call, fallback
├── views/                        V: React components, presentation only
│   ├── components/               ChatWidget, LiveAvatar, ContactModal, Terminal, BuildInfo, shared UI
│   └── sections/                 Nav, Hero, About, Projects, Services, Experience, Skills, Education, Contact
└── app/                          routes
    ├── page.tsx                  calls the controller, renders the views
    ├── api/portfolio/route.ts    GET  /api/portfolio: the view model as JSON
    └── api/chat/route.ts         POST /api/chat: the chatbot endpoint
```

To change any content (jobs, projects, skills, jokes), edit the files in `src/models`. The views never hold data.

## How the chatbot stays free

1. The browser sends the conversation to `/api/chat` on my server.
2. `chat.controller.ts` trims the input, keeps only the last few messages, and checks the limits: **20 AI messages per visitor per day** and a site-wide daily cap that stays inside Gemini's free quota.
3. `gemini.service.ts` calls Gemini with a system prompt built from my real profile data, so it only talks about facts from this site.
4. If there's no API key, the quota is used up or Gemini is down, `guide-bot.ts` answers instead. It's a free, rule-based bot that still knows my projects and jokes.

## How I built it

1. **Planned the content** from my resume, experience certificate and GitHub repos.
2. **Scaffolded** with `create-next-app` (TypeScript, Tailwind, App Router).
3. **Wrote the models first**: typed data for profile, jobs, projects and skills.
4. **Added services and controllers**: live GitHub stats with hourly caching, then the chatbot pipeline.
5. **Made the visuals**: cut my portrait out of its background, captured real screenshots for the project cards, and turned my 3D avatar into a waving cinemagraph.
6. **Designed the interface**: one typeface (Inter), three surface colours and a grid of hairlines with registration marks that runs through the whole page.
7. **Used real logos**: company logos from their own websites, tech logos from Devicon and Simple Icons.
8. **Tested** on desktop and mobile, then ran lint, the type-check and a production build.

## Run locally

```bash
git clone https://github.com/Athulbt/athul-portfolio.git
cd athul-portfolio
npm install
cp .env.example .env.local   # optional: add a free Gemini key for AI chat
npm run dev
```

Open http://localhost:3000

## Deploy for free on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub, and import `athul-portfolio`.
3. Under **Environment Variables**, add `GEMINI_API_KEY`. Get one free at [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
4. Click **Deploy**. Every push to `main` redeploys automatically.

> Never commit `.env.local` or any API key. `.gitignore` already blocks env files, except `.env.example`, which has no secrets.

## Contact

Want a website built, or just want to say hi? Email me at **athuljr240701@gmail.com**.
