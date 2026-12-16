# Play It The Fairway — Version 2

A minimalist golf discovery and tee-time comparison prototype.

## Current features
- Responsive course discovery page
- Sample course cards and sample tee-time records
- Course feature filters
- Golfer group-preference filters
- Price filtering and sorting
- Side-by-side display of course-controlled tee spacing and golfer-selected group preference
- Clear notice that sample availability is not live booking inventory

## Run locally
This is a static front-end project. No build step or package installation is required.

1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Edit `styles.css` for visual design.
4. Edit `app.js` for behavior and sample data.
5. Edit `index.html` for page structure and content.

## Project structure
- `index.html` — semantic page structure
- `styles.css` — layout, colors, typography, responsive design
- `app.js` — sample data, filtering, rendering, and demo interactions

## Important limitations
All course names, ratings, prices, tee times, distances, and open spots in this prototype are illustrative sample data. The search location and date are not connected to a location service or live inventory. The Select Time buttons do not create reservations or charge payments.

## Product rules to preserve
1. Tee spacing is a course-controlled schedule attribute.
2. Group preference is selected by golfers.
3. Neither attribute guarantees pace or duration.
4. A relaxed preference never overrides a course's pace-of-play policy.

## Suggested next steps
1. Establish a Git repository and make the first commit.
2. Refine the visual system and validate mobile layouts.
3. Add a course detail view.
4. Design golfer profile and preference flows.
5. Decide whether Base44 or Supabase will own the first backend implementation.
6. Replace sample records with a real data source only after validating access and permissions.
Development setup: MacBook remote environment.