#!/usr/bin/env node

/**
 * Refreshes the parking datasets from the Paris Open Data portal.
 *
 * Usage:
 *   npm run update-data            # downloads the latest exports from opendata.paris.fr
 *   npm run update-data -- --local # uses raw exports already saved in data/
 *
 * Raw exports (data/<dataset>.geojson, data/<dataset>.meta.json) are gitignored.
 * The script writes the trimmed versions to lib/data/, which the build
 * (scripts/generate-static-data.js) turns into the files served from public/data/.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const RAW_DIR = path.join(ROOT, 'data');
const LIB_DATA_DIR = path.join(ROOT, 'lib', 'data');
const API = 'https://opendata.paris.fr/api/explore/v2.1/catalog/datasets';

const DATASETS = [
  {
    id: 'stationnement-voie-publique-emplacements',
    pick: (p) => {
      const out = {};
      if (typeof p.placal === 'number') out.placal = p.placal;
      if (typeof p.plarel === 'number') out.plarel = p.plarel;
      if (typeof p.regpri === 'string' && p.regpri) out.regpri = p.regpri;
      return out;
    },
  },
  {
    id: 'stationnement-en-ouvrage',
    pick: (p) => ({
      nom: p.nom || null,
      nb_places: p.nb_places || null,
      adress_geo_entrees: p.adress_geo_entrees || null,
    }),
  },
];

function isValidPoint(feature) {
  if (!feature.geometry || feature.geometry.type !== 'Point') return false;
  const [lon, lat] = feature.geometry.coordinates || [];
  return Number.isFinite(lon) && Number.isFinite(lat);
}

async function loadRaw(id, local) {
  const dataPath = path.join(RAW_DIR, `${id}.geojson`);
  const metaPath = path.join(RAW_DIR, `${id}.meta.json`);
  if (!local) {
    fs.mkdirSync(RAW_DIR, { recursive: true });
    console.log(`Downloading ${id}...`);
    for (const [url, dest] of [
      [`${API}/${id}/exports/geojson`, dataPath],
      [`${API}/${id}`, metaPath],
    ]) {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    }
  }
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : null;
  return { data, meta };
}

async function main() {
  const local = process.argv.includes('--local');
  const sources = {};

  for (const ds of DATASETS) {
    const { data, meta } = await loadRaw(ds.id, local);
    const features = (data.features || []).filter(isValidPoint).map((f) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: f.geometry.coordinates },
      properties: ds.pick(f.properties || {}),
    }));
    const out = path.join(LIB_DATA_DIR, `${ds.id}.json`);
    fs.writeFileSync(out, JSON.stringify({ type: 'FeatureCollection', features }));
    const modified = meta?.metas?.default?.data_processed || meta?.metas?.default?.modified || null;
    sources[ds.id] = { modified, features: features.length };
    console.log(`  ${ds.id}: ${features.length} features, source updated ${modified || 'unknown'}`);
  }

  // Date shown on the site: the oldest of the source datasets.
  const dates = Object.values(sources).map((s) => s.modified).filter(Boolean).sort();
  const metadata = { date: dates.length ? dates[0].split('T')[0] : null, sources };
  fs.writeFileSync(path.join(LIB_DATA_DIR, 'source-metadata.json'), JSON.stringify(metadata, null, 2) + '\n');
  console.log(`\nDone. Dataset date: ${metadata.date}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
