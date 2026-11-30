#!/usr/bin/env node

/**
 * Build-time script that computes headline parking statistics from lib/data.
 * The result (lib/data/stats.json) is a few hundred bytes and is imported by
 * server components to render crawlable, always up-to-date text on the site
 * (home page summary, structured data), without shipping the raw datasets.
 */

const fs = require('fs');
const path = require('path');

const LIB_DATA_DIR = path.join(__dirname, '..', 'lib', 'data');
const STATS_FILE = path.join(LIB_DATA_DIR, 'stats.json');

function readJson(file) {
  const fullPath = path.join(LIB_DATA_DIR, file);
  if (!fs.existsSync(fullPath)) return null;
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function features(data) {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  return Array.isArray(data.features) ? data.features : [];
}

function main() {
  const street = features(readJson('stationnement-voie-publique-emplacements.json'));
  const structures = features(readJson('stationnement-en-ouvrage.json'));

  // Places per regime (same weighting as the map: placal, else plarel, min 1)
  const placesByRegime = {};
  let streetPlaces = 0;
  for (const feature of street) {
    const props = feature.properties || {};
    const regime = typeof props.regpri === 'string' && props.regpri ? props.regpri : 'AUTRE REGIME';
    const placal = typeof props.placal === 'number' ? props.placal : undefined;
    const plarel = typeof props.plarel === 'number' ? props.plarel : undefined;
    const weight = Math.max(placal || plarel || 1, 1);
    placesByRegime[regime] = (placesByRegime[regime] || 0) + weight;
    streetPlaces += weight;
  }

  let structurePlaces = 0;
  for (const feature of structures) {
    const n = Number((feature.properties || {}).nb_places);
    if (Number.isFinite(n) && n > 0) structurePlaces += n;
  }

  let dataDate = null;
  const metadataFile = path.join(__dirname, '..', 'public', 'data', 'metadata.json');
  if (fs.existsSync(metadataFile)) {
    try {
      dataDate = JSON.parse(fs.readFileSync(metadataFile, 'utf8')).date || null;
    } catch {
      dataDate = null;
    }
  }

  const stats = {
    dataDate,
    streetLocations: street.length,
    streetPlaces,
    structures: structures.length,
    structurePlaces,
    placesByRegime: Object.fromEntries(
      Object.entries(placesByRegime).sort((a, b) => b[1] - a[1])
    ),
  };

  fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2) + '\n');
  console.log(`✓ Wrote ${path.relative(process.cwd(), STATS_FILE)}`);
}

main();
