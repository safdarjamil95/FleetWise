# FleetWise

FleetWise is a browser-based aircraft recommender for Airline Manager. It helps players compare passenger aircraft for a route by looking at distance, daily cabin demand, aircraft budget, flight frequency, game speed, and operating preferences.

The goal is simple: enter the route details, then get the top aircraft options with a practical seat configuration for each one.

## Features

- Filters aircraft that cannot cover the entered route distance.
- Supports a maximum aircraft budget entered in millions. For example, `5` means `5,000,000`.
- Estimates how many times each aircraft can fly the route in 24 hours.
- Supports normal speed and 4x game speed.
- Lets players choose which cabin classes to operate: Economy, Business, First Class, or any combination.
- Calculates a recommended full-aircraft seat configuration.
- Supports seat mix priorities for balanced, premium, Business-focused, or First-focused routes.
- Can prefer lower fuel use and lower CO2 quota use when ranking.
- Uses a CSV-backed aircraft dataset from Airline Manager passenger aircraft data.
- Runs as a static site with no build step.

## How It Works

FleetWise uses the route distance, aircraft speed, and selected game speed to estimate flights per 24 hours. It then builds a cabin configuration using the selected operating classes and the seat capacity model:

```txt
Economy seat = 1 capacity unit
Business seat = 2 capacity units
First Class seat = 3 capacity units
```

The recommendations are ranked by demand fit, useful daily capacity, and optional efficiency preferences. Class priority does not force a single-class aircraft; it tells the optimizer which demand should be protected first when cabin space is limited.

## Run Locally

Open `index.html` in a browser. No install, build step, or server is required.

## Test

Run:

```sh
node tests/optimizer.test.js
```

## Refresh Aircraft Data

If `Airplane Efficiency - PAX.csv` changes, regenerate the JavaScript dataset:

```sh
node tools/generate-aircraft-data.js
```

This updates `js/aircraftData.js`.

## Deploy To GitHub Pages

FleetWise can be published directly with GitHub Pages because it is plain HTML, CSS, and JavaScript.

1. Create a public GitHub repository named `fleetwise`.
2. Push this project to the repository.
3. Open the repository on GitHub.
4. Go to `Settings` -> `Pages`.
5. Set the source to the branch that contains `index.html`, usually `main`.
6. Save the setting.

The public URL will look like:

```txt
https://YOUR-GITHUB-USERNAME.github.io/fleetwise/
```

## Suggested GitHub Details

Repository name:

```txt
fleetwise
```

Repository description:

```txt
Aircraft and seat-configuration recommender for Airline Manager routes.
```

Suggested topics:

```txt
airline-manager
aircraft-recommender
fleet-planning
seat-configuration
vanilla-javascript
github-pages
static-site
```

## Project Status

FleetWise is an early feedback version. The current focus is recommendation quality, clear result presentation, and validating the aircraft data against in-game behavior.

## Data Note

The aircraft dataset is generated from `Airplane Efficiency - PAX.csv`. If the game changes aircraft stats, update the CSV and regenerate `js/aircraftData.js`.
