# Plan 1 · First version

A small Dhaka weather site with four pages: today's weather on the front page, the next five days, a plain guide to Dhaka's seasons, and a contact form.

**The plan as its people wrote it**: build what it says, as it says it.

## What changes

- **Home**: today's Dhaka weather in one glance, with a line of advice on what to plan for.
- **Week ahead**: the next five days, one row each.
- **About Dhaka's weather**: the hot season, the monsoon and the cooler months, and what each means for you.
- **Contact**: a short form that opens the visitor's own mail app.

## How it works

### A visitor

1. Opens the site address and lands on **Home**.
2. Reads the day and date, one line of weather, and the high and low in degrees Celsius, the rain chance and the humidity.
3. Reads **What to plan for** and knows whether to carry an umbrella.
4. Taps **Week ahead** to see the next five days, each with a high, a low and a few words.
5. Taps **About Dhaka's weather** to read about the hot season, the monsoon and the cooler months.
6. Taps **Contact**, fills **Your name**, **Your email** and **Your message**, and taps **Send message**.
7. Their own mail app opens with the message ready and they send it from there.

## What Studio assumed

- The weather words are written into the pages and refreshed when you ask for an update, not pulled live from a weather service.
- Temperatures are in degrees Celsius.
- The week ahead shows five days.
- The contact form sends to the address written on the **Contact** page, which you choose when you give me it.
- No sign-in: this site has no accounts or members area. That would be an app behind sign-in, which is a change of its own.

**What it must do**: each is checked when it is built.
- WT-01 AC1: When a visitor opens the site address, **Home** shows a day and date, one line of weather, a high and low with the temperature unit written out, a rain chance and the humidity.
- WT-01 AC2: When a visitor taps **Week ahead** in the top menu on **Home**, the Week ahead page opens.
- WT-02 AC1: When a visitor taps **Week ahead**, five days are listed in order, each with a day name, a high and low in degrees Celsius and one short line of weather.
- WT-02 AC2: When a visitor taps **Home** on the Week ahead page, today's Dhaka weather opens.
- WT-03 AC1: When a visitor taps **About Dhaka's weather**, they see the hot season (March to May), the monsoon (June to September) and the cooler months (November to February), each with one line of advice.
- WT-03 AC2: When a visitor taps **Contact** on the About page, the Contact page opens.
- WT-04 AC1: When a visitor fills **Your name**, **Your email** and **Your message** on **Contact** and taps **Send message**, their mail app opens with the message ready to send and the page reads "Your mail app should be open. Send the message from there."
- WT-04 AC2: When a visitor taps **Send message** with all three fields empty, they see "Add your name, your email and a message before sending." and no mail app opens.
- WT-04 AC3: When a visitor types "dhaka" into **Your email** and taps **Send message**, they see "That email doesn't look right. Check it and try again."

**What this plan does**
- Adds WT-01 Today's Dhaka weather on Home
- Adds WT-02 The week ahead
- Adds WT-03 About Dhaka's weather
- Adds WT-04 Contact page and message form

**Build steps**
- [ ] **T01 Today's weather on Home, with the top menu** — Covers WT-01 (Today's Dhaka weather on Home). Done when WT-01 AC1–AC2 hold
- [ ] **T02 The week ahead page** — Covers WT-02 (The week ahead). Done when WT-02 AC1–AC2 hold
- [ ] **T03 About Dhaka's weather** — Covers WT-03 (About Dhaka's weather). Done when WT-03 AC1–AC2 hold
- [ ] **T04 Contact page and message form** — Covers WT-04 (Contact page and message form). Done when WT-04 AC1–AC3 hold

This run builds T01, T02, T03, T04, one step at a time: Studio gives you each step when the one before it is done.
