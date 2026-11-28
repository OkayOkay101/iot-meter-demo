# Smart IoT Meter Warehouse — Workflow Demo

A self-playing, animated simulation of a Power Automate workflow, built with made-up data.

- [Live demo](https://okayokay101.github.io/iot-meter-demo/)
- [ภาษาไทย](README_TH.md)

> **Simulation only.** All data and screens are fictional. Nothing connects to a real system.

![The demo showing the step list beside the mock web app](docs/demo.jpg)

## What it shows

Read sheet rows, sign in, open a request, approve it, enter the crew and equipment, then loop to the next row.

- Step list beside a mock web app with an automatic cursor and typing
- Play, step, skip, restart, speed and phase buttons
- 3 sample rows (rows 2 and 3 play faster), then a summary
- Thai and English

## Run it

Download the repository and open `index.html` in a browser. There is no build step and no external library.

## Test it

With Node.js installed (tested with version 24):

```bash
node test.js
```

## Project layout

- `index.html`: the whole page
- `test.js`: checks the demo script, texts and controls
- `docs/`: screenshot

## Author

ธณาเทพ พรมที / Tanatep Promtee
