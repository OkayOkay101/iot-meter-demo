# Smart IoT Meter Warehouse — Workflow Demo

[English](README.md) | [ภาษาไทย](README_TH.md)

A self-playing, animated simulation of a Power Automate workflow, built with made-up data.

[Live demo](https://okayokay101.github.io/iot-meter-demo/)

> **Simulation only.** All data and screens are fictional. Nothing connects to a real system.

![The demo showing the step list beside the mock web app](docs/demo.jpg)

## What it shows

Read sheet rows, sign in, open a request, approve it, enter the crew and equipment, then loop to the next row.

- Step list beside a mock web app with an automatic cursor and typing
- Play, step, skip, restart, speed (`0.5×`, `1×`, `2×`, `4×`) and phase buttons
- 3 sample rows (rows 2 and 3 play faster), then a summary
- Thai and English (`TH` / `EN` toggle)

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript, inline SVG
- **Testing:** Node.js `vm` and `assert` (`test.js`)

## Run it

Download or clone the repository and open `index.html` in a browser (or serve it with `python -m http.server 8000`). There is no build step and no external library.

## Test it

With Node.js installed (tested with version 24):

```bash
node test.js
```

## Project layout

- `index.html`: the whole page
- `test.js`: checks the demo script, texts and controls
- `docs/`: screenshot (`demo.jpg`)

## Author

ธณาเทพ พรมที / Tanatep Promtee

## License

No license file is included in this repository.
