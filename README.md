# Mindful Journal

*Small moments for yourself.*

A personal digital health project exploring how small moments of reflection can help people become more aware of their own needs and discover what might help them in everyday life.

[View live demo](https://my-mindful-journal.vercel.app/)

## Version

Current product version: **2.0.0**. The version is displayed in a compact bottom bar outside the scrolling content. Preview deployments show a short commit SHA; expand the bar to view and copy the product version, environment, branch and build. The bar is kept clear of navigation, mobile safe areas and text entry. The version is maintained in `version.js`; update it for product releases, and use the build identifier to distinguish individual changes within a version.

## Preview

![Illustrative Mindful Journal 2.0 cover showing types of rest and a needs review in forest green](assets/preview-v2.webp)

## Product idea

When we feel tired, sleep is often the first thing that comes to mind. Sometimes, though, what we need is a little movement, time alone or a break from everyday demands.

I wanted to explore how a simple digital journal could help people notice what they need, without turning wellbeing into another obligation.

## From 1.0 to 2.0

| Version 1.0 | Version 2.0 |
| --- | --- |
| Mood and energy check-in | Mood, energy and needs, including movement |
| Personal journal | Free notes, guided reflection, filters, editing and swipe-to-delete |
| One-minute pause | One, two or three minutes with optional end sound and visual feedback |
| Wellbeing overview | Descriptive 7- and 30-day review of recorded needs and reflections |
| Rose-coloured design | Forest green and cream visual system |

My first concept focused on mood and energy. After learning about the seven types of rest in a yoga class, I became interested in how the journal could also help people explore what might suit their needs.

## Features

- Three-step check-in with individually skippable questions
- Free journal entries, guided reflection, editing, filtering and confirmed deletion
- Seven forms of rest with a reflection question and two optional ideas each
- Four reflection themes: emotions, needs, boundaries and self-care
- Flexible pause timer with one-, two- and three-minute durations
- Optional end sound and a visible completion state
- 7- and 30-day descriptive review
- Six fictional demo scenarios: first use, first entries, one week, several weeks, irregular use and incomplete entries

## Research and product decisions

I looked at publicly available information on seven existing products (including [Daylio](https://daylio.net/), [Stoic](https://www.getstoic.com/features), [Finch](https://finchcare.com/about-finch), [How We Feel](https://howwefeel.org/), [Reflexy](https://reflexy.app/), [Kimochi](https://www.kimochi.app/en) and [Rest Quiz](https://www.restquiz.com/home-page/)) to understand how other approaches support reflection and wellbeing. Short check-ins and guided reflection are already established patterns.

I prioritised keeping the check-in short and letting users decide whether they want to explore rest more deeply. The suggestions are not tasks. I deliberately left out scores, streaks and mandatory daily goals. Whether people find this combination useful would be an interesting question for initial feedback.

The review describes recorded entries, not causes, conditions or diagnoses. The seven forms of rest are adapted from [Saundra Dalton-Smith's model](https://ideas.ted.com/the-7-types-of-rest-that-every-person-needs/).

## Testing and iteration

Through repeated prototype testing, I refined navigation, journal interactions, the pause timer, text and colour contrast. I also checked swipe-to-delete and the timer sound on my iPhone. Automated functional and semantic checks included 55 generated views and data states; further real-device and accessibility testing is still needed.

Formal external user research has not yet been conducted.

## Possible next steps

This is a personal portfolio project, not a planned product launch. If the opportunity arises, I would like to try the prototype with one to three people and gather initial feedback on ease of use, the rest suggestions and the review. This would not constitute formal validation.

For real-world use, further work would be needed, including:

- More extensive user research
- Further browser, real-device and assistive-technology testing
- Professional review of health-related content
- Privacy, data minimisation and secure storage before real personal use

## Tech stack

HTML · CSS · JavaScript

## Getting started

Open `index.html` in a browser. No backend, API key or installation is required.

## About

An independent portfolio project exploring digital health and user-centred product management.

The interactive demo contains fictional data. Changes reset on reload or scenario change. It is not intended for sensitive personal information and does not provide medical advice.

[Read the product case study in my portfolio](https://annidrumm.vercel.app/#work)
