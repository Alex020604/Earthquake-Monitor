# Earthquake-Monitor

A React app that shows the earthquakes that happened around the world in the last 7 days. You can search and filter them, open any earthquake to see more details, look at them on a map and save the ones you want to check again later.

It is made for curiosity and learning, not as a warning system. In a real emergency, follow what your local authorities say.

![Home page](docs/screenshots/home.png)

## Features

- See all earthquakes of magnitude 1.0 or more from the last 7 days, and when the data was last updated
- Search by region and filter by magnitude, depth and date
- Sort the table by time, depth or magnitude
- Open any earthquake to see its magnitude, depth, coordinates, if it was reviewed by a seismologist, the tsunami flag and a link to the USGS page
- See the earthquakes on a world map, with colors based on magnitude
- Save earthquakes with the star button and find them all on the Saved page
- Clear messages while loading, when nothing matches the filters, when the data can't be loaded and when an earthquake doesn't exist
- Can be used with just the keyboard and has a "Skip to main content" link

Your filters and saved earthquakes are kept in the browser (localStorage), so no account is needed.

## Setup

You need [Node.js](https://nodejs.org/) version 20.19 or newer.

```bash
git clone https://github.com/Alex020604/Earthquake-Monitor.git
cd Earthquake-Monitor
npm install
npm run dev
```

Then open the link shown in the terminal.
No API key or `.env` file is needed.

## Scripts

- `npm run dev` Starts the app locally with live reload
- `npm run build` Builds the final version of the app into `dist/`
- `npm run preview` Runs the built version locally to check it
- `npm run lint` Checks the code for mistakes with ESLint

## Data source

The earthquakes come from the [USGS](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) feed for the past week (`1.0_week.geojson`), which is free and public. If an earthquake is not in that list anymore, for example an older one you saved, the app loads it separately from the USGS event API.

The map is made with Leaflet and uses Esri World Street Map, because it shows all place names in English and doesn't need a key.

## Known limitations

- Only the last 7 days are available, so the date filter can't go further back. The dates are also not remembered next time you open the app, but the other filters are.
- Most of the small earthquakes are in the USA, because USGS has a lot more sensors there.
- Saved earthquakes and filters are kept only in this browser. They don't sync between devices and are lost if the browser data is cleared.
- If you open a link with an earthquake ID that doesn't exist, the app shows "Earthquake not found", but Chrome still prints a 404 error in the console. That comes from the browser, so it can't be hidden.
- The map is hard to use with only a keyboard or a screen reader, but the same earthquakes are in the table on the Home page.
- When building, Vite warns that the main file is bigger than 500 kB, mostly because of Material UI. The map page loads separately, so it doesn't make that file even bigger.

## Planning

The original plan, the wireframes and the changes made during development are in [docs/plan.md](docs/plan.md).