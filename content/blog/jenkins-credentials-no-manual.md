---
title: Hardcoded credentials in a pipeline, and the fix nobody handed me
date: 2026-02-06
summary: A Jenkins pipeline was exposing a client's database credentials in plain text. Fixing it with Jenkins Credentials, with no manual to follow, taught me more than any walkthrough would have.
cover: /blog/jenkins-credentials-no-manual.svg
tags: jenkins, security, devops, learning
---

Hardcoding credentials in code. We've all seen it. Here's how we fixed it.

We had a Jenkins pipeline hitting a client's database directly, fetching data as JSON payloads and automating the workflow nicely.

But there was a problem nobody had flagged.

The database credentials were exposed. Plain text. Accessible to anyone with pipeline access. Not ideal when you're handling a client's production data.

## The fix, in theory

The fix seemed simple: mask the credentials using the Jenkins Credentials Manager. Store them in a JSON body and reference them securely in the pipeline.

## The fix, in practice

I had no idea how to do it.

There was no clean documentation and no senior dev walking me through it. It was just me, the Jenkins docs, and a lot of trial and error.

But that's exactly how I learned it properly.

1. Stored the credentials securely in the Jenkins Credentials Manager.
2. Updated the pipeline to fetch them at runtime.
3. The client's database was no longer exposed.

## Takeaway

The takeaway wasn't just technical.

Sometimes the most valuable learning comes from problems you're thrown into without a manual. Trial and error isn't a sign of inexperience. It's how real understanding gets built.

If you're always handed the answer, you never really learn the question.

This one gave me a sense of accomplishment, confidence, and something to write about here.
