# Changes Log

Latest first.

## 2026-12-16 (v3.9)

- Counts are now installations, not permits (`tagInstallations()` in `js/app-core.js`): permits of the same category at the same address within 180 days count once (for example a SOLAR and an ELECT permit for one solar system). Withdrawn and denied permits are left out of all counts. Applies to the summary bubbles, trend, distribution and property charts and the EJ share; the map, table and CSV still list every permit. A note under the intro explains this.
- On the 07 Dec 2026 dataset: 2,081 permits become 1,330 installations (Solar 1,671 to 1,004, Heat Pump 372 to 293, EV Charger 38 to 33).
- "New this month" is now labelled with the month it counts (for example "New in Dec 2026").
- EJ and parcel layers are clipped to Bellingham at build time (`scripts/build_gis_layers.mjs`) into `data/ej_bellingham.geojson` (11 KB) and `data/parcels_bellingham.geojson` (6 MB, about 1.2 MB compressed). The browser no longer downloads the 11.9 MB statewide EJ zip and the 3 MB parcel zip; parcels load only when first shown at zoom 16+. shpjs removed from the page.
- Three new unit tests (9 in total, all passing).

## 2026-12-13 (v3.8)

- Map layout tidied:
  - home and reset buttons now sit as one group directly under the zoom buttons (they were floating bottom-left with inline styles);
  - zoom and home/reset are matching 36 px button groups;
  - base-layer switch and legend made compact (legend 200 px wide);
  - legend Hide/Show now works (its CSS was missing) and is collapsed by default on phones;
  - legend swatches fixed (an old `.map-legend span` rule turned every swatch into a grey pill);
  - legend title "Categories" changed to "Legend", as it also lists map layers;
  - attribution kept to one small line, full text on hover.
- Three conflicting copies of the legend and map-control CSS merged into one block; removed unused legend classes and the old home-button style.

## 2026-12-13 (v3.7)

- Street basemap switched from CARTO Positron to Esri Light Gray Canvas. CARTO basemaps now require an API key and were showing "API KEY REQUIRED" watermarks instead of map tiles.
- Added the tile attributions (Esri, OpenStreetMap contributors) that the map was missing.

## 2026-12-13 (v3.6)

Previous state archived as tag `v3.5`.

- Desktop search box now filters as you type (it previously did nothing; only the mobile drawer search worked).
- Desktop From/To date fields now apply straight away instead of waiting for the drawer's "Apply Filters".
- Map markers are redrawn and the map refitted only when filters change. Clicking a marker or a table row no longer closes the popup or resets the zoom; only the table "View" button scrolls to the detail card.
- Monthly trend bars are scaled to the 12 months shown, not to the all-time busiest month.
- Parcel boundaries appear from zoom 16 (was zoom 10, which drew every parcel at start-up). Labels updated.
- Table cells (address, description, status) are HTML-escaped.
- Removed unused `createBarRow()`.
- Data validator: a missing address is now a warning (19 permits from 2012 have none), not a failure.
- Weekly workflow now runs `npm test` and `npm run validate:data` before committing refreshed data.
- Build script refuses to write the dataset if fewer than 80% of records geocode or the record count drops below 90% of the previous run (`-Force` overrides).

## 2026-05-13

- Fixed missing JavaScript handlers that were causing runtime errors:
  - Added CSV export support.
  - Added legend-based category toggling.
  - Restored detail panel close/reset behavior.
- Reworked duplicated date filter inputs in the UI:
  - Gave desktop and drawer date fields unique IDs.
  - Synced both date filter variants through shared JavaScript helpers.
- Pinned the `shpjs` dependency to version `6.2.0` instead of using `@latest`.
- Updated the parcel layer label in the filter drawer to match the actual zoom threshold used by the app.
- Verified the updated frontend script with `node --check js/app.js`.
