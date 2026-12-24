# Architecture: React Portfolio

## Overview

A PDF resume cannot show style or interaction. A small website can. A one-page personal portfolio with an animated background.

## Diagram

```mermaid
flowchart LR
  n0["App<br/><small>Sections</small>"]
  n1["Navigation<br/><small>Follows the scroll</small>"]
  n2["Background<br/><small>Particles</small>"]
  n3["Content<br/><small>Work, skills, education</small>"]
  n4["Build<br/><small>Static files</small>"]
  n0 --> n1
  n0 --> n2
  n1 --> n3
  n2 --> n3
  n3 --> n4
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| App | `project/src/App.tsx` | Page and scroll logic |
| Sections | `project/src/components` | Content |
| Particles | `project/src/components/ParticleBackground.tsx` | Canvas animation |

## Data flow

1. The loading screen shows for three seconds
2. The page appears
3. Scrolling updates the menu

## Key design decisions

- Each section is its own component, so it is easy to change

## Limitations and current status

**Status:** Completed - live tested

- The README mentions a Supabase database, but the code does not use one
- The contact form only writes to the browser console, so messages are lost
- The social links in the contact section point to `#`
