# Demo script: React Portfolio

Video: [DEMO_VIDEO.mp4](./DEMO_VIDEO.mp4) (51 s, Live Web)

| Time | On screen | Narration |
|---|---|---|
| 0:00-0:07 | Title card | A resume tells people what you did. A portfolio website can show how you work. |
| 0:07-0:16 | Architecture diagram | The page is built from small React components. The menu follows the scroll position, and a canvas draws the background. |
| 0:16-0:24 | The first screen | After a short loading animation, the page opens with an introduction over a moving background. |
| 0:24-0:36 | Education, work and projects | Scrolling shows education, experience and projects. The menu always marks the current section. |
| 0:36-0:43 | Following the scroll | A small function compares the scroll position with every section, and marks the right one in the menu. |
| 0:43-0:50 | How to run and status | The content is written directly in the code, so there is no database to set up. |

<!-- detailed-video:start -->
## Detailed video

Video: [DEMO_VIDEO_DETAILED.mp4](./DEMO_VIDEO_DETAILED.mp4) (3:11, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | 150 dots. Twenty thousand checks per frame | The moving background on my portfolio compares every dot with every other dot. It looks calm, but an old phone has to work hard. |
| 0:08 | The idea, on the live site | A PDF résumé cannot move, and cannot show how you build things. A website can. |
| 0:15 | The idea, on the live site | It opens over a moving background, drawn live in the browser. |
| 0:19 | Scrolling through | As I scroll, you see education, experience and projects. The menu marks the section you are in. |
| 0:36 | What it can do | These are the main features. Loading animation. Moving particle background. |
| 0:42 | What it can do | Also: sections for work and skills. Menu that follows the scroll. |
| 0:48 | Architecture | One React component holds the page together. |
| 0:52 | Architecture | The menu and the background stay in place. |
| 0:55 | Architecture | The content is split into ten sections. Each one is a file of its own. |
| 1:01 | Architecture | Vite builds everything into static files. |
| 1:05 | One run, step by step | Here is one run, step by step. The loading screen shows for three seconds. The page appears. |
| 1:13 | One run, step by step | Then: scrolling updates the menu. |
| 1:16 | How the code is organised | The code has 3 main parts: app, sections and particles. |
| 1:21 | How the code is organised | The best place to start reading is the first one. Its job: page and scroll logic. |
| 1:28 | The page in one look | You can read the whole page here, from the first screen down to the contact form. |
| 1:33 | Which section is this? | On each scroll, the code goes through the sections from the bottom up, and takes the first one you have passed. |
| 1:39 | Which section is this? | When the page closes, the listener is removed. That avoids a memory leak. |
| 1:45 | The moving background | Up to one hundred and fifty dots move over the canvas, and step away from the mouse. |
| 1:51 | The moving background | Each dot is compared with every other dot to draw the lines. That is more than twenty thousand checks for each frame, too many for an old phone. |
| 1:59 | Three seconds of waiting | The loading screen always takes three seconds, even if the page is ready. Many visitors leave before that. |
| 2:07 | The contact form | And here is a real problem. The contact form only writes the message to the browser console, then clears the form. |
| 2:15 | The contact form | The visitor thinks it was sent, but nobody will ever read it. |
| 2:19 | Design choices | Why is it built this way? Each section is its own component, so it is easy to change. |
| 2:26 | Size and tools | It is built with React, TypeScript, Vite and Tailwind CSS. |
| 2:31 | Size and tools | In total, it has about 2,251 lines of code in 25 files. There are no automated tests yet. |
| 2:40 | What a reviewer should know | Fix the form first. A recruiter's message must not be lost. |
| 2:45 | What a reviewer should know | The LinkedIn and GitHub links in this section lead nowhere yet. |
| 2:49 | What a reviewer should know | The README speaks of a database, but the code does not use one. And there are no tests. |
| 2:56 | Run it yourself | To run it yourself, there are three commands. You find them in the README. |
| 3:02 | Run it yourself | Its status today: completed, live tested. |
| 3:06 | Closing card | Remove the wait, fix the form and the links, and it is ready to share. |

<!-- detailed-video:end -->
