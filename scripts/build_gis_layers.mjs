// Build the map's EJ and parcel layers once, at build time, instead of in every visitor's browser.
// Reads the shapefile zips in phase2/zips/, keeps only Bellingham, drops unused fields, rounds
// coordinates to 6 decimals (about 0.1 m) and writes small GeoJSON files to data/.
//
//   node scripts/build_gis_layers.mjs [path-to-node_modules-with-shpjs]
//
// shpjs is the same library the dashboard used in the browser. It is not a project dependency;
// install it once outside Google Drive, e.g. C:/Users/kezin/platanus_tools/gis (npm install shpjs@6.2.0).
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const modulesDir = process.argv[2] || "C:/Users/kezin/platanus_tools/gis/node_modules";
const require = createRequire(path.join(modulesDir, "_"));
globalThis.self ??= globalThis; // shpjs expects a browser global
const shpModule = require("shpjs");
const shp = [shpModule, shpModule.default, globalThis.shp].find((f) => typeof f === "function");

const round = (coords) => Array.isArray(coords[0])
    ? coords.map(round)
    : coords.map((n) => Math.round(n * 1e6) / 1e6);

function slim(features, keep) {
    return {
        type: "FeatureCollection",
        features: features.map((f) => ({
            type: "Feature",
            properties: Object.fromEntries(keep.filter((k) => k in f.properties).map((k) => [k, f.properties[k]])),
            geometry: { type: f.geometry.type, coordinates: round(f.geometry.coordinates) }
        }))
    };
}

async function load(zipName) {
    const buf = await readFile(path.join(ROOT, "phase2", "zips", zipName));
    const result = await shp(buf);
    return Array.isArray(result) ? result.flatMap((r) => r.features) : result.features;
}

const ej = (await load("ej2020.zip")).filter((f) =>
    String(f.properties.MUNICIPALI || f.properties.MUNICIPAL || "").toUpperCase() === "BELLINGHAM");
const ejOut = slim(ej, ["EJ_CRITERI", "EJ_CRIT_DE", "MUNICIPALI"]);
await writeFile(path.join(ROOT, "data", "ej_bellingham.geojson"), JSON.stringify(ejOut));

const parcels = (await load("L3_SHP_M025_BELLINGHAM.zip")).filter((f) => f.geometry);
const parcelOut = slim(parcels, []);
await writeFile(path.join(ROOT, "data", "parcels_bellingham.geojson"), JSON.stringify(parcelOut));

console.log(`EJ areas: ${ejOut.features.length}; parcels: ${parcelOut.features.length}`);
