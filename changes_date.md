# Changes Log

Latest first.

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
