## 1. Initial idea
I want to build a simple eartquake radar, that can be understood by everyone, even by children or just curios people that are interested to check what is happening around the world in terms of earthquakes.

## 2. Scope
The main scope is to inform people about earthquakes and make them understand certain things. Some must have features are: earthquake magnitude checking, date and hour that the earthquake happend and depth, u should also be able to ckeck for earthquakes, sort, filters, save option. Optional features can be: events in certain areas, map, history of earthquakes. Features deliberatly left out: acconts, alerts.

## 3. User journey
An user opens the website and searches for a earthquake, then clicks on it and certain information about the earthquake pops up on the screen. They can save it and check more things about it later.

## 4. Structure
Main page  -recent eartquakes
           -saved
           -filters
           -table
           -search box

Saved page -saved events
           -information 
Not found page           

## 5. Data model
For the table and the map: id, magnitude, place, time, latitude, longitude, depth.
For the earthquake page: id, magnitude, magnitude type, place, time, latitude, longitude, depth, status (automatic or reviewed), tsunami information and the link to the USGS page.
For a saved earthquake in localStorage: id, magnitude, place, time, depth, savedAt (date and time).
For the filters saved in localStorage: search text, magnitude, depth, start date, end date and the sort order.

USGS gives the coordinates as [longitude, latitude, depth], so I'll turn them into separate fields. Times come in milliseconds in UTC, so I'll show them as a normal date and time, plus how long ago it happened.
The search text can have at most 50 characters. An empty search shows all earthquakes.
The start date can't be after the end date, and both must be within the last 30 days, because the feed doesn't go further back.
The same earthquake can't be saved twice.
If an earthquake has no magnitude or no place, I'll show "–" or "Unknown location" instead.

## 6. Data source
The earthquakes come from the USGS GeoJSON feed `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/1.0_week.geojson`, which lists all earthquakes of magnitude 1.0 or more from the past 7 days. The update time shown on the page comes from the feed itself. When someone opens an earthquake page directly from a link, I'll load that one earthquake by its id from `https://earthquake.usgs.gov/fdsnws/event/1/query?eventid={id}&format=geojson`. The API is free and doesn't need a key.
Saved earthquakes and the filter preferences are saved in localStorage.
While the data is loading the user sees grey placeholder rows. If no earthquake matches the filters, the screen displays a "No earthquakes match these filters" message with a Reset button. If the request fails, the display shows an error message with a Try again button, and if an earthquake id doesn't exist, it shows an "Earthquake not found" message.

## 7. Interface plan
Added inside the docs folder in wireframes.

## 8. Accessibility plan
Everything works without a mouse. Table rows can be opened with Enter, the drawer closes with Esc, focus is always visible, and arrow keys move between rows. Every input has a label and icon buttons have an aria-label. Each page has one h1, and the text contrast is at least 4.5:1. Errors appear under the field that has the problem, and the number of results is announced to screen readers.

## 9. Testing plan
I will test the app by hand in the browser. I'll search for earthquakes, use the filters, sort the table, open an earthquake and save it. Then I'll refresh the page to check that everything is still saved.
I will also try what can go wrong: a search with no results, an empty search, no internet connection, an earthquake id that doesn't exist and an unknown page.

## 10. Task breakdown
1. Planning and wireframes + setting up the project (Vite, React Router, Material UI)
2. API code, the earthquake table with sorting and the earthquake page
3. The filters and the search
4. The map page
5. Saved earthquakes and saving the filters in localStorage
6. The not-found page and the loading, error and empty states
7. Testing
8. README, screenshots, final check

## 11. Changes during development
- Final structure (5 pages instead of 3):
```
Home (/)              -filters, table, save star
Map (/map)            -same filters, world map, legend
Earthquake (/event/id) -details, save, link to USGS
Saved (/saved)        -saved earthquakes, remove, clear all
Not found             -404 message, back to Home
```
- I added the map page, which was optional.
- I changed the map from OpenStreetMap to Esri World Street Map, so all place names are in English.
- The dates only go back 7 days, not 30, because the feed only has the last 7 days.
- The Reset button also resets the sort order.
- The Save column was moved on the right side of the table.
- The start and end dates are not saved in localStorage, because after a few days they would be outside the feed. The other filters are saved.
- Final task was Completed the plan.md (not added in task breakdown)

## 12. Completion evidence

![Home](screenshots/home.png)
![Map](screenshots/map.png)
![Earthquake page](screenshots/details.png)
![Saved](screenshots/saved.png)
![Earthquake not found](screenshots/earthquake-not-found.png)
![Page not found](screenshots/not-found.png)

- `npm run lint` finishes with no errors and `npm run build` works (only the 500 kB warning, explained in the README).
- Lighthouse Accessibility score: 100.
- I tested by hand everything from the testing plan: search, filters, sorting, saving, refreshing, no results, no internet, wrong earthquake id and unknown page.