# React Portfolio

A one-page personal portfolio with an animated background.

<!-- demo:start -->
[![Watch the demo of React Portfolio](./demo-thumbnail.jpg)](https://drive.google.com/file/d/1wS1qn-3oTKUBAp4djAOcNhXsUSk5NkHk/view)

**[Watch the video on Google Drive](https://drive.google.com/file/d/1wS1qn-3oTKUBAp4djAOcNhXsUSk5NkHk/view)** (3:11, AI voice) · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Completed - live tested
<!-- demo:end -->

## The problem

A PDF resume cannot show style or interaction. A small website can.

## What it does

- Loading animation
- Moving particle background
- Sections for work and skills
- Menu that follows the scroll

## How it works

```mermaid
flowchart LR
    n00["App<br/>Sections"]
    n10["Navigation<br/>Follows the scroll"]
    n11["Background<br/>Particles"]
    n20["Content<br/>Work, skills, education"]
    n30["Build<br/>Static files"]
    n00 --> n10
    n00 --> n11
    n10 --> n20
    n11 --> n20
    n20 --> n30
```

## Components

| Part | Where | What it does |
|---|---|---|
| App | `project/src/App.tsx` | Page and scroll logic |
| Sections | `project/src/components` | Content |
| Particles | `project/src/components/ParticleBackground.tsx` | Canvas animation |

## Design decisions

- Each section is its own component, so it is easy to change

## Run it

```
cd project
npm install
npm run dev
```

## Built with

React, TypeScript, Vite, Tailwind CSS

## Known limits

- The README mentions a Supabase database, but the code does not use one
