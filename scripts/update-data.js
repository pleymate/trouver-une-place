#!/usr/bin/env node

/**
 * Refreshes the parking datasets from the Paris Open Data portal, and the
 * electric vehicle charging stations from the national IRVE dataset
 * (data.gouv.fr, "Fichier consolidé des Bornes de Recharge pour Véhicules
 * Électriques", Licence Ouverte), restricted to Paris.
 *
 * Usage:
 *   npm run update-data            # downloads the latest exports (opendata.paris.fr, data.gouv.fr)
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

// --- Charging stations (IRVE) -------------------------------------------------

const IRVE_DATASET = 'https://www.data.gouv.fr/api/1/datasets/5448d3e0c751df01f85d0572/';
const IRVE_RAW = path.join(RAW_DIR, 'irve.csv');
const IRVE_META = path.join(RAW_DIR, 'irve.meta.json');
// Paris bounding box (a little wider than the city limits, the postcode check does the rest).
const PARIS_BBOX = { west: 2.2, east: 2.48, south: 48.81, north: 48.91 };

/**
 * Minimal RFC 4180 CSV parser (quoted fields, escaped quotes, newlines in quotes).
 * Yields one row at a time: the national file has several hundred thousand rows.
 */
function* parseCsv(text) {
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      yield row;
      row = [];
      field = '';
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    yield row;
  }
}

async function loadIrveRaw(local) {
  if (!local) {
    fs.mkdirSync(RAW_DIR, { recursive: true });
    console.log('Downloading IRVE (data.gouv.fr)...');
    const res = await fetch(IRVE_DATASET);
    if (!res.ok) throw new Error(`${IRVE_DATASET} -> HTTP ${res.status}`);
    const dataset = await res.json();
    // The consolidated CSV: "consolidation-etalab-schema-irve-statique-v-2.x.x-YYYYMMDD.csv"
    // Titles are in French ("Consolidation de la dernière version à date du schéma (v2.3.1) - YYYYMMDD"),
    // so match on the file name, and prefer the latest schema version when several match.
    const latest = (r) => (/derni[eè]re version/i.test(r.title || '') ? 1 : 0);
    const resource = (dataset.resources || [])
      .filter((r) => r.format === 'csv' && /consolidation-etalab-schema-irve-statique/i.test(r.url || ''))
      .sort((a, b) => latest(b) - latest(a) || (b.last_modified || '').localeCompare(a.last_modified || ''))[0];
    if (!resource) throw new Error('IRVE consolidated CSV not found in the data.gouv.fr dataset');
    const csv = await fetch(resource.url);
    if (!csv.ok) throw new Error(`${resource.url} -> HTTP ${csv.status}`);
    fs.writeFileSync(IRVE_RAW, Buffer.from(await csv.arrayBuffer()));
    fs.writeFileSync(
      IRVE_META,
      JSON.stringify({ title: resource.title, url: resource.url, modified: resource.last_modified }, null, 2),
    );
  }
  const meta = fs.existsSync(IRVE_META) ? JSON.parse(fs.readFileSync(IRVE_META, 'utf8')) : null;
  return { rows: parseCsv(fs.readFileSync(IRVE_RAW, 'utf8')), meta };
}

const isTrue = (v) => /^(true|1|oui)$/i.test(String(v).trim());

