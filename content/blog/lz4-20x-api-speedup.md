---
title: From a monitoring nightmare to a 20x performance win
date: 2026-01-10
summary: A 2–3 second API turned a client's dashboards red and became a production incident. Swapping the compression layer end to end brought it under 100ms.
cover: /blog/lz4-20x-api-speedup.svg
tags: backend, java, spring-boot, performance, lz4
---

One of our biggest clients was facing a critical issue.

A GET API responsible for fetching discount margins outlet-wise was taking 2–3 seconds per request in production. It was called during the initial app load, so when field sales reps opened the app at the same time, connection requests spiked hard.

Our monitoring system was all red.

The real problem wasn't just slowness. Requests started timing out under heavy traffic. That's when it went from a performance issue to a production incident.

## The root cause

The API response was stored as a compressed blob in the database. Before the data could be returned, it had to be decompressed on every single request, and that decompression step was quietly killing our response times.

## The fix

After evaluating multiple compression techniques, we landed on **LZ4**, an algorithm with an excellent balance between decompression speed and compression ratio. It's built for exactly this kind of scenario.

But LZ4 only works if the blob was also compressed with LZ4, so the integration pipeline had to be updated end to end, not just the API layer.

## The result

After dev sanity checks and the production deployment:

- **2–3 seconds → under 100ms.** That's 20x faster.
- The monitoring dashboard went from all red to all green.

## Takeaway

No matter how flawless something looks from the outside, there's always room for improvement. Sometimes you just have to dig into the right layer.
