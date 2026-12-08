# SkyCast — Live Weather Dashboard

Responsive weather dashboard using HTML, CSS, vanilla JavaScript, Fetch API and async/await.

## Features
- City search and input validation
- Current temperature, apparent temperature, humidity, wind speed and weather icon
- Five-day forecast with weather descriptions and daily high/low temperatures
- Dynamic DOM rendering
- Loading, empty-result and error states
- URL-safe search using `encodeURIComponent`
- Responsive phone and desktop layout

## API
Uses free Open-Meteo services:
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`

No API key is required. Check Open-Meteo's current usage terms before public or commercial use.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser with an internet connection.
3. Search for Chennai, London, Tokyo, or another city.

If your browser blocks API requests from a local file, use a local development server such as VS Code Live Server.

## Error handling note
The app validates blank and too-short city names before fetching. It checks `response.ok` before parsing JSON, handles cities with no geocoding result, catches network/API errors, and shows friendly status messages. The submit button is disabled while requests are running and restored in a `finally` block. City input is encoded with `encodeURIComponent` before it is added to the URL. API endpoints are centralized in one object.

## Internship submission checklist
- [ ] Test at least three city searches.
- [ ] Test an invalid city and an empty search.
- [ ] Capture a screenshot showing current weather and the five-day forecast.
- [ ] Upload the project folder to GitHub or Google Drive and enable link viewing.
- [ ] Deploy the static files to a hosting service.
- [ ] Submit the live app link, code link, and the error-handling note above.

Weather values depend on Open-Meteo availability and may change after screenshots are captured.
