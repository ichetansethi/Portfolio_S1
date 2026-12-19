---
title: Teaching a voice AI bot to book its own callbacks
date: 2026-12-19
summary: How I shipped a production service that lets our voice bot schedule callbacks against real agent capacity, with no slot ever oversold.
cover: /blog/ai-voice-bot-callback-scheduling.svg
tags: voice-ai, fastapi, postgres, redis, backend
---

Every "Can you call me back tomorrow evening?" used to land on a person. Someone had to check whether the team had room at that time, and on busy days, no one could spare the time.

At GreyLabs AI, I just shipped a service, end to end, into production, that takes that work off their hands.

Our voice AI bot now schedules callbacks by itself. It looks at how many agents are actually available. Each 30-minute slot is capped to match the team's bandwidth. If a slot is full, the bot offers an available one instead. It only books after the customer says yes. When agent numbers change, the cap updates with an API call, with no code release needed.

## What's under the hood

- **A FastAPI service** that tracks per-client caps on 30-minute slots.
- **Postgres as the source of truth**, with per-slot locks and exact counts. That means no slot is ever oversold, even when many customers try to book at the same time.
- **Redis for fast availability checks**, updated only after a booking is saved.
- **A background worker and a reconciliation job** that keep everything consistent and clean up old data.
- **An LLM-powered bot tool** that understands speech, including phrases like "kal shaam" or "3 din baad", in Hindi, English or Hinglish. When it's unsure, it asks again instead of guessing.
- **Idempotent bookings**, so retries never book the same customer twice.

## What I learned

1. **Let one system decide.** Every tricky bug I hit came from the cache disagreeing with the database.
2. **The happy path is the easy part.** The real work was handling retries, outages, and two customers grabbing the same seat at once.
3. **Tough reviews are a gift.** Several rounds of pushback made this system production-grade.

## The bigger picture

Agents spend their time on real conversations, not on juggling calendars. It's one step toward taking routine work off people's plates.

I'm grateful to my lead and reviewers for raising the bar at every step. I learned that owning something end to end means owning the outcome, not just the code.