/** Groups the IRVE charge points (one CSV row each) into Paris stations. */
function buildChargingStations(rows) {
  const header = rows.next().value || [];
  const col = Object.fromEntries(header.map((h, i) => [h.trim(), i]));
  if (col.id_station_itinerance === undefined) throw new Error('Unexpected IRVE CSV header');
  const get = (r, name) => (col[name] === undefined ? '' : (r[col[name]] || '').replace(/\s+/g, ' ').trim());
  const stations = new Map();

  for (const r of rows) {
    if (r.length < header.length / 2) continue;
    let lon = parseFloat(get(r, 'consolidated_longitude'));
    let lat = parseFloat(get(r, 'consolidated_latitude'));
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) {
      // coordonneesXY: "[lon, lat]"
      const m = get(r, 'coordonneesXY').match(/(-?[\d.]+)\s*,\s*(-?[\d.]+)/);
      if (!m) continue;
      lon = parseFloat(m[1]);
      lat = parseFloat(m[2]);
    }
    if (lon < PARIS_BBOX.west || lon > PARIS_BBOX.east || lat < PARIS_BBOX.south || lat > PARIS_BBOX.north) continue;
    const insee = get(r, 'code_insee_commune');
    const postcode = get(r, 'consolidated_code_postal');
    const inParis = /^75(056|1\d\d)$/.test(insee) || /^75\d{3}$/.test(postcode);
    if (!inParis) continue;

    const key = get(r, 'id_station_itinerance') || `${lon.toFixed(5)},${lat.toFixed(5)}`;
    let st = stations.get(key);
    if (!st) {
      st = {
        lon,
        lat,
        nom: get(r, 'nom_station') || null,
        adresse: get(r, 'adresse_station') || null,
        operateur: get(r, 'nom_enseigne') || get(r, 'nom_operateur') || null,
        acces: get(r, 'condition_acces') || null,
        horaires: get(r, 'horaires') || null,
        gratuit: isTrue(get(r, 'gratuit')),
        pdc: new Set(),
        puissance: 0,
        prises: new Set(),
      };
      stations.set(key, st);
    }
    st.pdc.add(get(r, 'id_pdc_itinerance') || get(r, 'id_pdc_local') || String(st.pdc.size));
    const kw = parseFloat(get(r, 'puissance_nominale'));
    // A few operators publish watts instead of kilowatts.
    if (Number.isFinite(kw)) st.puissance = Math.max(st.puissance, kw > 1000 ? kw / 1000 : kw);
    if (isTrue(get(r, 'prise_type_2'))) st.prises.add('T2');
    if (isTrue(get(r, 'prise_type_combo_ccs'))) st.prises.add('CCS');
    if (isTrue(get(r, 'prise_type_chademo'))) st.prises.add('CHAdeMO');
    if (isTrue(get(r, 'prise_type_ef'))) st.prises.add('E/F');
    if (isTrue(get(r, 'prise_type_autre'))) st.prises.add('Autre');
  }

  const features = [...stations.values()].map((st) => {
    const props = { pdc: st.pdc.size, kw: Math.round(st.puissance * 10) / 10 };
    if (st.nom) props.nom = st.nom;
    if (st.adresse) props.adresse = st.adresse;
    if (st.operateur) props.operateur = st.operateur;
    if (st.prises.size) props.prises = [...st.prises].join(', ');
    if (st.acces) props.acces = st.acces;
    if (st.horaires) props.horaires = st.horaires;
    if (st.gratuit) props.gratuit = true;
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [Math.round(st.lon * 1e6) / 1e6, Math.round(st.lat * 1e6) / 1e6] },
      properties: props,
    };
  });
  return { type: 'FeatureCollection', features };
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

  // Date shown on the site: the oldest of the parking datasets.
  const dates = Object.values(sources).map((s) => s.modified).filter(Boolean).sort();

  const { rows, meta: irveMeta } = await loadIrveRaw(local);
  const charging = buildChargingStations(rows);
  fs.writeFileSync(path.join(LIB_DATA_DIR, 'bornes-recharge.json'), JSON.stringify(charging));
  const points = charging.features.reduce((n, f) => n + f.properties.pdc, 0);
  sources.irve = { modified: irveMeta?.modified || null, features: charging.features.length, points };
  console.log(`  irve: ${charging.features.length} stations (${points} charge points) in Paris, source updated ${sources.irve.modified || 'unknown'}`);

  const metadata = { date: dates.length ? dates[0].split('T')[0] : null, sources };
  fs.writeFileSync(path.join(LIB_DATA_DIR, 'source-metadata.json'), JSON.stringify(metadata, null, 2) + '\n');
  console.log(`\nDone. Dataset date: ${metadata.date}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
